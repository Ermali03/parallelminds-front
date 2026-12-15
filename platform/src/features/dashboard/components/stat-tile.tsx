import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "cn";

export type Delta = { text: string; direction: "up" | "down"; good: boolean };

/** A headline number with its context: what changed and what to look at. */
export function StatTile({ label, value, delta, hint, warn, href, icon }: {
  label: string; value: ReactNode; delta?: Delta; hint?: ReactNode; warn?: boolean; href: string; icon: ReactNode;
}) {
  const Arrow = delta?.direction === "up" ? ArrowUpRight : ArrowDownRight;
  return (
    <Link href={href}
      className="group flex flex-col rounded-xl bg-card p-4 ring-1 ring-foreground/10 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring">
      <span className="flex items-center justify-between text-xs font-medium text-muted-foreground">
        {label}
        <span className="text-muted-foreground/70 transition-colors group-hover:text-brand-ink" aria-hidden>{icon}</span>
      </span>
      <span className="mt-3 text-2xl font-semibold tracking-tight">{value}</span>
      <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
        {delta && (
          <span className={cn("inline-flex items-center gap-0.5 font-medium", delta.good ? "text-[#006c10]" : "text-destructive")}>
            <Arrow className="size-3.5" aria-hidden />{delta.text}
          </span>
        )}
        {hint && <span className={cn(warn ? "font-medium text-amber-700" : "text-muted-foreground")}>{hint}</span>}
      </span>
    </Link>
  );
}
