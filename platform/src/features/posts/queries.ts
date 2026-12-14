import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { PostStatus, SocialPlatform } from "@/lib/enums";
import { fromLocalDateTime, shiftMonth } from "@/lib/time";

export type Channel = { id: string; platform: SocialPlatform; handle: string };

export type Post = {
  id: string; clientId: string; clientName: string; title: string; caption: string | null; status: PostStatus;
  publishAt: Date | null; assigneeId: string | null; assigneeName: string | null; assetUrl: string | null; channels: Channel[];
};

// Fresh fragments per query: postgres.js fragments are not meant to be shared between queries.
const columns = () => sql`
  p.id, p.client_id, c.name as client_name, p.title, p.caption, p.status, p.publish_at, p.assignee_id,
  u.name as assignee_name, p.asset_url,
  coalesce((select json_agg(json_build_object('id', a.id, 'platform', a.platform, 'handle', a.handle) order by a.platform)
            from post_channels pc join social_accounts a on a.id = pc.account_id where pc.post_id = p.id), '[]') as channels`;

const joins = () => sql`from posts p join clients c on c.id = p.client_id left join users u on u.id = p.assignee_id`;

/** Posts dated inside a calendar month (agency time), optionally for one client. */
export async function listPostsInMonth(month: string, clientId?: string) {
  await requireUser();
  const from = fromLocalDateTime(`${month}-01T00:00`);
  const to = fromLocalDateTime(`${shiftMonth(month, 1)}-01T00:00`);
  return sql<Post[]>`
    select ${columns()} ${joins()}
    where p.publish_at >= ${from} and p.publish_at < ${to} ${clientId ? sql`and p.client_id = ${clientId}` : sql``}
    order by p.publish_at`;
}

/** Ideas and drafts that have no date yet. */
export async function listUndatedPosts(clientId?: string) {
  await requireUser();
  return sql<Post[]>`
    select ${columns()} ${joins()}
    where p.publish_at is null and p.status <> 'published' ${clientId ? sql`and p.client_id = ${clientId}` : sql``}
    order by p.created_at desc`;
}

/** A client's pipeline (everything not out yet) and their latest published posts. */
export async function listClientPosts(clientId: string) {
  await requireUser();
  const [pipeline, published] = await Promise.all([
    sql<Post[]>`
      select ${columns()} ${joins()}
      where p.client_id = ${clientId} and p.status <> 'published'
      order by p.publish_at nulls last, p.created_at desc`,
    sql<Post[]>`
      select ${columns()} ${joins()}
      where p.client_id = ${clientId} and p.status = 'published'
      order by p.publish_at desc nulls last
      limit 20`,
  ]);
  return { pipeline, published };
}

/** Posts going out in the next `days` days that are not published yet. */
export async function listUpcomingPosts(days: number) {
  await requireUser();
  return sql<Post[]>`
    select ${columns()} ${joins()}
    where p.status <> 'published' and p.publish_at >= now() and p.publish_at < now() + make_interval(days => ${days})
    order by p.publish_at
    limit 12`;
}
