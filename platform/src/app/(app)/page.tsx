import Link from "next/link";
import { Suspense } from "react";
import { AlertTriangle, CheckCircle2, ChevronRight } from "lucide-react";
import { cn } from "cn";
import { ActivityFeed } from "@/components/activity-feed";
import { DueLabel } from "@/components/due-label";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { needsAttention, summary } from "@/features/dashboard/queries";
import { listUpcomingPosts } from "@/features/posts/queries";
import { listTasks } from "@/features/tasks/queries";
import { recentActivity } from "@/lib/activity";
import { requireUser } from "@/lib/auth";
import { POST_STATUS, TASK_STATUS } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { formatDateTime, TIME_ZONE } from "@/lib/time";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <PageHeader title="Dashboard" />
      <Suspense fallback={<CardsSkeleton count={6} className="h-36" />}>
        <Dashboard />
      </Suspense>
    </>
  );
}

async function Dashboard() {
  const user = await requireUser();
  const [numbers, attention, myTasks, upcoming, activity] = await Promise.all([
    summary(), needsAttention(), listTasks({ assigneeId: user.id }), listUpcomingPosts(7), recentActivity({ limit: 10 }),
  ]);
  const openMine = myTasks.filter((t) => t.status !== "done");

  return (
    <div className="grid gap-6">
      <p className="-mt-7 text-sm text-muted-foreground">{greeting()}, {user.name.split(" ")[0]}. Here is what needs attention across all clients.</p>

      <section aria-label="Key figures" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Kpi label="Active clients" value={numbers.activeClients} hint={`${numbers.pipelineClients} in the pipeline`} href="/clients" />
        <Kpi label="Monthly recurring" value={formatEuro(numbers.mrrCents)} hint="Active services" href="/clients" />
        <Kpi label="Open tasks" value={numbers.openTasks} hint={numbers.overdueTasks ? `${numbers.overdueTasks} overdue` : "None overdue"}
          warn={numbers.overdueTasks > 0} href="/work" />
        <Kpi label="Websites up" value={`${numbers.liveWebsites - numbers.downWebsites}/${numbers.liveWebsites}`}
          hint={numbers.downWebsites ? `${numbers.downWebsites} down` : "All live sites up"} warn={numbers.downWebsites > 0} href="/websites" />
        <Kpi label="Posts this week" value={numbers.postsThisWeek} hint={`${numbers.postsInReview} awaiting client approval`} href="/content" />
        <Kpi label="Outstanding invoices" value={formatEuro(numbers.outstandingCents)}
          hint={numbers.overdueInvoices ? `${numbers.overdueInvoices} overdue` : "None overdue"} warn={numbers.overdueInvoices > 0} href="/invoices?status=issued" />
      </section>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Needs attention</CardTitle>
            <CardDescription>Unpaid invoices, sites, certificates, renewals and work that cannot wait.</CardDescription>
          </CardHeader>
          <CardContent>
            {attention.length === 0 ? (
              <p className="flex items-center gap-2 text-sm text-muted-foreground"><CheckCircle2 className="size-4 text-emerald-600" /> All clear.</p>
            ) : (
              <ul className="-mx-2 grid">
                {attention.map((item) => (
                  <li key={item.key}>
                    <Link href={item.href} className="flex items-start gap-3 rounded-lg px-2 py-2 hover:bg-muted/60">
                      <AlertTriangle className={cn("mt-0.5 size-4 shrink-0", item.tone === "danger" ? "text-destructive" : "text-amber-600")} aria-hidden />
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

        <Card>
          <CardHeader>
            <CardTitle>My tasks</CardTitle>
            <CardDescription>Assigned to you, most urgent first.</CardDescription>
            <CardAction><Link href="/work?assignee=me" className="text-sm text-muted-foreground hover:text-foreground">Board</Link></CardAction>
          </CardHeader>
          <CardContent>
            {openMine.length === 0 ? <p className="text-sm text-muted-foreground">Nothing assigned to you.</p> : (
              <ul className="divide-y">
                {openMine.slice(0, 8).map((task) => (
                  <li key={task.id} className="flex items-center gap-3 py-2.5 first:pt-0">
                    <div className="min-w-0 flex-1">
                      <Link href={`/clients/${task.clientId}/work`} className="block truncate text-sm font-medium hover:underline">{task.title}</Link>
                      <p className="text-xs text-muted-foreground">{task.clientName}</p>
                    </div>
                    {task.status !== "todo" && <StatusBadge of={TASK_STATUS} value={task.status} />}
                    <DueLabel day={task.dueOn} warnWithin={2} className="text-xs" />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Going out this week</CardTitle>
            <CardDescription>Posts scheduled for the next seven days.</CardDescription>
            <CardAction><Link href="/content" className="text-sm text-muted-foreground hover:text-foreground">Calendar</Link></CardAction>
          </CardHeader>
          <CardContent>
            {upcoming.length === 0 ? <p className="text-sm text-muted-foreground">No posts planned for the coming week.</p> : (
              <ul className="divide-y">
                {upcoming.map((post) => (
                  <li key={post.id} className="flex items-center gap-3 py-2.5 first:pt-0">
                    <div className="min-w-0 flex-1">
                      <Link href={`/clients/${post.clientId}/content`} className="block truncate text-sm font-medium hover:underline">{post.title}</Link>
                      <p className="text-xs text-muted-foreground">{post.clientName} · {formatDateTime(post.publishAt)}</p>
                    </div>
                    <StatusBadge of={POST_STATUS} value={post.status} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
          <CardContent><ActivityFeed items={activity} showClient /></CardContent>
        </Card>
      </div>
    </div>
  );
}

function Kpi({ label, value, hint, warn, href }: { label: string; value: string | number; hint: string; warn?: boolean; href: string }) {
  return (
    <Link href={href} className="rounded-xl bg-card p-4 ring-1 ring-foreground/10 transition-shadow hover:shadow-md">
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">{value}</p>
      <p className={cn("mt-1 text-xs", warn ? "font-medium text-amber-700" : "text-muted-foreground")}>{hint}</p>
    </Link>
  );
}

function greeting() {
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(new Date()));
  return hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
}
