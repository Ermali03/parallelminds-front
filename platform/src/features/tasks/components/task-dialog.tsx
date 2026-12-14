"use client";

import { useState, type ReactNode } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmAction } from "@/components/form/confirm-action";
import { FieldRow, SelectField, TextareaField, TextField, type SelectOption } from "@/components/form/fields";
import { FormDialog } from "@/components/form/form-dialog";
import { TASK_KIND, TASK_PRIORITY, TASK_STATUS } from "@/lib/enums";
import { deleteTask, saveTask } from "../actions";
import type { Task } from "../queries";

export type TaskFormOptions = {
  clients: SelectOption[];
  team: SelectOption[];
  websites: (SelectOption & { clientId: string })[];
};

/** Create or edit a task. With `clientId` the client is fixed (on a client's page). */
export function TaskDialog({ trigger, task, clientId, options }: {
  trigger: ReactNode; task?: Task; clientId?: string; options: TaskFormOptions;
}) {
  const fixedClient = task?.clientId ?? clientId;
  const [selectedClient, setSelectedClient] = useState(fixedClient ?? "");
  const websites = options.websites.filter((w) => w.clientId === selectedClient);

  return (
    <FormDialog
      title={task ? "Edit task" : "New task"}
      trigger={trigger}
      action={saveTask}
      submitLabel={task ? "Save" : "Create task"}
      wide
      footer={task && (
        <ConfirmAction
          title="Delete this task?"
          description={`“${task.title}” is deleted permanently.`}
          action={() => deleteTask(task.id)}
          trigger={<Button type="button" variant="ghost" size="sm" className="text-destructive"><Trash2 /> Delete</Button>}
        />
      )}
    >
      {task && <input type="hidden" name="id" value={task.id} />}
      <TextField name="title" label="Title" required defaultValue={task?.title} autoFocus={!task} placeholder="Update opening hours on the contact page" />
      <FieldRow>
        {fixedClient ? (
          <input type="hidden" name="clientId" value={fixedClient} />
        ) : (
          <SelectField name="clientId" label="Client" required options={options.clients} placeholder="Choose a client"
            value={selectedClient} onChange={(e) => setSelectedClient(e.target.value)} />
        )}
        <SelectField name="websiteId" label="Website" options={websites} placeholder={websites.length ? "Not about a website" : "No websites"}
          defaultValue={task?.websiteId ?? ""} disabled={!websites.length} key={selectedClient} />
      </FieldRow>
      <FieldRow className="sm:grid-cols-3">
        <SelectField name="kind" label="Type" options={TASK_KIND.entries} defaultValue={task?.kind ?? "maintenance"} />
        <SelectField name="priority" label="Priority" options={TASK_PRIORITY.entries} defaultValue={task?.priority ?? "normal"} />
        <SelectField name="status" label="Status" options={TASK_STATUS.entries} defaultValue={task?.status ?? "todo"} />
      </FieldRow>
      <FieldRow>
        <SelectField name="assigneeId" label="Assignee" options={options.team} placeholder="Unassigned" defaultValue={task?.assigneeId ?? ""} />
        <TextField name="dueOn" label="Due" type="date" defaultValue={task?.dueOn ?? ""} />
      </FieldRow>
      <TextareaField name="description" label="Details" rows={5} defaultValue={task?.description ?? ""}
        placeholder="What needs doing, links, the client's exact request…" />
    </FormDialog>
  );
}
