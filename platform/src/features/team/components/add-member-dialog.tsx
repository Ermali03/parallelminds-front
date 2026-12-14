"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { SelectField, SubmitButton, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { ROLE } from "@/lib/enums";
import { addMember } from "../actions";
import { CredentialsPanel, type Credentials } from "./credentials";

export function AddMemberDialog() {
  const [open, setOpen] = useState(false);
  const [credentials, setCredentials] = useState<Credentials | null>(null);

  return (
    <Dialog open={open} onOpenChange={(next) => { setOpen(next); if (!next) setCredentials(null); }}>
      <DialogTrigger asChild><Button><UserPlus /> Add member</Button></DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{credentials ? `${credentials.name} is on the team` : "Add a team member"}</DialogTitle>
          {!credentials && <DialogDescription>They get a generated password you can pass on.</DialogDescription>}
        </DialogHeader>
        {credentials ? (
          <>
            <CredentialsPanel credentials={credentials} />
            <DialogFooter><DialogClose asChild><Button>Done</Button></DialogClose></DialogFooter>
          </>
        ) : (
          <Form action={addMember} onSuccess={(result) => setCredentials(result.data as Credentials)}>
            <TextField name="name" label="Full name" required autoFocus />
            <TextField name="email" label="Email" type="email" required />
            <SelectField name="role" label="Role" options={ROLE.entries} defaultValue="member"
              hint="Admins can also manage the team and delete clients." />
            <DialogFooter>
              <DialogClose asChild><Button type="button" variant="ghost">Cancel</Button></DialogClose>
              <SubmitButton>Add member</SubmitButton>
            </DialogFooter>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  );
}
