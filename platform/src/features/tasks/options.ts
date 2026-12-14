import "server-only";
import { clientOptions } from "@/features/clients/queries";
import { teamOptions } from "@/features/team/queries";
import { websiteOptions } from "@/features/websites/queries";
import type { TaskFormOptions } from "./components/task-dialog";

/** Everything the task form offers to pick from. */
export async function taskFormOptions(): Promise<TaskFormOptions> {
  const [clients, team, websites] = await Promise.all([clientOptions(), teamOptions(), websiteOptions()]);
  return { clients, team, websites };
}
