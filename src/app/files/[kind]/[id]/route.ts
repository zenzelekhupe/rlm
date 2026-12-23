import { NextResponse, type NextRequest } from "next/server";
import { allMessages } from "@/i18n/catalogue";
import { defaultLocale, isLocale, LOCALE_COOKIE } from "@/i18n/config";
import { msg } from "@/i18n/translate";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

const uuid = /^[0-9a-f-]{36}$/;

/**
 * Looks the file up as the current visitor, so Row Level Security decides who may have it,
 * then sends the browser to a link that expires after two minutes.
 */
export async function GET(request: NextRequest, { params }: RouteContext<"/files/[kind]/[id]">) {
  const { kind, id } = await params;
  const saved = request.cookies.get(LOCALE_COOKIE)?.value, text = msg("This file is not available.");
  const missing = () => new NextResponse(allMessages[isLocale(saved) ? saved : defaultLocale][text] ?? text, { status: 404 });
  if (!uuid.test(id)) return missing();

  const db = await staffDb();
  let row: { file_path: string | null; external_url: string | null; title: string } | null = null;
  if (kind === "document") {
    const { data } = await db.from("document_versions").select("file_path, external_url, documents(title)").eq("id", id).maybeSingle();
    if (data) row = { ...data, title: data.documents?.title ?? "document" };
  } else if (kind === "attachment") {
    row = (await db.from("attachments").select("file_path, external_url, title").eq("id", id).maybeSingle()).data;
  } else if (kind === "notice") {
    row = (await db.from("notices").select("file_path, external_url, title").eq("id", id).maybeSingle()).data;
  }
  if (!row) return missing();
  if (row.external_url && !row.file_path) return NextResponse.redirect(row.external_url, 302);
  if (!row.file_path) return missing();

  const extension = row.file_path.split(".").pop() ?? "pdf";
  const inline = request.nextUrl.searchParams.has("preview");
  const { data, error } = await serviceDb().storage.from("documents")
    .createSignedUrl(row.file_path, 120, inline ? undefined : { download: `${row.title.replace(/[^\w .-]+/g, " ").trim().slice(0, 100)}.${extension}` });
  if (error || !data) return missing();
  const response = NextResponse.redirect(data.signedUrl, 302);
  response.headers.set("cache-control", "private, no-store");
  return response;
}
