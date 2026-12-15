import Link from "next/link";
import { Suspense } from "react";
import { Plus, Receipt } from "lucide-react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { RecentActivity } from "@/features/dashboard/sections/activity";
import { NeedsAttention } from "@/features/dashboard/sections/attention";
import { SocialCadence } from "@/features/dashboard/sections/cadence";
import { Figures } from "@/features/dashboard/sections/figures";
import { Greeting } from "@/features/dashboard/sections/greeting";
import { MyTasks } from "@/features/dashboard/sections/my-tasks";
import { RecurringRevenue } from "@/features/dashboard/sections/recurring";
import { Revenue } from "@/features/dashboard/sections/revenue";
import { TopClients } from "@/features/dashboard/sections/top-clients";
import { WeekAhead } from "@/features/dashboard/sections/week-ahead";
import { TeamWorkload } from "@/features/dashboard/sections/workload";

export const metadata = { title: "Dashboard" };

/** Each card streams in on its own, so a slow query never holds up the rest of the page. */
export default function DashboardPage() {
  return (
    <>
      <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Suspense fallback={<><Skeleton className="h-8 w-72" /><Skeleton className="mt-2 h-4 w-80" /></>}>
            <Greeting />
          </Suspense>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" asChild><Link href="/clients/new"><Plus /> New client</Link></Button>
          <Button asChild><Link href="/invoices/new"><Receipt /> New invoice</Link></Button>
        </div>
      </header>

      <div className="grid gap-6">
        <section aria-label="Key figures" className="grid gap-4 lg:grid-cols-3">
          <Slot className="h-full min-h-64"><RecurringRevenue /></Slot>
          <div className="lg:col-span-2">
            <Suspense fallback={<div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}</div>}>
              <Figures />
            </Suspense>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-3">
          <div className="xl:col-span-2"><Slot className="h-[28rem]"><Revenue /></Slot></div>
          <Slot className="h-[28rem]"><NeedsAttention /></Slot>
        </section>

        <Slot className="h-64"><WeekAhead /></Slot>

        <section className="grid gap-6 lg:grid-cols-3">
          <Slot className="h-80"><SocialCadence /></Slot>
          <Slot className="h-80"><TeamWorkload /></Slot>
          <Slot className="h-80"><TopClients /></Slot>
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <Slot className="h-80"><MyTasks /></Slot>
          <Slot className="h-80"><RecentActivity /></Slot>
        </section>
      </div>
    </>
  );
}

/** A card-shaped placeholder while its section loads. */
function Slot({ className, children }: { className?: string; children: React.ReactNode }) {
  return <Suspense fallback={<Skeleton className={cn("w-full rounded-xl", className)} />}>{children}</Suspense>;
}
