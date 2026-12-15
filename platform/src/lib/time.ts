/**
 * The agency works on Kosovo time. Calendar days ("YYYY-MM-DD") are plain strings and all
 * arithmetic on them happens in UTC, so daylight saving never moves a due date.
 */
export const TIME_ZONE = "Europe/Belgrade";

const DAY_MS = 86_400_000;

function zonedParts(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE, hourCycle: "h23",
    year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) => Number(parts.find((p) => p.type === type)!.value);
  return { year: get("year"), month: get("month"), day: get("day"), hour: get("hour"), minute: get("minute"), second: get("second") };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Today's calendar day in the agency's time zone. */
export function today(): string {
  return dayOf(new Date());
}

/** The calendar day an instant falls on, in the agency's time zone. */
export function dayOf(instant: Date): string {
  const p = zonedParts(instant);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}`;
}

export function addDays(day: string, amount: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + amount * DAY_MS).toISOString().slice(0, 10);
}

/** Whole days from `from` to `to` (negative when `to` is earlier). */
export function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / DAY_MS);
}

/** "YYYY-MM-DDTHH:mm" on the agency's wall clock → the exact instant. */
export function fromLocalDateTime(local: string): Date {
  const [day, time = "00:00"] = local.split("T");
  const [year, month, date] = day.split("-").map(Number);
  const [hour, minute] = time.split(":").map(Number);
  const wallClock = Date.UTC(year, month - 1, date, hour, minute);
  const offset = (at: number) => {
    const p = zonedParts(new Date(at));
    return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(at / 1000) * 1000;
  };
  const first = wallClock - offset(wallClock);
  return new Date(wallClock - offset(first));
}

/** The exact instant → "YYYY-MM-DDTHH:mm" for a datetime-local input. */
export function toLocalDateTime(instant: Date): string {
  const p = zonedParts(instant);
  return `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`;
}

const dayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const shortDayFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const timeFormat = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE });
const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: TIME_ZONE,
});

/** "14 Dec 2026"; the year is dropped when `short`. */
export function formatDay(day: string | null | undefined, { short = false } = {}): string {
  if (!day) return "—";
  return (short ? shortDayFormat : dayFormat).format(new Date(`${day}T00:00:00Z`));
}

export function formatTime(instant: Date): string {
  return timeFormat.format(instant);
}

export function formatDateTime(instant: Date | null | undefined): string {
  return instant ? dateTimeFormat.format(instant) : "—";
}

/** "today", "tomorrow", "in 3 days", "2 days ago". */
export function relativeDay(day: string, from = today()): string {
  const diff = daysBetween(from, day);
  if (diff === 0) return "today";
  if (diff === 1) return "tomorrow";
  if (diff === -1) return "yesterday";
  return diff > 0 ? `in ${diff} days` : `${-diff} days ago`;
}

/** "5 min ago", "3 h ago", or a date for anything older than a day. */
export function timeAgo(instant: Date, now = Date.now()): string {
  const minutes = Math.round((now - instant.getTime()) / 60_000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} h ago`;
  return formatDay(dayOf(instant), { short: true });
}

/** "2026-12" for the month containing `day`. */
export const monthOf = (day: string) => day.slice(0, 7);

export function shiftMonth(month: string, amount: number): string {
  const [year, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(year, m - 1 + amount, 1));
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}`;
}

export function formatMonth(month: string): string {
  return new Date(`${month}-01T00:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });
}

/** The Monday of the week that contains `day`. */
export function weekStart(day: string): string {
  return addDays(day, -((new Date(`${day}T00:00:00Z`).getUTCDay() + 6) % 7));
}

/** "Mon 15", "Tue 16" for compact day headings. */
export function formatWeekday(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", timeZone: "UTC" });
}

/** Every day shown on a Monday-first month calendar, padded to whole weeks. */
export function calendarDays(month: string): string[] {
  const start = weekStart(`${month}-01`);
  const last = addDays(`${shiftMonth(month, 1)}-01`, -1);
  const total = Math.ceil((daysBetween(start, last) + 1) / 7) * 7;
  return Array.from({ length: total }, (_, i) => addDays(start, i));
}
