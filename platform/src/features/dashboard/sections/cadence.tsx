import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SOCIAL_PLATFORM } from "@/lib/enums";
import { Meter } from "../components/meter";
import { socialCadence } from "../queries";

/** Are we posting what we promised? Posts dated this week against the agreed rhythm per account. */
export async function SocialCadence() {
  const accounts = await socialCadence();
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Social cadence</CardTitle>
        <CardDescription>Posts planned this week against what each client gets</CardDescription>
      </CardHeader>
      <CardContent>
        {accounts.length === 0 ? (
          <p className="text-sm text-muted-foreground">Set &quot;posts per week&quot; on managed social accounts to track the rhythm here.</p>
        ) : (
          <ul className="grid gap-4">
            {accounts.slice(0, 6).map((a) => {
              const short = a.target - a.planned;
              return (
                <li key={a.id}>
                  <Link href={`/clients/${a.clientId}/content`} className="group grid gap-1.5">
                    <span className="flex items-baseline justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate">
                        <span className="font-medium group-hover:underline">{a.clientName}</span>{" "}
                        <span className="text-muted-foreground">{SOCIAL_PLATFORM.label(a.platform)}</span>
                      </span>
                      <span className="shrink-0 text-xs tabular-nums">
                        <span className="font-semibold">{a.planned}</span><span className="text-muted-foreground"> / {a.target}</span>
                      </span>
                    </span>
                    <Meter value={a.planned} target={a.target} label={`${a.clientName} ${SOCIAL_PLATFORM.label(a.platform)}: ${a.planned} of ${a.target} posts planned`} />
                    {short > 0 && <span className="text-xs text-amber-700">{short} more to plan this week</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
