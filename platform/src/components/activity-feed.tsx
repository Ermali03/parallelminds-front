import Link from "next/link";
import type { ActivityItem } from "@/lib/activity";
import { timeAgo } from "@/lib/time";

export function ActivityFeed({ items, showClient = false }: { items: ActivityItem[]; showClient?: boolean }) {
  if (items.length === 0) return <p className="text-sm text-muted-foreground">Nothing has happened yet.</p>;
  return (
    <ol className="grid gap-3">
      {items.map((item) => (
        <li key={item.id} className="grid grid-cols-[auto_1fr] gap-x-3 text-sm">
          <span className="mt-1.5 size-1.5 rounded-full bg-brand" aria-hidden />
          <div className="min-w-0">
            <p>
              <span className="font-medium">{item.actorName ?? "Someone"}</span>{" "}
              <span className="text-muted-foreground">{lowerFirst(item.summary)}</span>
            </p>
            <p className="text-xs text-muted-foreground">
              {timeAgo(item.at)}
              {showClient && item.clientId && item.clientName && (
                <> · <Link href={`/clients/${item.clientId}`} className="hover:text-foreground hover:underline">{item.clientName}</Link></>
              )}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
