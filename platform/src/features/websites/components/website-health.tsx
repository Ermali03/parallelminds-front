import { cn } from "cn";
import type { Website } from "../queries";
import { dayOf, timeAgo } from "@/lib/time";
import { DueLabel } from "@/components/due-label";

/** Up/down from the latest check, with response time or the error. */
export function WebsiteHealth({ website, detailed = false }: { website: Website; detailed?: boolean }) {
  if (website.status !== "live") return <span className="text-sm text-muted-foreground">Not monitored</span>;
  if (!website.checkedAt) return <span className="text-sm text-muted-foreground">Not checked yet</span>;
  return (
    <span className="inline-flex flex-col text-sm">
      <span className="inline-flex items-center gap-2">
        <span className={cn("size-2 rounded-full", website.up ? "bg-emerald-500" : "bg-red-500")} aria-hidden />
        <span className={cn(!website.up && "font-medium text-destructive")}>
          {website.up ? `Up · ${website.responseMs} ms` : "Down"}
        </span>
      </span>
      {detailed && (
        <span className="text-xs text-muted-foreground">
          {!website.up && website.checkError ? `${website.checkError} · ` : ""}
          checked {timeAgo(website.checkedAt)}{website.uptime !== null && ` · ${website.uptime}% uptime (30 days)`}
        </span>
      )}
    </span>
  );
}

export function SslExpiry({ website }: { website: Website }) {
  if (!website.sslExpiresAt) return <span className="text-muted-foreground">—</span>;
  return <DueLabel day={dayOf(website.sslExpiresAt)} warnWithin={14} />;
}
