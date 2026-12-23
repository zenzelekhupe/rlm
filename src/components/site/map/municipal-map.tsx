import { facilityPositions, groupOfKind, otherPlaces } from "@/content/places";
import Link from "@/i18n/link";
import { getI18n } from "@/i18n/server";
import { must } from "@/lib/content";
import type { Tables } from "@/lib/database.types";
import { facilityKinds, facilityStatuses } from "@/lib/labels";
import { publicDb } from "@/lib/supabase/public";
import { PlaceMap, type MapPlace } from "./place-map";

type Facility = Tables<"facilities">;
const onMap = (f: Facility, detail: string): MapPlace[] => {
  const position = facilityPositions[f.name], group = groupOfKind[f.kind];
  return position && group ? [{ ...position, id: f.id, name: f.name, group, detail, address: f.address ?? f.area ?? undefined, phone: f.phone ?? undefined, hours: f.hours ?? undefined }] : [];
};

/** The municipal libraries. Takes the rows that the page has already read. */
export async function LibraryMap({ libraries }: { libraries: Facility[] }) {
  const { t } = await getI18n();
  const places = libraries.flatMap((f) => onMap(f, f.area && !f.address?.includes(f.area) ? f.area : t("Library")));
  if (!places.length) return null;
  return (
    <PlaceMap title={t("Libraries on the map")} places={places} tour>
      <p className="mt-4 max-w-xl text-lg text-navy-100">{t("From Phatsima in the north-west to Mathopestad in the south. Choose a library to see its address and get directions from where you are.")}</p>
    </PlaceMap>
  );
}

/** Municipal places, with the police, health and government services that residents look for. */
export async function PlacesMap() {
  const { t, rows } = await getI18n();
  const facilities = rows("facilities", must(await publicDb.from("facilities").select("*").order("sort_order").order("name")));
  const municipal = facilities.flatMap((f) => onMap(f, [facilityKinds[f.kind], f.facility_status === "open" ? "" : facilityStatuses[f.facility_status]].filter(Boolean).map((x) => t(x)).join(" · ")));
  const others = otherPlaces.map(({ operator, ...p }): MapPlace => ({ ...p, id: p.name, detail: t(operator) }));
  const missing = facilities.length - municipal.length;
  return (
    <PlaceMap title={t("Find a place in Rustenburg")} places={[...others, ...municipal]} filters>
      <p className="mt-4 max-w-xl text-lg text-navy-100">{t("Police and fire stations, hospitals and clinics, municipal offices, licensing, halls, pools, parks and waste sites, with directions from where you are.")}</p>
      {missing ? <p className="mt-3 max-w-xl text-sm text-navy-200">{t("{count} more places are not on the map yet, because their position must still be confirmed.", { count: missing })} <Link href="/facilities" className="font-semibold text-white underline underline-offset-4 hover:text-gold-400">{t("See the full list")}</Link></p> : null}
    </PlaceMap>
  );
}
