"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { generatePassword, hashPassword, verifyPassword } from "@/lib/auth/password";
import { passwordProblem } from "@/lib/auth/password-rules";
import { revokeSessions } from "@/lib/auth/session";
import { isUniqueViolation, sql } from "@/lib/db";
import { ROLE } from "@/lib/enums";
import { email, enumOf, id, text } from "@/lib/validation";

// Admins manage the team --------------------------------------------------------

const MemberInput = z.object({ name: text(120), email, role: enumOf(ROLE.values) });

/** Adds a person with a generated password, shown once to the admin to pass on. */
export const addMember = formAction(MemberInput, async (member, admin) => {
  const password = generatePassword();
  try {
    const [row] = await sql<{ id: string }[]>`
      insert into users ${sql({ ...member, passwordHash: await hashPassword(password) })} returning id`;
    await logActivity({ actorId: admin.id, clientId: null, entity: "user", entityId: row.id, action: "created", summary: `Added ${member.name} to the team` });
  } catch (error) {
    if (isUniqueViolation(error)) return failure("Please check the highlighted fields.", { email: "Someone on the team already uses this email" });
    throw error;
  }
  return success(undefined, { data: { name: member.name, email: member.email, password } });
}, { role: "admin" });

export const resetPassword = command(id, async (userId, admin) => {
  const password = generatePassword();
  const [row] = await sql<{ name: string; email: string }[]>`
    update users set password_hash = ${await hashPassword(password)}, password_changed_at = now()
    where id = ${userId} returning name, email::text`;
  if (!row) return failure("This person no longer exists.");
  await revokeSessions(userId);
  await logActivity({ actorId: admin.id, clientId: null, entity: "user", entityId: userId, action: "updated", summary: `Reset the password of ${row.name}` });
  return success(undefined, { data: { name: row.name, email: row.email, password } });
}, { role: "admin" });

const AccessInput = z.object({ id, role: enumOf(ROLE.values), isActive: z.boolean() });

/** Changes someone's role or access; there must always be at least one active admin left. */
export const setAccess = command(AccessInput, async ({ id: userId, role, isActive }, admin) => {
  if (userId === admin.id) return failure("You cannot change your own access. Ask another admin.");
  const row = await sql.begin(async (tx) => {
    const [updated] = await tx<{ name: string }[]>`
      update users set role = ${role}, is_active = ${isActive} where id = ${userId} returning name`;
    const [{ admins }] = await tx<{ admins: number }[]>`select count(*)::int as admins from users where role = 'admin' and is_active`;
    if (admins === 0) throw new LastAdminError();
    return updated;
  }).catch((error) => {
    if (error instanceof LastAdminError) return "last-admin" as const;
    throw error;
  });
  if (row === "last-admin") return failure("The team needs at least one active admin.");
  if (!row) return failure("This person no longer exists.");
  if (!isActive) await revokeSessions(userId);
  await logActivity({
    actorId: admin.id, clientId: null, entity: "user", entityId: userId, action: "updated",
    summary: isActive ? `Set ${row.name} as ${ROLE.label(role).toLowerCase()}` : `Removed access for ${row.name}`,
  });
  return success(isActive ? `${row.name} is now ${ROLE.label(role).toLowerCase()}` : `${row.name} can no longer sign in`);
}, { role: "admin" });

class LastAdminError extends Error {}

// Everyone manages their own account ----------------------------------------------

export const updateProfile = formAction(z.object({ name: text(120) }), async ({ name }, user) => {
  await sql`update users set name = ${name} where id = ${user.id}`;
  return success("Name updated");
});

const PasswordInput = z.object({ current: z.string().max(200), next: z.string().max(200), confirm: z.string().max(200) });

export const changePassword = formAction(PasswordInput, async ({ current, next, confirm }, user) => {
  const [row] = await sql<{ passwordHash: string }[]>`select password_hash from users where id = ${user.id}`;
  if (!(await verifyPassword(current, row?.passwordHash ?? null))) return failure("Please check the highlighted fields.", { current: "This is not your current password" });
  const problem = passwordProblem(next, [user.name, user.email.split("@")[0]]);
  if (problem) return failure("Please check the highlighted fields.", { next: problem });
  if (next !== confirm) return failure("Please check the highlighted fields.", { confirm: "The passwords do not match" });
  await sql`update users set password_hash = ${await hashPassword(next)}, password_changed_at = now() where id = ${user.id}`;
  await revokeSessions(user.id, user.sessionId);
  return success("Password changed. Other devices have been signed out.");
});

export const signOutOtherSessions = command(z.void(), async (_, user) => {
  await revokeSessions(user.id, user.sessionId);
  return success("Signed out on all other devices");
});
