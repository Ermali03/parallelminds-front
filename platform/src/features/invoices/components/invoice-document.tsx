import { cn } from "cn";
import { Mark } from "@/components/brand/logo";
import type { InvoiceLanguage } from "@/lib/enums";
import { INVOICE_TEXT, invoiceFormat } from "../i18n";
import type { Buyer, Seller } from "../parties";
import type { Invoice } from "../queries";

/** The invoice as the client receives it: an A4 page, on screen and in print, in any of our languages. */
export function InvoiceDocument({ invoice, language, className }: { invoice: Invoice; language: InvoiceLanguage; className?: string }) {
  const t = INVOICE_TEXT[language];
  const f = invoiceFormat(language);
  const { seller, buyer } = invoice;
  const stamp = invoice.status === "issued" ? null : t.stamp[invoice.status];

  return (
    <article
      lang={language}
      className={cn(
        "relative mx-auto flex min-h-[297mm] w-full max-w-[210mm] flex-col bg-white p-[14mm] text-[10pt] leading-snug text-neutral-900 shadow-sm ring-1 ring-black/5",
        "print:max-w-none print:shadow-none print:ring-0",
        className,
      )}
    >
      {stamp && (
        <span aria-hidden className={cn(
          "pointer-events-none absolute top-[70mm] right-[18mm] rotate-[-14deg] rounded-md border-[3px] px-4 py-1 text-[20pt] font-bold tracking-widest uppercase opacity-70",
          invoice.status === "paid" ? "border-emerald-600 text-emerald-600" : "border-neutral-400 text-neutral-400",
        )}>
          {stamp}
        </span>
      )}

      <header className="flex items-start justify-between gap-8">
        <div className="flex items-center gap-3 text-neutral-900">
          <Mark className="size-10" />
          <span className="text-[14pt] font-semibold tracking-tight">{seller.legalName}</span>
        </div>
        <div className="text-right">
          <h1 className="text-[22pt] font-semibold tracking-tight uppercase">{t.invoice}</h1>
          <p className="font-mono text-[11pt]">{invoice.number ?? "—"}</p>
        </div>
      </header>

      <section className="mt-[10mm] grid grid-cols-2 gap-8">
        <div>
          <Address lines={sellerLines(seller)} className="text-neutral-600" />
          <Ids className="mt-2 text-neutral-600" rows={[
            [t.businessNumber, seller.businessNumber], [t.fiscalNumber, seller.fiscalNumber], [t.vatNumber, seller.vatNumber],
          ]} />
        </div>
        <dl className="grid grid-cols-[auto_1fr] content-start gap-x-4 gap-y-1 justify-self-end text-right">
          <Meta label={t.number} value={invoice.number ?? "—"} mono />
          <Meta label={t.issueDate} value={f.day(invoice.issueDate)} />
          <Meta label={t.dueDate} value={f.day(invoice.dueDate)} />
          {invoice.periodStart && (
            <Meta label={t.servicePeriod}
              value={invoice.periodEnd ? `${f.day(invoice.periodStart)} – ${f.day(invoice.periodEnd)}` : f.day(invoice.periodStart)} />
          )}
        </dl>
      </section>

      <section className="mt-[8mm]">
        <h2 className="text-[8pt] font-semibold tracking-[0.12em] text-[var(--brand-ink)] uppercase">{t.billTo}</h2>
        <p className="mt-1 text-[11pt] font-semibold">{buyer.name}</p>
        <Address lines={buyerLines(buyer)} />
        <Ids className="mt-1" rows={[[t.clientTaxId, buyer.taxId]]} />
      </section>

      <table className="mt-[8mm] w-full border-collapse">
        <thead>
          <tr className="border-b-2 border-neutral-900 text-left text-[8pt] tracking-[0.08em] uppercase">
            <th className="py-2 pr-4 font-semibold">{t.description}</th>
            <th className="w-[18mm] py-2 text-right font-semibold">{t.quantity}</th>
            <th className="w-[30mm] py-2 text-right font-semibold">{t.unitPrice}</th>
            <th className="w-[30mm] py-2 text-right font-semibold">{t.amount}</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item) => (
            <tr key={item.id} className="border-b border-neutral-200 align-top">
              <td className="py-2.5 pr-4 whitespace-pre-line">{item.description}</td>
              <td className="py-2.5 text-right tabular-nums">{f.number(item.quantity)}</td>
              <td className="py-2.5 text-right tabular-nums">{f.money(item.unitPriceCents)}</td>
              <td className="py-2.5 text-right tabular-nums">{f.money(item.amountCents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="mt-4 ml-auto grid w-[80mm] grid-cols-[1fr_auto] gap-y-1.5">
        <dt className="text-neutral-600">{t.subtotal}</dt><dd className="text-right tabular-nums">{f.money(invoice.netCents)}</dd>
        <dt className="text-neutral-600">{t.vat(f.number(invoice.vatRate))}</dt><dd className="text-right tabular-nums">{f.money(invoice.vatCents)}</dd>
        <dt className="border-t-2 border-neutral-900 pt-2 text-[12pt] font-semibold">{t.total}</dt>
        <dd className="border-t-2 border-neutral-900 pt-2 text-right text-[12pt] font-semibold tabular-nums">{f.money(invoice.grossCents)}</dd>
      </dl>
      {invoice.vatNote && <p className="mt-2 ml-auto w-[80mm] text-right text-[8.5pt] text-neutral-600">{invoice.vatNote}</p>}

      {invoice.notes && <p className="mt-[8mm] whitespace-pre-line">{invoice.notes}</p>}

      <section className="mt-[8mm] rounded-md bg-neutral-50 p-4 ring-1 ring-neutral-200">
        <h2 className="text-[8pt] font-semibold tracking-[0.12em] text-[var(--brand-ink)] uppercase">{t.paymentDetails}</h2>
        <dl className="mt-2 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1">
          {seller.bankName && <><dt className="text-neutral-600">{t.bank}</dt><dd>{seller.bankName}</dd></>}
          {seller.iban && <><dt className="text-neutral-600">IBAN</dt><dd className="font-mono">{formatIban(seller.iban)}</dd></>}
          {seller.swift && <><dt className="text-neutral-600">SWIFT/BIC</dt><dd className="font-mono">{seller.swift}</dd></>}
        </dl>
        <p className="mt-2">{t.payBy(f.day(invoice.dueDate))} {t.reference}</p>
      </section>

      <footer className="mt-auto pt-[10mm]">
        <p className="font-medium">{t.thanks}</p>
        <p className="mt-2 border-t border-neutral-200 pt-2 text-[8pt] text-neutral-500">
          {[seller.legalName, seller.email, seller.phone, seller.website].filter(Boolean).join("  ·  ")}
        </p>
      </footer>
    </article>
  );
}

function Address({ lines, className }: { lines: string[]; className?: string }) {
  return <address className={cn("not-italic", className)}>{lines.map((l) => <span key={l} className="block">{l}</span>)}</address>;
}

function Ids({ rows, className }: { rows: [string, string | null][]; className?: string }) {
  const present = rows.filter(([, value]) => value);
  if (!present.length) return null;
  return (
    <p className={cn("text-[8.5pt]", className)}>
      {present.map(([label, value]) => <span key={label} className="block">{label}: {value}</span>)}
    </p>
  );
}

function Meta({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <>
      <dt className="text-neutral-600">{label}</dt>
      <dd className={cn("font-medium whitespace-nowrap", mono && "font-mono")}>{value}</dd>
    </>
  );
}

const cityLine = (p: { postalCode: string | null; city: string | null }) => [p.postalCode, p.city].filter(Boolean).join(" ");
const sellerLines = (s: Seller) => [s.street, cityLine(s), s.country].filter((l): l is string => Boolean(l));
const buyerLines = (b: Buyer) => [b.street, cityLine(b), b.country, b.email].filter((l): l is string => Boolean(l));

/** IBANs are read in groups of four. */
const formatIban = (iban: string) => iban.replace(/(.{4})/g, "$1 ").trim();
