import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Gate } from "@/components/admin/gate";
import { PasswordForm } from "@/components/admin/session-forms";
import { getStaff } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Change password" };

export default async function PasswordPage() {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  return (
    <Gate title={staff.must_change_password ? "Choose your own password" : "Change your password"} intro={staff.must_change_password ? "You signed in with a temporary password. Choose a new one to continue." : `Signed in as ${staff.email}. Other devices will be signed out.`}>
      <PasswordForm />
      {staff.must_change_password ? null : <p className="mt-6"><Link href="/admin" className="text-link">Back to the dashboard</Link></p>}
    </Gate>
  );
}
