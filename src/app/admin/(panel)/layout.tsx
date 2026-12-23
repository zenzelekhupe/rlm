import { Shell, type NavGroup } from "@/components/admin/shell";
import { requireStaff, type Module } from "@/lib/admin/auth";
import { resources } from "@/lib/admin/resources";
import { roles } from "@/lib/labels";
import { staffDb } from "@/lib/supabase/server";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const staff = await requireStaff();
  const db = await staffDb();
  const [complaints, messages] = await Promise.all([
    staff.can("complaints") ? db.from("complaints").select("id", { count: "exact", head: true }).eq("status", "submitted") : null,
    staff.can("messages") ? db.from("contact_messages").select("id", { count: "exact", head: true }).eq("is_handled", false) : null,
  ]);
  const link = (module: Module, href: string, label: string, icon: string, count?: number | null) => (staff.can(module) ? [{ href, label, icon, count: count ?? undefined }] : []);
  const content = (keys: string[]) => keys.flatMap((k) => { const r = resources.find((x) => x.key === k)!; return link(r.module, `/admin/content/${k}`, r.title, k); });
  const groups: NavGroup[] = [
    { title: "", items: [{ href: "/admin", label: "Dashboard", icon: "dashboard" }, ...link("complaints", "/admin/complaints", "Complaints", "complaints", complaints?.count), ...link("messages", "/admin/messages", "Contact messages", "messages", messages?.count), ...link("reports", "/admin/reports", "Reports", "reports")] },
    { title: "Publishing", items: content(["news", "notices", "alerts", "tenders", "vacancies", "documents"]) },
    { title: "Municipality", items: content(["departments", "leaders", "councillors", "wards", "projects", "participation", "tourism", "listings"]) },
    { title: "Website content", items: content(["services", "facilities", "contacts", "sections", "statistics", "photos"]).concat(link("translations", "/admin/translations", "Translations", "translations")) },
    { title: "System", items: [...link("users", "/admin/users", "Users", "users"), ...link("audit", "/admin/audit", "Audit log", "audit"), ...link("settings", "/admin/settings", "Website settings", "settings")] },
  ].filter((g) => g.items.length);
  return <Shell groups={groups} name={staff.full_name} role={roles[staff.role]}>{children}</Shell>;
}
