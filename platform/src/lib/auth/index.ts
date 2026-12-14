import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { readSession } from "./session";

export type { SessionUser as User } from "./session";

/** The signed-in person for this request (read once per request, however many components ask). */
export const getCurrentUser = cache(async () => readSession());

/** Every page and every server action goes through this: hiding a link is not access control. */
export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
