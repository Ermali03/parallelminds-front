import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEuro } from "@/lib/money";
import { revenueChartModel } from "../chart-model";
import { RevenueChart } from "../components/revenue-chart";
import { SegmentedBar } from "../components/segmented-bar";
import { receivablesAging, revenueByMonth } from "../money";

/** What was billed and what came in over the last year, and how late the unpaid part is. */
export async function Revenue() {
  const [months, aging] = await Promise.all([revenueByMonth(12), receivablesAging()]);
  const owed = aging.notDueCents + aging.days30Cents + aging.days60Cents + aging.olderCents;
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Revenue</CardTitle>
        <CardDescription>Invoiced and collected over the last 12 months</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-6">
        <RevenueChart model={revenueChartModel(months)} />
        <div className="border-t pt-4">
          <p className="mb-3 flex items-baseline justify-between text-sm">
            <span className="font-medium">Still owed</span>
            <span className="text-muted-foreground">{formatEuro(owed)} outstanding</span>
          </p>
          <SegmentedBar label="Outstanding invoices by lateness" segments={[
            { key: "not-due", label: "Not due yet", value: aging.notDueCents, color: "var(--status-good)", display: formatEuro(aging.notDueCents) },
            { key: "30", label: "1–30 days late", value: aging.days30Cents, color: "var(--status-warning)", display: formatEuro(aging.days30Cents) },
            { key: "60", label: "31–60 days late", value: aging.days60Cents, color: "var(--status-serious)", display: formatEuro(aging.days60Cents) },
            { key: "older", label: "Over 60 days late", value: aging.olderCents, color: "var(--status-critical)", display: formatEuro(aging.olderCents) },
          ]} />
        </div>
      </CardContent>
    </Card>
  );
}
