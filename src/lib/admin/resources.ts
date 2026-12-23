import type { Module } from "@/lib/admin/auth";
import { alertServices, alertSeverities, complaintCategories, contactTopics, contentPages, documentCategories, eventKinds, facilityKinds, facilityStatuses, listingKinds, photoAlbums, projectProgress, projectSectors, publishStatuses, serviceGroups, statisticTopics, storyCategories, tenderStatuses } from "@/lib/labels";
import { serviceIconLabels } from "@/content/service-icons";

type Options = [string, string][];
export type AdminField = {
  name: string; label: string; hint?: string; required?: boolean; max?: number; wide?: boolean; group?: string;
  type: "text" | "textarea" | "select" | "date" | "datetime" | "number" | "checkbox" | "lines" | "units" | "links" | "department" | "image" | "pdf" | "email" | "url";
  options?: Options; initial?: string | boolean;
};
export type Resource = {
  key: string; module: Module; table: string; title: string; singular: string; titleField: string;
  description: string; search: string[]; order: { column: string; ascending: boolean };
  columns: { field: string; label: string; kind?: "date" | "datetime" | "status" | "label"; labels?: Record<string, string> }[];
  filter?: { field: string; label: string; options: Options };
  slug?: boolean; publicPath?: (row: Record<string, unknown>) => string; folder?: string;
  files?: "attachments" | "versions"; ownDepartmentOnly?: boolean; fixed?: boolean; fields: AdminField[];
};

const options = (labels: Record<string, string>): Options => Object.entries(labels);
const status: AdminField = { name: "status", label: "Visibility", type: "select", options: options(publishStatuses), required: true, initial: "draft", group: "Publishing", hint: "Drafts and archived items are not visible to the public." };
const demo: AdminField = { name: "is_demo", label: "Label as a demonstration", type: "checkbox", group: "Publishing" };
const statusColumn = { field: "status", label: "Visibility", kind: "status" } as const;
const statusFilter = { field: "status", label: "Visibility", options: options(publishStatuses) };
const same = (values: string[]): Options => values.map((v) => [v, v]);
const confirm: AdminField = { name: "needs_confirmation", label: "Show “to be confirmed”", type: "checkbox", hint: "Tick this while a detail still has to be checked." };
const position: AdminField = { name: "sort_order", label: "Position in the list", type: "number", required: true, initial: "0", group: "Publishing" };
const source: AdminField = { name: "source_url", label: "Source link", type: "url", wide: true };
const linksHint = "One on each line: text | address. For example: Indigent Policy | /documents/indigent-policy";
const format = "Leave an empty line between paragraphs. Start a line with ## for a heading or - for a list.";

