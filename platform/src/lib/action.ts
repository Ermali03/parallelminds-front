import "server-only";
import { revalidatePath } from "next/cache";
import type { z } from "zod";
import { requireUser, type User } from "./auth";
import { isMissingReference } from "./db";
import type { Role } from "./enums";
import { fieldErrors, formToObject } from "./validation";

export type ActionResult =
  | { ok: true; message?: string; warning?: boolean; id?: string; data?: Record<string, string> }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

type Extra = { warning?: boolean; id?: string; data?: Record<string, string> };

export const success = (message?: string, extra?: Extra): ActionResult => ({ ok: true, message, ...extra });

export const failure = (error: string, errors?: Record<string, string>): ActionResult => ({
  ok: false, error, fieldErrors: errors,
});

type Options = { role?: Role };
type Actor = User & { sessionId: string };

/**
 * Every mutation goes through one of the two wrappers below: they check who is calling, validate the
 * input with a zod schema, and refresh every page after a successful change.
 */
async function run<S extends z.ZodType>(
  schema: S, raw: unknown, options: Options,
  handler: (input: z.output<S>, user: Actor) => Promise<ActionResult>,
): Promise<ActionResult> {
  const user = await requireUser();
  if (options.role && user.role !== options.role) return failure("Only admins can do this.");
  const parsed = schema.safeParse(raw);
  if (!parsed.success) return failure("Please check the highlighted fields.", fieldErrors(parsed.error));
  let result: ActionResult;
  try {
    result = await handler(parsed.data, user);
  } catch (error) {
    if (isMissingReference(error)) return failure("Something this refers to was just removed. Refresh the page and try again.");
    throw error;
  }
  // Small internal app: any change may show up on the dashboard, lists and detail pages alike.
  if (result.ok) revalidatePath("/", "layout");
  return result;
}

/** A server action for a <Form>: receives FormData. */
export function formAction<S extends z.ZodType>(
  schema: S, handler: (input: z.output<S>, user: Actor) => Promise<ActionResult>, options: Options = {},
) {
  return async (formData: FormData) => run(schema, formToObject(formData), options, handler);
}

/** A server action for a button or menu item: receives a plain value. */
export function command<S extends z.ZodType>(
  schema: S, handler: (input: z.output<S>, user: Actor) => Promise<ActionResult>, options: Options = {},
) {
  return async (input: z.input<S>) => run(schema, input, options, handler);
}
