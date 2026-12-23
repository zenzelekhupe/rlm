import type { Enums } from "@/lib/database.types";
import { msg } from "@/i18n/translate";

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
  sector_plan: "Sector plans", financial_report: "Financial statements and reports", performance_agreement: "Performance agreements and plans",
  valuation_roll: "Valuation rolls", map: "Street maps", form: "Application forms", publication: "Newsletters and media releases", recruitment: "Recruitment archive",
  tender_advert: "Tender adverts and documents", quotation: "Quotations", opening_register: "Tender opening registers", bid_award: "Awarded bids and deviations",
};

/** Supply chain records have their own archive page, so that they do not bury the other documents. */
export const tenderArchive = ["tender_advert", "quotation", "opening_register", "bid_award"] as const satisfies Enums<"document_category">[];
export const isTenderArchive = (category: string) => (tenderArchive as readonly string[]).includes(category);

export const facilityKinds: Record<string, string> = {
  library: "Libraries", community_centre: "Regional Community Centres", hall: "Community halls", sport: "Sports facilities", pool: "Swimming pools",
  park: "Parks", cemetery: "Cemeteries", waste: "Waste sites", fire_station: "Fire stations", office: "Municipal offices",
};
export const facilityStatuses: Record<string, string> = { open: "Open", limited: "Limited use", closed: "Closed", unknown: "Status to be confirmed" };
export const serviceGroups = ["Water and energy", "Waste and environment", "Roads and transport", "Accounts and property", "Planning and business", "Safety and licensing", "Community"];
export const contactTopics = ["Emergencies", "Customer care", "Water and sanitation", "Electricity", "Roads and transport", "Waste and environment", "Accounts and payments", "Planning, housing and building", "Safety and licensing", "Community and libraries", "Business, tenders and jobs", "Council and administration"];
export const listingKinds: Record<string, string> = { accommodation: "Accommodation", tour_operator: "Tour operators", information: "Visitor information" };
export const photoAlbums = ["City and municipal buildings", "Council and community", "Infrastructure and service delivery", "Tourism and nature"];
/** Pages whose text is managed under Page content. */
export const contentPages: Record<string, string> = {
  about: "About the municipality", strategy: "Vision, mission and priorities", council: "Council", mayor: "Office of the Executive Mayor", speaker: "Office of the Speaker", whip: "Office of the Single Whip",
  libraries: "Libraries", business: "Business and investment", tourism: "Tourism",
};
export const statisticTopics: Record<string, string> = {
  overview: "Overview", population: "Population", population_age: "Population by age", households: "Households", water_access: "Access to water", education: "Education", economy: "Economy", infrastructure: "Infrastructure",
  health: "Health facilities", council_seats: "Council seats by party", district_seats: "District council seats", needs: "Community needs", budget: "Budget totals", capital_budget: "Capital budget",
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
export const projectSectors: Record<string, string> = { water: "Water", sanitation: "Sanitation", electricity: "Electricity", roads: "Roads", transport: "Transport", community: "Community", other: "Other" };
export const projectProgress: Record<string, string> = { planned: "Planned", in_progress: "In progress", completed: "Completed" };
export const eventKinds: Record<string, string> = {
  council_meeting: "Council meeting", idp_forum: "IDP forum", public_comment: "Public comment", community_meeting: "Community meeting", municipal_event: "Municipal event",
};
export const roles: Record<Enums<"app_role">, string> = {
  super_admin: "Super Administrator", municipal_manager: "Municipal Manager", communications_officer: "Communications Officer", hr_officer: "HR Officer",
  scm_officer: "SCM Officer", department_manager: "Department Manager", customer_care_agent: "Customer Care Agent",
};

/** A tender stops being open at its closing time, even if nobody has updated the record. */
export function effectiveTenderStatus(t: { tender_status: Enums<"tender_status">; closing_at: string }): Enums<"tender_status"> {
  return t.tender_status === "open" && new Date(t.closing_at) <= new Date() ? "closed" : t.tender_status;
}

/** The kinds of result that the search_site function of the database returns, and the website's own pages. */
export const searchKinds = ["Page", "Service", "News", "Notice", "Tender", "Vacancy", "Document", "Tender archive", "Department", "Facility", "Contact", "Councillor", "Leadership", "Project", "Attraction", "Visitor information"];

/** The magazine categories, in the order of the filter bar. Staff choose one of the editorial ones for a story. */
export const newsCategories = [
  { key: "municipal", label: "Municipal News" },
  { key: "community", label: "Community" },
  { key: "projects", label: "Projects & Development" },
  { key: "events", label: "Events" },
  { key: "notices", label: "Public Notices" },
  { key: "vacancies", label: "Vacancies" },
  { key: "tenders", label: "Tenders" },
] as const;
export type NewsCategory = (typeof newsCategories)[number]["key"];
/** Vacancies and tenders come from their own records, so a story cannot use those two. */
export const storyCategories = newsCategories.filter((c) => c.key !== "vacancies" && c.key !== "tenders").map((c) => c.label);
export const newsCategoryLabel = (key: string) => newsCategories.find((c) => c.key === key)?.label ?? "";
export const newsCategoryKey = (label: string): NewsCategory => newsCategories.find((c) => c.label === label)?.key ?? "municipal";

/** The rows of the tourism page. Every type of attraction in the administration belongs to one of them. */
export const placeGroups = [
  { id: "nature", types: ["Nature", "Wildlife"], title: msg("Game parks, mountains and nature"), intro: msg("See the Big Five, walk in the Magaliesberg or spend the day at a dam.") },
  { id: "holidays", types: ["Holiday"], title: msg("Holiday places"), intro: msg("Resorts and holiday towns for a weekend or longer.") },
  { id: "family", types: ["Family", "Entertainment"], title: msg("Fun with children"), intro: msg("Water slides, go-karts, trampolines and zip lines.") },
  { id: "sport", types: ["Sport"], title: msg("Golf and sport"), intro: msg("Play a round of golf or watch a match.") },
  { id: "shopping", types: ["Shopping"], title: msg("Malls and shopping"), intro: msg("Shops, restaurants and films under one roof.") },
  { id: "heritage", types: ["Heritage", "Culture"], title: msg("Heritage and culture"), intro: msg("Historic buildings, museums and places that tell the story of the region.") },
];
export const placeTypes = placeGroups.flatMap((g) => g.types);
