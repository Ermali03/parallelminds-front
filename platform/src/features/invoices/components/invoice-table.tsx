import Link from "next/link";
import { StatusBadge, ToneBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { INVOICE_STATUS, type InvoiceStatus } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { formatDay, relativeDay, today } from "@/lib/time";
import type { InvoiceListItem } from "../queries";

/** Outstanding invoices past their due date read as Overdue. */
export function InvoiceStatusBadge({ status, dueDate }: { status: InvoiceStatus; dueDate: string }) {
  if (status === "issued" && dueDate < today()) return <ToneBadge tone="danger">Overdue</ToneBadge>;
  return <StatusBadge of={INVOICE_STATUS} value={status} />;
}

export function InvoiceTable({ invoices, showClient = true }: { invoices: InvoiceListItem[]; showClient?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="pl-4">Invoice</TableHead>
            {showClient && <TableHead>Client</TableHead>}
            <TableHead>Issued</TableHead>
            <TableHead>Due</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="pr-4 text-right">Total</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {invoices.map((invoice) => (
            <TableRow key={invoice.id} className="relative">
              <TableCell className="pl-4 font-mono">
                <Link href={`/invoices/${invoice.id}`} className="after:absolute after:inset-0 hover:underline">
                  {invoice.number ?? <span className="font-sans text-muted-foreground">Draft</span>}
                </Link>
              </TableCell>
              {showClient && <TableCell>{invoice.clientName}</TableCell>}
              <TableCell className="whitespace-nowrap">{formatDay(invoice.issueDate)}</TableCell>
              <TableCell className="whitespace-nowrap text-muted-foreground">
                {invoice.status === "paid" && invoice.paidOn ? `paid ${formatDay(invoice.paidOn, { short: true })}`
                  : invoice.status === "issued" ? relativeDay(invoice.dueDate) : formatDay(invoice.dueDate)}
              </TableCell>
              <TableCell><InvoiceStatusBadge status={invoice.status} dueDate={invoice.dueDate} /></TableCell>
              <TableCell className="pr-4 text-right font-mono tabular-nums">{formatEuro(invoice.grossCents)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
