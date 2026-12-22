import { NextResponse, type NextRequest } from "next/server";
import { getStaff } from "@/lib/admin/auth";
import { serviceDb } from "@/lib/supabase/admin";
import { staffDb } from "@/lib/supabase/server";

/** Lets document editors open any stored version, including drafts and earlier ones. */
export async function GET(request: NextRequest) {
  const staff = await getStaff();
  const id = request.nextUrl.searchParams.get("version") ?? "";
  if (!staff?.can("documents") || !/^[0-9a-f-]{36}$/.test(id)) return new NextResponse("Not found", { status: 404 });
  const { data } = await (await staffDb()).from("document_versions").select("file_path").eq("id", id).maybeSingle();
  const link = data?.file_path ? await serviceDb().storage.from("documents").createSignedUrl(data.file_path, 120) : null;
  return link?.data ? NextResponse.redirect(link.data.signedUrl) : new NextResponse("Not found", { status: 404 });
}
