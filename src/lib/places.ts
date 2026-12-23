import type { Place } from "@/components/site/place-panels";
import { mediaUrl } from "@/lib/content";
import type { Tables } from "@/lib/database.types";

type Attraction = Pick<Tables<"attractions">, "slug" | "name" | "category" | "summary" | "location" | "image_path" | "image_alt" | "within_municipality">;

/** A search in Google Maps by the English name, because the municipality has no verified coordinates for these places. */
export const directionsUrl = (a: Pick<Attraction, "name" | "location">) => `https://www.google.com/maps/search/?${new URLSearchParams({ api: "1", query: `${a.name}, ${a.location === "Gauteng" ? "Gauteng" : "North West"}, South Africa` })}`;

/** Joins the stored English record, which holds the type and the map search, with its translation. */
export const toPlace = (english: Attraction, shown: Attraction): Place => ({
  slug: english.slug, type: english.category, name: shown.name, summary: shown.summary, location: shown.location,
  image: mediaUrl(english.image_path), alt: shown.image_alt ?? "", outside: !english.within_municipality, directions: directionsUrl(english),
});
