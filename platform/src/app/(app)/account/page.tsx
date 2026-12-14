import { Suspense } from "react";
import { LogOut } from "lucide-react";
import { ActionButton } from "@/components/form/action-button";
import { PageHeader } from "@/components/page-header";
import { CardsSkeleton } from "@/components/skeletons";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordForm, ProfileForm } from "@/features/team/components/account-forms";
import { signOutOtherSessions } from "@/features/team/actions";
import { requireUser } from "@/lib/auth";

export const metadata = { title: "Account" };

export default function AccountPage() {
  return (
    <>
      <PageHeader title="Account" description="Your name, password and signed-in devices." />
      <Suspense fallback={<CardsSkeleton count={3} className="h-56" />}>
        <AccountSettings />
      </Suspense>
    </>
  );
}

async function AccountSettings() {
  const user = await requireUser();
  return (
    <div className="grid max-w-2xl gap-6">
      <Card>
        <CardHeader><CardTitle>Profile</CardTitle><CardDescription>Signed in as {user.email}.</CardDescription></CardHeader>
        <CardContent><ProfileForm name={user.name} /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Password</CardTitle><CardDescription>Changing it signs you out on your other devices.</CardDescription></CardHeader>
        <CardContent><PasswordForm email={user.email} /></CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>Devices</CardTitle><CardDescription>Lost a laptop or signed in somewhere shared? End every other session.</CardDescription></CardHeader>
        <CardContent>
          <ActionButton variant="outline" action={signOutOtherSessions}><LogOut /> Sign out other devices</ActionButton>
        </CardContent>
      </Card>
    </div>
  );
}
