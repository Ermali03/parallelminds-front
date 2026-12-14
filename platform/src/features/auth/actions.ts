"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { failure, type ActionResult } from "@/lib/action";
import { verifyPassword } from "@/lib/auth/password";
import { clientIp, createSession, endSession } from "@/lib/auth/session";
import { sql } from "@/lib/db";

const LoginInput = z.object({
  email: z.string().trim().toLowerCase().max(200),
  password: z.string().max(200),
  next: z.string().optional(),
});

/** Only same-site paths, so a crafted link cannot bounce someone to another site after signing in. */
const safeNext = (next: string | undefined) => (next && /^\/(?!\/)/.test(next) ? next : "/");

export async function login(formData: FormData): Promise<ActionResult> {
  const parsed = LoginInput.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return failure("Email or password is incorrect.");
  const { email, password, next } = parsed.data;
  const ip = await clientIp();

  const [attempts] = await sql<{ byIp: number; byEmail: number }[]>`
    select count(*) filter (where ip = ${ip})::int as by_ip,
           count(*) filter (where email = ${email})::int as by_email
    from auth_events
    where event = 'login_failed' and at > now() - interval '15 minutes'`;
  if (attempts.byIp >= 20 || attempts.byEmail >= 8) {
    return failure("Too many attempts. Wait 15 minutes, then try again.");
  }

  const [user] = await sql<{ id: string; passwordHash: string }[]>`
    select id, password_hash from users where email = ${email} and is_active`;
  // The hash is checked even for an unknown email, so timing does not reveal who has an account.
  const valid = await verifyPassword(password, user?.passwordHash ?? null);
  if (!user || !valid) {
    await sql`insert into auth_events (event, email, ip) values ('login_failed', ${email}, ${ip})`;
    return failure("Email or password is incorrect.");
  }

  await createSession(user.id);
  await sql`update users set last_login_at = now() where id = ${user.id}`;
  await sql`insert into auth_events (event, email, ip) values ('login_ok', ${email}, ${ip})`;
  redirect(safeNext(next));
}

export async function logout() {
  await endSession();
  await sql`insert into auth_events (event, ip) values ('logout', ${await clientIp()})`;
  redirect("/login");
}
