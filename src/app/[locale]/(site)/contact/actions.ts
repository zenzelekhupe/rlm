"use server";

import { looksAutomated, withinLimit } from "@/lib/server-guard";
import { serviceDb } from "@/lib/supabase/admin";
import { msg } from "@/i18n/translate";
import { contactSchema, fieldErrors, type FieldErrors } from "@/lib/validation";

export async function sendMessage(form: FormData): Promise<{ sent?: boolean; errors?: FieldErrors; message?: string }> {
  if (looksAutomated(form)) return { message: msg("Your message could not be sent. Wait a few seconds and try again.") };
  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await withinLimit("contact", 5, 3600))) return { message: msg("Several messages have already been sent from this connection. Try again in an hour, or phone 014 590 3111.") };
  const { error } = await serviceDb().from("contact_messages").insert(parsed.data);
  if (error) {
    console.error("contact message failed", error.code);
    return { message: msg("Your message could not be saved. Try again, or phone 014 590 3111.") };
  }
  return { sent: true };
}
