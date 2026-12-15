import Link from "next/link";
import { AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "cn";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { needsAttention } from "../queries";

export async function NeedsAttention() {
  const items = await needsAttention();
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          Needs attention
          {items.length > 0 && <span className="rounded-full bg-destructive/10 px-2 text-xs font-medium text-destructive tabular-nums">{items.length}</span>}
        </CardTitle>
        <CardDescription>Unpaid invoices, sites, certificates, renewals and late work</CardDescription>
      </CardHeader>
      <CardContent>
        {items.length === 0 ? (
          <div className="grid place-items-center gap-2 py-8 text-center text-sm text-muted-foreground">
            <CheckCircle2 className="size-8 text-emerald-600" aria-hidden />
            All clear. Nothing needs you right now.
          </div>
        ) : (
          <ul className="-mx-2 grid">
            {items.map((item) => (
              <li key={item.key}>
                <Link href={item.href} className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-muted/60">
                  <AlertTriangle className={cn("mt-0.5 size-4 shrink-0", item.tone === "danger" ? "text-destructive" : "text-amber-600")} aria-label={item.tone === "danger" ? "Urgent" : "Soon"} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">{item.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                  </span>
                  <ChevronRight className="mt-0.5 size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
