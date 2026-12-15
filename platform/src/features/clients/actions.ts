"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { isMissingReference, sql } from "@/lib/db";
import { BILLING_CYCLE, CLIENT_STATUS, INVOICE_LANGUAGE, SERVICE_KIND, SERVICE_STATUS } from "@/lib/enums";
import {
  checkbox, enumOf, euroCents, id, optionalDay, optionalEmail, optionalId, optionalPhone, optionalText, text,
} from "@/lib/validation";

// Clients ---------------------------------------------------------------------

const ClientInput = z.object({
  id: optionalId,
  name: text(120),
  legalName: optionalText(200),
  industry: optionalText(80),
  status: enumOf(CLIENT_STATUS.values),
  email: optionalEmail,
  phone: optionalPhone,
  street: optionalText(200),
  postalCode: optionalText(20),
  city: optionalText(80),
  country: optionalText(80),
  taxId: optionalText(40),
  invoiceLanguage: enumOf(INVOICE_LANGUAGE.values),
  managerId: optionalId,
  clientSince: optionalDay,
  notes: optionalText(4000),
});

export const saveClient = formAction(ClientInput, async ({ id: clientId, ...client }, user) => {
  if (clientId) {
    const [row] = await sql`update clients set ${sql(client)} where id = ${clientId} returning id`;
    if (!row) return failure("This client no longer exists.");
    await logActivity({ actorId: user.id, clientId, entity: "client", entityId: clientId, action: "updated", summary: "Updated the client details" });
    return success("Client saved", { id: clientId });
  }
  const [row] = await sql<{ id: string }[]>`insert into clients ${sql(client)} returning id`;
  await logActivity({ actorId: user.id, clientId: row.id, entity: "client", entityId: row.id, action: "created", summary: `Added ${client.name} as a client` });
  return success(`${client.name} added`, { id: row.id });
});

export const deleteClient = command(id, async (clientId, user) => {
  let row: { name: string } | undefined;
  try {
    [row] = await sql<{ name: string }[]>`delete from clients where id = ${clientId} returning name`;
  } catch (error) {
    // Invoices must be kept, and they keep their client (ON DELETE RESTRICT).
    if (isMissingReference(error)) return failure("This client has invoices, which must be kept. Set the status to Former instead.");
    throw error;
  }
  if (!row) return failure("This client no longer exists.");
  await logActivity({ actorId: user.id, clientId: null, entity: "client", entityId: clientId, action: "deleted", summary: `Deleted ${row.name} and everything filed under it` });
  return success(`${row.name} deleted`);
}, { role: "admin" });

// Contacts --------------------------------------------------------------------

const ContactInput = z.object({
  id: optionalId,
  clientId: id,
  name: text(120),
  role: optionalText(80),
  email: optionalEmail,
  phone: optionalPhone,
  isPrimary: checkbox,
});

export const saveContact = formAction(ContactInput, async ({ id: contactId, clientId, ...contact }, user) => {
  await sql.begin(async (tx) => {
    // One primary contact per client: promoting someone demotes the previous one.
    if (contact.isPrimary) await tx`update contacts set is_primary = false where client_id = ${clientId} and is_primary`;
    if (contactId) await tx`update contacts set ${tx(contact)} where id = ${contactId} and client_id = ${clientId}`;
    else await tx`insert into contacts ${tx({ ...contact, clientId })}`;
    await logActivity({
      actorId: user.id, clientId, entity: "contact", entityId: contactId, action: contactId ? "updated" : "created",
      summary: `${contactId ? "Updated" : "Added"} contact ${contact.name}`,
    }, tx);
  });
  return success(contactId ? "Contact saved" : "Contact added");
});

export const deleteContact = command(id, async (contactId, user) => {
  const [row] = await sql<{ name: string; clientId: string }[]>`delete from contacts where id = ${contactId} returning name, client_id`;
  if (!row) return failure("This contact no longer exists.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "contact", entityId: contactId, action: "deleted", summary: `Removed contact ${row.name}` });
  return success("Contact removed");
});

// Notes -----------------------------------------------------------------------

const NoteInput = z.object({ clientId: id, body: text(5000) });

export const addNote = formAction(NoteInput, async ({ clientId, body }, user) => {
  await sql`insert into notes ${sql({ clientId, body, authorId: user.id })}`;
  return success();
});

export const deleteNote = command(id, async (noteId, user) => {
  const [row] = await sql`
    delete from notes where id = ${noteId} and (author_id = ${user.id} or ${user.role === "admin"}) returning id`;
  return row ? success("Note deleted") : failure("Only the author or an admin can delete this note.");
});

// Services --------------------------------------------------------------------

const ServiceInput = z.object({
  id: optionalId,
  clientId: id,
  kind: enumOf(SERVICE_KIND.values),
  name: text(120),
  priceCents: euroCents,
  billingCycle: enumOf(BILLING_CYCLE.values),
  status: enumOf(SERVICE_STATUS.values),
  startedOn: optionalDay,
  notes: optionalText(2000),
});

export const saveService = formAction(ServiceInput, async ({ id: serviceId, clientId, ...service }, user) => {
  if (serviceId) await sql`update services set ${sql(service)} where id = ${serviceId} and client_id = ${clientId}`;
  else await sql`insert into services ${sql({ ...service, clientId })}`;
  await logActivity({
    actorId: user.id, clientId, entity: "service", entityId: serviceId, action: serviceId ? "updated" : "created",
    summary: `${serviceId ? "Updated" : "Added"} service ${service.name}`,
  });
  return success(serviceId ? "Service saved" : "Service added");
});

export const deleteService = command(id, async (serviceId, user) => {
  const [row] = await sql<{ name: string; clientId: string }[]>`delete from services where id = ${serviceId} returning name, client_id`;
  if (!row) return failure("This service no longer exists.");
  await logActivity({ actorId: user.id, clientId: row.clientId, entity: "service", entityId: serviceId, action: "deleted", summary: `Removed service ${row.name}` });
  return success("Service removed");
});
