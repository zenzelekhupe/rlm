import { getFacebookPhotos } from "@/lib/facebook";

/**
 * Sends a photo of the municipality's Facebook page through this website, so that the browser of a visitor never
 * contacts Facebook. Only photos that are in the slideshow at this moment are available.
 */
export async function GET(_request: Request, { params }: RouteContext<"/files/facebook/[id]">) {
  const { id } = await params;
  const photo = (await getFacebookPhotos()).find((p) => p.id === id);
  const missing = () => new Response(null, { status: 404 });
  if (!photo) return missing();
  const file = await fetch(photo.file, { cache: "no-store", signal: AbortSignal.timeout(8000) }).catch(() => null);
  const type = file?.headers.get("content-type") ?? "";
  if (!file?.ok || !/^image\/(jpeg|png|webp)$/.test(type)) return missing();
  return new Response(file.body, { headers: { "content-type": type, "cache-control": "public, max-age=86400" } });
}
