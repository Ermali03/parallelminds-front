import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { MobileNav } from "@/components/shell/mobile-nav";
import { Nav, NavLinks } from "@/components/shell/nav";
import { UserMenu, UserMenuSkeleton } from "@/components/shell/user-menu";

/** The signed-in shell. Static, so it renders instantly; each page streams its own data. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  const userMenu = (
    <Suspense fallback={<UserMenuSkeleton />}>
      <UserMenu />
    </Suspense>
  );

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <header className="sticky top-0 z-30 flex items-center justify-between bg-sidebar px-4 py-3 text-sidebar-foreground lg:hidden">
        <Link href="/" aria-label="Dashboard"><Logo /></Link>
        <MobileNav footer={userMenu} />
      </header>

      <aside className="hidden w-64 shrink-0 flex-col bg-sidebar p-4 text-sidebar-foreground lg:sticky lg:top-0 lg:flex lg:h-screen">
        <Link href="/" aria-label="Dashboard" className="mb-8 px-2 pt-2"><Logo /></Link>
        <Suspense fallback={<NavLinks />}>
          <Nav />
        </Suspense>
        <div className="mt-auto">{userMenu}</div>
      </aside>

      <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        <div className="mx-auto max-w-7xl">{children}</div>
      </main>
    </div>
  );
}
