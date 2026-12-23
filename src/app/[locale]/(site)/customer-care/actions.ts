"use server";

import { randomUUID } from "node:crypto";
import { looksAutomated, sniffType, withinLimit } from "@/lib/server-guard";
import { serviceDb } from "@/lib/supabase/admin";
import { msg } from "@/i18n/translate";
import { complaintSchema, fieldErrors, trackSchema, type FieldErrors } from "@/lib/validation";
import { getI18n } from "@/i18n/server";

const BUCKET = "complaint-photos";
const extensions: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const maxPhotoBytes = 6 * 1024 * 1024;

export type UploadTicket = { path: string; url: string };

/** Issues one-time upload links, so photos go straight to private storage. */
export async function createPhotoUploads(types: string[]): Promise<{ tickets?: UploadTicket[]; error?: string }> {
  const { path } = await getI18n();
  if (!Array.isArray(types) || types.length < 1 || types.length > 4 || types.some((t) => !(t in extensions))) {
    return { error: msg("Add up to four photos in JPG, PNG or WebP format.") };
  }
  if (!(await withinLimit("photo-upload", 20, 3600))) return { error: msg("Too many photos have been sent from this connection. Try again in an hour.") };
  const storage = serviceDb().storage.from(BUCKET);
  const tickets: UploadTicket[] = [];
  for (const type of types) {
    const path = `incoming/${randomUUID()}.${extensions[type]}`;
    const { data, error } = await storage.createSignedUploadUrl(path);
    if (error || !data) return { error: msg("The photos could not be uploaded. Try again, or send the report without photos.") };
    tickets.push({ path, url: data.signedUrl });
  }
  return { tickets };
}

/** Confirms that each uploaded file exists, is small enough and really is an image. */
async function checkPhotos(paths: string[]) {
  const { path } = await getI18n();
  const storage = serviceDb().storage.from(BUCKET);
  const photos = [];
  for (const path of paths) {
    const { data, error } = await storage.download(path);
    if (error || !data) return null;
    const type = sniffType(new Uint8Array(await data.slice(0, 16).arrayBuffer()), "");
    if (!type || !(type in extensions) || data.size > maxPhotoBytes) {
      await storage.remove([path]);
      return null;
    }
    photos.push({ file_path: path, mime_type: type, size_bytes: data.size });
  }
  return photos;
}

export type ComplaintResult = { reference?: string; errors?: FieldErrors; message?: string };

export async function submitComplaint(form: FormData): Promise<ComplaintResult> {
  if (looksAutomated(form)) return { message: msg("Your report could not be sent. Wait a few seconds and try again.") };
  const parsed = complaintSchema.safeParse({ ...Object.fromEntries(form), photos: form.getAll("photos") });
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  if (!(await withinLimit("complaint", 6, 3600))) {
    return { message: msg("Several reports have already been sent from this connection. Try again in an hour, or phone 014 590 3111 and choose option 2.") };
  }
  const { photos, consent: _consent, ...fields } = parsed.data;
  void _consent;
  const checked = photos.length ? await checkPhotos(photos) : [];
  if (!checked) return { errors: { photos: msg("One of the photos could not be read. Remove it and try again.") } };
  const { data, error } = await serviceDb().rpc("submit_complaint", { p: { ...fields, photos: checked } });
  if (error || !data) {
    console.error("submit_complaint failed", error?.code, error?.message);
    return { message: msg("Your report could not be saved. Try again, or phone 014 590 3111 and choose option 2.") };
  }
  return { reference: data };
}

export type TrackedComplaint = {
  reference: string; category: string; ward_number: number | null; status: string; submitted_at: string; updated_at: string;
  department: string | null; resolution: string | null; events: { status: string; message: string | null; at: string }[];
};
export type TrackResult = { complaint?: TrackedComplaint; errors?: FieldErrors; message?: string };

export async function trackComplaint(form: FormData): Promise<TrackResult> {
  const parsed = trackSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { errors: fieldErrors(parsed.error) };
  // Limits guesses per visitor and per reference.
  const allowed = (await withinLimit("track", 20, 600)) && (await withinLimit("track-ref", 15, 600, parsed.data.reference));
  if (!allowed) return { message: msg("Too many attempts. Wait ten minutes and try again.") };
  const { data, error } = await serviceDb().rpc("track_complaint", { p_reference: parsed.data.reference, p_contact: parsed.data.contact });
  if (error) {
    console.error("track_complaint failed", error.code);
    return { message: msg("The tracking service is not available. Try again later.") };
  }
  if (!data) return { message: msg("No complaint matches this reference and contact detail. Check both and try again.") };
  return { complaint: data as unknown as TrackedComplaint };
}
