import Link from "next/link";
import { Suspense } from "react";
import { Landmark, Plus, Receipt, TriangleAlert } from "lucide-react";
import { cn } from "cn";
import { EmptyState } from "@/components/empty-state";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { InvoiceTable } from "@/features/invoices/components/invoice-table";
import { getBusinessProfile, invoiceSummary, listInvoices, type InvoiceFilter } from "@/features/invoices/queries";
import { formatEuro } from "@/lib/money";

export const metadata = { title: "Invoices" };

const FILTERS: { value?: InvoiceFilter; label: string }[] = [
  { label: "All" },
  { value: "draft", label: "Drafts" },
  { value: "issued", label: "Outstanding" },
  { value: "overdue", label: "Overdue" },
  { value: "paid", label: "Paid" },
  { value: "cancelled", label: "Cancelled" },
];

export default function InvoicesPage(props: PageProps<"/invoices">) {
  return (
    <>
      <PageHeader
        title="Invoices"
        description="Numbered invoices in Albanian, German or English, ready to print or save as PDF."
        actions={<>
          <Button variant="outline" asChild><Link href="/invoices/business"><Landmark /> Business details</Link></Button>
          <Button asChild><Link href="/invoices/new"><Plus /> New invoice</Link></Button>
        </>}
      />
      <Suspense fallback={<TableSkeleton />}>
        <InvoiceOverview searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function InvoiceOverview({ searchParams }: { searchParams: PageProps<"/invoices">["searchParams"] }) {
  const params = await searchParams;
  const filter = FILTERS.find((f) => f.value && f.value === params.status)?.value;
  const [invoices, summary, profile] = await Promise.all([listInvoices({ filter }), invoiceSummary(), getBusinessProfile()]);

  return (
    <div className="grid gap-5">
      {!profile.iban && (
        <Link href="/invoices/business" className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900">
          <TriangleAlert className="size-4" /> Add your bank account under Business details so invoices tell clients where to pay.
        </Link>
      )}

      <section aria-label="Totals" className="grid gap-4 sm:grid-cols-3">
        <Figure label="Outstanding" value={formatEuro(summary.outstandingCents)} hint={`${summary.outstandingCount} invoice${summary.outstandingCount === 1 ? "" : "s"}`} />
        <Figure label="Overdue" value={formatEuro(summary.overdueCents)} hint={`${summary.overdueCount} past their due date`} warn={summary.overdueCount > 0} />
        <Figure label="Paid this year" value={formatEuro(summary.paidThisYearCents)} hint={`${summary.drafts} draft${summary.drafts === 1 ? "" : "s"} waiting`} />
      </section>

      <nav aria-label="Filter by status" className="flex flex-wrap gap-1 text-sm">
        {FILTERS.map((f) => (
          <Link key={f.label} href={f.value ? `/invoices?status=${f.value}` : "/invoices"} aria-current={filter === f.value ? "page" : undefined}
            className={cn("rounded-lg px-2.5 py-1.5", filter === f.value ? "bg-card font-medium shadow-sm ring-1 ring-foreground/10" : "text-muted-foreground hover:text-foreground")}>
            {f.label}
          </Link>
        ))}
      </nav>

      {invoices.length === 0 ? (
        <EmptyState icon={Receipt} title={filter ? "No invoices here" : "No invoices yet"}
          action={!filter && <Button asChild><Link href="/invoices/new"><Plus /> Create your first invoice</Link></Button>}>
          {filter ? "Try another filter." : "Start a draft, add lines or copy them from a client's services, then issue it."}
        </EmptyState>
      ) : (
        <InvoiceTable invoices={invoices} />
      )}
    </div>
  );
}

function Figure({ label, value, hint, warn }: { label: string; value: string; hint: string; warn?: boolean }) {
  return (
    <div className="rounded-xl bg-card p-4 ring-1 ring-foreground/10">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className={cn("mt-2 font-mono text-2xl font-semibold tabular-nums", warn && "text-destructive")}>{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}
