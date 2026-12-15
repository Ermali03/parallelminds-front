import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { BusinessForm } from "@/features/invoices/components/business-form";
import { getBusinessProfile } from "@/features/invoices/queries";

export const metadata = { title: "Business details" };

export default function BusinessPage() {
  return (
    <>
      <PageHeader title="Business details" description="ParallelMinds as it appears on invoices. Only admins can change these." />
      <Suspense fallback={<CardsSkeleton count={3} className="h-56 md:col-span-2 xl:col-span-3" />}>
        <Business />
      </Suspense>
    </>
  );
}

async function Business() {
  return <BusinessForm profile={await getBusinessProfile()} />;
}
