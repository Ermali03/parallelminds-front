import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SERVICE_KIND, type ServiceKind } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { SegmentedBar } from "../components/segmented-bar";
import { recurringByKind } from "../money";

// Service types keep their colour everywhere, in the validated categorical order; "Other" is neutral.
const KIND_COLOR: Record<ServiceKind, string> = {
  website: "var(--series-1)", website_care: "var(--series-2)", social_media: "var(--series-3)", seo: "var(--series-4)",
  ads: "var(--series-5)", branding: "var(--series-6)", hosting: "var(--series-7)", content: "var(--series-8)",
  other: "var(--series-other)",
};

/** The dashboard's lead number: what clients pay every month, and what it is made of. */
export async function RecurringRevenue() {
  const parts = await recurringByKind();
  const total = parts.reduce((sum, p) => sum + p.cents, 0);
  return (
    <Card className="h-full">
      <CardHeader>
        <CardDescription>Monthly recurring revenue</CardDescription>
        <CardTitle className="text-5xl font-semibold tracking-tight">{formatEuro(total)}</CardTitle>
        <p className="text-sm text-muted-foreground">≈ {formatEuro(total * 12)} a year from active services</p>
      </CardHeader>
      <CardContent className="mt-auto">
        {parts.length ? (
          <SegmentedBar label="Monthly recurring revenue by service"
            segments={parts.map((p) => ({ key: p.kind, label: SERVICE_KIND.label(p.kind), value: p.cents, color: KIND_COLOR[p.kind], display: formatEuro(p.cents) }))} />
        ) : (
          <p className="text-sm text-muted-foreground">Add monthly services to clients to build recurring revenue. <Link href="/clients" className="font-medium text-foreground underline-offset-4 hover:underline">Open clients</Link></p>
        )}
      </CardContent>
    </Card>
  );
}