export const resources: Resource[] = [
  { key: "news", module: "news", table: "news", title: "News", singular: "story", titleField: "title", description: "The stories in the news magazine on the homepage and the news page.", slug: true, folder: "news",
    search: ["title", "summary"], order: { column: "published_at", ascending: false }, filter: statusFilter, publicPath: (r) => `/news/${r.slug}`,
    columns: [{ field: "title", label: "Title" }, { field: "category", label: "Category" }, { field: "published_at", label: "Published", kind: "date" }, { field: "is_featured", label: "Featured", kind: "label", labels: { true: "Yes", false: "No" } }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 200, wide: true },
      { name: "summary", label: "Summary", type: "textarea", required: true, max: 500, wide: true, hint: "One or two sentences. Shown in lists and at the top of the story." },
      { name: "body", label: "Story", type: "textarea", max: 30000, wide: true, hint: format },
      { name: "category", label: "Category", type: "select", required: true, options: same(storyCategories), initial: "Municipal News", hint: "Vacancies and tenders appear in the news on their own. You do not need to write a story for them." },
      { name: "source_url", label: "Source link", type: "url" },
      { name: "image_path", label: "Photo", type: "image", wide: true },
      { name: "image_alt", label: "Photo description", type: "text", max: 200, wide: true, hint: "Describe the photo for people who cannot see it." },
      { name: "image_caption", label: "Photo caption", type: "text", max: 300, wide: true, hint: "Shown under the photo on the story page. Say who or what it shows and who took it." },
      { name: "image_shape", label: "Photo shape", type: "select", required: true, options: options({ landscape: "Landscape (wide)", portrait: "Portrait (tall)" }), initial: "landscape", hint: "A tall photo is shown beside the headline instead of behind it." },
      { name: "image_is_archive", label: "This is a file photo", type: "checkbox", hint: "Tick this if the photo does not show the event in the story. The website then says “File photo”." },
      { name: "links", label: "Links under the story", type: "links", wide: true, hint: "One on each line: text | address. Use /news/name-of-story for another article, or a full https:// address for another website." },
      { name: "published_at", label: "Publication date and time", type: "datetime", required: true, group: "Publishing", hint: "A future date keeps the story hidden until then." },
      status, { name: "is_featured", label: "Featured story", type: "checkbox", group: "Publishing", hint: "Featured stories rotate in the large slideshow on the homepage and the news page." }, demo,
    ] },
  { key: "notices", module: "notices", table: "notices", title: "Notices", singular: "notice", titleField: "title", description: "Official public notices.", slug: true, folder: "notices",
    search: ["title", "notice_number"], order: { column: "published_on", ascending: false }, filter: statusFilter, publicPath: (r) => `/notices/${r.slug}`,
    columns: [{ field: "title", label: "Title" }, { field: "category", label: "Type" }, { field: "published_on", label: "Published", kind: "date" }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 240, wide: true },
      { name: "notice_number", label: "Notice number", type: "text", max: 40 },
      { name: "category", label: "Type of notice", type: "select", required: true, options: same(["General", "Council meetings", "Public participation", "Service delivery", "Facilities", "Careers", "By-laws", "Land and planning"]), initial: "General" },
      { name: "summary", label: "Summary", type: "textarea", max: 500, wide: true },
      { name: "body", label: "Full text", type: "textarea", max: 30000, wide: true, hint: format },
      { name: "file_path", label: "Signed notice (PDF)", type: "pdf", wide: true },
      { name: "external_url", label: "Link to a PDF on another website", type: "url", wide: true, hint: "Used only if no PDF is uploaded." },
      { name: "published_on", label: "Publication date", type: "date", required: true, group: "Publishing" },
      { name: "expires_on", label: "Valid until", type: "date", group: "Publishing" }, status, demo,
    ] },
  { key: "alerts", module: "alerts", table: "service_alerts", title: "Service alerts", singular: "alert", titleField: "title", description: "Interruptions and planned work. Alerts leave the website when they end.",
    search: ["title", "message", "affected_areas"], order: { column: "starts_at", ascending: false }, filter: statusFilter, publicPath: () => "/service-alerts",
    columns: [{ field: "title", label: "Title" }, { field: "service", label: "Service", kind: "label", labels: alertServices }, { field: "severity", label: "Type", kind: "label", labels: alertSeverities }, { field: "ends_at", label: "Ends", kind: "datetime" }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 160, wide: true },
      { name: "message", label: "Message", type: "textarea", required: true, max: 1200, wide: true, hint: "Say what is affected, why, and what residents should do." },
      { name: "service", label: "Service", type: "select", required: true, options: options(alertServices), initial: "water" },
      { name: "severity", label: "Type of alert", type: "select", required: true, options: options(alertSeverities), initial: "information", hint: "Disruptions and emergencies also appear at the top of the homepage." },
      { name: "affected_areas", label: "Affected areas", type: "text", max: 300, wide: true },
      { name: "starts_at", label: "Starts", type: "datetime", required: true, group: "Publishing" }, { name: "ends_at", label: "Ends", type: "datetime", group: "Publishing" }, status, demo,
    ] },
  { key: "tenders", module: "tenders", table: "tenders", title: "Tenders", singular: "tender", titleField: "title", description: "Bids, quotations and their documents.", files: "attachments", folder: "tenders",
    search: ["title", "reference"], order: { column: "closing_at", ascending: false }, filter: statusFilter, publicPath: (r) => `/tenders/${r.id}`,
    columns: [{ field: "title", label: "Title" }, { field: "reference", label: "Bid number" }, { field: "closing_at", label: "Closes", kind: "datetime" }, { field: "tender_status", label: "Tender status", kind: "label", labels: tenderStatuses }, statusColumn],
    fields: [
      { name: "reference", label: "Bid number", type: "text", required: true, max: 60 },
      { name: "tender_status", label: "Tender status", type: "select", required: true, options: options(tenderStatuses), initial: "open", hint: "An open tender shows as closed once its closing time has passed." },
      { name: "title", label: "Title", type: "text", required: true, max: 400, wide: true },
      { name: "description", label: "Description", type: "textarea", max: 20000, wide: true, hint: format },
      { name: "department_id", label: "Department", type: "department" },
      { name: "category", label: "Category", type: "select", required: true, options: same(["Services", "Goods", "Construction", "Consulting", "Quotation"]), initial: "Services" },
      { name: "closing_at", label: "Closing date and time", type: "datetime", required: true }, { name: "contract_period", label: "Contract period", type: "text", max: 100 },
      { name: "briefing_at", label: "Briefing session", type: "datetime" }, { name: "briefing_venue", label: "Briefing venue", type: "text", max: 200 },
      { name: "briefing_compulsory", label: "The briefing is compulsory", type: "checkbox" }, { name: "cidb_grade", label: "CIDB grade", type: "text", max: 60 },
      { name: "submission_details", label: "How to submit", type: "textarea", max: 5000, wide: true },
      { name: "contact_technical", label: "Technical contact", type: "text", max: 200 }, { name: "contact_scm", label: "Bid process contact", type: "text", max: 200 },
      { name: "source_url", label: "Official tender page", type: "url", wide: true },
      { name: "published_on", label: "Publication date", type: "date", required: true, group: "Publishing" }, status, demo,
    ] },
  { key: "vacancies", module: "vacancies", table: "vacancies", title: "Vacancies", singular: "vacancy", titleField: "title", description: "Advertised positions and application forms.", slug: true, files: "attachments", folder: "vacancies",
    search: ["title", "reference"], order: { column: "closing_at", ascending: false }, filter: statusFilter, publicPath: (r) => `/vacancies/${r.slug}`,
    columns: [{ field: "title", label: "Position" }, { field: "reference", label: "Reference" }, { field: "closing_at", label: "Closes", kind: "datetime" }, statusColumn],
    fields: [
      { name: "title", label: "Position", type: "text", required: true, max: 200, wide: true }, { name: "reference", label: "Reference number", type: "text", required: true, max: 60 },
      { name: "department_id", label: "Department", type: "department" },
      { name: "employment_type", label: "Type of employment", type: "select", required: true, options: same(["Permanent", "Fixed term", "Temporary", "Internship", "Learnership"]), initial: "Permanent" },
      { name: "positions", label: "Number of positions", type: "number", required: true, initial: "1" }, { name: "location", label: "Location", type: "text", max: 160 },
      { name: "closing_at", label: "Closing date and time", type: "datetime", required: true },
      { name: "description", label: "Description", type: "textarea", max: 20000, wide: true, hint: format },
      { name: "responsibilities", label: "Responsibilities", type: "lines", wide: true, hint: "One on each line." }, { name: "requirements", label: "Requirements", type: "lines", wide: true, hint: "One on each line." }, { name: "qualifications", label: "Qualifications", type: "lines", wide: true, hint: "One on each line." },
      { name: "salary_text", label: "Salary", type: "text", max: 200 }, { name: "salary_authorised", label: "The salary may be published", type: "checkbox", hint: "The salary stays hidden from the public until this is ticked." },
      { name: "how_to_apply", label: "How to apply", type: "textarea", max: 5000, wide: true }, { name: "enquiries", label: "Enquiries", type: "text", max: 200, wide: true },
      { name: "published_on", label: "Publication date", type: "date", required: true, group: "Publishing" }, status, demo,
    ] },
  { key: "documents", module: "documents", table: "documents", title: "Documents", singular: "document", titleField: "title", description: "The public document library, with earlier versions.", slug: true, files: "versions", folder: "library",
    search: ["title", "description", "source_title"], order: { column: "updated_at", ascending: false }, filter: { field: "category", label: "Category", options: options(documentCategories) }, publicPath: (r) => `/documents/${r.slug}`,
    columns: [{ field: "title", label: "Title" }, { field: "category", label: "Category", kind: "label", labels: documentCategories }, { field: "financial_year", label: "Year" }, { field: "published_on", label: "Published", kind: "date" }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 240, wide: true }, { name: "source_title", label: "Original title", type: "text", max: 300, wide: true, hint: "The title used on the document or the website it came from." }, { name: "description", label: "Description", type: "textarea", max: 1000, wide: true },
      { name: "category", label: "Category", type: "select", required: true, options: options(documentCategories), initial: "policy" }, { name: "financial_year", label: "Financial year", type: "text", max: 7, hint: "For example: 2026/27" },
      { name: "published_on", label: "Publication date", type: "date", group: "Publishing" }, status,
    ] },
  { key: "projects", module: "projects", table: "projects", title: "Projects", singular: "project", titleField: "title", description: "Development projects and their progress.", slug: true,
    search: ["title", "location"], order: { column: "sort_order", ascending: true }, filter: statusFilter, publicPath: () => "/projects",
    columns: [{ field: "title", label: "Project" }, { field: "location", label: "Location" }, { field: "progress", label: "Progress", kind: "label", labels: projectProgress }, statusColumn],
    fields: [
      { name: "title", label: "Project name", type: "text", required: true, max: 200, wide: true }, { name: "summary", label: "Summary", type: "textarea", max: 1000, wide: true },
      { name: "sector", label: "Sector", type: "select", required: true, options: options(projectSectors), initial: "water" },
      { name: "location", label: "Location", type: "text", max: 160 }, { name: "ward_number", label: "Ward number", type: "number" }, { name: "financial_year", label: "Financial year", type: "text", max: 7, hint: "For example: 2026/27" }, { name: "budget_rand", label: "Budget in rand", type: "number" }, { name: "progress", label: "Progress", type: "select", required: true, options: options(projectProgress), initial: "planned" },
      { name: "starts_on", label: "Start date", type: "date" }, { name: "ends_on", label: "End date", type: "date" }, { name: "source_url", label: "Source link", type: "url", wide: true },
      { name: "sort_order", label: "Position in the list", type: "number", required: true, initial: "0", group: "Publishing" }, status, demo,
    ] },
  { key: "tourism", module: "tourism", table: "attractions", title: "Tourism", singular: "attraction", titleField: "name", description: "Attractions in and around Rustenburg.", slug: true, folder: "tourism",
    search: ["name", "location"], order: { column: "sort_order", ascending: true }, filter: statusFilter, publicPath: (r) => `/tourism/${r.slug}`,
    columns: [{ field: "name", label: "Name" }, { field: "category", label: "Type" }, { field: "location", label: "Location" }, statusColumn],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 160, wide: true }, { name: "summary", label: "Summary", type: "textarea", required: true, max: 400, wide: true }, { name: "description", label: "Description", type: "textarea", max: 20000, wide: true, hint: format },
      { name: "category", label: "Type", type: "select", required: true, options: same(["Nature", "Wildlife", "Heritage", "Sport", "Entertainment", "Culture"]), initial: "Nature" }, { name: "location", label: "Location", type: "text", max: 200 },
      { name: "website", label: "Website", type: "url", wide: true }, { name: "image_path", label: "Photo", type: "image", wide: true }, { name: "image_alt", label: "Photo description", type: "text", max: 200 }, { name: "image_credit", label: "Photo credit", type: "text", max: 200 },
      { name: "within_municipality", label: "Inside the municipal area", type: "checkbox", initial: true }, { name: "sort_order", label: "Position in the list", type: "number", required: true, initial: "0", group: "Publishing" }, status,
    ] },
  { key: "participation", module: "participation", table: "participation_events", title: "Public participation", singular: "meeting", titleField: "title", description: "Council meetings, forums and community meetings.",
    search: ["title", "venue"], order: { column: "starts_at", ascending: false }, filter: statusFilter, publicPath: () => "/participation",
    columns: [{ field: "title", label: "Meeting" }, { field: "kind", label: "Type", kind: "label", labels: eventKinds }, { field: "starts_at", label: "Date", kind: "datetime" }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 200, wide: true }, { name: "kind", label: "Type", type: "select", required: true, options: options(eventKinds), initial: "community_meeting" }, { name: "venue", label: "Venue", type: "text", max: 200 },
      { name: "description", label: "Description", type: "textarea", max: 3000, wide: true }, { name: "starts_at", label: "Starts", type: "datetime", required: true }, { name: "ends_at", label: "Ends", type: "datetime" }, { name: "external_url", label: "Link to the notice", type: "url", wide: true }, status, demo,
    ] },
  { key: "departments", module: "departments", table: "departments", title: "Departments", singular: "department", titleField: "name", description: "Directorates, their functions and phone numbers.", slug: true, ownDepartmentOnly: true, folder: "departments",
    search: ["name", "code"], order: { column: "sort_order", ascending: true }, publicPath: (r) => `/departments/${r.slug}`,
    columns: [{ field: "name", label: "Department" }, { field: "code", label: "Code" }, { field: "head_name", label: "Head" }, { field: "phone", label: "Phone" }],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 160 }, { name: "code", label: "Code", type: "text", required: true, max: 12 }, { name: "summary", label: "Summary", type: "textarea", max: 500, wide: true },
      { name: "description", label: "About the department", type: "textarea", max: 20000, wide: true, hint: format },
      { name: "functions", label: "What the department does", type: "lines", wide: true, hint: "One on each line." }, { name: "units", label: "Units and phone numbers", type: "units", wide: true, hint: "One on each line: name | phone number | what the unit does. The last part is optional." }, { name: "image_path", label: "Photo", type: "image", wide: true }, { name: "image_alt", label: "Photo description", type: "text", max: 300, wide: true },
      { name: "head_title", label: "Title of the head", type: "text", max: 120 }, { name: "head_name", label: "Name of the head", type: "text", max: 120 }, { name: "phone", label: "Office phone", type: "text", max: 30 }, { name: "email", label: "Office email", type: "email", max: 160 }, { name: "location", label: "Office address", type: "text", max: 200, wide: true },
      { name: "sort_order", label: "Position in the list", type: "number", required: true, initial: "0", group: "Publishing" }, { name: "is_active", label: "Show on the website", type: "checkbox", initial: true, group: "Publishing" },
    ] },
  { key: "leaders", module: "leadership", table: "leaders", title: "Leadership", singular: "leader", titleField: "full_name", description: "The Executive Mayor, mayoral committee and senior management.", folder: "leadership",
    search: ["full_name", "position"], order: { column: "sort_order", ascending: true }, filter: { field: "leadership_group", label: "Group", options: options({ political: "Political leadership", mayoral_committee: "Mayoral Committee", administration: "Administration" }) }, publicPath: (r) => (r.leadership_group === "administration" ? "/about/municipal-manager" : "/about/leadership"),
    columns: [{ field: "full_name", label: "Name" }, { field: "position", label: "Position" }, statusColumn],
    fields: [
      { name: "full_name", label: "Name", type: "text", required: true, max: 120 }, { name: "position", label: "Position", type: "text", required: true, max: 160 },
      { name: "leadership_group", label: "Group", type: "select", required: true, options: options({ political: "Political leadership", mayoral_committee: "Mayoral Committee", administration: "Administration" }), initial: "mayoral_committee" }, { name: "department_id", label: "Department", type: "department" }, { name: "phone", label: "Phone", type: "text", max: 30 }, { name: "email", label: "Email", type: "email", max: 160 },
      { name: "biography", label: "About", type: "textarea", max: 3000, wide: true }, { name: "image_path", label: "Portrait", type: "image", wide: true }, { name: "needs_confirmation", label: "Show “to be confirmed” next to the name", type: "checkbox" }, { name: "confirmation_note", label: "What must be confirmed", type: "text", max: 300, wide: true }, { name: "sort_order", label: "Position in the list", type: "number", required: true, initial: "0", group: "Publishing" }, { ...status, initial: "published" },
    ] },
  { key: "councillors", module: "leadership", table: "councillors", title: "Councillors", singular: "councillor", titleField: "full_name", description: "Ward and proportional representation councillors.",
    search: ["full_name"], order: { column: "ward_number", ascending: true }, filter: { field: "seat", label: "Seat", options: options({ ward: "Ward", proportional: "Proportional representation" }) }, publicPath: () => "/about/council",
    columns: [{ field: "full_name", label: "Name" }, { field: "seat", label: "Seat", kind: "label", labels: { ward: "Ward", proportional: "Proportional representation" } }, { field: "ward_number", label: "Ward" }, { field: "party", label: "Party" }],
    fields: [{ name: "full_name", label: "Name", type: "text", required: true, max: 120 }, { name: "seat", label: "Seat", type: "select", required: true, options: options({ ward: "Ward", proportional: "Proportional representation" }), initial: "ward" }, { name: "ward_number", label: "Ward number", type: "number", hint: "Needed for ward councillors. Leave empty for others." }, { name: "phone", label: "Phone", type: "text", max: 30 }, { name: "email", label: "Email", type: "email", max: 160 }, { name: "needs_confirmation", label: "Needs confirmation", type: "checkbox" }, { name: "party", label: "Party", type: "text", max: 80 }, { name: "confirmation_note", label: "What must be confirmed", type: "text", max: 300, wide: true }] },
  { key: "wards", module: "leadership", table: "wards", title: "Wards", singular: "ward", titleField: "number", description: "The areas in each ward. Ward numbers are fixed by the Demarcation Board.", fixed: true,
    search: ["areas"], order: { column: "number", ascending: true }, publicPath: (r) => `/about/council?ward=${r.number}`,
    columns: [{ field: "number", label: "Ward" }, { field: "areas", label: "Areas" }],
    fields: [{ name: "areas", label: "Areas in this ward", type: "textarea", max: 1000, wide: true, hint: "Separate the names with commas." }] },
  { key: "services", module: "pages", table: "services", title: "Services", singular: "service", titleField: "name", description: "The service pages, with procedures, phone numbers and forms.", slug: true, folder: "pages",
    search: ["name", "summary"], order: { column: "sort_order", ascending: true }, filter: { field: "service_group", label: "Group", options: same(serviceGroups) }, publicPath: (r) => `/services/${r.slug}`,
    columns: [{ field: "name", label: "Service" }, { field: "service_group", label: "Group" }, statusColumn],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 120 }, { name: "service_group", label: "Group", type: "select", required: true, options: same(serviceGroups), initial: "Community" },
      { name: "summary", label: "Summary", type: "textarea", required: true, max: 300, wide: true }, { name: "intro", label: "Introduction", type: "textarea", max: 600, wide: true }, { name: "body", label: "Information and procedure", type: "textarea", max: 20000, wide: true, hint: format },
      { name: "contacts", label: "Phone numbers", type: "units", wide: true, hint: "One on each line: name | phone number" }, { name: "links", label: "Forms, documents and links", type: "links", wide: true, hint: linksHint },
      { name: "department_id", label: "Department", type: "department" }, { name: "report_category", label: "Online report category", type: "select", options: options(complaintCategories), hint: "Adds a button that opens the report form with this category." },
      { name: "icon", label: "Icon", type: "select", required: true, options: options(serviceIconLabels), initial: "building" }, { name: "image_path", label: "Photo", type: "image", wide: true }, { name: "image_alt", label: "Photo description", type: "text", max: 300, wide: true }, source, position, status,
    ] },
  { key: "facilities", module: "pages", table: "facilities", title: "Facilities", singular: "facility", titleField: "name", description: "Libraries, halls, community centres, sports grounds, cemeteries and other places.", folder: "pages",
    search: ["name", "area", "address"], order: { column: "sort_order", ascending: true }, filter: { field: "kind", label: "Type", options: options(facilityKinds) }, publicPath: (r) => `/facilities?kind=${r.kind}`,
    columns: [{ field: "name", label: "Name" }, { field: "kind", label: "Type", kind: "label", labels: facilityKinds }, { field: "area", label: "Area" }, { field: "phone", label: "Phone" }, statusColumn],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 160 }, { name: "kind", label: "Type", type: "select", required: true, options: options(facilityKinds), initial: "hall" }, { name: "area", label: "Area", type: "text", max: 120 }, { name: "address", label: "Address", type: "text", max: 240 },
      { name: "phone", label: "Phone", type: "text", max: 60 }, { name: "email", label: "Email", type: "email", max: 160 }, { name: "hours", label: "Opening hours", type: "text", max: 240, wide: true }, { name: "description", label: "Description", type: "textarea", max: 2000, wide: true }, { name: "features", label: "Facilities and programmes", type: "lines", wide: true, hint: "One on each line." },
      { name: "facility_status", label: "Current state", type: "select", required: true, options: options(facilityStatuses), initial: "open" }, confirm, { name: "confirmation_note", label: "What must be confirmed", type: "text", max: 300, wide: true }, { name: "image_path", label: "Photo", type: "image", wide: true }, { name: "image_alt", label: "Photo description", type: "text", max: 300, wide: true }, source, position, status,
    ] },
  { key: "contacts", module: "pages", table: "contacts", title: "Contact directory", singular: "contact", titleField: "name", description: "Phone numbers and email addresses by topic.",
    search: ["name", "phone", "person"], order: { column: "sort_order", ascending: true }, filter: { field: "topic", label: "Topic", options: same(contactTopics) }, publicPath: (r) => `/contact/directory?topic=${encodeURIComponent(String(r.topic))}`,
    columns: [{ field: "name", label: "Contact" }, { field: "topic", label: "Topic" }, { field: "phone", label: "Phone" }, statusColumn],
    fields: [
      { name: "name", label: "Name of the office or line", type: "text", required: true, max: 160 }, { name: "topic", label: "Topic", type: "select", required: true, options: same(contactTopics), initial: "Customer care" }, { name: "person", label: "Contact person", type: "text", max: 160 }, { name: "phone", label: "Phone", type: "text", max: 30 }, { name: "alternative_phone", label: "Other phone", type: "text", max: 30 }, { name: "email", label: "Email", type: "email", max: 160 },
      { name: "hours", label: "Hours", type: "text", max: 200 }, { name: "note", label: "Note", type: "text", max: 300, wide: true }, { name: "is_emergency", label: "Emergency number", type: "checkbox" }, confirm, source, position, status,
    ] },
  { key: "sections", module: "pages", table: "content_sections", title: "Page content", singular: "section", titleField: "title", description: "Text blocks on the About, council, library, waste, business and tourism pages.", folder: "pages",
    search: ["title", "body"], order: { column: "sort_order", ascending: true }, filter: { field: "page", label: "Page", options: options(contentPages) },
    columns: [{ field: "title", label: "Heading" }, { field: "page", label: "Page", kind: "label", labels: contentPages }, statusColumn],
    fields: [
      { name: "title", label: "Heading", type: "text", required: true, max: 160 }, { name: "page", label: "Page", type: "select", required: true, options: options(contentPages), initial: "about" }, { name: "body", label: "Text", type: "textarea", max: 20000, wide: true, hint: format }, { name: "links", label: "Links", type: "links", wide: true, hint: linksHint },
      { name: "image_path", label: "Photo", type: "image", wide: true }, { name: "image_alt", label: "Photo description", type: "text", max: 300, wide: true }, { name: "source", label: "Source", type: "text", max: 240, wide: true }, confirm, position, status,
    ] },
  { key: "statistics", module: "pages", table: "statistics", title: "Facts and figures", singular: "figure", titleField: "label", description: "Figures shown on the About, council and investment pages, each with its source.",
    search: ["label", "value"], order: { column: "sort_order", ascending: true }, filter: { field: "topic", label: "Topic", options: options(statisticTopics) },
    columns: [{ field: "label", label: "Figure" }, { field: "topic", label: "Topic", kind: "label", labels: statisticTopics }, { field: "value", label: "Value" }, statusColumn],
    fields: [
      { name: "label", label: "Label", type: "text", required: true, max: 200 }, { name: "topic", label: "Topic", type: "select", required: true, options: options(statisticTopics), initial: "overview" }, { name: "value", label: "Value as shown", type: "text", required: true, max: 80 }, { name: "amount", label: "Value as a number", type: "number", hint: "Needed only for figures drawn as bars." },
      { name: "note", label: "Note", type: "text", max: 400, wide: true }, { name: "source", label: "Source", type: "text", max: 240, wide: true }, confirm, position, status,
    ] },
  { key: "photos", module: "pages", table: "photos", title: "Photo gallery", singular: "photo", titleField: "title", description: "Photo albums. Publish only photos that the municipality may use.", folder: "pages",
    search: ["title", "image_alt"], order: { column: "sort_order", ascending: true }, filter: { field: "album", label: "Album", options: same(photoAlbums) }, publicPath: () => "/gallery",
    columns: [{ field: "title", label: "Title" }, { field: "album", label: "Album" }, { field: "credit", label: "Credit" }, statusColumn],
    fields: [
      { name: "title", label: "Title", type: "text", required: true, max: 160 }, { name: "album", label: "Album", type: "select", required: true, options: same(photoAlbums), initial: photoAlbums[0] }, { name: "image_path", label: "Photo", type: "image", required: true, wide: true }, { name: "image_alt", label: "Photo description", type: "text", required: true, max: 300, wide: true, hint: "Describe the photo for people who cannot see it. At least 10 characters." },
      { name: "credit", label: "Credit", type: "text", max: 200 }, { name: "rights_confirmed", label: "Permission to use this photo is confirmed", type: "checkbox" }, source, position, status,
    ] },
  { key: "listings", module: "tourism", table: "tourism_listings", title: "Visitor listings", singular: "listing", titleField: "name", description: "Accommodation, tour operators and visitor information.",
    search: ["name", "location"], order: { column: "sort_order", ascending: true }, filter: { field: "kind", label: "Type", options: options(listingKinds) }, publicPath: (r) => `/tourism/plan-your-visit?kind=${r.kind}`,
    columns: [{ field: "name", label: "Name" }, { field: "kind", label: "Type", kind: "label", labels: listingKinds }, { field: "location", label: "Location" }, statusColumn],
    fields: [
      { name: "name", label: "Name", type: "text", required: true, max: 160 }, { name: "kind", label: "Type", type: "select", required: true, options: options(listingKinds), initial: "accommodation" }, { name: "description", label: "Description", type: "textarea", max: 600, wide: true }, { name: "location", label: "Location", type: "text", max: 200 }, { name: "phone", label: "Phone", type: "text", max: 30 }, { name: "email", label: "Email", type: "email", max: 160 }, { name: "website", label: "Website", type: "url", wide: true }, confirm, source, position, status,
    ] },
];

export const findResource = (key: string) => resources.find((r) => r.key === key);
