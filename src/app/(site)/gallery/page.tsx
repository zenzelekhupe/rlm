import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EmptyState, PageHeader } from "@/components/ui";
import { mediaUrl, must } from "@/lib/content";
import { photoAlbums } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";

export const metadata: Metadata = { title: "Photo gallery", description: "Photographs of Rustenburg, its council, services and landscape." };

export default async function GalleryPage() {
  const photos = must(await publicDb.from("photos").select("*").order("sort_order").order("title"));
  const albums = [...new Set([...photoAlbums, ...photos.map((p) => p.album)])].filter((a) => photos.some((p) => p.album === a));
  return (
    <>
      <PageHeader title="Photo gallery" crumbs={[{ label: "About us", href: "/about" }, { label: "Photo gallery" }]} intro="The city, its council, the work of municipal teams and the landscape around them." />
      <div className="wrap mt-8 space-y-20">
        {albums.map((album) => (
          <section key={album}><h2 className="text-3xl font-semibold leading-tight">{album}</h2>
            <ul className="mt-7 gap-x-6 sm:columns-2 lg:columns-3">{photos.filter((p) => p.album === album).map((p) => (
              <li key={p.id} className="mb-8 break-inside-avoid"><figure><a href={mediaUrl(p.image_path)!} target="_blank" rel="noreferrer" className="block"><Image src={mediaUrl(p.image_path)!} alt={p.image_alt} width={p.width ?? 1200} height={p.height ?? 800} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full bg-mist" /><span className="sr-only">Open the full photograph in a new tab</span></a><figcaption className="mt-2.5"><span className="font-semibold">{p.title}</span>{p.credit ? <span className="block text-sm text-muted">{p.credit}</span> : null}</figcaption></figure></li>
            ))}</ul>
          </section>
        ))}
        {photos.length ? null : <EmptyState title="No photographs have been published" />}
        <p className="text-muted">Licences and sources are on the <Link href="/image-credits" className="text-link">image credits</Link> page.</p>
      </div>
    </>
  );
}
