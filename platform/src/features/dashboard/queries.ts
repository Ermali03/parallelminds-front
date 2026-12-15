import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { PostStatus, SocialPlatform } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { addDays, dayOf, formatDay, formatTime, fromLocalDateTime, relativeDay, today, weekStart } from "@/lib/time";

/** This calendar week (Monday to Sunday, agency time) as days and as instants. */
function thisWeek() {
  const monday = weekStart(today());
  return {
    monday, sunday: addDays(monday, 6),
    from: fromLocalDateTime(`${monday}T00:00`), to: fromLocalDateTime(`${addDays(monday, 7)}T00:00`),
  };
}

export type Figures = {
  activeClients: number; pipelineClients: number;
  openTasks: number; overdueTasks: number; completedThisWeek: number;
  liveWebsites: number; downWebsites: number; uptimePercent: number | null;
  postsPlanned: number; postsTarget: number; postsInReview: number;
  outstandingCents: number; overdueCents: number; overdueInvoices: number;
  collectedThisMonthCents: number; collectedLastMonthCents: number;
};

/** The headline numbers, each with the context that makes it actionable. */
export async function figures(): Promise<Figures> {
  await requireUser();
  const now = today();
  const week = thisWeek();
  const month = `${now.slice(0, 7)}-01`;
  const [row] = await sql<Figures[]>`
    with latest as (
      select distinct on (website_id) website_id, ok from website_checks order by website_id, checked_at desc
    ),
    money as (
      select i.status, i.due_date, i.paid_on, t.gross_cents from invoices i join invoice_totals t on t.invoice_id = i.id
    )
    select
      (select count(*) from clients where status = 'active')::int as active_clients,
      (select count(*) from clients where status in ('lead', 'onboarding'))::int as pipeline_clients,
      (select count(*) from tasks where status <> 'done')::int as open_tasks,
      (select count(*) from tasks where status <> 'done' and due_on < ${now})::int as overdue_tasks,
      (select count(*) from tasks where status = 'done' and completed_at >= ${week.from})::int as completed_this_week,
      (select count(*) from websites where status = 'live')::int as live_websites,
      (select count(*) from websites w join latest l on l.website_id = w.id where w.status = 'live' and not l.ok)::int as down_websites,
      (select round(100.0 * count(*) filter (where c.ok) / nullif(count(*), 0), 1)::float8
         from website_checks c join websites w on w.id = c.website_id
         where w.status = 'live' and c.checked_at > now() - interval '30 days') as uptime_percent,
      (select count(*) from posts where publish_at >= ${week.from} and publish_at < ${week.to})::int as posts_planned,
      (select coalesce(sum(a.posts_per_week), 0) from social_accounts a join clients c on c.id = a.client_id
         where a.is_managed and c.status <> 'former')::int as posts_target,
      (select count(*) from posts where status = 'in_review')::int as posts_in_review,
      (select coalesce(sum(gross_cents), 0) from money where status = 'issued')::int as outstanding_cents,
      (select coalesce(sum(gross_cents), 0) from money where status = 'issued' and due_date < ${now})::int as overdue_cents,
      (select count(*) from money where status = 'issued' and due_date < ${now})::int as overdue_invoices,
      (select coalesce(sum(gross_cents), 0) from money where status = 'paid' and paid_on >= ${month})::int as collected_this_month_cents,
      (select coalesce(sum(gross_cents), 0) from money where status = 'paid'
         and paid_on >= (${month}::date - interval '1 month') and paid_on < ${month}::date)::int as collected_last_month_cents`;
  return row;
}

export type Attention = { key: string; tone: "danger" | "warning"; title: string; detail: string; href: string };

/** Everything that will hurt if nobody acts: unpaid invoices, sites down, certificates and renewals, late work. */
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

export type AgendaItem = {
  key: string; kind: "task" | "post" | "invoice" | "renewal"; title: string; detail: string; href: string;
};
export type AgendaDay = { day: string; items: AgendaItem[] };

