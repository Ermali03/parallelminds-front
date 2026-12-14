import { Suspense } from "react";
import { Initials } from "@/components/initials";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/skeletons";
import { StatusBadge, ToneBadge } from "@/components/status-badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AddMemberDialog } from "@/features/team/components/add-member-dialog";
import { MemberActions } from "@/features/team/components/member-actions";
import { listTeam } from "@/features/team/queries";
import { requireUser } from "@/lib/auth";
import { ROLE } from "@/lib/enums";
import { timeAgo } from "@/lib/time";

export const metadata = { title: "Team" };

export default function TeamPage() {
  return (
    <>
      <PageHeader title="Team" description="Who can sign in to the platform." />
      <Suspense fallback={<TableSkeleton rows={4} />}>
        <TeamTable />
      </Suspense>
    </>
  );
}

async function TeamTable() {
  const [team, user] = await Promise.all([listTeam(), requireUser()]);
  const isAdmin = user.role === "admin";

  return (
    <div className="grid gap-4">
      {isAdmin && <div className="justify-self-end"><AddMemberDialog /></div>}
      <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Person</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Last sign-in</TableHead>
              <TableHead className="text-right">Open tasks</TableHead>
              <TableHead className="pr-4"><span className="sr-only">Manage</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {team.map((member) => (
              <TableRow key={member.id} className={member.isActive ? undefined : "opacity-60"}>
                <TableCell className="pl-4">
                  <div className="flex items-center gap-3">
                    <Initials name={member.name} />
                    <div>
                      <p className="font-medium">{member.name}{member.id === user.id && <span className="font-normal text-muted-foreground"> (you)</span>}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  {member.isActive ? <StatusBadge of={ROLE} value={member.role} /> : <ToneBadge tone="danger">No access</ToneBadge>}
                </TableCell>
                <TableCell className="text-muted-foreground">{member.lastLoginAt ? timeAgo(member.lastLoginAt) : "Never"}</TableCell>
                <TableCell className="text-right tabular-nums">{member.openTasks || "—"}</TableCell>
                <TableCell className="pr-4 text-right">
                  {isAdmin && member.id !== user.id && <MemberActions member={member} />}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
