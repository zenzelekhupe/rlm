import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import { DB_SCHEMA, SUPABASE_URL } from "@/lib/env";

/**
 * Bypasses Row Level Security. Use it only for work a visitor or staff member cannot do
 * directly: storing complaints, tracking, rate limits, signed links and staff accounts.
 */
export function serviceDb() {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error("SUPABASE_SECRET_KEY is not set");
  return createClient<Database>(SUPABASE_URL, key, {
    db: { schema: DB_SCHEMA },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
