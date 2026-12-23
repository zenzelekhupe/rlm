import { group, hallMeeting, microphone, panel, schoolShoes, surfacedRoad, type MunicipalPhoto } from "@/content/municipal-photos";

/**
 * Where the photographs of the gallery were taken. The homepage slideshow never shows two pictures with a name in
 * common one after the other. A photograph that is not listed counts as its own place, by its title without numbers:
 * "Heritage Day 1" and "Heritage Day 2" belong together.
 */
export const photoPlaces: Record<string, string[]> = {
  "/images/gallery/yarona-bus.jpg": ["yarona", "mpheni-house"],
  "/images/gallery/yarona-fleet.jpg": ["yarona"],
  "/images/gallery/yarona-passengers.jpg": ["yarona"],
  "/images/gallery/mpheni-house.jpg": ["mpheni-house"],
  "/images/gallery/road-construction.jpg": ["roads"],
  "/images/gallery/road-marking.jpg": ["roads"],
  "/images/gallery/road-paving.jpg": ["roads"],
  "/images/gallery/road-safety-team.jpg": ["roads"],
  "/images/gallery/hydrant-flushing.jpg": ["water"],
  "/images/gallery/water-pumps.jpg": ["water"],
  "/images/kgaswane.jpg": ["magaliesberg"],
  "/images/olifantsnek.jpg": ["magaliesberg"],
  "/images/waterfall.jpg": ["magaliesberg"],
  "/images/places/mountain-sanctuary-park.jpg": ["magaliesberg"],
  "/images/places/buffelspoort-dam.jpg": ["magaliesberg"],
};

/** Photographs of municipal work for the slideshow. Those at the top of the homepage are not used again, nor are close-ups of one person. */
export const workPhotos: [MunicipalPhoto, ...string[]][] = [
  [surfacedRoad, "roads"], [hallMeeting], [panel, "municipal banner"], [microphone, "municipal banner"], [schoolShoes, "municipal banner"], [group, "municipal banner"],
];

/** Gallery photographs that the slideshow leaves out: places outside the municipality, and the pictures at the top of the homepage. */
export const notInSlideshow = new Set([
  "/images/sun-city.jpg", "/images/balloons.jpg", "/images/places/sun-city-palace.jpg", "/images/places/sun-city-golf.jpg", "/images/places/valley-of-waves.jpg",
  "/images/places/pilanesberg-zebra.jpg", "/images/places/madikwe.jpg", "/images/places/hartbeespoort-dam.jpg", "/images/places/harties-cableway.jpg",
  "/images/places/lesedi.jpg", "/images/places/maropeng.jpg",
  "/images/magaliesberg-mist.jpg", "/images/municipal-offices.jpg", "/images/plein-street.jpg",
]);
