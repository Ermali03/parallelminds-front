"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Credentials = { name: string; email: string; password: string };

/** A freshly generated password, shown once so the admin can hand it over. */
export function CredentialsPanel({ credentials }: { credentials: Credentials }) {
  const [copied, setCopied] = useState(false);
  const text = `Email: ${credentials.email}\nPassword: ${credentials.password}`;

  return (
    <div className="grid gap-3">
      <p className="text-sm text-muted-foreground">
        Give these to {credentials.name} in person or through a password manager. The password is not shown again;
        they can change it under Account once signed in.
      </p>
      <dl className="grid gap-2 rounded-lg bg-muted p-3 font-mono text-sm">
        <div><dt className="text-xs text-muted-foreground">Email</dt><dd>{credentials.email}</dd></div>
        <div><dt className="text-xs text-muted-foreground">Password</dt><dd className="select-all">{credentials.password}</dd></div>
      </dl>
      <Button type="button" variant="outline" className="justify-self-start" onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }}>
        {copied ? <><Check /> Copied</> : <><Copy /> Copy both</>}
      </Button>
    </div>
  );
}
