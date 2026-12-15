import { z } from "zod";
import { parseEuro } from "./money";

// Building blocks for form schemas. Form fields arrive as strings; empty or absent ones become null.

const blankToNull = (value: unknown) =>
  value === undefined || (typeof value === "string" && value.trim() === "") ? null : value;
const nullable = <T extends z.ZodType>(schema: T) => z.preprocess(blankToNull, schema.nullable());

export const id = z.uuid("Invalid reference");

export const optionalId = nullable(id);

export const text = (max = 200) =>
  z.string("Required").trim().min(1, "Required").max(max, `Use at most ${max} characters`);

export const optionalText = (max = 200) => nullable(z.string().trim().max(max, `Use at most ${max} characters`));

export const email = z.string("Required").trim().toLowerCase().pipe(z.email("Enter a valid email address"));

export const optionalEmail = nullable(z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address")));

export const optionalPhone = nullable(z.string().trim().regex(/^\+?[0-9 ()/.-]{6,25}$/, "Enter a valid phone number"));

/** Accepts "example.com/page" as well as full URLs; always stored with a scheme. */
export const optionalUrl = nullable(
  z
    .string()
    .trim()
    .max(500)
    .transform((value) => (/^https?:\/\//i.test(value) ? value : `https://${value}`))
    .pipe(z.url({ protocol: /^https?$/, message: "Enter a valid web address" })),
);

export const day = z.iso.date("Enter a valid date");

export const optionalDay = nullable(day);

export const optionalLocalDateTime = nullable(
  z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, "Enter a valid date and time"),
);

/** Euro amount typed by a person → integer cents. */
export const euroCents = z.string("Required").transform((value, ctx) => {
  const cents = parseEuro(value);
  if (cents === null || cents > 100_000_000) {
    ctx.addIssue({ code: "custom", message: "Enter an amount like 450 or 1.200,50" });
    return z.NEVER;
  }
  return cents;
});

/** "18", "18.5" or "18,5" → a percentage between 0 and 100 with at most two decimals. */
export const percent = z.string("Required").transform((value, ctx) => {
  const rate = Number(value.trim().replace(",", "."));
  if (value.trim() === "" || !Number.isFinite(rate) || rate < 0 || rate > 100) {
    ctx.addIssue({ code: "custom", message: "Enter a percentage from 0 to 100" });
    return z.NEVER;
  }
  return Math.round(rate * 100) / 100;
});

/** A checkbox is "on" when ticked and missing otherwise. */
export const checkbox = z.preprocess((value) => value === "on" || value === "true", z.boolean());

/** Repeated form fields (checkbox groups) → array, whether zero, one or many were ticked. */
export const many = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value == null ? [] : Array.isArray(value) ? value : [value]), z.array(schema));

export const enumOf = <V extends string>(values: readonly [V, ...V[]]) => z.enum(values, "Choose an option");

/** FormData → plain object; keys that repeat become arrays. */
export function formToObject(formData: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of formData) {
    if (typeof value !== "string") continue;
    const existing = out[key];
    out[key] = existing === undefined ? value : Array.isArray(existing) ? [...existing, value] : [existing, value];
  }
  return out;
}

/** First message per field, keyed by the top-level field name. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
