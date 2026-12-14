import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { ClientForm } from "@/features/clients/components/client-form";
import { teamOptions } from "@/features/team/queries";

export const metadata = { title: "New client" };

export default function NewClientPage() {
  return (
    <>
      <PageHeader title="New client" description="Start with the basics; websites, social accounts and services come next." />
      <Suspense fallback={<CardsSkeleton count={2} className="h-72 md:col-span-2 xl:col-span-3" />}>
        <NewClientForm />
      </Suspense>
    </>
  );
}

async function NewClientForm() {
  return <ClientForm team={await teamOptions()} />;
}
