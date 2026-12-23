/**
 * The columns that hold text for visitors, for each table. Names of people and places, addresses, and photo
 * credits are left out. Columns that the code compares, such as topic and category, are translated where they are shown.
 */
export const translatedColumns = {
  departments: ["name", "summary", "description", "functions", "units", "head_title", "location", "image_alt"],
  services: ["name", "summary", "intro", "body", "contacts", "links", "image_alt"],
  content_sections: ["title", "body", "links", "image_alt"],
  statistics: ["label", "value", "note", "source"],
  leaders: ["position", "biography", "confirmation_note"],
  councillors: ["confirmation_note"],
  contacts: ["name", "note", "hours"],
  facilities: ["description", "area", "features", "hours", "confirmation_note", "image_alt"],
  attractions: ["name", "category", "summary", "description", "location", "image_alt"],
  tourism_listings: ["location", "description"],
  projects: ["title", "summary", "location"],
  photos: ["title", "image_alt"],
  participation_events: ["title", "description", "venue"],
  news: ["title", "summary", "body", "image_alt", "image_caption", "links"],
  service_alerts: ["title", "message", "affected_areas"],
  notices: ["title", "summary", "body"],
  tenders: ["title", "description", "submission_details", "contract_period", "departments"],
  vacancies: ["title", "employment_type", "location", "description", "responsibilities", "requirements", "qualifications", "public_salary", "how_to_apply", "departments"],
  wards: ["areas"],
  documents: ["description"],
} as const;
export type TranslatedTable = keyof typeof translatedColumns;

/** Legal text. The website never shows a machine translation of it: only a version that a person approved. */
export const legalTables: TranslatedTable[] = ["tenders", "vacancies", "notices"];
