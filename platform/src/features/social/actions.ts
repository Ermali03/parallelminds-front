"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { isUniqueViolation, sql } from "@/lib/db";
import { SOCIAL_PLATFORM } from "@/lib/enums";
import { checkbox, enumOf, id, optionalId, optionalText, optionalUrl, text } from "@/lib/validation";

const AccountInput = z.object({
  id: optionalId,
  clientId: id,
  platform: enumOf(SOCIAL_PLATFORM.values),
  handle: text(100).transform((handle) => handle.replace(/\s+/g, "")),
  url: optionalUrl,
  isManaged: checkbox,
  postsPerWeek: z.preprocess((v) => (v === "" ? null : v), z.coerce.number().int("Whole posts only").min(0).max(50).nullable()),
  notes: optionalText(2000),
});

export const saveSocialAccount = formAction(AccountInput, async ({ id: accountId, clientId, ...account }, user) => {
  const label = `${SOCIAL_PLATFORM.label(account.platform)} ${account.handle}`;
  try {
    if (accountId) await sql`update social_accounts set ${sql(account)} where id = ${accountId} and client_id = ${clientId}`;
    else await sql`insert into social_accounts ${sql({ ...account, clientId })}`;
  } catch (error) {
    if (isUniqueViolation(error)) return failure("This account is already on file.", { handle: "Already added for this client" });
    throw error;
  }
  await logActivity({
    actorId: user.id, clientId, entity: "social_account", entityId: accountId, action: accountId ? "updated" : "created",
    summary: `${accountId ? "Updated" : "Added"} ${label}`,
  });
  return success(accountId ? "Account saved" : "Account added");
});

export const deleteSocialAccount = command(id, async (accountId, user) => {
  const [row] = await sql<{ platform: string; handle: string; clientId: string }[]>`
    delete from social_accounts where id = ${accountId} returning platform, handle, client_id`;
  if (!row) return failure("This account no longer exists.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "social_account", entityId: accountId, action: "deleted", summary: `Removed ${row.handle}` });
  return success("Account removed");
});
