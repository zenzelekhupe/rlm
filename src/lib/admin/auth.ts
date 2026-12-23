import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import type { Tables } from "@/lib/database.types";
import { staffDb } from "@/lib/supabase/server";

export type Module =
  | "news" | "notices" | "alerts" | "tenders" | "vacancies" | "documents" | "complaints" | "departments" | "leadership"
  | "projects" | "tourism" | "participation" | "messages" | "users" | "reports" | "audit" | "settings" | "pages" | "translations";

export type Staff = Tables<"profiles"> & { can: (module: Module, write?: boolean) => boolean };

/** The signed-in staff member with their permissions, or null. Checked once per request. */
export const getStaff = cache(async (): Promise<Staff | null> => {
  const db = await staffDb();
  const { data: auth } = await db.auth.getUser();
  if (!auth.user) return null;
  const { data: profile } = await db.from("profiles").select("*").eq("id", auth.user.id).maybeSingle();
  if (!profile?.is_active) return null;
  const { data: permissions } = await db.from("role_permissions").select("module, can_write").eq("role", profile.role);
  const map = new Map((permissions ?? []).map((p) => [p.module, p.can_write]));
  return { ...profile, can: (module, write = false) => (write ? map.get(module) === true : map.has(module)) };
});

/** For pages: sends people away unless they are signed in and hold the permission. */
export async function requireStaff(module?: Module, write = false): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  if (staff.must_change_password) redirect("/admin/password");
  if (module && !staff.can(module, write)) redirect("/admin?denied=1");
  return staff;
}

export class NotAllowed extends Error {}
/** For server actions: throws instead of redirecting. The database enforces the same rule again. */
export async function authorise(module: Module, write = true): Promise<Staff> {
  const staff = await getStaff();
  if (!staff || staff.must_change_password || !staff.can(module, write)) throw new NotAllowed("You do not have permission to do this.");
  return staff;
}
