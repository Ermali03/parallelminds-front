import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { InvoiceEditor } from "@/features/invoices/components/invoice-editor";
import { invoiceFormOptions } from "@/features/invoices/queries";
import { today } from "@/lib/time";

export const metadata = { title: "New invoice" };

export default function NewInvoicePage(props: PageProps<"/invoices/new">) {
  return (
    <>
      <PageHeader title="New invoice" description="Saved as a draft first; it gets its number when you issue it." />
      <Suspense fallback={<CardsSkeleton count={2} className="h-72 md:col-span-2 xl:col-span-3" />}>
        <NewInvoice searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function NewInvoice({ searchParams }: { searchParams: PageProps<"/invoices/new">["searchParams"] }) {
  const [params, options] = await Promise.all([searchParams, invoiceFormOptions()]);
  const clientId = options.clients.find((c) => c.value === params.client)?.value;
  return <InvoiceEditor options={options} clientId={clientId} today={today()} />;
}
