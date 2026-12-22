import type { Enums } from "@/lib/database.types";

export const complaintCategories: Record<Enums<"complaint_category">, string> = {
  water: "Water", electricity: "Electricity", roads: "Roads", waste: "Waste management", sewerage: "Sewerage",
  streetlights: "Streetlights", illegal_dumping: "Illegal dumping", municipal_property: "Municipal property", other: "Other",
};

/** Directorate that normally handles each category. Shown to agents as a suggestion. */
export const categoryDepartment: Record<Enums<"complaint_category">, string | null> = {
  water: "DTIS", electricity: "DTIS", roads: "DRT", waste: "DCD", sewerage: "DTIS",
  streetlights: "DTIS", illegal_dumping: "DCD", municipal_property: "DCD", other: null,
};

export const complaintStatuses: Record<Enums<"complaint_status">, string> = {
  submitted: "Submitted", received: "Received", assigned: "Assigned", in_progress: "In progress", resolved: "Resolved", closed: "Closed",
};
export const complaintStatusHelp: Record<Enums<"complaint_status">, string> = {
  submitted: "Your complaint has been saved and is waiting to be read.",
  received: "Customer care has read your complaint.",
  assigned: "A department has been asked to attend to it.",
  in_progress: "The department is working on it.",
  resolved: "The department reports that the problem has been fixed.",
  closed: "The complaint has been closed.",
};
export const complaintPriorities: Record<Enums<"complaint_priority">, string> = {
  low: "Low", normal: "Normal", high: "High", urgent: "Urgent",
};

export const documentCategories: Record<Enums<"document_category">, string> = {
  annual_report: "Annual reports", budget: "Budgets", adjustment_budget: "Adjustment budgets", idp: "IDP documents", sdbip: "SDBIP",
  policy: "Policies", by_law: "By-laws", council_document: "Council documents", public_notice: "Public notices",
  performance_report: "Performance reports", procurement: "Procurement documents", strategic_plan: "Strategic plans",
};

export const tenderStatuses: Record<Enums<"tender_status">, string> = {
  open: "Open", closed: "Closed", under_evaluation: "Under evaluation", awarded: "Awarded", cancelled: "Cancelled",
};
export const alertSeverities: Record<Enums<"alert_severity">, string> = {
  information: "Information", planned: "Planned work", disruption: "Disruption", emergency: "Emergency",
};
export const alertServices: Record<string, string> = {
  water: "Water", electricity: "Electricity", roads: "Roads", waste: "Waste", sewerage: "Sewerage", transport: "Transport", offices: "Municipal offices", other: "Other",
};
export const publishStatuses: Record<Enums<"publish_status">, string> = { draft: "Draft", published: "Published", archived: "Archived" };
export const projectProgress: Record<string, string> = { planned: "Planned", in_progress: "In progress", completed: "Completed" };
export const eventKinds: Record<string, string> = {
  council_meeting: "Council meeting", idp_forum: "IDP forum", public_comment: "Public comment", community_meeting: "Community meeting",
};
export const roles: Record<Enums<"app_role">, string> = {
  super_admin: "Super Administrator", municipal_manager: "Municipal Manager", communications_officer: "Communications Officer", hr_officer: "HR Officer",
  scm_officer: "SCM Officer", department_manager: "Department Manager", customer_care_agent: "Customer Care Agent",
};

/** A tender stops being open at its closing time, even if nobody has updated the record. */
export function effectiveTenderStatus(t: { tender_status: Enums<"tender_status">; closing_at: string }): Enums<"tender_status"> {
  return t.tender_status === "open" && new Date(t.closing_at) <= new Date() ? "closed" : t.tender_status;
}
