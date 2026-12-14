import { Suspense } from "react";
import { CardsSkeleton } from "@/components/skeletons";
import { ClientForm } from "@/features/clients/components/client-form";
import { getClient } from "@/features/clients/queries";
import { teamOptions } from "@/features/team/queries";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Edit client" };

export default function EditClientPage(props: PageProps<"/clients/[id]/edit">) {
  return (
    <Suspense fallback={<CardsSkeleton count={2} className="h-72 md:col-span-2 xl:col-span-3" />}>
      <EditClient params={props.params} />
    </Suspense>
  );
}

async function EditClient({ params }: { params: PageProps<"/clients/[id]/edit">["params"] }) {
  const [client, team, user] = await Promise.all([params.then((p) => getClient(p.id)), teamOptions(), requireUser()]);
  return <ClientForm client={client} team={team} canDelete={user.role === "admin"} />;
}
