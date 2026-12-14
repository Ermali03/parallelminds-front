"use client";

import { SubmitButton, TextareaField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { addNote } from "../actions";

/** Quick note at the top of a client's timeline. */
export function NoteForm({ clientId }: { clientId: string }) {
  return (
    <Form action={addNote} resetOnSuccess className="gap-2">
      <input type="hidden" name="clientId" value={clientId} />
      <TextareaField name="body" label="New note" rows={3} placeholder="Call summary, a decision, something to remember…" />
      <SubmitButton size="sm" className="justify-self-end">Add note</SubmitButton>
    </Form>
  );
}
