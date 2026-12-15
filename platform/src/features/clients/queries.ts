import "server-only";
import { cache } from "react";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { contains, sql } from "@/lib/db";
import type { BillingCycle, ClientStatus, InvoiceLanguage, ServiceKind, ServiceStatus } from "@/lib/enums";

export type ClientListItem = {
  id: string; name: string; industry: string | null; status: ClientStatus; city: string | null; country: string | null;
  managerName: string | null; mrrCents: number; websites: number; socialAccounts: number; openTasks: number;
};

export async function listClients({ query, status }: { query?: string; status?: ClientStatus }) {
  await requireUser();
  const pattern = query ? contains(query) : null;
  return sql<ClientListItem[]>`
    select c.id, c.name, c.industry, c.status, c.city, c.country, m.name as manager_name,
           coalesce((select sum(monthly_cents(s.price_cents, s.billing_cycle)) from services s
                     where s.client_id = c.id and s.status = 'active'), 0)::int as mrr_cents,
           (select count(*) from websites w where w.client_id = c.id and w.status <> 'archived')::int as websites,
           (select count(*) from social_accounts a where a.client_id = c.id and a.is_managed)::int as social_accounts,
           (select count(*) from tasks t where t.client_id = c.id and t.status <> 'done')::int as open_tasks
    from clients c
    left join users m on m.id = c.manager_id
    where true
      ${status ? sql`and c.status = ${status}` : sql``}
      ${pattern ? sql`and (c.name ilike ${pattern} or c.legal_name ilike ${pattern} or c.industry ilike ${pattern}
                          or c.city ilike ${pattern} or c.email ilike ${pattern})` : sql``}
    order by c.status = 'former', lower(c.name)`;
}

export async function clientStatusCounts() {
  await requireUser();
  const rows = await sql<{ status: ClientStatus; count: number }[]>`select status, count(*)::int as count from clients group by status`;
  return Object.fromEntries(rows.map((r) => [r.status, r.count])) as Partial<Record<ClientStatus, number>>;
}

/** Clients you can still do work for, for "client" pickers. */
export async function clientOptions() {
  await requireUser();
  return sql<{ value: string; label: string }[]>`
    select id as value, name as label from clients where status <> 'former' order by lower(name)`;
}

export type Client = {
  id: string; name: string; legalName: string | null; industry: string | null; status: ClientStatus;
  email: string | null; phone: string | null; street: string | null; postalCode: string | null; city: string | null;
  country: string | null; taxId: string | null; invoiceLanguage: InvoiceLanguage;
  managerId: string | null; managerName: string | null; clientSince: string | null; notes: string | null;
  mrrCents: number; createdAt: Date;
};

/** One client, or the 404 page when the id is malformed or unknown. Read once per request. */
export const getClient = cache(async (id: string): Promise<Client> => {
  await requireUser();
  if (!z.uuid().safeParse(id).success) notFound();
  const [client] = await sql<Client[]>`
    select c.id, c.name, c.legal_name, c.industry, c.status, c.email::text, c.phone, c.street, c.postal_code, c.city,
           c.country, c.tax_id, c.invoice_language,
           c.manager_id, m.name as manager_name, c.client_since, c.notes, c.created_at,
           coalesce((select sum(monthly_cents(s.price_cents, s.billing_cycle)) from services s
                     where s.client_id = c.id and s.status = 'active'), 0)::int as mrr_cents
    from clients c
    left join users m on m.id = c.manager_id
    where c.id = ${id}`;
  if (!client) notFound();
  return client;
});

export type Contact = { id: string; name: string; role: string | null; email: string | null; phone: string | null; isPrimary: boolean };

export async function listContacts(clientId: string) {
  await requireUser();
  return sql<Contact[]>`
    select id, name, role, email::text, phone, is_primary from contacts
    where client_id = ${clientId} order by is_primary desc, lower(name)`;
}

export type Service = {
  id: string; kind: ServiceKind; name: string; priceCents: number; billingCycle: BillingCycle;
  status: ServiceStatus; startedOn: string | null; notes: string | null;
};

export async function listServices(clientId: string) {
  await requireUser();
  return sql<Service[]>`
    select id, kind, name, price_cents, billing_cycle, status, started_on, notes from services
    where client_id = ${clientId} order by status, monthly_cents(price_cents, billing_cycle) desc, name`;
}

export type Note = { id: string; body: string; createdAt: Date; authorId: string | null; authorName: string | null };

export async function listNotes(clientId: string) {
  await requireUser();
  return sql<Note[]>`
    select n.id, n.body, n.created_at, n.author_id, u.name as author_name
    from notes n left join users u on u.id = n.author_id
    where n.client_id = ${clientId}
    order by n.created_at desc
    limit 50`;
}
