"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { sql } from "@/lib/db";
import { INVOICE_LANGUAGE } from "@/lib/enums";
import { parseEuro } from "@/lib/money";
import { addDays, today } from "@/lib/time";
import {
  day, enumOf, id, many, optionalDay, optionalEmail, optionalId, optionalPhone, optionalText, percent, text,
} from "@/lib/validation";
import { parseQuantity } from "./lines";
import { buyerOf, sellerOf } from "./parties";

// Business details ---------------------------------------------------------------

const BusinessInput = z.object({
  legalName: text(200),
  street: optionalText(200),
  postalCode: optionalText(20),
  city: optionalText(80),
  country: optionalText(80),
  businessNumber: optionalText(40),
  fiscalNumber: optionalText(40),
  vatNumber: optionalText(40),
  email: optionalEmail,
  phone: optionalPhone,
  website: optionalText(200),
  bankName: optionalText(120),
  iban: optionalText(50)
    .transform((iban) => iban?.replace(/\s+/g, "").toUpperCase() ?? null)
    .refine((iban) => !iban || /^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(iban), "Enter a valid IBAN"),
  swift: optionalText(20)
    .transform((swift) => swift?.replace(/\s+/g, "").toUpperCase() ?? null)
    .refine((swift) => !swift || /^[A-Z0-9]{8}([A-Z0-9]{3})?$/.test(swift), "Enter a valid SWIFT/BIC code"),
  defaultVatRate: percent,
  paymentTermsDays: z.coerce.number("Enter a number of days").int("Whole days only").min(0).max(365),
});

export const saveBusinessProfile = formAction(BusinessInput, async (profile, user) => {
  await sql`update business_profile set ${sql(profile)}`;
  await logActivity({ actorId: user.id, clientId: null, entity: "business", entityId: null, action: "updated", summary: "Updated the business details for invoices" });
  return success("Business details saved");
}, { role: "admin" });

// Drafts -------------------------------------------------------------------------

/** The form sends the lines as three parallel lists; they become one list of checked lines here. */
const InvoiceInput = z
  .object({
    id: optionalId,
    clientId: id,
    language: enumOf(INVOICE_LANGUAGE.values),
    issueDate: day,
    dueDate: day,
    periodStart: optionalDay,
    periodEnd: optionalDay,
    vatRate: percent,
    vatNote: optionalText(300),
    notes: optionalText(2000),
    itemDescription: many(z.string()),
    itemQuantity: many(z.string()),
    itemPrice: many(z.string()),
  })
  .transform(({ itemDescription, itemQuantity, itemPrice, ...invoice }, ctx) => {
    const problem = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    const items = itemDescription.map((description, i) => ({
      description: description.trim(),
      quantity: parseQuantity(itemQuantity[i]),
      unitPriceCents: parseEuro(itemPrice[i] ?? ""),
    }));
    if (items.length === 0) problem("items", "Add at least one line");
    items.forEach((item, i) => {
      if (!item.description) problem("items", `Line ${i + 1}: describe the work`);
      else if (item.description.length > 500) problem("items", `Line ${i + 1}: use at most 500 characters`);
      if (item.quantity === null) problem("items", `Line ${i + 1}: enter a quantity above 0`);
      if (item.unitPriceCents === null) problem("items", `Line ${i + 1}: enter a price like 450 or 1.200,50`);
    });
    if (invoice.dueDate < invoice.issueDate) problem("dueDate", "The due date cannot be before the issue date");
    if (invoice.periodStart && invoice.periodEnd && invoice.periodEnd < invoice.periodStart) {
      problem("periodEnd", "The period cannot end before it starts");
    }
    return { ...invoice, items: items as { description: string; quantity: number; unitPriceCents: number }[] };
  });

export const saveInvoice = formAction(InvoiceInput, async ({ id: invoiceId, items, ...invoice }, user) => {
  const savedId = await sql.begin(async (tx) => {
    const [row] = invoiceId
      ? await tx<{ id: string }[]>`update invoices set ${tx(invoice)} where id = ${invoiceId} and status = 'draft' returning id`
      : await tx<{ id: string }[]>`insert into invoices ${tx({ ...invoice, createdBy: user.id })} returning id`;
    if (!row) return null;
    await tx`delete from invoice_items where invoice_id = ${row.id}`;
    await tx`insert into invoice_items ${tx(items.map((item, position) => ({ ...item, position, invoiceId: row.id })))}`;
    if (!invoiceId) {
      await logActivity({ actorId: user.id, clientId: invoice.clientId, entity: "invoice", entityId: row.id, action: "created", summary: "Started a draft invoice" }, tx);
    }
    return row.id;
  });
  if (!savedId) return failure("Only drafts can be edited. Duplicate the invoice to change it.");
  return success("Draft saved", { id: savedId });
});

