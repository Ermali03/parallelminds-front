import { Suspense } from "react";
import { Mail, Pencil, Phone, Plus, Star } from "lucide-react";
import { ActivityFeed } from "@/components/activity-feed";
import { CardsSkeleton } from "@/components/skeletons";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactDialog } from "@/features/clients/components/contact-dialog";
import { DeleteNoteButton } from "@/features/clients/components/delete-note-button";
import { NoteForm } from "@/features/clients/components/note-form";
import { ServiceDialog } from "@/features/clients/components/service-dialog";
import { getClient, listContacts, listNotes, listServices } from "@/features/clients/queries";
import { recentActivity } from "@/lib/activity";
import { getCurrentUser } from "@/lib/auth";
import { BILLING_CYCLE, SERVICE_KIND, SERVICE_STATUS } from "@/lib/enums";
import { formatEuro } from "@/lib/money";
import { timeAgo } from "@/lib/time";

export default function ClientOverviewPage(props: PageProps<"/clients/[id]">) {
  return (
    <Suspense fallback={<CardsSkeleton count={4} className="h-56" />}>
      <Overview params={props.params} />
    </Suspense>
  );
}

async function Overview({ params }: { params: PageProps<"/clients/[id]">["params"] }) {
  const { id } = await params;
  const [client, services, contacts, notes, activity, user] = await Promise.all([
    getClient(id), listServices(id), listContacts(id), listNotes(id), recentActivity({ clientId: id, limit: 10 }), getCurrentUser(),
  ]);

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <div className="grid content-start gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Services</CardTitle>
            <CardDescription>What {client.name} pays us for.</CardDescription>
            <CardAction>
              <ServiceDialog clientId={id} trigger={<Button variant="outline" size="sm"><Plus /> Add</Button>} />
            </CardAction>
          </CardHeader>
          <CardContent>
            {services.length === 0 ? (
              <p className="text-sm text-muted-foreground">No services yet. Add website care, social media management or a build project.</p>
            ) : (
              <ul className="divide-y">
                {services.map((service) => (
                  <li key={service.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{service.name}</p>
                      <p className="text-xs text-muted-foreground">{SERVICE_KIND.label(service.kind)}{service.notes && ` · ${service.notes}`}</p>
                    </div>
                    {service.status !== "active" && <StatusBadge of={SERVICE_STATUS} value={service.status} />}
                    <p className="text-right font-mono text-sm tabular-nums">
                      {formatEuro(service.priceCents)} <span className="font-sans text-xs text-muted-foreground">{BILLING_CYCLE.label(service.billingCycle)}</span>
                    </p>
                    <ServiceDialog clientId={id} service={service}
                      trigger={<Button variant="ghost" size="icon-sm" aria-label={`Edit ${service.name}`}><Pencil /></Button>} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contacts</CardTitle>
            <CardDescription>The people we work with.</CardDescription>
            <CardAction>
              <ContactDialog clientId={id} trigger={<Button variant="outline" size="sm"><Plus /> Add</Button>} />
            </CardAction>
          </CardHeader>
          <CardContent>
            {contacts.length === 0 ? (
              <p className="text-sm text-muted-foreground">No contacts yet.</p>
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {contacts.map((contact) => (
                  <li key={contact.id} className="relative rounded-lg border p-3">
                    <p className="flex items-center gap-1.5 pr-8 font-medium">
                      {contact.name}
                      {contact.isPrimary && <Star className="size-3.5 fill-brand text-brand" aria-label="Primary contact" />}
                    </p>
                    {contact.role && <p className="text-xs text-muted-foreground">{contact.role}</p>}
                    <div className="mt-2 grid gap-1 text-sm">
                      {contact.email && <a href={`mailto:${contact.email}`} className="flex items-center gap-2 truncate hover:underline"><Mail className="size-3.5 text-muted-foreground" />{contact.email}</a>}
                      {contact.phone && <a href={`tel:${contact.phone}`} className="flex items-center gap-2 hover:underline"><Phone className="size-3.5 text-muted-foreground" />{contact.phone}</a>}
                    </div>
                    <div className="absolute top-2 right-2">
                      <ContactDialog clientId={id} contact={contact}
                        trigger={<Button variant="ghost" size="icon-xs" aria-label={`Edit ${contact.name}`}><Pencil /></Button>} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notes</CardTitle>
            <CardDescription>Calls, decisions and things to remember.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-5">
            <NoteForm clientId={id} />
            {notes.length > 0 && (
              <ul className="grid gap-4">
                {notes.map((note) => (
                  <li key={note.id} className="group border-l-2 border-brand/40 pl-3">
                    <p className="text-sm whitespace-pre-line">{note.body}</p>
                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      {note.authorName ?? "Former team member"} · {timeAgo(note.createdAt)}
                      {(note.authorId === user?.id || user?.role === "admin") && <DeleteNoteButton noteId={note.id} />}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid content-start gap-6">
        <Card>
          <CardHeader><CardTitle>Details</CardTitle></CardHeader>
          <CardContent>
            <dl className="grid gap-3 text-sm">
              <Detail label="Legal name" value={client.legalName} />
              <Detail label="Email" value={client.email && <a href={`mailto:${client.email}`} className="hover:underline">{client.email}</a>} />
              <Detail label="Phone" value={client.phone && <a href={`tel:${client.phone}`} className="hover:underline">{client.phone}</a>} />
              <Detail label="Tax / business number" value={client.taxId} />
              {client.notes && <Detail label="Background" value={<span className="whitespace-pre-line">{client.notes}</span>} />}
            </dl>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Activity</CardTitle></CardHeader>
          <CardContent><ActivityFeed items={activity} /></CardContent>
        </Card>
      </div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5">{value || "—"}</dd>
    </div>
  );
}
