"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfirmAction } from "@/components/form/confirm-action";
import { FieldRow, SelectField, SubmitButton, TextareaField, TextField, type SelectOption } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { CLIENT_STATUS, INVOICE_LANGUAGE } from "@/lib/enums";
import { deleteClient, saveClient } from "../actions";
import type { Client } from "../queries";

export function ClientForm({ client, team, canDelete }: { client?: Client; team: SelectOption[]; canDelete?: boolean }) {
  const router = useRouter();

  return (
    <div className="grid max-w-3xl gap-6">
      <Form action={saveClient} onSuccess={(result) => router.push(`/clients/${result.id}`)}>
        {client && <input type="hidden" name="id" value={client.id} />}
        <Card>
          <CardHeader>
            <CardTitle>Company</CardTitle>
            <CardDescription>How the client appears everywhere in the platform.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FieldRow>
              <TextField name="name" label="Name" required defaultValue={client?.name} autoFocus={!client} />
              <TextField name="legalName" label="Legal name" defaultValue={client?.legalName ?? ""} hint="As on invoices, if different" />
            </FieldRow>
            <FieldRow>
              <TextField name="industry" label="Industry" defaultValue={client?.industry ?? ""} placeholder="Dental clinic, restaurant, …" />
              <SelectField name="status" label="Status" options={CLIENT_STATUS.entries} defaultValue={client?.status ?? "active"} />
            </FieldRow>
            <FieldRow>
              <SelectField name="managerId" label="Account manager" options={team} placeholder="Nobody yet" defaultValue={client?.managerId ?? ""} />
              <TextField name="clientSince" label="Client since" type="date" defaultValue={client?.clientSince ?? ""} />
            </FieldRow>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact and billing</CardTitle>
            <CardDescription>The company&apos;s general details and where invoices go. People go under Contacts.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <FieldRow>
              <TextField name="email" label="Email" type="email" defaultValue={client?.email ?? ""} />
              <TextField name="phone" label="Phone" type="tel" defaultValue={client?.phone ?? ""} />
            </FieldRow>
            <FieldRow>
              <TextField name="street" label="Street and number" defaultValue={client?.street ?? ""} />
              <TextField name="postalCode" label="Postal code" defaultValue={client?.postalCode ?? ""} />
            </FieldRow>
            <FieldRow>
              <TextField name="city" label="City" defaultValue={client?.city ?? ""} />
              <TextField name="country" label="Country" defaultValue={client?.country ?? ""} />
            </FieldRow>
            <FieldRow>
              <TextField name="taxId" label="Tax / business number" defaultValue={client?.taxId ?? ""} hint="Printed on invoices" />
              <SelectField name="invoiceLanguage" label="Invoice language" options={INVOICE_LANGUAGE.entries}
                defaultValue={client?.invoiceLanguage ?? "sq"} hint="New invoices for this client start in it" />
            </FieldRow>
            <TextareaField name="notes" label="Background" rows={4} defaultValue={client?.notes ?? ""}
              hint="Anything the team should know: goals, tone of voice, how they like to work." />
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <SubmitButton>{client ? "Save changes" : "Add client"}</SubmitButton>
          <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
        </div>
      </Form>

      {client && canDelete && (
        <Card className="ring-destructive/30">
          <CardHeader>
            <CardTitle>Delete client</CardTitle>
            <CardDescription>
              Removes {client.name} with its contacts, services, websites, social accounts, posts and tasks. This cannot be undone.
              To keep the history, set the status to Former instead.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ConfirmAction
              title={`Delete ${client.name}?`}
              description="Everything filed under this client is deleted permanently."
              action={() => deleteClient(client.id)}
              onDone={() => router.push("/clients")}
              trigger={<Button variant="destructive"><Trash2 /> Delete client</Button>}
            />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
