import { Suspense } from "react";
import { Plus, SquareKanban } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { CardsSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { TaskBoard } from "@/features/tasks/components/task-board";
import { TaskDialog } from "@/features/tasks/components/task-dialog";
import { taskFormOptions } from "@/features/tasks/options";
import { listTasks } from "@/features/tasks/queries";

export const metadata = { title: "Work" };

export default function ClientWorkPage(props: PageProps<"/clients/[id]/work">) {
  return (
    <Suspense fallback={<CardsSkeleton count={4} className="h-72" />}>
      <ClientWork params={props.params} />
    </Suspense>
  );
}

async function ClientWork({ params }: { params: PageProps<"/clients/[id]/work">["params"] }) {
  const { id } = await params;
  const [tasks, options] = await Promise.all([listTasks({ clientId: id }), taskFormOptions()]);
  const newTask = <TaskDialog clientId={id} options={options} trigger={<Button><Plus /> New task</Button>} />;

  if (tasks.length === 0) {
    return <EmptyState icon={SquareKanban} title="No open work" action={newTask}>Log change requests, maintenance and build work for this client.</EmptyState>;
  }

  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{newTask}</div>
      <TaskBoard tasks={tasks} options={options} showClient={false} />
    </div>
  );
}
