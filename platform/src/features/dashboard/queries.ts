import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import { formatEuro } from "@/lib/money";
import { addDays, dayOf, formatDay, relativeDay, today } from "@/lib/time";

export type Summary = {
  activeClients: number; pipelineClients: number; mrrCents: number; openTasks: number; overdueTasks: number;
  liveWebsites: number; downWebsites: number; postsThisWeek: number; postsInReview: number;
  outstandingCents: number; overdueInvoices: number;
};

export async function summary(): Promise<Summary> {
  await requireUser();
  const [row] = await sql<Summary[]>`
    with latest as (
      select distinct on (website_id) website_id, ok from website_checks order by website_id, checked_at desc
    )
    select
      (select count(*) from clients where status = 'active')::int as active_clients,
      (select count(*) from clients where status in ('lead', 'onboarding'))::int as pipeline_clients,
      (select coalesce(sum(monthly_cents(s.price_cents, s.billing_cycle)), 0) from services s
         join clients c on c.id = s.client_id where s.status = 'active' and c.status <> 'former')::int as mrr_cents,
      (select count(*) from tasks where status <> 'done')::int as open_tasks,
      (select count(*) from tasks where status <> 'done' and due_on < ${today()})::int as overdue_tasks,
      (select count(*) from websites where status = 'live')::int as live_websites,
      (select count(*) from websites w join latest l on l.website_id = w.id where w.status = 'live' and not l.ok)::int as down_websites,
      (select count(*) from posts where status <> 'published' and publish_at >= now() and publish_at < now() + interval '7 days')::int as posts_this_week,
      (select count(*) from posts where status = 'in_review')::int as posts_in_review,
      (select coalesce(sum(t.gross_cents), 0) from invoices i join invoice_totals t on t.invoice_id = i.id
         where i.status = 'issued')::int as outstanding_cents,
      (select count(*) from invoices where status = 'issued' and due_date < ${today()})::int as overdue_invoices`;
  return row;
}

export type Attention = { key: string; tone: "danger" | "warning"; title: string; detail: string; href: string };

/** Everything that will hurt if nobody acts: overdue work, sites down, certificates and renewals running out. */
export async function needsAttention(): Promise<Attention[]> {
  await requireUser();
  const now = today();
  const [overdue, down, certificates, renewals, review, unpaid] = await Promise.all([
    sql<{ id: string; title: string; clientId: string; clientName: string; dueOn: string }[]>`
      select t.id, t.title, t.client_id, c.name as client_name, t.due_on from tasks t join clients c on c.id = t.client_id
      where t.status <> 'done' and t.due_on < ${now} order by t.due_on limit 6`,
    sql<{ id: string; domain: string; clientId: string; error: string | null }[]>`
      select w.id, w.domain::text, w.client_id, l.error from websites w
      join lateral (select ok, error from website_checks where website_id = w.id order by checked_at desc limit 1) l on true
      where w.status = 'live' and not l.ok`,
    sql<{ id: string; domain: string; clientId: string; sslExpiresAt: Date }[]>`
      select w.id, w.domain::text, w.client_id, l.ssl_expires_at from websites w
      join lateral (select ssl_expires_at from website_checks where website_id = w.id order by checked_at desc limit 1) l on true
      where w.status = 'live' and l.ssl_expires_at < now() + interval '14 days'`,
    sql<{ id: string; domain: string; clientId: string; what: string; due: string }[]>`
      select id, domain::text, client_id, 'Domain' as what, domain_renews_on as due from websites
      where status <> 'archived' and domain_renews_on <= ${addDays(now, 30)}
      union all
      select id, domain::text, client_id, 'Hosting', hosting_renews_on from websites
      where status <> 'archived' and hosting_renews_on <= ${addDays(now, 30)}
      order by due`,
    sql<{ id: string; title: string; clientId: string; clientName: string }[]>`
      select p.id, p.title, p.client_id, c.name as client_name from posts p join clients c on c.id = p.client_id
      where p.status = 'in_review' order by p.publish_at nulls last limit 6`,
    sql<{ id: string; number: string; clientName: string; dueDate: string; grossCents: number }[]>`
      select i.id, i.number, c.name as client_name, i.due_date, t.gross_cents
      from invoices i join clients c on c.id = i.client_id join invoice_totals t on t.invoice_id = i.id
      where i.status = 'issued' and i.due_date < ${now} order by i.due_date limit 6`,
  ]);

  return [
    ...down.map((w) => ({ key: `down-${w.id}`, tone: "danger" as const, title: `${w.domain} is down`, detail: w.error ?? "Failed its last check", href: `/clients/${w.clientId}/websites` })),
    ...certificates.map((w) => ({
      key: `ssl-${w.id}`, tone: "danger" as const, title: `Certificate of ${w.domain} expires`,
      detail: `${formatDay(dayOf(w.sslExpiresAt))}: check that it renews automatically`, href: `/clients/${w.clientId}/websites`,
    })),
    ...unpaid.map((i) => ({
      key: `invoice-${i.id}`, tone: "danger" as const, title: `Invoice ${i.number} is overdue`,
      detail: `${i.clientName} · ${formatEuro(i.grossCents)} · was due ${relativeDay(i.dueDate, now)}`, href: `/invoices/${i.id}`,
    })),
    ...overdue.map((t) => ({ key: `task-${t.id}`, tone: "warning" as const, title: t.title, detail: `${t.clientName} · was due ${relativeDay(t.dueOn, now)}`, href: `/clients/${t.clientId}/work` })),
    ...renewals.map((r) => ({
      key: `renew-${r.what}-${r.id}`, tone: (r.due < now ? "danger" : "warning") as Attention["tone"],
      title: `${r.what} of ${r.domain} renews`, detail: `${formatDay(r.due)} (${relativeDay(r.due, now)})`, href: `/clients/${r.clientId}/websites`,
    })),
    ...review.map((p) => ({ key: `post-${p.id}`, tone: "warning" as const, title: `“${p.title}” awaits approval`, detail: p.clientName, href: `/clients/${p.clientId}/content` })),
  ];
}
