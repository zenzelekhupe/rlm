import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Notice } from "@/components/admin/bits";
import { Gate } from "@/components/admin/gate";
import { LoginForm } from "@/components/admin/session-forms";
import { getStaff } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; signedout?: string }> }) {
  const { next, signedout } = await searchParams;
  if (await getStaff()) redirect("/admin");
  return (
    <Gate title="Staff sign in" intro="For authorised municipal staff. Activity is recorded.">
      {signedout ? <Notice>You have signed out.</Notice> : null}
      <LoginForm next={typeof next === "string" ? next : ""} />
      <p className="mt-6 text-sm text-muted">Forgotten your password? Ask a Super Administrator to set a temporary one for you.</p>
    </Gate>
  );
}
