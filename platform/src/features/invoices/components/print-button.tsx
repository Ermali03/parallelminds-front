"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Opens the browser's print dialog, where "Save as PDF" produces the file to send. */
export function PrintButton({ label }: { label: string }) {
  return <Button onClick={() => window.print()}><Printer /> {label}</Button>;
}
