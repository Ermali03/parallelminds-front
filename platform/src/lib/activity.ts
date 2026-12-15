import "server-only";
import { requireUser } from "./auth";
import { sql, type Db } from "./db";

type Entry = {
  actorId: string | null;
  clientId: string | null;
  entity: "client" | "contact" | "note" | "service" | "website" | "social_account" | "post" | "task" | "user" | "invoice" | "business";
  entityId: string | null;
  action: "created" | "updated" | "deleted" | "moved" | "checked" | "issued" | "paid" | "cancelled";
  /** Written for people: "Moved “New hero banner” to Review". */
  summary: string;
};

export async function logActivity(entry: Entry, db: Db = sql) {
  await db`insert into activity ${db(entry)}`;
}

export type ActivityItem = { id: string; summary: string; at: Date; actorName: string | null; clientId: string | null; clientName: string | null };

export async function recentActivity({ clientId, limit = 12 }: { clientId?: string; limit?: number } = {}) {
  await requireUser();
  return sql<ActivityItem[]>`
    select a.id::text, a.summary, a.at, u.name as actor_name, a.client_id, c.name as client_name
    from activity a
    left join users u on u.id = a.actor_id
    left join clients c on c.id = a.client_id
    ${clientId ? sql`where a.client_id = ${clientId}` : sql``}
    order by a.at desc
    limit ${limit}`;
}
