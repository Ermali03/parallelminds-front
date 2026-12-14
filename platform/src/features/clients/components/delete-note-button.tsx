"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { deleteNote } from "../actions";

export function DeleteNoteButton({ noteId }: { noteId: string }) {
  return (
    <ConfirmAction
      title="Delete this note?"
      description="The note is removed from the client's timeline."
      action={() => deleteNote(noteId)}
      trigger={<Button variant="ghost" size="icon-xs" aria-label="Delete note" className="text-muted-foreground"><X /></Button>}
    />
  );
}
