import "server-only";
import { clientOptions } from "@/features/clients/queries";
import { accountOptions } from "@/features/social/queries";
import { teamOptions } from "@/features/team/queries";
import type { PostFormOptions } from "./components/post-dialog";

export async function postFormOptions(): Promise<PostFormOptions> {
  const [clients, team, accounts] = await Promise.all([clientOptions(), teamOptions(), accountOptions()]);
  return { clients, team, accounts };
}
