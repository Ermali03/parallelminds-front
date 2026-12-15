import Link from "next/link";
import { Suspense } from "react";
import { Plus, Receipt } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { TableSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { InvoiceTable } from "@/features/invoices/components/invoice-table";
import { listInvoices } from "@/features/invoices/queries";

export const metadata = { title: "Invoices" };

export default function ClientInvoicesPage(props: PageProps<"/clients/[id]/invoices">) {
  return (
    <Suspense fallback={<TableSkeleton rows={4} />}>
      <ClientInvoices params={props.params} />
    </Suspense>
  );
}

async function ClientInvoices({ params }: { params: PageProps<"/clients/[id]/invoices">["params"] }) {
  const { id } = await params;
  const invoices = await listInvoices({ clientId: id });
  const newInvoice = <Button asChild><Link href={`/invoices/new?client=${id}`}><Plus /> New invoice</Link></Button>;

  if (invoices.length === 0) {
    return <EmptyState icon={Receipt} title="No invoices yet" action={newInvoice}>Bill this client: lines can be copied from their active services.</EmptyState>;
  }
  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{newInvoice}</div>
      <InvoiceTable invoices={invoices} showClient={false} />
    </div>
  );
}
