import "server-only";
import { createHmac } from "node:crypto";
import { headers } from "next/headers";
import { serviceDb } from "@/lib/supabase/admin";

/** Hashes the visitor's address so that rate limiting never stores a raw IP (POPIA). */
async function visitorKey() {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  return createHmac("sha256", process.env.SUPABASE_SECRET_KEY ?? "").update(ip).digest("base64url").slice(0, 22);
}

/** Returns false once a visitor has used up the allowance for this action. */
export async function withinLimit(action: string, limit: number, windowSeconds: number, extra = "") {
  const { data, error } = await serviceDb().rpc("hit_rate_limit", {
    p_bucket: `${action}:${extra || (await visitorKey())}`, p_limit: limit, p_window_seconds: windowSeconds,
  });
  if (error) throw new Error(error.message);
  return data;
}

/** Bots fill the hidden field or submit within a moment of loading the page. */
export function looksAutomated(form: FormData) {
  const started = Number(form.get("started"));
  return Boolean(form.get("website")) || !Number.isFinite(started) || Date.now() - started < 2500;
}

const signatures: Record<string, (b: Uint8Array) => boolean> = {
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": (b) => b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47,
  "image/webp": (b) => String.fromCharCode(...b.slice(0, 4)) === "RIFF" && String.fromCharCode(...b.slice(8, 12)) === "WEBP",
  "application/pdf": (b) => String.fromCharCode(...b.slice(0, 5)) === "%PDF-",
};
/** Office files are zip archives. */
const isZip = (b: Uint8Array) => b[0] === 0x50 && b[1] === 0x4b && b[2] === 3 && b[3] === 4;

/** Reads the first bytes of a stored file and returns its real type, or null if it is not allowed. */
export function sniffType(bytes: Uint8Array, claimed: string): string | null {
  for (const [type, test] of Object.entries(signatures)) if (test(bytes)) return type;
  return isZip(bytes) && claimed.startsWith("application/vnd.openxmlformats-officedocument.") ? claimed : null;
}
