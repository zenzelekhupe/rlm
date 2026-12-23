import { z } from "zod";
import { msg } from "@/i18n/translate";
import { Constants } from "@/lib/constants";

// Messages are English here. The forms translate them when they show them.
const tooLong = {
  120: msg("Use at most 120 characters."), 160: msg("Use at most 160 characters."), 300: msg("Use at most 300 characters."), 4000: msg("Use at most 4000 characters."),
};
const text = (min: number, max: keyof typeof tooLong, message: string) => z.string().trim().min(min, message).max(max, tooLong[max]);

/** Accepts "014 590 3111", "0145903111" or "+27 14 590 3111". */
export const phone = z.string().trim()
  .transform((v) => v.replace(/[\s()-]/g, "").replace(/^\+?27(?=\d{9}$)/, "0"))
  .pipe(z.string().regex(/^0\d{9}$/, msg("Enter a South African phone number with 10 digits, such as 082 123 4567.")));

const optionalEmail = z.union([z.literal(""), z.email(msg("Enter an email address in the format name@example.co.za.")).max(160, tooLong[160])]);

export const complaintSchema = z.object({
  category: z.enum(Constants.complaintCategories, msg("Choose the type of problem.")),
  ward_number: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(1).max(45)]),
  location: text(3, 300, msg("Enter the street address or the nearest landmark.")),
  latitude: z.union([z.literal("").transform(() => null), z.coerce.number().min(-90).max(90)]),
  longitude: z.union([z.literal("").transform(() => null), z.coerce.number().min(-180).max(180)]),
  description: text(10, 4000, msg("Describe the problem in at least 10 characters.")),
  contact_name: text(2, 120, msg("Enter your name.")),
  contact_phone: phone,
  contact_email: optionalEmail,
  consent: z.literal("yes", msg("Confirm that the municipality may use these details to handle your complaint.")),
  photos: z.array(z.string().regex(/^incoming\/[0-9a-f-]{36}\.(jpg|png|webp)$/)).max(4, msg("Add at most four photos.")),
});

export const contactSchema = z.object({
  full_name: text(2, 120, msg("Enter your name.")),
  email: z.email(msg("Enter an email address in the format name@example.co.za.")).max(160, tooLong[160]),
  phone: z.union([z.literal("").transform(() => null), phone]),
  subject: text(3, 160, msg("Enter a subject.")),
  message: text(10, 4000, msg("Write a message of at least 10 characters.")),
});

export const trackSchema = z.object({
  reference: z.string().trim().toUpperCase().regex(/^RLM-(\d{4}|DEMO)-[A-Z0-9]{4,7}$/, msg("Enter the reference in the format RLM-2026-ABC2345.")),
  contact: text(5, 160, msg("Enter the phone number or email address that you used on the complaint.")),
});

export type FieldErrors = Record<string, string>;
export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) out[String(issue.path[0] ?? "form")] ??= issue.message;
  return out;
}
