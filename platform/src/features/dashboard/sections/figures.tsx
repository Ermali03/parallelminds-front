import { CalendarDays, Globe, Receipt, SquareKanban, Users, Wallet } from "lucide-react";
import { formatEuro } from "@/lib/money";
import { StatTile, type Delta } from "../components/stat-tile";
import { figures } from "../queries";

function collectedDelta(now: number, before: number): Delta | undefined {
  if (now === before) return undefined;
  const text = before === 0 ? `${formatEuro(now - before)} vs last month` : `${Math.round(Math.abs((now - before) / before) * 100)}% vs last month`;
  return { text, direction: now > before ? "up" : "down", good: now > before };
}

/** Six numbers that answer "are we fine?", each pointing at the page that explains it. */
export async function Figures() {
  const f = await figures();
  const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <StatTile label="Collected this month" icon={<Wallet className="size-4" />} href="/invoices?status=paid"
        value={formatEuro(f.collectedThisMonthCents)} delta={collectedDelta(f.collectedThisMonthCents, f.collectedLastMonthCents)}
        hint={f.collectedLastMonthCents ? undefined : "paid invoices"} />
      <StatTile label="Outstanding" icon={<Receipt className="size-4" />} href="/invoices?status=issued"
        value={formatEuro(f.outstandingCents)} warn={f.overdueInvoices > 0}
        hint={f.overdueInvoices ? `${formatEuro(f.overdueCents)} overdue in ${plural(f.overdueInvoices, "invoice")}` : "nothing overdue"} />
      <StatTile label="Open tasks" icon={<SquareKanban className="size-4" />} href="/work"
        value={f.openTasks} warn={f.overdueTasks > 0}
        hint={`${f.overdueTasks ? `${f.overdueTasks} overdue · ` : ""}${f.completedThisWeek} done this week`} />
      <StatTile label="Posts this week" icon={<CalendarDays className="size-4" />} href="/content"
        value={f.postsTarget ? <>{f.postsPlanned}<span className="text-base font-normal text-muted-foreground"> / {f.postsTarget} agreed</span></> : f.postsPlanned}
        warn={f.postsTarget > 0 && f.postsPlanned < f.postsTarget}
        hint={f.postsInReview ? `${f.postsInReview} awaiting client approval` : f.postsTarget > f.postsPlanned ? `${f.postsTarget - f.postsPlanned} still to plan` : "on schedule"} />
      <StatTile label="Websites up" icon={<Globe className="size-4" />} href="/websites"
        value={`${f.liveWebsites - f.downWebsites} / ${f.liveWebsites}`} warn={f.downWebsites > 0}
        hint={f.downWebsites ? `${f.downWebsites} down right now` : f.uptimePercent !== null ? `${f.uptimePercent}% uptime, 30 days` : "no checks yet"} />
      <StatTile label="Active clients" icon={<Users className="size-4" />} href="/clients"
        value={f.activeClients} hint={`${f.pipelineClients} in the pipeline`} />
    </div>
  );
}
