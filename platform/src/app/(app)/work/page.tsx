import { Suspense } from "react";
import { Plus } from "lucide-react";
import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { TaskBoard } from "@/features/tasks/components/task-board";
import { TaskDialog } from "@/features/tasks/components/task-dialog";
import { taskFormOptions } from "@/features/tasks/options";
import { listTasks } from "@/features/tasks/queries";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Work" };

export default function WorkPage(props: PageProps<"/work">) {
  return (
    <>
      <PageHeader title="Work" description="Builds, maintenance, content and support across all clients." />
      <Suspense fallback={<CardsSkeleton count={4} className="h-96 md:grid-cols-4" />}>
        <Board searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function Board({ searchParams }: { searchParams: PageProps<"/work">["searchParams"] }) {
  const params = await searchParams;
  const user = await requireUser();
  const options = await taskFormOptions();
  const client = options.clients.find((c) => c.value === params.client)?.value;
  const assignee = typeof params.assignee === "string" ? params.assignee : undefined;
  const tasks = await listTasks({
    clientId: client,
    assigneeId: assignee === "me" ? user.id : options.team.find((m) => m.value === assignee)?.value,
    unassigned: assignee === "none",
  });

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect param="assignee" label="Filter by assignee" allLabel="Everyone"
          options={[{ value: "me", label: "Assigned to me" }, { value: "none", label: "Unassigned" }, ...options.team]} />
        <FilterSelect param="client" label="Filter by client" allLabel="All clients" options={options.clients} />
        <div className="ml-auto">
          <TaskDialog options={options} trigger={<Button><Plus /> New task</Button>} />
        </div>
      </div>
      <TaskBoard tasks={tasks} options={options} />
    </div>
  );
}
