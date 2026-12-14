import { Suspense } from "react";
import { redirect } from "next/navigation";
import { Mark } from "@/components/brand/logo";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata = { title: "Sign in" };

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <div className="grid min-h-screen place-items-center bg-sidebar px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center text-sidebar-foreground">
          <Mark className="mx-auto size-12" />
          <h1 className="mt-5 text-xl font-semibold tracking-tight">ParallelMinds</h1>
          <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-sidebar-foreground/60 uppercase">Client platform</p>
        </div>
        <div className="rounded-2xl bg-card p-6 shadow-2xl sm:p-8">
          <Suspense>
            <SignedInRedirect />
            <LoginForm next={props.searchParams.then((p) => (typeof p.next === "string" ? p.next : undefined))} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

async function SignedInRedirect() {
  if (await getCurrentUser()) redirect("/");
  return null;
}
