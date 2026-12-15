"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FieldRow, SubmitButton, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { saveBusinessProfile } from "../actions";
import type { BusinessProfile } from "../queries";

/** The agency's details as printed on every invoice. Saving needs an admin. */
export function BusinessForm({ profile }: { profile: BusinessProfile }) {
  const value = (v: string | null) => v ?? "";
  return (
    <Form action={saveBusinessProfile} className="max-w-3xl gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Company</CardTitle>
          <CardDescription>The seller on every invoice. Issued invoices keep the details they were issued with.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <TextField name="legalName" label="Legal name" required defaultValue={profile.legalName} />
          <FieldRow>
            <TextField name="street" label="Street and number" defaultValue={value(profile.street)} />
            <TextField name="postalCode" label="Postal code" defaultValue={value(profile.postalCode)} />
          </FieldRow>
          <FieldRow>
            <TextField name="city" label="City" defaultValue={value(profile.city)} />
            <TextField name="country" label="Country" defaultValue={value(profile.country)} />
          </FieldRow>
          <FieldRow className="sm:grid-cols-3">
            <TextField name="businessNumber" label="Business number (NUI)" defaultValue={value(profile.businessNumber)} />
            <TextField name="fiscalNumber" label="Fiscal number" defaultValue={value(profile.fiscalNumber)} />
            <TextField name="vatNumber" label="VAT number" defaultValue={value(profile.vatNumber)} hint="Leave empty if not VAT-registered" />
          </FieldRow>
          <FieldRow className="sm:grid-cols-3">
            <TextField name="email" label="Email" type="email" defaultValue={value(profile.email)} />
            <TextField name="phone" label="Phone" type="tel" defaultValue={value(profile.phone)} />
            <TextField name="website" label="Website" defaultValue={value(profile.website)} />
          </FieldRow>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Bank account</CardTitle>
          <CardDescription>Printed as the payment details. Invoices without an IBAN tell clients nowhere to pay.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <FieldRow className="sm:grid-cols-3">
            <TextField name="bankName" label="Bank" defaultValue={value(profile.bankName)} />
            <TextField name="iban" label="IBAN" defaultValue={value(profile.iban)} className="sm:col-span-2" />
          </FieldRow>
          <FieldRow className="sm:grid-cols-3">
            <TextField name="swift" label="SWIFT / BIC" defaultValue={value(profile.swift)} />
          </FieldRow>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoice defaults</CardTitle>
          <CardDescription>Used for new invoices; each invoice can change them.</CardDescription>
        </CardHeader>
        <CardContent>
          <FieldRow>
            <TextField name="defaultVatRate" label="VAT rate (%)" inputMode="decimal" required defaultValue={String(profile.defaultVatRate)}
              hint="18 in Kosovo; 0 if not VAT-registered" />
            <TextField name="paymentTermsDays" label="Payment terms (days)" type="number" min={0} max={365} required
              defaultValue={profile.paymentTermsDays} />
          </FieldRow>
        </CardContent>
      </Card>

      <SubmitButton className="justify-self-start">Save business details</SubmitButton>
    </Form>
  );
}
