import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { ServiceKind } from "@/lib/enums";
import { shiftMonth, today } from "@/lib/time";

// Money on the dashboard: recurring revenue, what was invoiced and collected, and what is still owed.

export type MonthRevenue = { month: string; invoicedCents: number; collectedCents: number };

/** Invoiced (by issue date, cancelled excluded) and collected (by payment date) per month, oldest first. */
export async function revenueByMonth(months = 12): Promise<MonthRevenue[]> {
  await requireUser();
  const current = today().slice(0, 7);
  const first = `${shiftMonth(current, -(months - 1))}-01`;
  return sql<MonthRevenue[]>`
    with months as (
      select to_char(m, 'YYYY-MM') as month
      from generate_series(${first}::date, ${`${current}-01`}::date, interval '1 month') m
    ),
    billed as (
      select to_char(i.issue_date, 'YYYY-MM') as month, sum(t.gross_cents) as cents
      from invoices i join invoice_totals t on t.invoice_id = i.id
      where i.status in ('issued', 'paid') and i.issue_date >= ${first} group by 1
    ),
    paid as (
      select to_char(i.paid_on, 'YYYY-MM') as month, sum(t.gross_cents) as cents
      from invoices i join invoice_totals t on t.invoice_id = i.id
      where i.status = 'paid' and i.paid_on >= ${first} group by 1
    )
    select m.month, coalesce(b.cents, 0)::int as invoiced_cents, coalesce(p.cents, 0)::int as collected_cents
    from months m left join billed b using (month) left join paid p using (month)
    order by m.month`;
}

export type RecurringPart = { kind: ServiceKind; cents: number };

/** Monthly recurring revenue split by type of service, in the service types' own order. */
export async function recurringByKind(): Promise<RecurringPart[]> {
  await requireUser();
  return sql<RecurringPart[]>`
    select s.kind, sum(monthly_cents(s.price_cents, s.billing_cycle))::int as cents
    from services s join clients c on c.id = s.client_id
    where s.status = 'active' and c.status <> 'former'
    group by s.kind having sum(monthly_cents(s.price_cents, s.billing_cycle)) > 0
    order by s.kind`;
}

export type Aging = { notDueCents: number; days30Cents: number; days60Cents: number; olderCents: number };

/** Outstanding invoices by how late they are. */
export async function receivablesAging(): Promise<Aging> {
  await requireUser();
  const now = today();
  const [aging] = await sql<Aging[]>`
    with unpaid as (
      select ${now}::date - i.due_date as late, t.gross_cents
      from invoices i join invoice_totals t on t.invoice_id = i.id where i.status = 'issued'
    )
    select coalesce(sum(gross_cents) filter (where late <= 0), 0)::int as not_due_cents,
           coalesce(sum(gross_cents) filter (where late between 1 and 30), 0)::int as days30_cents,
           coalesce(sum(gross_cents) filter (where late between 31 and 60), 0)::int as days60_cents,
           coalesce(sum(gross_cents) filter (where late > 60), 0)::int as older_cents
    from unpaid`;
  return aging;
}

export type TopClient = { id: string; name: string; mrrCents: number };

/** The clients that carry the most recurring revenue. */
export async function topClients(limit = 6): Promise<TopClient[]> {
  await requireUser();
  return sql<TopClient[]>`
    select c.id, c.name, sum(monthly_cents(s.price_cents, s.billing_cycle))::int as mrr_cents
    from clients c join services s on s.client_id = c.id
    where s.status = 'active' and c.status <> 'former'
    group by c.id having sum(monthly_cents(s.price_cents, s.billing_cycle)) > 0
    order by mrr_cents desc, c.name
    limit ${limit}`;
}
