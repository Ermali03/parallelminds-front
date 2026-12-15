"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "cn";

const TABS = [
  { segment: "", label: "Overview" },
  { segment: "/websites", label: "Websites" },
  { segment: "/social", label: "Social" },
  { segment: "/work", label: "Work" },
  { segment: "/content", label: "Content" },
  { segment: "/invoices", label: "Invoices" },
] as const;

export function ClientTabs({ clientId }: { clientId: string }) {
  const pathname = usePathname();
  const base = `/clients/${clientId}`;
  return (
    <nav aria-label="Client sections" className="-mb-px flex gap-1 overflow-x-auto [scrollbar-width:none]">
      {TABS.map(({ segment, label }) => {
        const href = base + segment;
        const active = pathname === href;
        return (
          <Link key={label} href={href} aria-current={active ? "page" : undefined}
            className={cn(
              "border-b-2 px-3 pt-1 pb-2.5 text-sm whitespace-nowrap transition-colors",
              active ? "border-brand font-medium text-foreground" : "border-transparent text-muted-foreground hover:text-foreground",
            )}>
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
