import type { Metadata } from "next";
import { AdminHeader } from "@/components/admin/bits";
import { SettingsForm } from "@/components/admin/settings-form";
import { requireStaff } from "@/lib/admin/auth";
import { must } from "@/lib/content";
import { staffDb } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Website settings" };

export default async function SettingsPage() {
  await requireStaff("settings", true);
  const settings = must(await (await staffDb()).from("site_settings").select("key, label, help, value, setting_group").order("sort_order"));
  return (<><AdminHeader title="Website settings" intro="Homepage text, contact numbers and links used across the website." /><SettingsForm settings={settings} /></>);
}
