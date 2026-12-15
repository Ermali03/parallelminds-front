import Link from "next/link";
import { DueLabel } from "@/components/due-label";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { listTasks } from "@/features/tasks/queries";
import { requireUser } from "@/lib/auth";
import { TASK_STATUS } from "@/lib/enums";

export async function MyTasks() {
  const user = await requireUser();
  const tasks = (await listTasks({ assigneeId: user.id })).filter((t) => t.status !== "done");
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>My tasks</CardTitle>
        <CardDescription>Assigned to you, most urgent first</CardDescription>
        <CardAction><Link href="/work?assignee=me" className="text-sm text-muted-foreground hover:text-foreground">Board</Link></CardAction>
      </CardHeader>
      <CardContent>
        {tasks.length === 0 ? <p className="text-sm text-muted-foreground">Nothing assigned to you.</p> : (
          <ul className="divide-y">
            {tasks.slice(0, 8).map((task) => (
              <li key={task.id} className="flex items-center gap-3 py-2.5 first:pt-0">
                <div className="min-w-0 flex-1">
                  <Link href={`/clients/${task.clientId}/work`} className="block truncate text-sm font-medium hover:underline">{task.title}</Link>
                  <p className="text-xs text-muted-foreground">{task.clientName}</p>
                </div>
                {task.status !== "todo" && <StatusBadge of={TASK_STATUS} value={task.status} />}
                <DueLabel day={task.dueOn} warnWithin={2} className="text-xs" />
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
