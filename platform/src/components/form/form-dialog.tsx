"use client";

import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { SubmitButton } from "./fields";
import { Form, type FormActionFn } from "./form";

/** A form in a dialog that closes itself once the action succeeds. Long forms scroll; the footer stays put. */
export function FormDialog({ trigger, title, description, action, submitLabel = "Save", wide, footer, children }: {
  trigger: ReactNode;
  title: string;
  description?: string;
  action: FormActionFn;
  submitLabel?: string;
  wide?: boolean;
  /** Extra controls on the left of the footer, e.g. a delete button. */
  footer?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className={wide ? "sm:max-w-2xl" : "sm:max-w-lg"}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <Form action={action} onSuccess={() => setOpen(false)}>
          <div className="-mx-4 grid max-h-[65vh] gap-4 overflow-y-auto px-4 pb-1">{children}</div>
          <DialogFooter className="items-center sm:justify-between">
            <div>{footer}</div>
            <div className="flex flex-col-reverse gap-2 sm:flex-row">
              <DialogClose asChild>
                <Button type="button" variant="ghost">Cancel</Button>
              </DialogClose>
              <SubmitButton>{submitLabel}</SubmitButton>
            </div>
          </DialogFooter>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
