"use client";

import type { ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { CheckboxField, FieldRow, SelectField, TextareaField, TextField } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { SOCIAL_PLATFORM } from "@/lib/enums";
import { deleteSocialAccount, saveSocialAccount } from "../actions";
import type { SocialAccount } from "../queries";

export function SocialAccountDialog({ clientId, account, trigger }: { clientId: string; account?: SocialAccount; trigger: ReactNode }) {
  return (
    <FormDialog
      title={account ? "Edit account" : "Add social account"}
      trigger={trigger}
      action={saveSocialAccount}
      footer={account && (
        <ConfirmAction
          title={`Remove ${account.handle}?`}
          description="Posts planned for this account stay, but no longer list it as a channel."
          confirmLabel="Remove"
          action={() => deleteSocialAccount(account.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Remove</Button>}
        />
      )}
    >
      <input type="hidden" name="clientId" value={clientId} />
      {account && <input type="hidden" name="id" value={account.id} />}
      <FieldRow>
        <SelectField name="platform" label="Platform" options={SOCIAL_PLATFORM.entries} defaultValue={account?.platform ?? "instagram"} />
        <TextField name="handle" label="Handle or page name" required defaultValue={account?.handle} placeholder="@brand" />
      </FieldRow>
      <FieldRow>
        <TextField name="url" label="Profile link" defaultValue={account?.url ?? ""} placeholder="instagram.com/brand" />
        <TextField name="postsPerWeek" label="Posts per week" type="number" min={0} max={50} defaultValue={account?.postsPerWeek ?? ""}
          hint="The rhythm we agreed on" />
      </FieldRow>
      <CheckboxField name="isManaged" label="We manage this account" hint="Unticked accounts are kept on file only."
        defaultChecked={account?.isManaged ?? true} />
      <TextareaField name="notes" label="Notes" rows={3} defaultValue={account?.notes ?? ""}
        hint="Tone of voice, hashtags, who approves. Logins belong in the password manager, not here." />
    </FormDialog>
  );
}
