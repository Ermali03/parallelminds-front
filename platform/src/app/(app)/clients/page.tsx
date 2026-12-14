import Link from "next/link";
import { Suspense } from "react";
import { Building2, Plus } from "lucide-react";
import { cn } from "cn";
import { EmptyState } from "@/components/empty-state";
import { Initials } from "@/components/initials";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { clientStatusCounts, listClients } from "@/features/clients/queries";
import { CLIENT_STATUS, type ClientStatus } from "@/lib/enums";
import { formatEuro } from "@/lib/money";

export const metadata = { title: "Clients" };

type SearchParams = PageProps<"/clients">["searchParams"];

export default function ClientsPage(props: PageProps<"/clients">) {
  return (
    <>
      <PageHeader
        title="Clients"
        description="Everyone we build for and look after."
        actions={<Button asChild><Link href="/clients/new"><Plus /> New client</Link></Button>}
      />
      <Suspense fallback={<TableSkeleton />}>
        <ClientDirectory searchParams={props.searchParams} />
      </Suspense>
    </>
  );
}

async function ClientDirectory({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const status = CLIENT_STATUS.values.find((value) => value === params.status);
  const [clients, counts] = await Promise.all([listClients({ query, status }), clientStatusCounts()]);
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);

  const filterHref = (next?: ClientStatus) => {
    const search = new URLSearchParams({ ...(query && { q: query }), ...(next && { status: next }) });
    return `/clients${search.size ? `?${search}` : ""}`;
  };

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <form role="search" className="w-full sm:max-w-xs">
          {status && <input type="hidden" name="status" value={status} />}
          <Input name="q" defaultValue={query} placeholder="Search name, industry, city…" aria-label="Search clients" />
        </form>
        <nav aria-label="Filter by status" className="flex flex-wrap gap-1 text-sm">
          <FilterLink href={filterHref()} active={!status} label="All" count={total} />
          {CLIENT_STATUS.entries.map(({ value, label }) => (
            <FilterLink key={value} href={filterHref(value)} active={status === value} label={label} count={counts[value] ?? 0} />
          ))}
        </nav>
      </div>

      {clients.length === 0 ? (
        <EmptyState icon={Building2} title={query || status ? "No clients match" : "No clients yet"}
          action={!query && !status && <Button asChild><Link href="/clients/new"><Plus /> Add your first client</Link></Button>}>
          {query || status ? "Try another search or filter." : "Add a client to start tracking their websites, social media and work."}
        </EmptyState>
      ) : (
        <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-4">Client</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead className="text-right">Monthly</TableHead>
                <TableHead className="text-right">Websites</TableHead>
                <TableHead className="text-right">Social</TableHead>
                <TableHead className="pr-4 text-right">Open tasks</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} className="relative">
                  <TableCell className="pl-4">
                    <Link href={`/clients/${client.id}`} className="flex items-center gap-3 after:absolute after:inset-0">
                      <Initials name={client.name} />
                      <span className="min-w-0">
                        <span className="block font-medium">{client.name}</span>
                        <span className="block text-xs text-muted-foreground">
                          {[client.industry, client.city].filter(Boolean).join(" · ") || "—"}
                        </span>
                      </span>
                    </Link>
                  </TableCell>
                  <TableCell><StatusBadge of={CLIENT_STATUS} value={client.status} /></TableCell>
                  <TableCell className="text-muted-foreground">{client.managerName ?? "—"}</TableCell>
                  <TableCell className="text-right font-mono tabular-nums">{client.mrrCents ? formatEuro(client.mrrCents) : "—"}</TableCell>
                  <TableCell className="text-right tabular-nums">{client.websites || "—"}</TableCell>
                  <TableCell className="text-right tabular-nums">{client.socialAccounts || "—"}</TableCell>
                  <TableCell className="pr-4 text-right tabular-nums">{client.openTasks || "—"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}

function FilterLink({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link href={href} aria-current={active ? "page" : undefined}
      className={cn("rounded-lg px-2.5 py-1.5 transition-colors", active ? "bg-card font-medium shadow-sm ring-1 ring-foreground/10" : "text-muted-foreground hover:text-foreground")}>
      {label} <span className="ml-0.5 text-xs text-muted-foreground tabular-nums">{count}</span>
    </Link>
  );
}
