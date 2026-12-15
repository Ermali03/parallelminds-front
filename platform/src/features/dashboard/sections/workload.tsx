import Link from "next/link";
import { cn } from "cn";
import { Initials } from "@/components/initials";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { teamWorkload } from "../queries";

/** Who carries what: open work per person, what is late, and what got done this week. */
export async function TeamWorkload() {
  const people = await teamWorkload();
  const most = Math.max(1, ...people.map((p) => p.open));
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Team workload</CardTitle>
        <CardDescription>Open tasks per person this week</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-4">
          {people.map((p) => (
            <li key={p.id ?? "unassigned"}>
              <Link href={`/work?assignee=${p.id ?? "none"}`} className="group flex items-center gap-3">
                {p.id ? <Initials name={p.name} /> : <span className="grid size-8 place-items-center rounded-full border border-dashed text-xs text-muted-foreground" aria-hidden>?</span>}
                <span className="grid min-w-0 flex-1 gap-1.5">
                  <span className="flex items-baseline justify-between gap-2 text-sm">
                    <span className="truncate font-medium group-hover:underline">{p.name}</span>
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      <span className="font-semibold text-foreground">{p.open}</span> open
                      {p.overdue > 0 && <span className="ml-1.5 font-medium text-destructive">{p.overdue} late</span>}
                    </span>
                  </span>
                  <span className="flex h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden>
                    <span className={cn("rounded-full", p.overdue ? "bg-[var(--status-critical)]" : "bg-[var(--series-1)]")} style={{ width: `${(p.open / most) * 100}%` }} />
                  </span>
                  <span className="text-xs text-muted-foreground">{p.dueThisWeek} due this week · {p.doneThisWeek} done</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
