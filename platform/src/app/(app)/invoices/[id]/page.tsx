import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, Printer } from "lucide-react";
import { CardsSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { InvoiceActions } from "@/features/invoices/components/invoice-actions";
import { InvoiceDocument } from "@/features/invoices/components/invoice-document";
import { InvoiceEditor } from "@/features/invoices/components/invoice-editor";
import { InvoiceStatusBadge } from "@/features/invoices/components/invoice-table";
import { getInvoice, invoiceFormOptions } from "@/features/invoices/queries";
import { INVOICE_LANGUAGE } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { today } from "@/lib/time";

export async function generateMetadata({ params }: PageProps<"/invoices/[id]">): Promise<Metadata> {
  const invoice = await getInvoice((await params).id);
  return { title: invoice.number ? `Invoice ${invoice.number}` : "Draft invoice" };
}

export default function InvoicePage(props: PageProps<"/invoices/[id]">) {
  return (
    <>
      <Link href="/invoices" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" /> Invoices
      </Link>
      <Suspense fallback={<CardsSkeleton count={2} className="h-96 md:col-span-2 xl:col-span-3" />}>
        <InvoiceDetail params={props.params} />
      </Suspense>
    </>
  );
}

async function InvoiceDetail({ params }: { params: PageProps<"/invoices/[id]">["params"] }) {
  const invoice = await getInvoice((await params).id);
  const now = today();
  const draft = invoice.status === "draft";

  return (
    <div className="grid gap-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{invoice.number ? `Invoice ${invoice.number}` : "Draft invoice"}</h1>
            <InvoiceStatusBadge status={invoice.status} dueDate={invoice.dueDate} />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            <Link href={`/clients/${invoice.clientId}/invoices`} className="hover:underline">{invoice.clientName}</Link>
            {" · "}{formatEuro(invoice.grossCents)}
            {invoice.status === "paid" && invoice.paidOn && ` · paid on ${invoice.paidOn}`}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <InvoiceActions invoice={invoice} today={now} />
        </div>
      </header>

      <section aria-label="Print or save as PDF" className="flex flex-wrap items-center gap-2 rounded-lg bg-card px-3 py-2 text-sm ring-1 ring-foreground/10">
        <Printer className="size-4 text-muted-foreground" />
        <span className="mr-1 text-muted-foreground">{draft ? "Preview" : "Print or save as PDF"}:</span>
        {INVOICE_LANGUAGE.entries.map(({ value, label }) => (
          <Button key={value} variant={value === invoice.language ? "secondary" : "ghost"} size="sm" asChild>
            <Link href={`/print/invoices/${invoice.id}?lang=${value}`} target="_blank" prefetch={false}>{label}</Link>
          </Button>
        ))}
      </section>

      {draft ? (
        <InvoiceEditor invoice={invoice} options={await invoiceFormOptions()} today={now} />
      ) : (
        <div className="overflow-x-auto rounded-xl bg-muted/60 p-4 sm:p-8">
          <InvoiceDocument invoice={invoice} language={invoice.language} />
        </div>
      )}
    </div>
  );
}
