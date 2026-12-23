import type { Tables } from "@/lib/database.types";

export const entities: Record<string, string> = {
  departments: "department", profiles: "staff account", councillors: "councillor", leaders: "leader", news: "news story", notices: "notice", service_alerts: "service alert", projects: "project",
  attractions: "attraction", participation_events: "public meeting", tenders: "tender", vacancies: "vacancy", attachments: "attachment", documents: "document", document_versions: "document version",
  complaints: "complaint", complaint_notes: "internal note", contact_messages: "contact message", site_settings: "website setting", translations: "translation", session: "sign-in", complaint_export: "complaint export",
};
export const actions: Record<string, string> = {
  insert: "Added", update: "Changed", delete: "Deleted", login: "Signed in", login_failed: "Failed sign-in", password_changed: "Changed password", password_reset: "Reset password", export: "Exported",
};

export function describeAudit(a: Pick<Tables<"audit_logs">, "action" | "entity" | "summary" | "actor_name">) {
  if (a.action === "login") return `${a.actor_name} signed in`;
  if (a.action === "login_failed") return "Someone failed to sign in";
  if (a.action === "password_changed") return `${a.actor_name} changed their password`;
  if (["password_reset", "export"].includes(a.action)) return `${a.actor_name}: ${a.summary}`;
  return `${a.actor_name} ${(actions[a.action] ?? a.action).toLowerCase()} ${/^[aeiou]/.test(entities[a.entity] ?? a.entity) ? "an" : "a"} ${entities[a.entity] ?? a.entity}${a.summary ? `: ${a.summary}` : ""}`;
}
