import { Suspense } from "react";
import { ExternalLink, GitBranch, Globe, Pencil, Plus, RefreshCw } from "lucide-react";
import { DueLabel } from "@/components/due-label";
import { EmptyState } from "@/components/empty-state";
import { ActionButton } from "@/components/form/action-button";
import { CardsSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { checkWebsite } from "@/features/websites/actions";
import { SslExpiry, WebsiteHealth } from "@/features/websites/components/website-health";
import { WebsiteDialog } from "@/features/websites/components/website-dialog";
import { listWebsites } from "@/features/websites/queries";
import { WEBSITE_STATUS } from "@/lib/enums";
import { formatDay } from "@/lib/time";

export const metadata = { title: "Websites" };

export default function ClientWebsitesPage(props: PageProps<"/clients/[id]/websites">) {
  return (
    <Suspense fallback={<CardsSkeleton count={2} className="h-56" />}>
      <ClientWebsites params={props.params} />
    </Suspense>
  );
}

async function ClientWebsites({ params }: { params: PageProps<"/clients/[id]/websites">["params"] }) {
  const { id } = await params;
  const websites = await listWebsites({ clientId: id });
  const addButton = <WebsiteDialog clientId={id} trigger={<Button><Plus /> Add website</Button>} />;

  if (websites.length === 0) {
    return <EmptyState icon={Globe} title="No websites yet" action={addButton}>Add the sites we build or maintain for this client.</EmptyState>;
  }

  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{addButton}</div>
      <div className="grid gap-4 lg:grid-cols-2">
        {websites.map((website) => (
          <Card key={website.id}>
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                <a href={`https://${website.domain}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                  {website.domain} <ExternalLink className="size-3.5 text-muted-foreground" />
                </a>
                <StatusBadge of={WEBSITE_STATUS} value={website.status} />
              </CardTitle>
              <CardDescription>{[website.stack, website.hosting && `on ${website.hosting}`].filter(Boolean).join(" ") || "Stack not recorded"}</CardDescription>
              <CardAction>
                <WebsiteDialog website={website} trigger={<Button variant="ghost" size="icon-sm" aria-label={`Edit ${website.domain}`}><Pencil /></Button>} />
              </CardAction>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-start justify-between gap-3 rounded-lg bg-muted/60 p-3">
                <WebsiteHealth website={website} detailed />
                {website.status === "live" && (
                  <ActionButton variant="outline" size="sm" action={checkWebsite.bind(null, website.id)} pendingLabel="Checking…">
                    <RefreshCw /> Check now
                  </ActionButton>
                )}
              </div>
              <dl className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-4">
                <Fact label="Launched">{formatDay(website.launchedOn)}</Fact>
                <Fact label="Certificate"><SslExpiry website={website} /></Fact>
                <Fact label="Domain renews"><DueLabel day={website.domainRenewsOn} /></Fact>
                <Fact label="Hosting renews"><DueLabel day={website.hostingRenewsOn} /></Fact>
              </dl>
              {(website.repositoryUrl || website.notes) && (
                <div className="grid gap-2 border-t pt-3 text-sm">
                  {website.repositoryUrl && (
                    <a href={website.repositoryUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground hover:underline">
                      <GitBranch className="size-3.5" /> {website.repositoryUrl.replace(/^https?:\/\//, "")}
                    </a>
                  )}
                  {website.notes && <p className="whitespace-pre-line text-muted-foreground">{website.notes}</p>}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
