import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { WebsiteStatus } from "@/lib/enums";

export type Website = {
  id: string; clientId: string; clientName: string; domain: string; stack: string | null; hosting: string | null;
  repositoryUrl: string | null; status: WebsiteStatus; launchedOn: string | null; domainRenewsOn: string | null;
  hostingRenewsOn: string | null; notes: string | null;
  // Latest check and 30-day uptime (null until the site has been checked).
  checkedAt: Date | null; up: boolean | null; statusCode: number | null; responseMs: number | null;
  sslExpiresAt: Date | null; checkError: string | null; uptime: number | null;
};

export async function listWebsites({ clientId }: { clientId?: string } = {}) {
  await requireUser();
  return sql<Website[]>`
    select w.id, w.client_id, c.name as client_name, w.domain::text, w.stack, w.hosting, w.repository_url, w.status,
           w.launched_on, w.domain_renews_on, w.hosting_renews_on, w.notes,
           last.checked_at, last.ok as up, last.status_code, last.response_ms, last.ssl_expires_at, last.error as check_error,
           uptime.percent as uptime
    from websites w
    join clients c on c.id = w.client_id
    left join lateral (
      select checked_at, ok, status_code, response_ms, ssl_expires_at, error from website_checks
      where website_id = w.id order by checked_at desc limit 1
    ) last on true
    left join lateral (
      select round(100.0 * count(*) filter (where ok) / nullif(count(*), 0), 1)::float8 as percent from website_checks
      where website_id = w.id and checked_at > now() - interval '30 days'
    ) uptime on true
    ${clientId ? sql`where w.client_id = ${clientId}` : sql``}
    order by w.status = 'archived', c.name, w.domain`;
}

/** Websites for "related website" pickers, tagged with their client so a form can filter them. */
export async function websiteOptions() {
  await requireUser();
  return sql<{ value: string; label: string; clientId: string }[]>`
    select id as value, domain::text as label, client_id from websites where status <> 'archived' order by domain`;
}
