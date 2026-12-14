import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies, headers } from "next/headers";
import { sql } from "@/lib/db";
import type { Role } from "@/lib/enums";
import { SESSION_COOKIE, SESSION_DAYS, sessionCookieOptions } from "./cookie";

export type SessionUser = { id: string; name: string; email: string; role: Role };

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");

export async function createSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const userAgent = (await headers()).get("user-agent")?.slice(0, 300) ?? null;
  await sql`
    insert into sessions (user_id, token_hash, user_agent, expires_at)
    values (${userId}, ${hashToken(token)}, ${userAgent}, now() + make_interval(days => ${SESSION_DAYS}))`;
  (await cookies()).set(SESSION_COOKIE, token, sessionCookieOptions);
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) await sql`update sessions set revoked_at = now() where token_hash = ${hashToken(token)} and revoked_at is null`;
  jar.delete(SESSION_COOKIE);
}

/**
 * Checks the cookie against the database on every request, so deactivating a person
 * or revoking a session takes effect immediately.
 */
export async function readSession(): Promise<(SessionUser & { sessionId: string }) | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const [row] = await sql<(SessionUser & { sessionId: string; stale: boolean })[]>`
    select s.id as session_id, u.id, u.name, u.email::text, u.role::text,
           s.last_seen_at < now() - interval '10 minutes' as stale
    from sessions s
    join users u on u.id = s.user_id
    where s.token_hash = ${hashToken(token)} and s.revoked_at is null and s.expires_at > now() and u.is_active`;
  if (!row) return null;
  if (row.stale) await sql`update sessions set last_seen_at = now() where id = ${row.sessionId}`;
  return { sessionId: row.sessionId, id: row.id, name: row.name, email: row.email, role: row.role };
}

/** Signs a person out on every device except, optionally, the current session. */
export async function revokeSessions(userId: string, exceptSessionId?: string) {
  await sql`
    update sessions set revoked_at = now()
    where user_id = ${userId} and revoked_at is null ${exceptSessionId ? sql`and id <> ${exceptSessionId}` : sql``}`;
}

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "local";
}
