import { cn } from "cn";
import { TASK_STATUS, type TaskStatus } from "@/lib/enums";
import type { Task } from "../queries";
import { TaskCard } from "./task-card";
import type { TaskFormOptions } from "./task-dialog";

const COLUMN_ACCENT: Record<TaskStatus, string> = {
  todo: "bg-muted-foreground/40",
  in_progress: "bg-sky-500",
  review: "bg-amber-500",
  done: "bg-emerald-500",
};

/** Four columns, one per status. Done only shows the last two weeks. */
export function TaskBoard({ tasks, options, showClient = true }: { tasks: Task[]; options: TaskFormOptions; showClient?: boolean }) {
  return (
    <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
      <div className="grid min-w-[56rem] grid-cols-4 gap-4">
        {TASK_STATUS.entries.map(({ value, label }) => {
          const column = tasks.filter((t) => t.status === value);
          return (
            <section key={value} aria-label={label} className="flex min-h-40 flex-col gap-2 rounded-xl bg-muted/60 p-2">
              <h2 className="flex items-center gap-2 px-1.5 pt-1 pb-1 text-sm font-medium">
                <span className={cn("size-2 rounded-full", COLUMN_ACCENT[value])} aria-hidden />
                {label}
                <span className="text-muted-foreground tabular-nums">{column.length}</span>
                {value === "done" && <span className="ml-auto text-xs font-normal text-muted-foreground">last 14 days</span>}
              </h2>
              {column.map((task) => <TaskCard key={task.id} task={task} options={options} showClient={showClient} />)}
              {column.length === 0 && <p className="px-1.5 py-4 text-center text-xs text-muted-foreground">Nothing here</p>}
            </section>
          );
        })}
      </div>
    </div>
  );
}
