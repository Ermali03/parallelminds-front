import { Suspense } from "react";
import { ExternalLink, Megaphone, Pencil, Plus } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { CardsSkeleton } from "@/components/skeletons";
import { ToneBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SocialAccountDialog } from "@/features/social/components/social-account-dialog";
import { listSocialAccounts } from "@/features/social/queries";
import { SOCIAL_PLATFORM } from "@/lib/enums";
import { timeAgo } from "@/lib/time";

export const metadata = { title: "Social media" };

export default function ClientSocialPage(props: PageProps<"/clients/[id]/social">) {
  return (
    <Suspense fallback={<CardsSkeleton count={3} />}>
      <ClientSocial params={props.params} />
    </Suspense>
  );
}

async function ClientSocial({ params }: { params: PageProps<"/clients/[id]/social">["params"] }) {
  const { id } = await params;
  const accounts = await listSocialAccounts(id);
  const addButton = <SocialAccountDialog clientId={id} trigger={<Button><Plus /> Add account</Button>} />;

  if (accounts.length === 0) {
    return <EmptyState icon={Megaphone} title="No social accounts yet" action={addButton}>Add the profiles we run so posts can be planned for them.</EmptyState>;
  }

  return (
    <div className="grid gap-4">
      <div className="justify-self-end">{addButton}</div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {accounts.map((account) => (
          <Card key={account.id} className={account.isManaged ? undefined : "opacity-70"}>
            <CardHeader>
              <CardDescription>{SOCIAL_PLATFORM.label(account.platform)}</CardDescription>
              <CardTitle className="flex items-center gap-2">
                {account.url ? (
                  <a href={account.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:underline">
                    {account.handle} <ExternalLink className="size-3.5 text-muted-foreground" />
                  </a>
                ) : account.handle}
              </CardTitle>
              <CardAction>
                <SocialAccountDialog clientId={id} account={account}
                  trigger={<Button variant="ghost" size="icon-sm" aria-label={`Edit ${account.handle}`}><Pencil /></Button>} />
              </CardAction>
            </CardHeader>
            <CardContent className="grid gap-3 text-sm">
              <div className="flex flex-wrap gap-2">
                {account.isManaged ? <ToneBadge tone="accent">Managed</ToneBadge> : <ToneBadge>On file only</ToneBadge>}
                {account.postsPerWeek !== null && <ToneBadge>{account.postsPerWeek} posts / week</ToneBadge>}
              </div>
              <dl className="grid grid-cols-2 gap-3">
                <div><dt className="text-xs text-muted-foreground">Planned</dt><dd>{account.scheduledPosts} upcoming</dd></div>
                <div><dt className="text-xs text-muted-foreground">Last published</dt><dd>{account.lastPublishedAt ? timeAgo(account.lastPublishedAt) : "—"}</dd></div>
              </dl>
              {account.notes && <p className="whitespace-pre-line text-muted-foreground">{account.notes}</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
