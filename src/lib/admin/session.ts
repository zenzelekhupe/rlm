"use server";

import { redirect } from "next/navigation";
import { createClient } from "@supabase/supabase-js";
import { getStaff } from "@/lib/admin/auth";
import type { ActionResult } from "@/lib/admin/actions";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/env";
import { withinLimit } from "@/lib/server-guard";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

const safeNext = (next: string) => (/^\/admin(\/[\w/-]*)?$/.test(next) && !next.startsWith("/admin/login") ? next : "/admin");

export async function signIn(form: FormData): Promise<ActionResult> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const errors: Record<string, string> = {};
  if (!email) errors.email = "Enter your email address.";
  if (!password) errors.password = "Enter your password.";
  if (Object.keys(errors).length) return { errors };

  // Limits by address and by account, so neither can be guessed at speed.
  const allowed = await withinLimit("login", 20, 900) && await withinLimit("login-account", 8, 900, email.slice(0, 160));
  if (!allowed) return { message: "Too many attempts. Wait 15 minutes and try again." };

  const wrong = { message: "The email address or password is not correct." };
  const db = await staffDb();
  const { data, error } = await db.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    await serviceDb().rpc("log_event", { p_actor: null as unknown as string, p_action: "login_failed", p_entity: "session", p_entity_id: null as unknown as string, p_summary: "Failed sign-in" });
    return wrong;
  }
  const { data: profile } = await serviceDb().from("profiles").select("is_active, must_change_password").eq("id", data.user.id).maybeSingle();
  if (!profile?.is_active) {
    await db.auth.signOut();
    return wrong;
  }
  await serviceDb().from("profiles").update({ last_sign_in_at: new Date().toISOString() }).eq("id", data.user.id);
  await serviceDb().rpc("log_event", { p_actor: data.user.id, p_action: "login", p_entity: "session", p_entity_id: data.user.id, p_summary: "Signed in" });
  redirect(profile.must_change_password ? "/admin/password" : safeNext(String(form.get("next") ?? "")));
}

export async function signOut() {
  const db = await staffDb();
  await db.auth.signOut({ scope: "local" });
  redirect("/admin/login?signedout=1");
}

export async function changePassword(form: FormData): Promise<ActionResult> {
  const staff = await getStaff();
  if (!staff) redirect("/admin/login");
  const current = String(form.get("current") ?? ""), next = String(form.get("new") ?? ""), again = String(form.get("again") ?? "");
  const errors: Record<string, string> = {};
  if (!current) errors.current = "Enter your current password.";
  if (next.length < 12 || !/[a-z]/.test(next) || !/[A-Z]/.test(next) || !/\d/.test(next)) errors.new = "Use at least 12 characters with a small letter, a capital letter and a number.";
  else if (next === current) errors.new = "Choose a password that is different from the current one.";
  if (!errors.new && next !== again) errors.again = "The two new passwords are not the same.";
  if (Object.keys(errors).length) return { errors };
  if (!(await withinLimit("password", 8, 900, staff.id))) return { message: "Too many attempts. Wait 15 minutes and try again." };

  // Checked with a separate client, so that this does not replace the current session.
  const check = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
  const verified = await check.auth.signInWithPassword({ email: staff.email, password: current });
  if (verified.error) return { errors: { current: "The current password is not correct." } };
  await check.auth.signOut({ scope: "local" });

  const db = await staffDb();
  const { error } = await db.auth.updateUser({ password: next });
  if (error) return { message: "The password could not be changed. Choose a different one and try again." };
  await db.auth.signOut({ scope: "others" });
  await serviceDb().rpc("log_event", { p_actor: staff.id, p_action: "password_changed", p_entity: "session", p_entity_id: staff.id, p_summary: "Changed their password" });
  redirect("/admin?password=1");
}
