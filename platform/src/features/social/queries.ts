import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { SocialPlatform } from "@/lib/enums";

export type SocialAccount = {
  id: string; clientId: string; platform: SocialPlatform; handle: string; url: string | null; isManaged: boolean;
  postsPerWeek: number | null; notes: string | null; scheduledPosts: number; lastPublishedAt: Date | null;
};

export async function listSocialAccounts(clientId: string) {
  await requireUser();
  return sql<SocialAccount[]>`
    select a.id, a.client_id, a.platform, a.handle, a.url, a.is_managed, a.posts_per_week, a.notes,
           count(p.id) filter (where p.status <> 'published' and p.publish_at >= now())::int as scheduled_posts,
           max(p.publish_at) filter (where p.status = 'published') as last_published_at
    from social_accounts a
    left join post_channels pc on pc.account_id = a.id
    left join posts p on p.id = pc.post_id
    where a.client_id = ${clientId}
    group by a.id
    order by a.is_managed desc, a.platform, a.handle`;
}

/** Managed accounts of every client, for the channel picker on posts. */
export async function accountOptions() {
  await requireUser();
  return sql<{ value: string; label: string; clientId: string; platform: SocialPlatform }[]>`
    select id as value, handle as label, client_id, platform from social_accounts
    where is_managed order by platform, handle`;
}
