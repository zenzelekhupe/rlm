/** Enum values shared by client and server validation. They mirror the Postgres enums. */
export const Constants = {
  complaintCategories: ["water", "electricity", "roads", "waste", "sewerage", "streetlights", "illegal_dumping", "municipal_property", "other"],
  complaintStatuses: ["submitted", "received", "assigned", "in_progress", "resolved", "closed"],
  complaintPriorities: ["low", "normal", "high", "urgent"],
} as const;
