import Link from "next/link";
import { Suspense } from "react";
import { ExternalLink, Globe, Plus, RefreshCw } from "lucide-react";
import { DueLabel } from "@/components/due-label";
import { EmptyState } from "@/components/empty-state";
import { ActionButton } from "@/components/form/action-button";
import { PageHeader } from "@/components/page-header";
import { TableSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { clientOptions } from "@/features/clients/queries";
import { checkAllWebsites } from "@/features/websites/actions";
import { SslExpiry, WebsiteHealth } from "@/features/websites/components/website-health";
import { WebsiteDialog } from "@/features/websites/components/website-dialog";
import { listWebsites } from "@/features/websites/queries";
import { WEBSITE_STATUS } from "@/lib/enums";

export const metadata = { title: "Websites" };

export default function WebsitesPage() {
  return (
    <>
      <PageHeader
        title="Websites"
        description="Every site we build or look after, with uptime, certificates and renewals. Live sites are checked every morning."
        actions={<ActionButton variant="outline" action={checkAllWebsites} pendingLabel="Checking…"><RefreshCw /> Check all now</ActionButton>}
      />
      <Suspense fallback={<TableSkeleton />}>
        <WebsiteTable />
      </Suspense>
    </>
  );
}

async function WebsiteTable() {
  const [websites, clients] = await Promise.all([listWebsites(), clientOptions()]);
  const addButton = <WebsiteDialog clients={clients} trigger={<Button><Plus /> Add website</Button>} />;

  if (websites.length === 0) {
    return <EmptyState icon={Globe} title="No websites yet" action={addButton}>Add the sites you build and maintain to keep an eye on them.</EmptyState>;
  }

  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{addButton}</div>
      <div className="overflow-x-auto rounded-xl bg-card ring-1 ring-foreground/10">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="pl-4">Website</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Health</TableHead>
              <TableHead>Certificate</TableHead>
              <TableHead>Domain renews</TableHead>
              <TableHead>Hosting renews</TableHead>
              <TableHead className="pr-4"><span className="sr-only">Edit</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {websites.map((website) => (
              <TableRow key={website.id}>
                <TableCell className="pl-4">
                  <a href={`https://${website.domain}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium hover:underline">
                    {website.domain} <ExternalLink className="size-3 text-muted-foreground" />
                  </a>
                  <p className="text-xs text-muted-foreground">
                    <Link href={`/clients/${website.clientId}/websites`} className="hover:underline">{website.clientName}</Link>
                    {[website.stack, website.hosting].filter(Boolean).map((s) => ` · ${s}`)}
                  </p>
                </TableCell>
                <TableCell><StatusBadge of={WEBSITE_STATUS} value={website.status} /></TableCell>
                <TableCell><WebsiteHealth website={website} /></TableCell>
                <TableCell><SslExpiry website={website} /></TableCell>
                <TableCell><DueLabel day={website.domainRenewsOn} /></TableCell>
                <TableCell><DueLabel day={website.hostingRenewsOn} /></TableCell>
                <TableCell className="pr-4 text-right">
                  <WebsiteDialog website={website} trigger={<Button variant="ghost" size="sm">Edit</Button>} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
