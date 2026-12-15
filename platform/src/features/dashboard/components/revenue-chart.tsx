"use client";

import { useState } from "react";
import { cn } from "cn";
import type { RevenueChartModel } from "../chart-model";

const SERIES = [
  { key: "invoiced", label: "Invoiced", color: "var(--chart-invoiced)" },
  { key: "collected", label: "Collected", color: "var(--chart-collected)" },
] as const;

/** Invoiced and collected per month as paired columns; hover or focus a month for its numbers. */
export function RevenueChart({ model }: { model: RevenueChartModel }) {
  const [active, setActive] = useState<number | null>(null);
  const { months, max, ticks, empty } = model;
  const point = active === null ? null : months[active];

  return (
    <figure className="grid gap-3">
      <figcaption className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
        {SERIES.map((s) => (
          <span key={s.key} className="flex items-center gap-1.5">
            <span aria-hidden className="size-2.5 rounded-[3px]" style={{ background: s.color }} />{s.label}
          </span>
        ))}
      </figcaption>

      <div className="relative h-56 pl-12" onPointerLeave={() => setActive(null)}>
        {ticks.map((tick) => (
          <div key={tick.cents} className="pointer-events-none absolute right-0 left-12 border-t"
            style={{ bottom: `${(tick.cents / max) * 100}%`, borderColor: tick.cents === 0 ? "var(--chart-axis)" : "var(--chart-grid)" }}>
            <span className="absolute -top-2 -left-12 w-10 text-right text-[10px] text-muted-foreground tabular-nums">{tick.label}</span>
          </div>
        ))}

        <div className="absolute inset-0 left-12 flex items-end">
          {months.map((m, i) => (
            <div key={m.key} tabIndex={0}
              aria-label={`${m.long}: invoiced ${m.invoiced.display}, collected ${m.collected.display}`}
              onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)} onBlur={() => setActive(null)}
              className={cn("relative flex h-full flex-1 items-end justify-center gap-0.5 rounded-md outline-none transition-colors",
                active === i && "bg-muted/70", "focus-visible:ring-2 focus-visible:ring-ring")}>
              {SERIES.map((s) => (
                <span key={s.key} className="w-[min(40%,12px)] rounded-t-[4px] transition-opacity"
                  style={{ height: `${(m[s.key].cents / max) * 100}%`, background: s.color, opacity: active === null || active === i ? 1 : 0.45 }} />
              ))}
            </div>
          ))}
        </div>

        {point && active !== null && (
          <div role="status" className="pointer-events-none absolute top-0 z-10 min-w-40 rounded-lg bg-popover px-3 py-2 text-xs shadow-lg ring-1 ring-foreground/10"
            style={{
              left: `calc(3rem + (100% - 3rem) * ${(active + 0.5) / months.length})`,
              // Centred over the month, but kept inside the plot at both ends.
              transform: `translateX(${active < 2 ? "-15%" : active > months.length - 3 ? "-85%" : "-50%"})`,
            }}>
            <p className="mb-1.5 text-muted-foreground">{point.long}</p>
            {SERIES.map((s) => (
              <p key={s.key} className="flex items-center gap-2">
                <span aria-hidden className="h-0.5 w-3 rounded-full" style={{ background: s.color }} />
                <span className="font-semibold tabular-nums">{point[s.key].display}</span>
                <span className="text-muted-foreground">{s.label.toLowerCase()}</span>
              </p>
            ))}
          </div>
        )}

        {empty && (
          <p className="absolute inset-0 left-12 grid place-items-center text-sm text-muted-foreground">
            Issue invoices and mark them paid to see revenue here.
          </p>
        )}
      </div>

      <div className="flex pl-12 text-[10px] text-muted-foreground">
        {months.map((m, i) => (
          <span key={m.key} className={cn("flex-1 text-center", i % 2 === 1 && "max-sm:invisible")}>{m.short}</span>
        ))}
      </div>

      <details className="text-sm">
        <summary className="cursor-pointer text-xs text-muted-foreground hover:text-foreground">View as table</summary>
        <table className="mt-2 w-full text-xs">
          <thead><tr className="text-muted-foreground"><th className="py-1 text-left font-medium">Month</th><th className="text-right font-medium">Invoiced</th><th className="text-right font-medium">Collected</th></tr></thead>
          <tbody>
            {months.map((m) => (
              <tr key={m.key} className="border-t">
                <td className="py-1">{m.long}</td>
                <td className="text-right tabular-nums">{m.invoiced.display}</td>
                <td className="text-right tabular-nums">{m.collected.display}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
