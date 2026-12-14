import { toast } from "sonner";
import type { ActionResult } from "@/lib/action";

/** Tells the person how an action went. */
export function announce(result: ActionResult) {
  if (!result.ok) toast.error(result.error);
  else if (result.message) (result.warning ? toast.warning : toast.success)(result.message);
}