export const deleteInvoice = command(id, async (invoiceId) => {
  const [row] = await sql`delete from invoices where id = ${invoiceId} and status = 'draft' returning id`;
  return row ? success("Draft deleted") : failure("Only drafts can be deleted; cancel an issued invoice instead.");
});

/** A new draft with the same client, lines and terms, dated today: the quickest way to bill a retainer again. */
export const duplicateInvoice = command(id, async (invoiceId, user) => {
  const newId = await sql.begin(async (tx) => {
    const [terms] = await tx<{ paymentTermsDays: number }[]>`select payment_terms_days from business_profile`;
    const issueDate = today();
    const [copy] = await tx<{ id: string; clientId: string }[]>`
      insert into invoices (client_id, language, issue_date, due_date, vat_rate, vat_note, notes, created_by)
      select client_id, language, ${issueDate}, ${addDays(issueDate, terms.paymentTermsDays)}, vat_rate, vat_note, notes, ${user.id}
      from invoices where id = ${invoiceId}
      returning id, client_id`;
    if (!copy) return null;
    await tx`
      insert into invoice_items (invoice_id, position, description, quantity, unit_price_cents)
      select ${copy.id}, position, description, quantity, unit_price_cents from invoice_items where invoice_id = ${invoiceId}`;
    await logActivity({ actorId: user.id, clientId: copy.clientId, entity: "invoice", entityId: copy.id, action: "created", summary: "Started a draft invoice from an earlier one" }, tx);
    return copy.id;
  });
  return newId ? success("Copied to a new draft", { id: newId }) : failure("This invoice no longer exists.");
});

// Issued invoices -----------------------------------------------------------------

/**
 * Gives the draft the next number of its issue year and freezes both parties on it, in one transaction,
 * so numbers never skip or repeat.
 */
export const issueInvoice = command(id, async (invoiceId, user) =>
  sql.begin(async (tx) => {
    const [draft] = await tx<{ clientId: string; issueDate: string; lines: number }[]>`
      select i.client_id, i.issue_date, (select count(*) from invoice_items where invoice_id = i.id)::int as lines
      from invoices i where i.id = ${invoiceId} and i.status = 'draft' for update`;
    if (!draft) return failure("Only drafts can be issued.");
    if (draft.lines === 0) return failure("Add at least one line before issuing.");

    const year = Number(draft.issueDate.slice(0, 4));
    const [counter] = await tx<{ lastNumber: number }[]>`
      insert into invoice_counters (year, last_number) values (${year}, 1)
      on conflict (year) do update set last_number = invoice_counters.last_number + 1
      returning last_number`;
    const number = `${year}-${String(counter.lastNumber).padStart(4, "0")}`;
    const [seller, buyer] = await Promise.all([sellerOf(tx), buyerOf(draft.clientId, tx)]);

    await tx`
      update invoices set status = 'issued', number = ${number}, seller = ${tx.json(seller)}, buyer = ${tx.json(buyer)},
                          issued_at = now()
      where id = ${invoiceId}`;
    await logActivity({ actorId: user.id, clientId: draft.clientId, entity: "invoice", entityId: invoiceId, action: "issued", summary: `Issued invoice ${number}` }, tx);
    return success(`Invoice ${number} issued`);
  }),
);

const PaidInput = z.object({ id, paidOn: day });

export const markPaid = command(PaidInput, async ({ id: invoiceId, paidOn }, user) => {
  const [row] = await sql<{ number: string; clientId: string }[]>`
    update invoices set status = 'paid', paid_on = ${paidOn}
    where id = ${invoiceId} and status = 'issued' returning number, client_id`;
  if (!row) return failure("Only outstanding invoices can be marked as paid.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "invoice", entityId: invoiceId, action: "paid", summary: `Marked invoice ${row.number} as paid` });
  return success(`Invoice ${row.number} marked as paid`);
});

export const markUnpaid = command(id, async (invoiceId, user) => {
  const [row] = await sql<{ number: string; clientId: string }[]>`
    update invoices set status = 'issued', paid_on = null
    where id = ${invoiceId} and status = 'paid' returning number, client_id`;
  if (!row) return failure("This invoice is not marked as paid.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "invoice", entityId: invoiceId, action: "updated", summary: `Marked invoice ${row.number} as unpaid again` });
  return success(`Invoice ${row.number} is outstanding again`);
});

/** Cancelled invoices keep their number and stay on record; nothing is deleted. */
export const cancelInvoice = command(id, async (invoiceId, user) => {
  const [row] = await sql<{ number: string; clientId: string }[]>`
    update invoices set status = 'cancelled', cancelled_at = now()
    where id = ${invoiceId} and status = 'issued' returning number, client_id`;
  if (!row) return failure("Only outstanding invoices can be cancelled.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "invoice", entityId: invoiceId, action: "cancelled", summary: `Cancelled invoice ${row.number}` });
  return success(`Invoice ${row.number} cancelled`);
});
