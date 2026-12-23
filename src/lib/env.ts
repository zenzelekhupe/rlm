export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
/** Preview deployments read a copy of the content in another schema, so that they never touch the live content. */
export const DB_SCHEMA = (process.env.NEXT_PUBLIC_CONTENT_SCHEMA || "public") as "public";
export const IS_OFFICIAL = process.env.NEXT_PUBLIC_OFFICIAL_SITE === "true";
