"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Ban, CircleCheck, Copy, Send, Trash2, Undo2 } from "lucide-react";
import { announce } from "@/components/form/announce";
import { ConfirmAction } from "@/components/form/confirm-action";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { ActionResult } from "@/lib/action";
import { cancelInvoice, deleteInvoice, duplicateInvoice, issueInvoice, markPaid, markUnpaid } from "../actions";
import type { Invoice } from "../queries";

/** What can happen to an invoice next, depending on where it is in its life. */
export function InvoiceActions({ invoice, today }: { invoice: Invoice; today: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  const run = (action: () => Promise<ActionResult>, after?: (result: Extract<ActionResult, { ok: true }>) => void) =>
    startTransition(async () => {
      const result = await action();
      announce(result);
      if (result.ok) after?.(result);
    });

  const duplicate = (
    <Button variant="outline" disabled={pending}
      onClick={() => run(() => duplicateInvoice(invoice.id), (r) => router.push(`/invoices/${r.id}`))}>
      <Copy /> Duplicate
    </Button>
  );

  if (invoice.status === "draft") {
    return (
      <>
        <ConfirmAction
          title="Issue this invoice?"
          description={`It gets the next invoice number for ${invoice.issueDate.slice(0, 4)} and can no longer be edited. To change it later you cancel it and issue a new one.`}
          confirmLabel="Issue invoice"
          action={() => issueInvoice(invoice.id)}
          trigger={<Button disabled={pending || invoice.items.length === 0}><Send /> Issue invoice</Button>}
        />
        <ConfirmAction
          title="Delete this draft?"
          description="The draft and its lines are deleted. No invoice number has been used."
          action={() => deleteInvoice(invoice.id)}
          onDone={() => router.push("/invoices")}
          trigger={<Button variant="ghost" className="text-destructive"><Trash2 /> Delete draft</Button>}
        />
      </>
    );
  }

  if (invoice.status === "issued") {
    return (
      <>
        <MarkPaidDialog today={today} disabled={pending}
          onConfirm={(paidOn) => run(() => markPaid({ id: invoice.id, paidOn }))} />
        {duplicate}
        <ConfirmAction
          title={`Cancel invoice ${invoice.number}?`}
          description="It stays on record with its number, marked as cancelled. Issue a new invoice if the client still owes something."
          confirmLabel="Cancel invoice"
          action={() => cancelInvoice(invoice.id)}
          trigger={<Button variant="ghost" className="text-destructive"><Ban /> Cancel invoice</Button>}
        />
      </>
    );
  }

  return (
    <>
      {invoice.status === "paid" && (
        <Button variant="outline" disabled={pending} onClick={() => run(() => markUnpaid(invoice.id))}>
          <Undo2 /> Mark as unpaid
        </Button>
      )}
      {duplicate}
    </>
  );
}

function MarkPaidDialog({ today, disabled, onConfirm }: { today: string; disabled: boolean; onConfirm: (paidOn: string) => void }) {
  const [open, setOpen] = useState(false);
  const [paidOn, setPaidOn] = useState(today);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button disabled={disabled}><CircleCheck /> Mark as paid</Button></DialogTrigger>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Mark as paid</DialogTitle>
          <DialogDescription>When did the money arrive?</DialogDescription>
        </DialogHeader>
        <div className="grid gap-1.5">
          <Label htmlFor="paid-on">Paid on</Label>
          <Input id="paid-on" type="date" value={paidOn} max={today} onChange={(e) => setPaidOn(e.target.value)} />
        </div>
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
          <Button disabled={!paidOn} onClick={() => { onConfirm(paidOn); setOpen(false); }}>Mark as paid</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
