import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatEuro } from "@/lib/money";
import { topClients } from "../money";

/** Where recurring revenue comes from, and how much rests on the biggest clients. */
export async function TopClients() {
  const clients = await topClients(6);
  const total = clients.reduce((sum, c) => sum + c.mrrCents, 0);
  const max = Math.max(1, ...clients.map((c) => c.mrrCents));
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Top clients</CardTitle>
        <CardDescription>By monthly recurring revenue</CardDescription>
      </CardHeader>
      <CardContent>
        {clients.length === 0 ? (
          <p className="text-sm text-muted-foreground">No recurring services yet.</p>
        ) : (
          <ul className="grid gap-3">
            {clients.map((c) => (
              <li key={c.id}>
                <Link href={`/clients/${c.id}`} className="group grid gap-1.5">
                  <span className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium group-hover:underline">{c.name}</span>
                    <span className="shrink-0 tabular-nums">
                      {formatEuro(c.mrrCents)} <span className="text-xs text-muted-foreground">{Math.round((c.mrrCents / total) * 100)}%</span>
                    </span>
                  </span>
                  <span className="flex h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <span className="rounded-full bg-[var(--chart-collected)]" style={{ width: `${(c.mrrCents / max) * 100}%` }} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
