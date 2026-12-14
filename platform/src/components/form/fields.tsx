"use client";

import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useFormStatus } from "./form";

type ControlProps = { id: string; name: string; "aria-invalid"?: true; "aria-describedby"?: string };

type FieldProps = { name: string; label: string; hint?: string; required?: boolean; className?: string };

/** Label, control and the field's error from the surrounding <Form>, wired up for screen readers. */
export function Field({ name, label, hint, required, className, children }: FieldProps & {
  children: (control: ControlProps) => ReactNode;
}) {
  const id = `${useId()}-${name}`;
  const error = useFormStatus().errors[name];
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("grid min-w-0 content-start gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive" aria-hidden>*</span>}
      </Label>
      {children({ id, name, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error ? (
        <p id={`${id}-error`} className="text-xs text-destructive">{error}</p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}

type InputProps = Omit<ComponentProps<typeof Input>, "name" | "id">;

export function TextField({ name, label, hint, required, className, ...input }: FieldProps & InputProps) {
  return (
    <Field name={name} label={label} hint={hint} required={required} className={className}>
      {(control) => <Input {...control} {...input} />}
    </Field>
  );
}

export function TextareaField({ name, label, hint, required, className, ...textarea }: FieldProps & Omit<ComponentProps<"textarea">, "name" | "id">) {
  return (
    <Field name={name} label={label} hint={hint} required={required} className={className}>
      {(control) => <Textarea {...control} {...textarea} />}
    </Field>
  );
}

export type SelectOption = { value: string; label: string };

/** Native select: accessible, works with FormData, and needs no client state. */
export function NativeSelect({ className, ...props }: ComponentProps<"select">) {
  return (
    <select
      {...props}
      className={cn(
        "h-8 w-full min-w-0 rounded-lg border border-input bg-transparent px-2 text-sm transition-colors outline-none",
        "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50",
        "aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20",
        className,
      )}
    />
  );
}

export function SelectField({ name, label, hint, required, className, options, placeholder, ...select }: FieldProps & {
  options: SelectOption[];
  /** Adds an empty first option, e.g. "Nobody" or "No website". */
  placeholder?: string;
} & Omit<ComponentProps<"select">, "name" | "id">) {
  return (
    <Field name={name} label={label} hint={hint} required={required} className={className}>
      {(control) => (
        <NativeSelect {...control} {...select}>
          {placeholder !== undefined && <option value="">{placeholder}</option>}
          {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </NativeSelect>
      )}
    </Field>
  );
}

export function CheckboxField({ name, label, hint, defaultChecked, className }: {
  name: string; label: string; hint?: string; defaultChecked?: boolean; className?: string;
}) {
  const id = `${useId()}-${name}`;
  return (
    <label htmlFor={id} className={cn("flex items-start gap-2.5 text-sm", className)}>
      <input id={id} name={name} type="checkbox" defaultChecked={defaultChecked} className="mt-0.5 size-4 accent-primary" />
      <span>
        {label}
        {hint && <span className="block text-xs text-muted-foreground">{hint}</span>}
      </span>
    </label>
  );
}

export function SubmitButton({ children, className, ...props }: ComponentProps<typeof Button>) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} aria-busy={pending} className={className} {...props}>
      {pending ? "Saving…" : children}
    </Button>
  );
}

/** Side-by-side fields on wider screens. */
export function FieldRow({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("grid gap-4 sm:grid-cols-2", className)}>{children}</div>;
}
