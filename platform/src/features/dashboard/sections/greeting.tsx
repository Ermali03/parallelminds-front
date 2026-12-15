import { requireUser } from "@/lib/auth";
import { TIME_ZONE } from "@/lib/time";

/** "Good afternoon, Ermal" and today's date, on the agency's clock. */
export async function Greeting() {
  const user = await requireUser();
  const now = new Date();
  const hour = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: TIME_ZONE }).format(now));
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const date = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: TIME_ZONE });
  return (
    <>
      <h1 className="text-2xl font-semibold tracking-tight">{greeting}, {user.name.split(" ")[0]}</h1>
      <p className="mt-1 text-sm text-muted-foreground">{date} · here is how the agency is doing.</p>
    </>
  );
}
