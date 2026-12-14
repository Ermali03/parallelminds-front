"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { FieldRow, SelectField, TextareaField, TextField } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { BILLING_CYCLE, SERVICE_KIND, SERVICE_STATUS } from "@/lib/enums";
import { centsToInput } from "@/lib/money";
import { deleteService, saveService } from "../actions";
import type { Service } from "../queries";

export function ServiceDialog({ clientId, service, trigger }: { clientId: string; service?: Service; trigger: ReactNode }) {
  return (
    <FormDialog
      title={service ? "Edit service" : "Add service"}
      description="What we deliver and what it costs. Recurring services count towards monthly revenue."
      trigger={trigger}
      action={saveService}
      footer={service && (
        <ConfirmAction
          title={`Remove ${service.name}?`}
          description="To keep it on record, set its status to Ended instead."
          confirmLabel="Remove"
          action={() => deleteService(service.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Remove</Button>}
        />
      )}
    >
      <input type="hidden" name="clientId" value={clientId} />
      {service && <input type="hidden" name="id" value={service.id} />}
      <FieldRow>
        <SelectField name="kind" label="Type" options={SERVICE_KIND.entries} defaultValue={service?.kind ?? "website_care"} />
        <TextField name="name" label="Name" required defaultValue={service?.name} placeholder="Website care: Pro" />
      </FieldRow>
      <FieldRow>
        <TextField name="priceCents" label="Price (EUR)" inputMode="decimal" required
          defaultValue={service ? centsToInput(service.priceCents) : ""} placeholder="250" />
        <SelectField name="billingCycle" label="Billed" options={BILLING_CYCLE.entries} defaultValue={service?.billingCycle ?? "monthly"} />
      </FieldRow>
      <FieldRow>
        <SelectField name="status" label="Status" options={SERVICE_STATUS.entries} defaultValue={service?.status ?? "active"} />
        <TextField name="startedOn" label="Started on" type="date" defaultValue={service?.startedOn ?? ""} />
      </FieldRow>
      <TextareaField name="notes" label="What's included" rows={3} defaultValue={service?.notes ?? ""}
        placeholder="Monthly updates, backups, 2 hours of changes, …" />
    </FormDialog>
  );
}
