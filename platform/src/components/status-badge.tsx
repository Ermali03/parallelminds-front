import { cn } from "cn";
import type { EnumDef, Tone } from "@/lib/enums";

export const TONE_CLASSES: Record<Tone, string> = {
  neutral: "bg-muted text-muted-foreground ring-border",
  info: "bg-sky-50 text-sky-800 ring-sky-200",
  success: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  warning: "bg-amber-50 text-amber-900 ring-amber-200",
  danger: "bg-red-50 text-red-800 ring-red-200",
  accent: "bg-accent text-accent-foreground ring-teal-200",
};

export function ToneBadge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex h-5 shrink-0 items-center gap-1 rounded-full px-2 text-xs font-medium whitespace-nowrap ring-1 ring-inset", TONE_CLASSES[tone], className)}>
      {children}
    </span>
  );
}

/** A badge for any enum value, labelled and coloured from lib/enums. */
export function StatusBadge<V extends string>({ of, value, className }: { of: EnumDef<V>; value: V; className?: string }) {
  return <ToneBadge tone={of.tone(value)} className={className}>{of.label(value)}</ToneBadge>;
}
