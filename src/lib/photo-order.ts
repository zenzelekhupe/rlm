/** One picture of the slideshow. Pictures that share a place, a post or an event have a name in common in `groups`. */
export type CityPhoto = {
  id: string; src: string; alt: string; title: string; groups: string[];
  /** How often the picture is chosen, compared with the others. The newest pictures have the highest number. */
  weight: number;
  /** Tall pictures and posters are shown whole; others fill the frame. */
  whole: boolean;
  credit: string | null;
  /** Only for pictures that come from Facebook. */
  facebook: { href: string; date: string } | null;
};

type Orderable = Pick<CityPhoto, "id" | "groups" | "weight">;
const related = (a: Orderable, b: Orderable) => a.id === b.id || a.groups.some((g) => b.groups.includes(g));

/**
 * Chooses the picture that follows. There is no fixed order: the choice is random, with the newest pictures more likely.
 * A picture from the same place or event as the last one is never chosen while there is any other, and a picture
 * does not return until most of the others have been shown.
 */
export function nextPhoto<T extends Orderable>(photos: T[], shown: string[], random: () => number = Math.random): T | undefined {
  const last = photos.find((p) => p.id === shown.at(-1));
  const elsewhere = last ? photos.filter((p) => !related(p, last)) : photos;
  const others = elsewhere.length ? elsewhere : photos.filter((p) => p !== last);
  const recent = shown.slice(-Math.floor(photos.length * 0.7) || shown.length);
  const fresh = others.filter((p) => !recent.includes(p.id));
  // When everything else was shown recently, take the one that was shown longest ago.
  if (!fresh.length) return others.toSorted((a, b) => shown.lastIndexOf(a.id) - shown.lastIndexOf(b.id))[0] ?? photos[0];
  let point = random() * fresh.reduce((sum, p) => sum + p.weight, 0);
  return fresh.find((p) => (point -= p.weight) < 0) ?? fresh.at(-1);
}