/** The next seven days: work due, posts going out, invoices falling due and renewals, day by day. */
export async function weekAhead(): Promise<AgendaDay[]> {
  await requireUser();
  const now = today();
  const last = addDays(now, 6);
  const [tasks, posts, invoices, renewals] = await Promise.all([
    sql<{ id: string; title: string; clientId: string; clientName: string; assigneeName: string | null; dueOn: string }[]>`
      select t.id, t.title, t.client_id, c.name as client_name, u.name as assignee_name, t.due_on
      from tasks t join clients c on c.id = t.client_id left join users u on u.id = t.assignee_id
      where t.status <> 'done' and t.due_on between ${now} and ${last}`,
    sql<{ id: string; title: string; clientId: string; clientName: string; status: PostStatus; publishAt: Date }[]>`
      select p.id, p.title, p.client_id, c.name as client_name, p.status, p.publish_at
      from posts p join clients c on c.id = p.client_id
      where p.status <> 'published' and p.publish_at >= ${fromLocalDateTime(`${now}T00:00`)}
        and p.publish_at < ${fromLocalDateTime(`${addDays(now, 7)}T00:00`)}`,
    sql<{ id: string; number: string; clientName: string; dueDate: string; grossCents: number }[]>`
      select i.id, i.number, c.name as client_name, i.due_date, t.gross_cents
      from invoices i join clients c on c.id = i.client_id join invoice_totals t on t.invoice_id = i.id
      where i.status = 'issued' and i.due_date between ${now} and ${last}`,
    sql<{ id: string; domain: string; clientId: string; what: string; due: string }[]>`
      select id, domain::text, client_id, 'Domain' as what, domain_renews_on as due from websites
      where status <> 'archived' and domain_renews_on between ${now} and ${last}
      union all
      select id, domain::text, client_id, 'Hosting', hosting_renews_on from websites
      where status <> 'archived' and hosting_renews_on between ${now} and ${last}`,
  ]);

  // Each entry knows its day and a sort key (posts by time; everything else after them).
  const dated: { day: string; sort: string; item: AgendaItem }[] = [
    ...posts.map((p) => ({
      day: dayOf(p.publishAt), sort: formatTime(p.publishAt),
      item: { key: `post-${p.id}`, kind: "post" as const, title: p.title, detail: `${formatTime(p.publishAt)} · ${p.clientName}`, href: `/clients/${p.clientId}/content` },
    })),
    ...tasks.map((t) => ({
      day: t.dueOn, sort: "~",
      item: { key: `task-${t.id}`, kind: "task" as const, title: t.title, detail: [t.clientName, t.assigneeName].filter(Boolean).join(" · "), href: `/clients/${t.clientId}/work` },
    })),
    ...invoices.map((i) => ({
      day: i.dueDate, sort: "~",
      item: { key: `invoice-${i.id}`, kind: "invoice" as const, title: `Invoice ${i.number} due`, detail: `${i.clientName} · ${formatEuro(i.grossCents)}`, href: `/invoices/${i.id}` },
    })),
    ...renewals.map((r) => ({
      day: r.due, sort: "~",
      item: { key: `renewal-${r.what}-${r.id}`, kind: "renewal" as const, title: `${r.what} renewal`, detail: r.domain, href: `/clients/${r.clientId}/websites` },
    })),
  ];

  return Array.from({ length: 7 }, (_, i) => {
    const day = addDays(now, i);
    const items = dated.filter((d) => d.day === day).sort((a, b) => a.sort.localeCompare(b.sort)).map((d) => d.item);
    return { day, items };
  });
}

export type Cadence = {
  id: string; clientId: string; clientName: string; platform: SocialPlatform; handle: string; target: number; planned: number;
};

/** Managed accounts with an agreed rhythm: posts dated this week against posts promised per week, furthest behind first. */
export async function socialCadence(): Promise<Cadence[]> {
  await requireUser();
  const week = thisWeek();
  return sql<Cadence[]>`
    select a.id, a.client_id, c.name as client_name, a.platform, a.handle, a.posts_per_week as target,
           count(p.id) filter (where p.publish_at >= ${week.from} and p.publish_at < ${week.to})::int as planned
    from social_accounts a
    join clients c on c.id = a.client_id
    left join post_channels pc on pc.account_id = a.id
    left join posts p on p.id = pc.post_id
    where a.is_managed and a.posts_per_week > 0 and c.status <> 'former'
    group by a.id, c.name
    order by count(p.id) filter (where p.publish_at >= ${week.from} and p.publish_at < ${week.to})::float / a.posts_per_week, c.name`;
}

export type Workload = { id: string | null; name: string; open: number; overdue: number; dueThisWeek: number; doneThisWeek: number };

/** Open, late and finished work per person this week, plus whatever nobody has picked up. */
export async function teamWorkload(): Promise<Workload[]> {
  await requireUser();
  const now = today();
  const week = thisWeek();
  return sql<Workload[]>`
    select u.id, coalesce(u.name, 'Unassigned') as name,
           count(t.id) filter (where t.status <> 'done')::int as open,
           count(t.id) filter (where t.status <> 'done' and t.due_on < ${now})::int as overdue,
           count(t.id) filter (where t.status <> 'done' and t.due_on between ${now} and ${week.sunday})::int as due_this_week,
           count(t.id) filter (where t.status = 'done' and t.completed_at >= ${week.from})::int as done_this_week
    from tasks t
    full join users u on u.id = t.assignee_id
    where (u.id is null or u.is_active)
    group by u.id, u.name
    having u.id is not null or count(t.id) filter (where t.status <> 'done') > 0
    order by u.id is null, open desc, name`;
}
