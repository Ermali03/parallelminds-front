"use client";

import { useState, type ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { FieldRow, SelectField, TextareaField, TextField, type SelectOption } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { useFormStatus } from "@/components/form/form";
import { POST_STATUS, SOCIAL_PLATFORM, type SocialPlatform } from "@/lib/enums";
import { toLocalDateTime } from "@/lib/time";
import { deletePost, savePost } from "../actions";
import type { Post } from "../queries";

export type PostFormOptions = {
  clients: SelectOption[];
  team: SelectOption[];
  accounts: (SelectOption & { clientId: string; platform: SocialPlatform })[];
};

/** Plan or edit a post. `clientId` fixes the client; `day` pre-fills the date when adding from the calendar. */
export function PostDialog({ trigger, post, clientId, day, options }: {
  trigger: ReactNode; post?: Post; clientId?: string; day?: string; options: PostFormOptions;
}) {
  const fixedClient = post?.clientId ?? clientId;
  const [selectedClient, setSelectedClient] = useState(fixedClient ?? "");
  const accounts = options.accounts.filter((a) => a.clientId === selectedClient);
  const chosen = new Set(post?.channels.map((c) => c.id));
  const publishAt = post?.publishAt ? toLocalDateTime(post.publishAt) : day ? `${day}T10:00` : "";

  return (
    <FormDialog
      title={post ? "Edit post" : "Plan a post"}
      trigger={trigger}
      action={savePost}
      submitLabel={post ? "Save" : "Add to calendar"}
      wide
      footer={post && (
        <ConfirmAction
          title="Delete this post?"
          description={`“${post.title}” is removed from the calendar.`}
          action={() => deletePost(post.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Delete</Button>}
        />
      )}
    >
      {post && <input type="hidden" name="id" value={post.id} />}
      {fixedClient ? (
        <input type="hidden" name="clientId" value={fixedClient} />
      ) : (
        <SelectField name="clientId" label="Client" required options={options.clients} placeholder="Choose a client"
          value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)} />
      )}
      <TextField name="title" label="Working title" required defaultValue={post?.title} autoFocus={!post} placeholder="Summer menu reel" />
      <Channels key={selectedClient} accounts={accounts} chosen={chosen} hasClient={Boolean(selectedClient)} />
      <FieldRow className="sm:grid-cols-3">
        <SelectField name="status" label="Status" options={POST_STATUS.entries} defaultValue={post?.status ?? "idea"} />
        <TextField name="publishAt" label="Goes out" type="datetime-local" defaultValue={publishAt} />
        <SelectField name="assigneeId" label="Owner" options={options.team} placeholder="Nobody yet" defaultValue={post?.assigneeId ?? ""} />
      </FieldRow>
      <TextareaField name="caption" label="Caption" rows={5} defaultValue={post?.caption ?? ""} placeholder="Copy, hashtags, call to action…" />
      <TextField name="assetUrl" label="Creative" defaultValue={post?.assetUrl ?? ""} placeholder="Link to the Canva, Figma or Drive file" />
    </FormDialog>
  );
}

function Channels({ accounts, chosen, hasClient }: { accounts: PostFormOptions["accounts"]; chosen: Set<string>; hasClient: boolean }) {
  const error = useFormStatus().errors.accountIds;
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm leading-none font-medium">Channels</legend>
      {accounts.length === 0 ? (
        <p className="text-sm text-muted-foreground">
          {hasClient ? "This client has no managed social accounts yet. Add them on the client's Social tab." : "Choose a client first."}
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {accounts.map((account) => (
            <label key={account.value} className="flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-1.5 text-sm has-checked:border-brand has-checked:bg-accent">
              <input type="checkbox" name="accountIds" value={account.value} defaultChecked={chosen.has(account.value)} className="size-3.5 accent-primary" />
              <span className="text-muted-foreground">{SOCIAL_PLATFORM.label(account.platform)}</span> {account.label}
            </label>
          ))}
        </div>
      )}
      {error && <p className="mt-1.5 text-xs text-destructive">{error}</p>}
    </fieldset>
  );
}
