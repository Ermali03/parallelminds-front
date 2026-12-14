"use client";

import { createContext, use, useState, useTransition, type FormEvent, type ReactNode } from "react";
import { cn } from "cn";
import type { ActionResult } from "@/lib/action";
import { announce } from "./announce";

type Failure = Extract<ActionResult, { ok: false }>;
type FormContextValue = { errors: Record<string, string>; pending: boolean };
const FormContext = createContext<FormContextValue>({ errors: {}, pending: false });

export const useFormStatus = () => use(FormContext);

export type FormActionFn = (formData: FormData) => Promise<ActionResult>;

/**
 * Submits to a server action without resetting the fields, so a validation error never wipes what
 * someone typed. Field errors flow to <Field> through context; success shows the action's message.
 */
export function Form({ action, onSuccess, resetOnSuccess, className, children }: {
  action: FormActionFn;
  onSuccess?: (result: Extract<ActionResult, { ok: true }>) => void;
  /** Clear the fields after saving, for forms that stay on screen (e.g. adding a note). */
  resetOnSuccess?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const [pending, startTransition] = useTransition();
  const [failure, setFailure] = useState<(Failure & { unplaced: string[] }) | null>(null);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    startTransition(async () => {
      const result = await action(formData);
      if (!result) return; // the action redirected
      if (!result.ok) {
        // An error on a field without a visible control (a hidden id, say) is spelled out at the top.
        const unplaced = Object.entries(result.fieldErrors ?? {})
          .filter(([name]) => !hasVisibleControl(form, name))
          .map(([name, message]) => `${name}: ${message}`);
        setFailure({ ...result, unplaced });
        return;
      }
      setFailure(null);
      announce(result);
      if (resetOnSuccess) form.reset();
      onSuccess?.(result);
    });
  }

  return (
    <FormContext value={{ errors: failure?.fieldErrors ?? {}, pending }}>
      <form onSubmit={submit} noValidate className={cn("grid gap-4", className)}>
        {failure && (
          <p role="alert" className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive">
            {failure.error}
            {failure.unplaced.map((line) => <span key={line} className="block text-xs">{line}</span>)}
          </p>
        )}
        {children}
      </form>
    </FormContext>
  );
}

function hasVisibleControl(form: HTMLFormElement, name: string) {
  const control = form.elements.namedItem(name);
  if (!control) return false;
  return control instanceof RadioNodeList || !(control instanceof HTMLInputElement && control.type === "hidden");
}
