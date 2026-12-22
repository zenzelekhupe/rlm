import type { Metadata } from "next";
import { AdminHeader, Panel } from "@/components/admin/bits";
import { NewUser, UserRow } from "@/components/admin/user-forms";
import { requireStaff } from "@/lib/admin/auth";
import { must } from "@/lib/content";
import { formatDateTime } from "@/lib/format";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Users" };

export default async function UsersPage() {
  const staff = await requireStaff("users");
  const db = await staffDb();
  const [profiles, departments] = await Promise.all([db.from("profiles").select("*").order("is_active", { ascending: false }).order("full_name"), db.from("departments").select("id, name").order("sort_order")]);
  const list = must(departments).map((d) => [d.id, d.name] as [string, string]), canWrite = staff.can("users", true);
  return (
    <>
      <AdminHeader title="Users" intro="Staff accounts and what each role may do." />
      <div className={canWrite ? "grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]" : ""}>
        <Panel title="Staff accounts" flush><ul className="divide-y divide-line">{must(profiles).map((u) => <UserRow key={u.id} user={{ ...u, last: u.last_sign_in_at ? `Last signed in ${formatDateTime(u.last_sign_in_at)}` : "Has not signed in yet" }} departments={list} canWrite={canWrite} self={u.id === staff.id} />)}</ul></Panel>
        {canWrite ? <NewUser departments={list} /> : null}
      </div>
    </>
  );
}
