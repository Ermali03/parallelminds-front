"use server";

import { z } from "zod";
import { command, failure, formAction, success } from "@/lib/action";
import { logActivity } from "@/lib/activity";
import { sql } from "@/lib/db";
import { TASK_KIND, TASK_PRIORITY, TASK_STATUS } from "@/lib/enums";
import { enumOf, id, optionalDay, optionalId, optionalText, text } from "@/lib/validation";

const TaskInput = z.object({
  id: optionalId,
  clientId: id,
  websiteId: optionalId,
  title: text(200),
  description: optionalText(5000),
  kind: enumOf(TASK_KIND.values),
  status: enumOf(TASK_STATUS.values),
  priority: enumOf(TASK_PRIORITY.values),
  assigneeId: optionalId,
  dueOn: optionalDay,
});

export const saveTask = formAction(TaskInput, async ({ id: taskId, ...task }, user) => {
  // The database rejects a website of another client (composite foreign key); say so in words.
  if (task.websiteId) {
    const [match] = await sql`select 1 from websites where id = ${task.websiteId} and client_id = ${task.clientId}`;
    if (!match) return failure("Please check the highlighted fields.", { websiteId: "This website belongs to another client" });
  }
  if (taskId) {
    const [row] = await sql`update tasks set ${sql(task)} where id = ${taskId} returning id`;
    if (!row) return failure("This task no longer exists.");
  } else {
    await sql`insert into tasks ${sql({ ...task, createdBy: user.id })}`;
  }
  await logActivity({
    actorId: user.id, clientId: task.clientId, entity: "task", entityId: taskId, action: taskId ? "updated" : "created",
    summary: `${taskId ? "Updated" : "Created"} task “${task.title}”`,
  });
  return success(taskId ? "Task saved" : "Task created");
});

const MoveInput = z.object({ id, status: enumOf(TASK_STATUS.values) });

export const moveTask = command(MoveInput, async ({ id: taskId, status }, user) => {
  const [task] = await sql<{ title: string; clientId: string }[]>`
    update tasks set status = ${status} where id = ${taskId} returning title, client_id`;
  if (!task) return failure("This task no longer exists.");
  await logActivity({
    actorId: user.id, clientId: task.clientId, entity: "task", entityId: taskId, action: "moved",
    summary: status === "done" ? `Completed “${task.title}”` : `Moved “${task.title}” to ${TASK_STATUS.label(status)}`,
  });
  return success();
});

export const deleteTask = command(id, async (taskId, user) => {
  const [task] = await sql<{ title: string; clientId: string }[]>`delete from tasks where id = ${taskId} returning title, client_id`;
  if (!task) return failure("This task no longer exists.");
  await logActivity({ actorId: user.id, clientId: task.clientId, entity: "task", entityId: taskId, action: "deleted", summary: `Deleted task “${task.title}”` });
  return success("Task deleted");
});
