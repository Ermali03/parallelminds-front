import Link from "next/link";
import { CalendarDays, Globe, Receipt, SquareKanban, type LucideIcon } from "lucide-react";
import { cn } from "cn";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { formatWeekday, today } from "@/lib/time";
import { weekAhead, type AgendaItem } from "../queries";

const KIND: Record<AgendaItem["kind"], { icon: LucideIcon; label: string; className: string }> = {
  post: { icon: CalendarDays, label: "Post", className: "bg-accent text-accent-foreground" },
  task: { icon: SquareKanban, label: "Task due", className: "bg-sky-50 text-sky-800" },
  invoice: { icon: Receipt, label: "Invoice due", className: "bg-amber-50 text-amber-900" },
  renewal: { icon: Globe, label: "Renewal", className: "bg-violet-50 text-violet-800" },
};

/** Seven days at a glance: posts going out, work due, invoices falling due and renewals. */
export async function WeekAhead() {
  const days = await weekAhead();
  const now = today();
  const total = days.reduce((sum, d) => sum + d.items.length, 0);
  return (
    <Card>
      <CardHeader>
        <CardTitle>The week ahead</CardTitle>
        <CardDescription>{total ? `${total} thing${total === 1 ? "" : "s"} coming up in the next seven days` : "Nothing scheduled for the next seven days"}</CardDescription>
      </CardHeader>
      <CardContent>
        <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
          {days.map(({ day, items }) => (
            <li key={day} className={cn("flex min-h-32 min-w-0 flex-col rounded-lg border p-2.5", day === now && "border-brand/50 bg-accent/30")}>
              <p className="mb-2 flex items-baseline justify-between text-xs">
                <span className="font-semibold">{day === now ? "Today" : formatWeekday(day)}</span>
                {items.length > 0 && <span className="text-muted-foreground tabular-nums">{items.length}</span>}
              </p>
              {items.length === 0 ? (
                <p className="mt-auto text-xs text-muted-foreground/70">Free</p>
              ) : (
                <ul className="grid grid-cols-1 gap-1.5">
                  {items.map((item) => {
                    const { icon: Icon, label, className } = KIND[item.kind];
                    return (
                      <li key={item.key}>
                        <Link href={item.href} title={`${item.title} · ${item.detail}`} className={cn("block rounded-md px-2 py-1.5 text-xs transition-opacity hover:opacity-80", className)}>
                          <span className="flex items-center gap-1.5 font-medium">
                            <Icon className="size-3 shrink-0" aria-label={label} />
                            <span className="truncate">{item.title}</span>
                          </span>
                          <span className="block truncate opacity-75">{item.detail}</span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
