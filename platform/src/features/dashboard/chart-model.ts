import { formatEuro } from "@/lib/money";
import type { MonthRevenue } from "./money";

// Everything the revenue chart prints is formatted here, on the server, so the browser renders exactly
// the same text (its date and number formatting can differ from the server's).

export type ChartMonth = {
  key: string; short: string; long: string;
  invoiced: { cents: number; display: string }; collected: { cents: number; display: string };
};
export type RevenueChartModel = { months: ChartMonth[]; max: number; ticks: { cents: number; label: string }[]; empty: boolean };

const SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Rounds up to 1, 2 or 5 times a power of ten, so the axis reads in clean steps. */
function niceMax(cents: number) {
  if (cents <= 0) return 100_000;
  const power = 10 ** Math.floor(Math.log10(cents));
  return [1, 2, 5, 10].find((m) => m * power >= cents)! * power;
}

/** "€0", "€750", "€2.5K", "€10K". */
function axisLabel(cents: number) {
  const euros = cents / 100;
  return euros >= 1000 ? `€${+(euros / 1000).toFixed(1)}K` : `€${euros}`;
}

export function revenueChartModel(data: MonthRevenue[]): RevenueChartModel {
  const max = niceMax(Math.max(...data.flatMap((d) => [d.invoicedCents, d.collectedCents])));
  return {
    max,
    ticks: [0, 0.25, 0.5, 0.75, 1].map((f) => ({ cents: f * max, label: axisLabel(f * max) })),
    empty: data.every((d) => d.invoicedCents === 0 && d.collectedCents === 0),
    months: data.map((d) => {
      const [year, month] = d.month.split("-").map(Number);
      return {
        key: d.month, short: SHORT[month - 1], long: `${LONG[month - 1]} ${year}`,
        invoiced: { cents: d.invoicedCents, display: formatEuro(d.invoicedCents) },
        collected: { cents: d.collectedCents, display: formatEuro(d.collectedCents) },
      };
    }),
  };
}
