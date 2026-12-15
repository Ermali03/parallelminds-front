"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Building2, CalendarDays, Globe, LayoutDashboard, Receipt, SquareKanban, Users } from "lucide-react";
import { cn } from "cn";

const ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/clients", label: "Clients", icon: Building2 },
  { href: "/work", label: "Work", icon: SquareKanban },
  { href: "/content", label: "Content", icon: CalendarDays },
  { href: "/websites", label: "Websites", icon: Globe },
  { href: "/invoices", label: "Invoices", icon: Receipt },
  { href: "/team", label: "Team", icon: Users },
] as const;

/** The main menu, with the current section highlighted. */
export function Nav({ onNavigate }: { onNavigate?: () => void }) {
  return <NavLinks pathname={usePathname()} onNavigate={onNavigate} />;
}

/** The links alone: also the instant fallback while the current URL is not known yet. */
export function NavLinks({ pathname, onNavigate }: { pathname?: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Main" className="grid gap-0.5">
      {ITEMS.map(({ href, label, icon: Icon }) => {
        const active = pathname !== undefined && (href === "/" ? pathname === "/" : pathname.startsWith(href));
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-sidebar-ring",
              active
                ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground",
            )}
          >
            <Icon className={cn("size-4", active && "text-sidebar-primary")} aria-hidden />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
