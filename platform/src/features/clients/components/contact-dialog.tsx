"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { CheckboxField, FieldRow, TextField } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { deleteContact, saveContact } from "../actions";
import type { Contact } from "../queries";

export function ContactDialog({ clientId, contact, trigger }: { clientId: string; contact?: Contact; trigger: ReactNode }) {
  return (
    <FormDialog
      title={contact ? "Edit contact" : "Add contact"}
      trigger={trigger}
      action={saveContact}
      footer={contact && (
        <ConfirmAction
          title={`Remove ${contact.name}?`}
          description="The contact is removed from this client."
          confirmLabel="Remove"
          action={() => deleteContact(contact.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Remove</Button>}
        />
      )}
    >
      <input type="hidden" name="clientId" value={clientId} />
      {contact && <input type="hidden" name="id" value={contact.id} />}
      <FieldRow>
        <TextField name="name" label="Name" required defaultValue={contact?.name} autoFocus />
        <TextField name="role" label="Role" defaultValue={contact?.role ?? ""} placeholder="Owner, marketing lead, …" />
      </FieldRow>
      <FieldRow>
        <TextField name="email" label="Email" type="email" defaultValue={contact?.email ?? ""} />
        <TextField name="phone" label="Phone" type="tel" defaultValue={contact?.phone ?? ""} />
      </FieldRow>
      <CheckboxField name="isPrimary" label="Primary contact" hint="The person we go to first." defaultChecked={contact?.isPrimary} />
    </FormDialog>
  );
}
