import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft } from "lucide-react";
import { cn } from "cn";
import { InvoiceDocument } from "@/features/invoices/components/invoice-document";
import { PrintButton } from "@/features/invoices/components/print-button";
import { INVOICE_TEXT } from "@/features/invoices/i18n";
import { getInvoice } from "@/features/invoices/queries";
import { INVOICE_LANGUAGE, type InvoiceLanguage } from "@/lib/enums";

type Props = PageProps<"/print/invoices/[id]">;

const languageFrom = (value: unknown, fallback: InvoiceLanguage) =>
  INVOICE_LANGUAGE.values.find((l) => l === value) ?? fallback;

/** The browser suggests the page title as the PDF's file name, so it names the document properly. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ id }, { lang }] = await Promise.all([params, searchParams]);
  const invoice = await getInvoice(id);
  const t = INVOICE_TEXT[languageFrom(lang, invoice.language)];
  return { title: { absolute: `${t.invoice} ${invoice.number ?? t.stamp.draft} - ${invoice.seller.legalName}` } };
}

/** A bare page for printing or saving as PDF: no app chrome, A4 margins, language switch on screen only. */
export default function PrintInvoicePage(props: Props) {
  return (
    <div className="min-h-screen bg-muted py-6 print:bg-white print:py-0">
      <Suspense>
        <PrintableInvoice params={props.params} searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}

async function PrintableInvoice({ params, searchParams }: Pick<Props, "params" | "searchParams">) {
  const [{ id }, { lang }] = await Promise.all([params, searchParams]);
  const invoice = await getInvoice(id);
  const language = languageFrom(lang, invoice.language);

  return (
    <>
      <nav className="mx-auto mb-4 flex max-w-[210mm] flex-wrap items-center gap-2 px-4 print:hidden">
        <Link href={`/invoices/${invoice.id}`} className="mr-auto inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
          <ChevronLeft className="size-4" /> Back
        </Link>
        {INVOICE_LANGUAGE.entries.map(({ value, label }) => (
          <Link key={value} href={`/print/invoices/${invoice.id}?lang=${value}`} replace aria-current={value === language ? "page" : undefined}
            className={cn("rounded-lg px-2.5 py-1.5 text-sm", value === language ? "bg-card font-medium shadow-sm ring-1 ring-foreground/10" : "text-muted-foreground hover:text-foreground")}>
            {label}
          </Link>
        ))}
        <PrintButton label={invoice.status === "draft" ? "Print draft" : "Print / Save as PDF"} />
      </nav>
      <InvoiceDocument invoice={invoice} language={language} />
    </>
  );
}
