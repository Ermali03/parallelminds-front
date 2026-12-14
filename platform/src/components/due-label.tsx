import { cn } from "cn";
import { daysBetween, formatDay, relativeDay, today } from "@/lib/time";

/**
 * A date that matters because it is coming up: "12 Mar 2027 · in 30 days".
 * Turns amber inside `warnWithin` days and red once it has passed.
 */
export function DueLabel({ day, warnWithin = 30, done = false, className }: {
  day: string | null; warnWithin?: number; done?: boolean; className?: string;
}) {
  if (!day) return <span className={cn("text-muted-foreground", className)}>—</span>;
  const days = daysBetween(today(), day);
  const tone = done ? "" : days < 0 ? "text-destructive font-medium" : days <= warnWithin ? "text-amber-700 font-medium" : "";
  return (
    <span className={cn("whitespace-nowrap", tone, className)} title={formatDay(day)}>
      {Math.abs(days) <= 60 ? relativeDay(day) : formatDay(day)}
    </span>
  );
}
