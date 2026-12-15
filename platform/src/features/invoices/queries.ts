import "server-only";
import { cache } from "react";
import { notFound } from "next/navigation";
import { z } from "zod";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { BillingCycle, InvoiceLanguage, InvoiceStatus } from "@/lib/enums";
import { today } from "@/lib/time";
import { buyerOf, sellerOf, type Buyer, type Seller } from "./parties";

export type BusinessProfile = Seller & { defaultVatRate: number; paymentTermsDays: number };

export async function getBusinessProfile(): Promise<BusinessProfile> {
  await requireUser();
  const [profile] = await sql<BusinessProfile[]>`
    select legal_name, street, postal_code, city, country, business_number, fiscal_number, vat_number,
           email, phone, website, bank_name, iban, swift,
           default_vat_rate::float8 as default_vat_rate, payment_terms_days
    from business_profile`;
  return profile;
}

/** "overdue" is not a stored status: an issued invoice whose due date has passed. */
export type InvoiceFilter = InvoiceStatus | "overdue";

export type InvoiceListItem = {
  id: string; number: string | null; status: InvoiceStatus; language: InvoiceLanguage;
  clientId: string; clientName: string; issueDate: string; dueDate: string; paidOn: string | null; grossCents: number;
};

export async function listInvoices({ filter, clientId }: { filter?: InvoiceFilter; clientId?: string } = {}) {
  await requireUser();
  const now = today();
  return sql<InvoiceListItem[]>`
    select i.id, i.number, i.status, i.language, i.client_id, c.name as client_name,
           i.issue_date, i.due_date, i.paid_on, t.gross_cents
    from invoices i
    join clients c on c.id = i.client_id
    join invoice_totals t on t.invoice_id = i.id
    where true
      ${filter === "overdue" ? sql`and i.status = 'issued' and i.due_date < ${now}` : filter ? sql`and i.status = ${filter}` : sql``}
      ${clientId ? sql`and i.client_id = ${clientId}` : sql``}
    order by i.status = 'draft' desc, i.issue_date desc, i.number desc nulls first`;
}

export type InvoiceSummary = {
  outstandingCents: number; outstandingCount: number; overdueCents: number; overdueCount: number;
  paidThisYearCents: number; drafts: number;
};

export async function invoiceSummary(): Promise<InvoiceSummary> {
  await requireUser();
  const now = today();
  const [summary] = await sql<InvoiceSummary[]>`
    select coalesce(sum(t.gross_cents) filter (where i.status = 'issued'), 0)::int as outstanding_cents,
           count(*) filter (where i.status = 'issued')::int as outstanding_count,
           coalesce(sum(t.gross_cents) filter (where i.status = 'issued' and i.due_date < ${now}), 0)::int as overdue_cents,
           count(*) filter (where i.status = 'issued' and i.due_date < ${now})::int as overdue_count,
           coalesce(sum(t.gross_cents) filter (where i.status = 'paid' and i.paid_on >= ${`${now.slice(0, 4)}-01-01`}), 0)::int
             as paid_this_year_cents,
           count(*) filter (where i.status = 'draft')::int as drafts
    from invoices i join invoice_totals t on t.invoice_id = i.id`;
  return summary;
}

export type InvoiceItem = { id: string; description: string; quantity: number; unitPriceCents: number; amountCents: number };

export type Invoice = InvoiceListItem & {
  periodStart: string | null; periodEnd: string | null; vatRate: number; vatNote: string | null; notes: string | null;
  netCents: number; vatCents: number; issuedAt: Date | null; cancelledAt: Date | null;
  seller: Seller; buyer: Buyer; items: InvoiceItem[];
};

/** One invoice with its lines and both parties (live for drafts, as frozen for issued ones), or the 404 page. */
export const getInvoice = cache(async (id: string): Promise<Invoice> => {
  await requireUser();
  if (!z.uuid().safeParse(id).success) notFound();
  const [invoice] = await sql<(Omit<Invoice, "items" | "seller" | "buyer"> & { seller: Seller | null; buyer: Buyer | null })[]>`
    select i.id, i.number, i.status, i.language, i.client_id, c.name as client_name, i.issue_date, i.due_date, i.paid_on,
           i.period_start, i.period_end, i.vat_rate::float8 as vat_rate, i.vat_note, i.notes, i.issued_at, i.cancelled_at,
           i.seller, i.buyer, t.net_cents, t.vat_cents, t.gross_cents
    from invoices i
    join clients c on c.id = i.client_id
    join invoice_totals t on t.invoice_id = i.id
    where i.id = ${id}`;
  if (!invoice) notFound();
  const [items, seller, buyer] = await Promise.all([
    sql<InvoiceItem[]>`
      select id, description, quantity::float8 as quantity, unit_price_cents, line_cents(quantity, unit_price_cents) as amount_cents
      from invoice_items where invoice_id = ${id} order by position`,
    invoice.seller ?? sellerOf(),
    invoice.buyer ?? buyerOf(invoice.clientId),
  ]);
  return { ...invoice, seller, buyer, items };
});

export type InvoiceFormOptions = {
  clients: { value: string; label: string; language: InvoiceLanguage }[];
  services: { clientId: string; name: string; priceCents: number; billingCycle: BillingCycle }[];
  defaults: { vatRate: number; paymentTermsDays: number };
};

/** Clients to bill (with their invoice language), their active services to copy as lines, and the defaults. */
export async function invoiceFormOptions(): Promise<InvoiceFormOptions> {
  await requireUser();
  const [clients, services, [defaults]] = await Promise.all([
    sql<InvoiceFormOptions["clients"]>`
      select id as value, name as label, invoice_language as language from clients
      where status <> 'former' order by lower(name)`,
    sql<InvoiceFormOptions["services"]>`
      select client_id, name, price_cents, billing_cycle from services where status = 'active' order by name`,
    sql<InvoiceFormOptions["defaults"][]>`
      select default_vat_rate::float8 as vat_rate, payment_terms_days from business_profile`,
  ]);
  return { clients, services, defaults };
}
