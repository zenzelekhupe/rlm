import "server-only";
import { notInSlideshow, photoPlaces, workPhotos } from "@/content/photo-places";
import { getI18n } from "@/i18n/server";
import { mediaUrl, must } from "@/lib/content";
import { getFacebookPhotos } from "@/lib/facebook";
import { nextPhoto, type CityPhoto } from "@/lib/photo-order";
import { publicDb } from "@/lib/supabase/public";

/** With fewer Facebook photos than this, photographs of the gallery fill up the slideshow. */
const ENOUGH = 12;

/** The pictures of the homepage slideshow, and the two that it starts with. Every visit starts with other pictures. */
export async function getCityPhotos(): Promise<{ photos: CityPhoto[]; start: string[] }> {
  const { t, rows, formatDate } = await getI18n();
  const [posted, galleryR] = await Promise.all([getFacebookPhotos(), publicDb.from("photos").select("id, title, album, image_path, image_alt, width, height, credit").order("sort_order").limit(200)]);
  const stored = must(galleryR), shown = rows("photos", stored);

  const facebook = posted.map((p, i): CityPhoto => {
    const title = p.caption || t("From our Facebook page"), shape = p.width / p.height;
    return {
      id: `facebook-${p.id}`, src: `/files/facebook/${p.id}`, alt: p.alt || title, title, groups: [`post-${p.post}`, `day-${p.day}`],
      weight: posted.length - i, whole: shape < 1.1 || shape > 1.85, credit: null, facebook: { href: p.href, date: formatDate(p.published) },
    };
  });
  const gallery = stored.flatMap((p, i): CityPhoto[] => notInSlideshow.has(p.image_path) || p.image_path.startsWith("/images/municipal/") ? [] : [{
    id: p.id, src: mediaUrl(p.image_path)!, alt: shown[i].image_alt, title: shown[i].title, groups: photoPlaces[p.image_path] ?? [p.title.replace(/[\d()]+/g, " ").replace(/\s+/g, " ").trim().toLowerCase()],
    weight: 1, whole: Boolean(p.width && p.height && p.width < p.height), credit: p.credit, facebook: null,
  }]);

  // These are newer than the gallery, so they come up more often.
  const work = workPhotos.map(([p, ...places]): CityPhoto => ({
    id: p.src, src: p.src, alt: t(p.alt), title: t(p.caption), groups: [p.occasion, ...places], weight: 3, whole: Boolean(p.focus), credit: "Rustenburg Local Municipality", facebook: null,
  }));

  const photos = facebook.length >= ENOUGH ? facebook : [...facebook, ...work, ...gallery];
  const first = nextPhoto(photos, []), second = first && nextPhoto(photos, [first.id]);
  return { photos, start: [...new Set([first, second].flatMap((p) => (p ? [p.id] : [])))] };
}
