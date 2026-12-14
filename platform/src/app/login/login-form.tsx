"use client";

import { use } from "react";
import { LogIn } from "lucide-react";
import { SubmitButton, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { login } from "@/features/auth/actions";

export function LoginForm({ next }: { next: Promise<string | undefined> }) {
  const nextPath = use(next);
  return (
    <Form action={login}>
      {nextPath && <input type="hidden" name="next" value={nextPath} />}
      <TextField name="email" label="Email" type="email" autoComplete="username" inputMode="email" autoFocus required />
      <TextField name="password" label="Password" type="password" autoComplete="current-password" required />
      <SubmitButton className="mt-2 h-10 w-full"><LogIn /> Sign in</SubmitButton>
    </Form>
  );
}
