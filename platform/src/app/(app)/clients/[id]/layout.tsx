import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, Pencil } from "lucide-react";
import { Initials } from "@/components/initials";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ClientTabs } from "@/features/clients/components/client-tabs";
import { getClient } from "@/features/clients/queries";
import { CLIENT_STATUS } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { formatDay } from "@/lib/time";

/** "LUDent Clinic" on the overview, "Websites · LUDent Clinic" on a tab. */
export async function generateMetadata({ params }: LayoutProps<"/clients/[id]">): Promise<Metadata> {
  const { name } = await getClient((await params).id);
  return { title: { default: name, template: `%s · ${name}` } };
}

export default function ClientLayout({ children, params }: LayoutProps<"/clients/[id]">) {
  return (
    <>
      <Link href="/clients" className="mb-4 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
        <ChevronLeft className="size-4" /> Clients
      </Link>
      <Suspense fallback={<HeaderSkeleton />}>
        <ClientHeader params={params} />
      </Suspense>
      {children}
    </>
  );
}

async function ClientHeader({ params }: { params: LayoutProps<"/clients/[id]">["params"] }) {
  const client = await getClient((await params).id);
  const facts = [
    client.industry,
    [client.city, client.country].filter(Boolean).join(", "),
    client.managerName && `Managed by ${client.managerName}`,
    client.clientSince && `Client since ${formatDay(client.clientSince)}`,
  ].filter(Boolean);

  return (
    <header className="mb-6 border-b">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5">
        <div className="flex min-w-0 items-center gap-4">
          <Initials name={client.name} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-semibold tracking-tight">{client.name}</h1>
              <StatusBadge of={CLIENT_STATUS} value={client.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{facts.join(" · ") || "No details yet"}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          {client.mrrCents > 0 && (
            <div className="text-right">
              <p className="font-mono text-lg font-semibold tabular-nums">{formatEuro(client.mrrCents)}</p>
              <p className="text-xs text-muted-foreground">per month</p>
            </div>
          )}
          <Button variant="outline" asChild><Link href={`/clients/${client.id}/edit`}><Pencil /> Edit</Link></Button>
        </div>
      </div>
      <ClientTabs clientId={client.id} />
    </header>
  );
}

function HeaderSkeleton() {
  return (
    <div className="mb-6 flex items-center gap-4 border-b pb-14">
      <Skeleton className="size-12 rounded-xl" />
      <div className="space-y-2"><Skeleton className="h-7 w-56" /><Skeleton className="h-4 w-80" /></div>
    </div>
  );
}
