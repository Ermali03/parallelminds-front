import Link from "next/link";
import { LogOut, UserCog } from "lucide-react";
import { Initials } from "@/components/initials";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/features/auth/actions";

/** Who is signed in, with links to their account and to sign out. Streams in: it reads the session. */
export async function UserMenu() {
  const user = await getCurrentUser();
  if (!user) return null;
  return (
    <div className="border-t border-sidebar-border pt-3">
      <Link href="/account" className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-sidebar-accent/60">
        <Initials name={user.name} />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-sm font-medium">{user.name}</span>
          <span className="block truncate text-xs text-sidebar-foreground/60">{user.email}</span>
        </span>
        <UserCog className="size-4 text-sidebar-foreground/60" aria-label="Account settings" />
      </Link>
      <form action={logout}>
        <button type="submit" className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-sidebar-foreground/70 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground">
          <LogOut className="size-4" aria-hidden /> Sign out
        </button>
      </form>
    </div>
  );
}

export function UserMenuSkeleton() {
  return (
    <div className="flex items-center gap-3 border-t border-sidebar-border px-2 pt-5">
      <Skeleton className="size-8 rounded-full bg-sidebar-accent" />
      <Skeleton className="h-4 flex-1 bg-sidebar-accent" />
    </div>
  );
}
