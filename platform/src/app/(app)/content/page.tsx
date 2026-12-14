import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight, Lightbulb, Plus } from "lucide-react";
import { cn } from "cn";
import { FilterSelect } from "@/components/filter-select";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PostChip } from "@/features/posts/components/post-chip";
import { PostDialog } from "@/features/posts/components/post-dialog";
import { postFormOptions } from "@/features/posts/options";
import { listPostsInMonth, listUndatedPosts } from "@/features/posts/queries";
import { calendarDays, dayOf, formatMonth, monthOf, shiftMonth, today } from "@/lib/time";

export const metadata = { title: "Content" };

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function ContentPage(props: PageProps<"/content">) {
  return (
    <>
      <PageHeader title="Content" description="The social media calendar for every client we post for." />
      <Suspense fallback={<CardsSkeleton count={1} className="h-[36rem] md:col-span-2 xl:col-span-3" />}>
        <Calendar searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function Calendar({ searchParams }: { searchParams: PageProps<"/content">["searchParams"] }) {
  // Request data first: "today" may only be read once the page is known to render per request.
  const [params, options] = await Promise.all([searchParams, postFormOptions()]);
  const now = today();
  const month = typeof params.month === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(params.month) ? params.month : monthOf(now);
  const clientId = options.clients.find((c) => c.value === params.client)?.value;
  const [posts, undated] = await Promise.all([listPostsInMonth(month, clientId), listUndatedPosts(clientId)]);

  const byDay = Map.groupBy(posts, (post) => dayOf(post.publishAt!));
  const monthHref = (target: string) => `/content?${new URLSearchParams({ month: target, ...(clientId && { client: clientId }) })}`;

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_18rem]">
      <section aria-label={formatMonth(month)} className="grid content-start gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="mr-2 text-lg font-semibold">{formatMonth(month)}</h2>
          <Button variant="outline" size="icon-sm" asChild><Link href={monthHref(shiftMonth(month, -1))} aria-label="Previous month"><ChevronLeft /></Link></Button>
          <Button variant="outline" size="sm" asChild><Link href={monthHref(monthOf(now))}>Today</Link></Button>
          <Button variant="outline" size="icon-sm" asChild><Link href={monthHref(shiftMonth(month, 1))} aria-label="Next month"><ChevronRight /></Link></Button>
          <div className="ml-auto flex flex-wrap gap-2">
            <FilterSelect param="client" label="Filter by client" allLabel="All clients" options={options.clients} />
            <PostDialog clientId={clientId} options={options} trigger={<Button><Plus /> Plan a post</Button>} />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
          <div className="grid min-w-[48rem] grid-cols-7">
            {WEEKDAYS.map((d) => <div key={d} className="border-b px-2 py-2 text-xs font-medium text-muted-foreground">{d}</div>)}
            {calendarDays(month).map((day) => {
              const inMonth = monthOf(day) === month;
              return (
                <div key={day} className={cn("group relative min-h-28 border-b border-l p-1.5 [&:nth-child(7n+1)]:border-l-0", !inMonth && "bg-muted/40")}>
                  <div className="mb-1 flex items-center justify-between">
                    <span className={cn("grid size-6 place-items-center rounded-full text-xs tabular-nums",
                      day === now ? "bg-primary font-semibold text-primary-foreground" : inMonth ? "" : "text-muted-foreground")}>
                      {Number(day.slice(8))}
                    </span>
                    <PostDialog day={day} clientId={clientId} options={options} trigger={
                      <Button variant="ghost" size="icon-xs" className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100" aria-label={`Plan a post on ${day}`}>
                        <Plus />
                      </Button>
                    } />
                  </div>
                  <div className="grid gap-1">
                    {(byDay.get(day) ?? []).map((post) => <PostChip key={post.id} post={post} options={options} showClient={!clientId} />)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Card className="content-start self-start">
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Lightbulb className="size-4 text-brand" /> Without a date</CardTitle>
          <CardDescription>Ideas and drafts waiting for a slot.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-1.5">
          {undated.length === 0 && <p className="text-sm text-muted-foreground">Nothing waiting.</p>}
          {undated.map((post) => <PostChip key={post.id} post={post} options={options} showClient={!clientId} />)}
        </CardContent>
      </Card>
    </div>
  );
}
