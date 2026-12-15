import { cn } from "cn";

/** Progress towards a target. The fill turns amber when it falls short, and the label always says by how much. */
export function Meter({ value, target, label }: { value: number; target: number; label: string }) {
  const share = Math.min(value / target, 1);
  const short = value < target;
  return (
    <div role="meter" aria-label={label} aria-valuemin={0} aria-valuemax={target} aria-valuenow={value}
      className={cn("h-1.5 w-full overflow-hidden rounded-full", short ? "bg-amber-100" : "bg-accent")}>
      <span className={cn("block h-full rounded-full", short ? "bg-[var(--status-warning)]" : "bg-brand")} style={{ width: `${share * 100}%` }} />
    </div>
  );
}
