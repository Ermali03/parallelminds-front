import { cn } from "cn";

export type Segment = { key: string; label: string; value: number; color: string; display: string };

/**
 * One whole split into its parts: a thin bar with 2px gaps, and a legend that carries every name and amount,
 * so colour is never the only way to tell the parts apart.
 */
export function SegmentedBar({ segments, label, className }: { segments: Segment[]; label: string; className?: string }) {
  const parts = segments.filter((s) => s.value > 0);
  const total = parts.reduce((sum, s) => sum + s.value, 0);
  return (
    <div className={cn("grid gap-3", className)}>
      <div role="img" aria-label={`${label}: ${parts.map((s) => `${s.label} ${s.display}`).join(", ") || "nothing yet"}`}
        className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-muted">
        {parts.map((s) => (
          <span key={s.key} title={`${s.label}: ${s.display} (${Math.round((s.value / total) * 100)}%)`}
            className="h-full first:rounded-l-full last:rounded-r-full" style={{ width: `${(s.value / total) * 100}%`, background: s.color }} />
        ))}
      </div>
      <ul className="grid gap-x-4 gap-y-1.5 text-xs sm:grid-cols-2">
        {segments.map((s) => (
          <li key={s.key} className="flex items-center gap-2">
            <span aria-hidden className="size-2.5 shrink-0 rounded-[3px]" style={{ background: s.color }} />
            <span className="min-w-0 flex-1 truncate text-muted-foreground">{s.label}</span>
            <span className="font-medium tabular-nums">{s.display}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
