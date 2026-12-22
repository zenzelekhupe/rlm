"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/lib/admin/actions";
import { authorise, NotAllowed } from "@/lib/admin/auth";
import { friendlyError } from "@/lib/admin/fields";
import type { Enums } from "@/lib/database.types";
import { complaintPriorities, complaintStatuses } from "@/lib/labels";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

const isId = (id: string) => /^[0-9a-f-]{36}$/.test(id);
const asMessage = (e: unknown): ActionResult => { if (e instanceof NotAllowed) return { message: e.message }; throw e; };

export async function updateComplaint(id: string, form: FormData): Promise<ActionResult> {
  try {
    await authorise("complaints");
    const text = (name: string) => String(form.get(name) ?? "").trim();
    const status = text("status"), priority = text("priority"), department = text("department_id"), person = text("assigned_to"), resolution = text("resolution_details"), message = text("public_message");
    const errors: Record<string, string> = {};
    if (!isId(id) || !(status in complaintStatuses) || !(priority in complaintPriorities)) return { message: "This page is out of date. Reload it and try again." };
    if ((status === "resolved" || status === "closed") && resolution.length < 5) errors.resolution_details = "Describe how the complaint was resolved.";
    if ((status === "assigned" || status === "in_progress") && !isId(department)) errors.department_id = "Choose a department first.";
    if (resolution.length > 2000) errors.resolution_details = "Use at most 2 000 characters.";
    if (message.length > 1000) errors.public_message = "Use at most 1 000 characters.";
    if (Object.keys(errors).length) return { errors };
    const { error } = await (await staffDb()).rpc("update_complaint", {
      p_id: id, p_status: status as Enums<"complaint_status">, p_priority: priority as Enums<"complaint_priority">,
      p_department_id: (isId(department) ? department : null) as string, p_assigned_to: (isId(person) ? person : null) as string, p_resolution: resolution, p_public_message: message,
    });
    if (error) return { message: friendlyError(error) };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function addNote(id: string, form: FormData): Promise<ActionResult> {
  try {
    const staff = await authorise("complaints");
    const body = String(form.get("body") ?? "").trim();
    if (body.length < 2 || body.length > 4000) return { errors: { body: "Write a note of 2 to 4 000 characters." } };
    const { error } = await (await staffDb()).from("complaint_notes").insert({ complaint_id: id, body, created_by: staff.id });
    if (error) return { message: friendlyError(error) };
    revalidatePath(`/admin/complaints/${id}`);
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

/** For spam and for POPIA deletion requests. Only a Super Administrator passes the database policy. */
export async function deleteComplaint(id: string): Promise<ActionResult> {
  try {
    await authorise("complaints");
    const db = await staffDb();
    const { data: photos } = await db.from("complaint_photos").select("file_path").eq("complaint_id", id);
    const { data, error } = await db.from("complaints").delete().eq("id", id).select("id");
    if (error) return { message: friendlyError(error) };
    if (!data.length) return { message: "Only a Super Administrator can delete a complaint." };
    if (photos?.length) await serviceDb().storage.from("complaint-photos").remove(photos.map((p) => p.file_path));
  } catch (e) { return asMessage(e); }
  revalidatePath("/admin", "layout");
  redirect("/admin/complaints?deleted=1");
}

export async function setMessageHandled(id: string, handled: boolean): Promise<ActionResult> {
  try {
    await authorise("messages");
    const { data, error } = await (await staffDb()).from("contact_messages").update({ is_handled: handled }).eq("id", id).select("id");
    if (error || !data.length) return { message: "The message could not be updated." };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) { return asMessage(e); }
}

export async function deleteMessage(id: string): Promise<ActionResult> {
  try {
    await authorise("messages");
    const { data, error } = await (await staffDb()).from("contact_messages").delete().eq("id", id).select("id");
    if (error || !data.length) return { message: "The message could not be deleted." };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (e) { return asMessage(e); }
}
