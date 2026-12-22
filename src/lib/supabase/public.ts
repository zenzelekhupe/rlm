import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/lib/database.types";
import { SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from "@/lib/env";

export const CONTENT_TAG = "content";

/**
 * Reads published content as an anonymous visitor. Responses are cached for a minute and
 * cleared as soon as staff change something (see `contentChanged`).
 */
export const publicDb = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
  global: {
    fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 60, tags: [CONTENT_TAG] } }),
  },
});
