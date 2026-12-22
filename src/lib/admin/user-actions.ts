"use server";

import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/lib/admin/actions";
import { authorise, NotAllowed } from "@/lib/admin/auth";
import { friendlyError } from "@/lib/admin/fields";
import type { Enums } from "@/lib/database.types";
import { roles } from "@/lib/labels";
import { serviceDb } from "@/lib/supabase/admin";

export type UserResult = ActionResult & { password?: string; email?: string };

// Letters that look alike are left out, because these passwords are read aloud or copied by hand.
const sets = ["abcdefghjkmnpqrstuvwxyz", "ABCDEFGHJKMNPQRSTUVWXYZ", "23456789"];
function temporaryPassword() {
  const all = sets.join("");
  const chars = [...sets.map((s) => s[randomInt(s.length)]), ...Array.from({ length: 13 }, () => all[randomInt(all.length)])];
  for (let i = chars.length - 1; i > 0; i--) { const j = randomInt(i + 1); [chars[i], chars[j]] = [chars[j], chars[i]]; }
  return chars.join("");
}
const isId = (id: string) => /^[0-9a-f-]{36}$/.test(id);
const asMessage = (e: unknown): UserResult => { if (e instanceof NotAllowed) return { message: e.message }; throw e; };

function readForm(form: FormData) {
  const full_name = String(form.get("full_name") ?? "").trim(), role = String(form.get("role") ?? ""), department = String(form.get("department_id") ?? "");
  const errors: Record<string, string> = {};
  if (full_name.length < 2 || full_name.length > 120) errors.full_name = "Enter the person's name.";
  if (!(role in roles)) errors.role = "Choose a role.";
  if (role === "department_manager" && !isId(department)) errors.department_id = "Choose a department for a Department Manager.";
  return { errors, row: { full_name, role: role as Enums<"app_role">, department_id: isId(department) ? department : null } };
}

export async function createUser(form: FormData): Promise<UserResult> {
  try {
    const admin = await authorise("users");
    const { errors, row } = readForm(form);
    const email = String(form.get("email") ?? "").trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
    if (Object.keys(errors).length) return { errors };
    const db = serviceDb(), password = temporaryPassword();
    const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
    if (error) return error.code === "email_exists" ? { errors: { email: "An account with this email address already exists." } } : { message: "The account could not be created. Try again." };
    const profile = await db.from("profiles").insert({ id: data.user.id, email, ...row });
    if (profile.error) {
      await db.auth.admin.deleteUser(data.user.id);
      return { message: friendlyError(profile.error) };
    }
    await db.rpc("log_event", { p_actor: admin.id, p_action: "insert", p_entity: "profiles", p_entity_id: data.user.id, p_summary: `${row.full_name}, ${roles[row.role]}` });
    revalidatePath("/admin/users");
    return { ok: true, password, email };
  } catch (e) { return asMessage(e); }
}

export async function updateUser(id: string, form: FormData): Promise<UserResult> {
  try {
    const admin = await authorise("users");
    const { errors, row } = readForm(form);
    const is_active = form.get("is_active") === "on";
    if (id === admin.id && (!is_active || row.role !== admin.role)) return { message: "You cannot change your own role or switch off your own account." };
    if (Object.keys(errors).length) return { errors };
    const db = serviceDb();
    const { data, error } = await db.from("profiles").update({ ...row, is_active }).eq("id", id).select("id");
    if (error) return { message: friendlyError(error) };
    if (!data.length) return { message: "This account was not found." };
    // A ban stops new sign-ins and refreshes; the inactive profile already blocks every page and query.
    const ban = await db.auth.admin.updateUserById(id, { ban_duration: is_active ? "none" : "876000h" });
    if (ban.error) return { message: "The profile was saved, but sign-in access could not be updated. Try again." };
    await db.rpc("log_event", { p_actor: admin.id, p_action: "update", p_entity: "profiles", p_entity_id: id, p_summary: `${row.full_name}, ${roles[row.role]}, ${is_active ? "active" : "switched off"}` });
    revalidatePath("/admin/users");
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function resetPassword(id: string): Promise<UserResult> {
  try {
    const admin = await authorise("users");
    if (!isId(id) || id === admin.id) return { message: "Use “Change password” for your own account." };
    const db = serviceDb(), password = temporaryPassword();
    const { data: profile } = await db.from("profiles").select("email, full_name").eq("id", id).maybeSingle();
    if (!profile) return { message: "This account was not found." };
    const { error } = await db.auth.admin.updateUserById(id, { password });
    if (error) return { message: "The password could not be reset. Try again." };
    // The trigger clears this flag on every password change, so it is set again afterwards.
    const flag = await db.from("profiles").update({ must_change_password: true }).eq("id", id);
    if (flag.error) return { message: "The password was changed, but the account was not updated. Reset it again." };
    await db.rpc("log_event", { p_actor: admin.id, p_action: "password_reset", p_entity: "profiles", p_entity_id: id, p_summary: `Reset the password of ${profile.full_name}` });
    return { ok: true, password, email: profile.email };
  } catch (e) { return asMessage(e); }
}
