"use client";

import { useTransition } from "react";
import { ArrowRight, Globe } from "lucide-react";
import { cn } from "cn";
import { DueLabel } from "@/components/due-label";
import { Initials } from "@/components/initials";
import { ToneBadge } from "@/components/status-badge";
import { announce } from "@/components/form/announce";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TASK_KIND, TASK_PRIORITY, TASK_STATUS } from "@/lib/enums";
import { moveTask } from "../actions";
import type { Task } from "../queries";
import { TaskDialog, type TaskFormOptions } from "./task-dialog";

/** A task on the board: the whole card opens it, the arrow moves it to another column. */
export function TaskCard({ task, options, showClient = true }: { task: Task; options: TaskFormOptions; showClient?: boolean }) {
  const [pending, startTransition] = useTransition();
  const done = task.status === "done";

  return (
    <article className={cn("group relative rounded-lg bg-card p-3 text-sm ring-1 ring-foreground/10 transition-shadow hover:shadow-md", pending && "opacity-60")}>
      <TaskDialog task={task} options={options} trigger={
        <button type="button" className={cn("pr-7 text-left font-medium after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring", done && "text-muted-foreground line-through")}>
          {task.title}
        </button>
      } />
      {showClient && <p className="mt-0.5 text-xs text-muted-foreground">{task.clientName}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {task.priority !== "normal" && task.priority !== "low" && <ToneBadge tone={TASK_PRIORITY.tone(task.priority)}>{TASK_PRIORITY.label(task.priority)}</ToneBadge>}
        <ToneBadge>{TASK_KIND.label(task.kind)}</ToneBadge>
        {task.websiteDomain && <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Globe className="size-3" />{task.websiteDomain}</span>}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 text-xs">
        <DueLabel day={task.dueOn} done={done} warnWithin={2} />
        {task.assigneeName ? <span title={task.assigneeName}><Initials name={task.assigneeName} size="sm" /></span> : <span className="text-muted-foreground">Unassigned</span>}
      </div>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon-xs" className="absolute top-2 right-2 z-10 opacity-60 group-hover:opacity-100" aria-label={`Move “${task.title}”`}>
            <ArrowRight />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>Move to</DropdownMenuLabel>
          {TASK_STATUS.entries.filter((s) => s.value !== task.status).map((s) => (
            <DropdownMenuItem key={s.value} onSelect={() => startTransition(async () => {
              const result = await moveTask({ id: task.id, status: s.value });
              if (!result.ok) announce(result);
            })}>
              {s.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </article>
  );
}
