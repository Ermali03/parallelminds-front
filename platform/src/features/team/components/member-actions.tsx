"use client";

import { useState, useTransition } from "react";
import { Ellipsis } from "lucide-react";
import { announce } from "@/components/form/announce";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { ActionResult } from "@/lib/action";
import type { Role } from "@/lib/enums";
import { resetPassword, setAccess } from "../actions";
import type { TeamMember } from "../queries";
import { CredentialsPanel, type Credentials } from "./credentials";

/** Admin menu for one team member: role, password reset, access. */
export function MemberActions({ member }: { member: TeamMember }) {
  const [pending, startTransition] = useTransition();
  const [credentials, setCredentials] = useState<Credentials | null>(null);

  const run = (action: () => Promise<ActionResult>) => startTransition(async () => {
    const result = await action();
    announce(result);
    if (result.ok && result.data?.password) setCredentials(result.data as Credentials);
  });
  const access = (role: Role, isActive: boolean) => run(() => setAccess({ id: member.id, role, isActive }));

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-sm" disabled={pending} aria-label={`Manage ${member.name}`}><Ellipsis /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {member.isActive ? (
            <>
              {member.role === "member"
                ? <DropdownMenuItem onSelect={() => access("admin", true)}>Make admin</DropdownMenuItem>
                : <DropdownMenuItem onSelect={() => access("member", true)}>Make member</DropdownMenuItem>}
              <DropdownMenuItem onSelect={() => run(() => resetPassword(member.id))}>Reset password</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem variant="destructive" onSelect={() => access(member.role, false)}>Remove access</DropdownMenuItem>
            </>
          ) : (
            <DropdownMenuItem onSelect={() => access(member.role, true)}>Restore access</DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={credentials !== null} onOpenChange={(open) => !open && setCredentials(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader><DialogTitle>New password for {credentials?.name}</DialogTitle></DialogHeader>
          {credentials && <CredentialsPanel credentials={credentials} />}
          <DialogFooter><DialogClose asChild><Button>Done</Button></DialogClose></DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
