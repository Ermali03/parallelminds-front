"use client";

import { SubmitButton, TextField } from "@/components/form/fields";
import { Form } from "@/components/form/form";
import { MIN_PASSWORD_LENGTH } from "@/lib/auth/password-rules";
import { changePassword, updateProfile } from "../actions";

export function ProfileForm({ name }: { name: string }) {
  return (
    <Form action={updateProfile} className="max-w-sm">
      <TextField name="name" label="Name" required defaultValue={name} autoComplete="name" />
      <SubmitButton className="justify-self-start">Save</SubmitButton>
    </Form>
  );
}

export function PasswordForm({ email }: { email: string }) {
  return (
    <Form action={changePassword} resetOnSuccess className="max-w-sm">
      {/* Lets password managers file the new password under the right account. */}
      <input type="email" name="username" value={email} autoComplete="username" readOnly hidden />
      <TextField name="current" label="Current password" type="password" required autoComplete="current-password" />
      <TextField name="next" label="New password" type="password" required autoComplete="new-password"
        hint={`At least ${MIN_PASSWORD_LENGTH} characters. A short sentence works well.`} />
      <TextField name="confirm" label="Repeat new password" type="password" required autoComplete="new-password" />
      <SubmitButton className="justify-self-start">Change password</SubmitButton>
    </Form>
  );
}
