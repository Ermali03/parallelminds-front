"use client";

import { useTransition, type ComponentProps } from "react";
import { Button } from "@/components/ui/button";
import type { ActionResult } from "@/lib/action";
import { announce } from "./announce";

/** A button that runs a server action, shows that it is busy, and reports the outcome. */
export function ActionButton({ action, pendingLabel, children, ...button }: Omit<ComponentProps<typeof Button>, "onClick"> & {
  action: () => Promise<ActionResult>;
  pendingLabel?: string;
}) {
  const [pending, startTransition] = useTransition();
  return (
    <Button
      {...button}
      disabled={pending || button.disabled}
      aria-busy={pending}
      onClick={() => startTransition(async () => {
        const result = await action();
        if (result) announce(result);
      })}
    >
      {pending && pendingLabel ? pendingLabel : children}
    </Button>
  );
}
