// The TypeScript side of every Postgres enum (db/migrations): values, labels and badge tones in one place.

export type Tone = "neutral" | "info" | "success" | "warning" | "danger" | "accent";

type Option = { label: string; tone?: Tone };

function defineEnum<const T extends Record<string, Option>>(options: T) {
  type Value = keyof T & string;
  const values = Object.keys(options) as [Value, ...Value[]];
  return {
    values,
    entries: values.map((value) => ({ value, label: options[value].label })),
    label: (value: Value) => options[value].label,
    tone: (value: Value): Tone => options[value].tone ?? "neutral",
  };
}

export type EnumDef<V extends string = string> = {
  values: readonly V[];
  entries: { value: V; label: string }[];
  label: (value: V) => string;
  tone: (value: V) => Tone;
};
export type ValueOf<E> = E extends EnumDef<infer V> ? V : never;

export const ROLE = defineEnum({
  admin: { label: "Admin", tone: "accent" },
  member: { label: "Member" },
});

export const CLIENT_STATUS = defineEnum({
  lead: { label: "Lead", tone: "info" },
  onboarding: { label: "Onboarding", tone: "warning" },
  active: { label: "Active", tone: "success" },
  paused: { label: "Paused", tone: "neutral" },
  former: { label: "Former", tone: "neutral" },
});

export const SERVICE_KIND = defineEnum({
  website: { label: "Website build" },
  website_care: { label: "Website care" },
  social_media: { label: "Social media" },
  seo: { label: "SEO" },
  ads: { label: "Paid ads" },
  branding: { label: "Branding" },
  hosting: { label: "Hosting" },
  content: { label: "Content & video" },
  other: { label: "Other" },
});

export const BILLING_CYCLE = defineEnum({
  monthly: { label: "per month" },
  quarterly: { label: "per quarter" },
  yearly: { label: "per year" },
  one_time: { label: "one-time" },
});

export const SERVICE_STATUS = defineEnum({
  active: { label: "Active", tone: "success" },
  paused: { label: "Paused", tone: "warning" },
  ended: { label: "Ended" },
});

export const WEBSITE_STATUS = defineEnum({
  planned: { label: "Planned", tone: "info" },
  in_development: { label: "In development", tone: "warning" },
  live: { label: "Live", tone: "success" },
  archived: { label: "Archived" },
});

export const SOCIAL_PLATFORM = defineEnum({
  instagram: { label: "Instagram" },
  facebook: { label: "Facebook" },
  tiktok: { label: "TikTok" },
  linkedin: { label: "LinkedIn" },
  youtube: { label: "YouTube" },
  x: { label: "X" },
  pinterest: { label: "Pinterest" },
  google_business: { label: "Google Business" },
});

export const POST_STATUS = defineEnum({
  idea: { label: "Idea" },
  draft: { label: "Draft", tone: "info" },
  in_review: { label: "Client review", tone: "warning" },
  approved: { label: "Approved", tone: "accent" },
  scheduled: { label: "Scheduled", tone: "accent" },
  published: { label: "Published", tone: "success" },
});

export const TASK_KIND = defineEnum({
  build: { label: "Build" },
  maintenance: { label: "Maintenance" },
  content: { label: "Content" },
  seo: { label: "SEO" },
  support: { label: "Support" },
  other: { label: "Other" },
});

export const TASK_STATUS = defineEnum({
  todo: { label: "To do" },
  in_progress: { label: "In progress", tone: "info" },
  review: { label: "Review", tone: "warning" },
  done: { label: "Done", tone: "success" },
});

export const TASK_PRIORITY = defineEnum({
  low: { label: "Low" },
  normal: { label: "Normal" },
  high: { label: "High", tone: "warning" },
  urgent: { label: "Urgent", tone: "danger" },
});

export const INVOICE_STATUS = defineEnum({
  draft: { label: "Draft" },
  issued: { label: "Outstanding", tone: "info" },
  paid: { label: "Paid", tone: "success" },
  cancelled: { label: "Cancelled" },
});

export const INVOICE_LANGUAGE = defineEnum({
  sq: { label: "Shqip" },
  de: { label: "Deutsch" },
  en: { label: "English" },
});

export type Role = ValueOf<typeof ROLE>;
export type ClientStatus = ValueOf<typeof CLIENT_STATUS>;
export type ServiceKind = ValueOf<typeof SERVICE_KIND>;
export type BillingCycle = ValueOf<typeof BILLING_CYCLE>;
export type ServiceStatus = ValueOf<typeof SERVICE_STATUS>;
export type WebsiteStatus = ValueOf<typeof WEBSITE_STATUS>;
export type SocialPlatform = ValueOf<typeof SOCIAL_PLATFORM>;
export type PostStatus = ValueOf<typeof POST_STATUS>;
export type TaskKind = ValueOf<typeof TASK_KIND>;
export type TaskStatus = ValueOf<typeof TASK_STATUS>;
export type TaskPriority = ValueOf<typeof TASK_PRIORITY>;
export type InvoiceStatus = ValueOf<typeof INVOICE_STATUS>;
export type InvoiceLanguage = ValueOf<typeof INVOICE_LANGUAGE>;
