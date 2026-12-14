import "server-only";
import { requireUser } from "@/lib/auth";
import { sql } from "@/lib/db";
import type { TaskKind, TaskPriority, TaskStatus } from "@/lib/enums";

export type Task = {
  id: string; clientId: string; clientName: string; websiteId: string | null; websiteDomain: string | null;
  title: string; description: string | null; kind: TaskKind; status: TaskStatus; priority: TaskPriority;
  assigneeId: string | null; assigneeName: string | null; dueOn: string | null; completedAt: Date | null; createdAt: Date;
};

type Filter = { clientId?: string; assigneeId?: string; unassigned?: boolean };

/** Open tasks plus whatever was finished in the last two weeks, most urgent first. */
export async function listTasks({ clientId, assigneeId, unassigned }: Filter = {}) {
  await requireUser();
  return sql<Task[]>`
    select t.id, t.client_id, c.name as client_name, t.website_id, w.domain::text as website_domain,
           t.title, t.description, t.kind, t.status, t.priority, t.assignee_id, u.name as assignee_name,
           t.due_on, t.completed_at, t.created_at
    from tasks t
    join clients c on c.id = t.client_id
    left join websites w on w.id = t.website_id
    left join users u on u.id = t.assignee_id
    where (t.status <> 'done' or t.completed_at > now() - interval '14 days')
      ${clientId ? sql`and t.client_id = ${clientId}` : sql``}
      ${assigneeId ? sql`and t.assignee_id = ${assigneeId}` : sql``}
      ${unassigned ? sql`and t.assignee_id is null` : sql``}
    order by t.status = 'done', array_position(array['urgent', 'high', 'normal', 'low']::task_priority[], t.priority),
             t.due_on nulls last, t.created_at`;
}
