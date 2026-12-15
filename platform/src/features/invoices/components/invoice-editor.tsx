"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ListPlus, Plus, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { FieldRow, SelectField, SubmitButton, TextareaField, TextField } from "@/components/form/fields";
import { Form, useFormStatus } from "@/components/form/form";
import { BILLING_CYCLE, INVOICE_LANGUAGE, type InvoiceLanguage } from "@/lib/enums";
import { centsToInput, formatEuro } from "@/lib/money";
import { addDays } from "@/lib/time";
import { saveInvoice } from "../actions";
import { previewTotals } from "../lines";
import type { Invoice, InvoiceFormOptions } from "../queries";

type Line = { key: number; description: string; quantity: string; price: string };

let nextKey = 0;
const line = (description = "", quantity = "1", price = ""): Line => ({ key: nextKey++, description, quantity, price });

/** Create or edit a draft. Lines are free text; prices in EUR; totals preview as you type. */
export function InvoiceEditor({ invoice, clientId, options, today }: {
  invoice?: Invoice; clientId?: string; options: InvoiceFormOptions; today: string;
}) {
  const router = useRouter();
  const fixedClient = invoice?.clientId ?? clientId;
  const languageOf = (id: string) => options.clients.find((c) => c.value === id)?.language ?? "sq";

  const [client, setClient] = useState(fixedClient ?? "");
  const [language, setLanguage] = useState<InvoiceLanguage>(invoice?.language ?? languageOf(fixedClient ?? ""));
  const [vatRate, setVatRate] = useState(String(invoice?.vatRate ?? options.defaults.vatRate));
  const [lines, setLines] = useState<Line[]>(() =>
    invoice?.items.length
      ? invoice.items.map((item) => line(item.description, String(item.quantity), centsToInput(item.unitPriceCents)))
      : [line()],
  );

  const services = options.services.filter((s) => s.clientId === client);
  const totals = previewTotals(lines, vatRate);
  const update = (key: number, patch: Partial<Line>) => setLines((all) => all.map((l) => (l.key === key ? { ...l, ...patch } : l)));

  return (
    <Form action={saveInvoice} onSuccess={(result) => router.push(`/invoices/${result.id}`)} className="max-w-4xl gap-6">
      {invoice && <input type="hidden" name="id" value={invoice.id} />}
      <Card>
        <CardHeader>
          <CardTitle>Details</CardTitle>
          <CardDescription>Language decides the printed labels, dates and number format; you can also print in any other language.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <FieldRow>
            {fixedClient ? (
              <div className="grid content-start gap-1.5">
                <span className="text-sm leading-none font-medium">Client</span>
                <p className="flex h-8 items-center text-sm">{options.clients.find((c) => c.value === fixedClient)?.label ?? invoice?.clientName}</p>
                <input type="hidden" name="clientId" value={fixedClient} />
              </div>
            ) : (
              <SelectField name="clientId" label="Client" required options={options.clients} placeholder="Choose a client"
                value={client} onChange={(e) => { setClient(e.target.value); setLanguage(languageOf(e.target.value)); }} />
            )}
            <SelectField name="language" label="Language" options={INVOICE_LANGUAGE.entries}
              value={language} onChange={(e) => setLanguage(e.target.value as InvoiceLanguage)} />
          </FieldRow>
          <FieldRow>
            <TextField name="issueDate" label="Issue date" type="date" required defaultValue={invoice?.issueDate ?? today} />
            <TextField name="dueDate" label="Due date" type="date" required
              defaultValue={invoice?.dueDate ?? addDays(today, options.defaults.paymentTermsDays)} />
          </FieldRow>
          <FieldRow>
            <TextField name="periodStart" label="Service period from" type="date" defaultValue={invoice?.periodStart ?? ""} />
            <TextField name="periodEnd" label="Service period to" type="date" defaultValue={invoice?.periodEnd ?? ""} />
          </FieldRow>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lines</CardTitle>
          <CardDescription>Write descriptions in the invoice&apos;s language; they are printed as written.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3">
          <fieldset name="items" className="grid gap-2">
            <legend className="sr-only">Invoice lines</legend>
            <div className="hidden grid-cols-[1fr_5rem_8rem_7rem_2rem] gap-2 text-xs font-medium text-muted-foreground sm:grid">
              <span>Description</span><span>Qty</span><span>Unit price (EUR)</span><span className="text-right">Amount</span><span />
            </div>
            {lines.map((l, index) => (
              <LineRow key={l.key} line={l} index={index} onChange={(patch) => update(l.key, patch)}
                onRemove={lines.length > 1 ? () => setLines((all) => all.filter((x) => x.key !== l.key)) : undefined} />
            ))}
          </fieldset>
          <ErrorFor name="items" />
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setLines((all) => [...all, line()])}><Plus /> Add line</Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" size="sm" disabled={!services.length}><ListPlus /> Add from services</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="min-w-80">
                <DropdownMenuLabel>Active services</DropdownMenuLabel>
                {services.map((s) => (
                  <DropdownMenuItem key={s.name} onSelect={() => setLines((all) => [
                    ...all.filter((x) => x.description || x.price), line(s.name, "1", centsToInput(s.priceCents)),
                  ])}>
                    {s.name} <span className="ml-auto pl-4 text-muted-foreground">{formatEuro(s.priceCents)} {BILLING_CYCLE.label(s.billingCycle)}</span>
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <dl className="ml-auto grid w-full max-w-xs gap-1.5 border-t pt-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-mono tabular-nums">{formatEuro(totals.net)}</dd></div>
            <div className="flex items-center justify-between gap-2">
              <dt className="flex items-center gap-1.5 text-muted-foreground">
                VAT
                <Input name="vatRate" value={vatRate} onChange={(e) => setVatRate(e.target.value)} inputMode="decimal"
                  aria-label="VAT rate in percent" className="h-7 w-16 text-right" />%
              </dt>
              <dd className="font-mono tabular-nums">{formatEuro(totals.vat)}</dd>
            </div>
            <div className="flex justify-between border-t pt-1.5 font-semibold"><dt>Total</dt><dd className="font-mono tabular-nums">{formatEuro(totals.gross)}</dd></div>
            <ErrorFor name="vatRate" />
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Notes</CardTitle></CardHeader>
        <CardContent className="grid gap-4">
          <TextField name="vatNote" label="VAT note" defaultValue={invoice?.vatNote ?? ""}
            hint="Printed under the totals when you need to say why VAT is 0, e.g. a reverse-charge or export note." />
          <TextareaField name="notes" label="Message to the client" rows={3} defaultValue={invoice?.notes ?? ""}
            placeholder="Printed on the invoice above the payment details" />
        </CardContent>
      </Card>

      <div className="flex gap-2">
        <SubmitButton>{invoice ? "Save draft" : "Create draft"}</SubmitButton>
        <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
      </div>
    </Form>
  );
}

function LineRow({ line: l, index, onChange, onRemove }: {
  line: Line; index: number; onChange: (patch: Partial<Line>) => void; onRemove?: () => void;
}) {
  const amount = previewTotals([l], "0").net;
  return (
    <div className="grid grid-cols-[1fr_auto] gap-2 rounded-lg border p-2 sm:grid-cols-[1fr_5rem_8rem_7rem_2rem] sm:items-center sm:border-0 sm:p-0">
      <Input name="itemDescription" value={l.description} onChange={(e) => onChange({ description: e.target.value })}
        aria-label={`Line ${index + 1} description`} placeholder="Website care, December 2026" className="col-span-2 sm:col-span-1" />
      <Input name="itemQuantity" value={l.quantity} onChange={(e) => onChange({ quantity: e.target.value })}
        inputMode="decimal" aria-label={`Line ${index + 1} quantity`} className="text-right" />
      <Input name="itemPrice" value={l.price} onChange={(e) => onChange({ price: e.target.value })}
        inputMode="decimal" aria-label={`Line ${index + 1} unit price`} placeholder="0" className="text-right" />
      <span className="text-right font-mono text-sm tabular-nums">{formatEuro(amount)}</span>
      {onRemove ? (
        <Button type="button" variant="ghost" size="icon-sm" onClick={onRemove} aria-label={`Remove line ${index + 1}`}><X /></Button>
      ) : <span />}
    </div>
  );
}

/** Errors for inputs that are not wrapped in a <Field>. */
function ErrorFor({ name }: { name: string }) {
  const error = useFormStatus().errors[name];
  return error ? <p role="alert" className="text-sm text-destructive">{error}</p> : null;
}
