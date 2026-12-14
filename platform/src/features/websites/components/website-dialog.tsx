"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { FieldRow, SelectField, TextareaField, TextField, type SelectOption } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { WEBSITE_STATUS } from "@/lib/enums";
import { deleteWebsite, saveWebsite } from "../actions";
import type { Website } from "../queries";

const STACKS = ["Next.js", "WordPress", "Shopify", "Webflow", "Wix", "Laravel", "Static HTML"];
const HOSTS = ["Vercel", "Netlify", "Hostinger", "Cloudflare", "AWS", "Hetzner", "SiteGround"];

/** Add or edit a website. Pass `clients` to choose the client, or `clientId` when it is fixed. */
export function WebsiteDialog({ trigger, website, clientId, clients }: {
  trigger: ReactNode; website?: Website; clientId?: string; clients?: SelectOption[];
}) {
  return (
    <FormDialog
      title={website ? `Edit ${website.domain}` : "Add website"}
      trigger={trigger}
      action={saveWebsite}
      wide
      footer={website && (
        <ConfirmAction
          title={`Remove ${website.domain}?`}
          description="Its uptime history goes with it. Tasks that mention it are kept."
          confirmLabel="Remove"
          action={() => deleteWebsite(website.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Remove</Button>}
        />
      )}
    >
      {website && <input type="hidden" name="id" value={website.id} />}
      {website || clientId ? (
        <input type="hidden" name="clientId" value={website?.clientId ?? clientId} />
      ) : (
        <SelectField name="clientId" label="Client" required options={clients ?? []} placeholder="Choose a client" />
      )}
      <FieldRow>
        <TextField name="domain" label="Domain" required defaultValue={website?.domain} placeholder="example.com" autoFocus={!website} />
        <SelectField name="status" label="Status" options={WEBSITE_STATUS.entries} defaultValue={website?.status ?? "in_development"}
          hint="Live websites are checked every morning." />
      </FieldRow>
      <FieldRow>
        <TextField name="stack" label="Built with" list="website-stacks" defaultValue={website?.stack ?? ""} />
        <TextField name="hosting" label="Hosted on" list="website-hosts" defaultValue={website?.hosting ?? ""} />
      </FieldRow>
      <TextField name="repositoryUrl" label="Repository" defaultValue={website?.repositoryUrl ?? ""} placeholder="github.com/parallelminds/…" />
      <FieldRow className="sm:grid-cols-3">
        <TextField name="launchedOn" label="Launched" type="date" defaultValue={website?.launchedOn ?? ""} />
        <TextField name="domainRenewsOn" label="Domain renews" type="date" defaultValue={website?.domainRenewsOn ?? ""} />
        <TextField name="hostingRenewsOn" label="Hosting renews" type="date" defaultValue={website?.hostingRenewsOn ?? ""} />
      </FieldRow>
      <TextareaField name="notes" label="Notes" rows={3} defaultValue={website?.notes ?? ""}
        hint="Where logins live (password manager entry), plugins to watch, special deploy steps. Never paste passwords here." />
      <datalist id="website-stacks">{STACKS.map((s) => <option key={s} value={s} />)}</datalist>
      <datalist id="website-hosts">{HOSTS.map((h) => <option key={h} value={h} />)}</datalist>
    </FormDialog>
  );
}
