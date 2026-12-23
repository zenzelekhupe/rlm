import { msg } from "@/i18n/translate";

/**
 * Where the places on the maps are. The names of municipal places are the names in the facilities table, which
 * holds their address, telephone and hours; a place whose name is changed there has to be changed here too.
 *
 * Positions come from Overture Maps (OpenStreetMap contributors, Meta, Microsoft and others) and were compared with the
 * official address, a named street or a second source on 23 December 2026. `approximate` marks a position that rests on one
 * source, or on the area only. docs/to-confirm.md lists those, and the places that were left out.
 */
export type PlaceGroup = "emergency" | "health" | "licensing" | "office" | "government" | "library" | "hall" | "sport" | "park" | "waste";
export const placeGroups: Record<PlaceGroup, string> = {
  emergency: msg("Police and fire"), health: msg("Hospitals and clinics"), licensing: msg("Traffic and licensing"), office: msg("Municipal offices"),
  government: msg("Government offices"), library: msg("Libraries"), hall: msg("Halls and showgrounds"), sport: msg("Sport and swimming"),
  park: msg("Parks and cemeteries"), waste: msg("Waste sites"),
};
/** Which group a kind of municipal facility belongs to. */
export const groupOfKind: Record<string, PlaceGroup> = {
  library: "library", community_centre: "office", office: "office", hall: "hall", sport: "sport", pool: "sport", park: "park", cemetery: "park", waste: "waste", fire_station: "emergency",
};

type Position = { lat: number; lon: number; approximate?: true; /** Short name on the map. */ label?: string };

export const facilityPositions: Record<string, Position> = {
  // Libraries
  "Rustenburg Library": { lat: -25.66979, lon: 27.23737, label: "Rustenburg" },
  "Karlienpark Library": { lat: -25.64139, lon: 27.23676, label: "Karlienpark" },
  "East End Library": { lat: -25.6609, lon: 27.2514, label: "East End" },
  "Boitekong Library": { lat: -25.61851, lon: 27.31841, approximate: true, label: "Boitekong" },
  "Tlhabane Library": { lat: -25.63903, lon: 27.21563, label: "Tlhabane" },
  "Marikana Library": { lat: -25.69706, lon: 27.47976, approximate: true, label: "Marikana" },
  "Kgosi Lebone Molotlegi I Library": { lat: -25.57676, lon: 27.1592, label: "Phokeng" },
  "Monnakato Library": { lat: -25.35969, lon: 27.27591, approximate: true, label: "Monnakato" },
  "Phatsima Library": { lat: -25.39351, lon: 27.01762, approximate: true, label: "Phatsima" },
  "Lethabong Library": { lat: -25.43834, lon: 27.48515, approximate: true, label: "Lethabong" },
  "Barseba Library": { lat: -25.5484, lon: 27.53435, label: "Barseba" },
  "Mamerotse Library": { lat: -25.41292, lon: 27.34704, approximate: true, label: "Mamerotse" },
  "Charora Library": { lat: -25.43144, lon: 27.12066, label: "Charora" },
  "Mathopestad Library": { lat: -26.01001, lon: 27.19913, approximate: true, label: "Mathopestad" },
  // Municipal offices and Regional Community Centres
  "Missionary Mpheni House": { lat: -25.67277, lon: 27.24422 },
  "Rustenburg Civic Centre": { lat: -25.68286, lon: 27.24899 },
  "Rustenburg Visitors Information Centre": { lat: -25.67946, lon: 27.25153 },
  "Tlhabane Regional Community Centre": { lat: -25.64506, lon: 27.22256, approximate: true },
  "Boitekong Regional Community Centre": { lat: -25.61422, lon: 27.32093, approximate: true },
  "Marikana Regional Community Centre": { lat: -25.69706, lon: 27.47976, approximate: true },
  "Monnakato Regional Community Centre": { lat: -25.35626, lon: 27.28084, approximate: true },
  "Phatsima Regional Community Centre": { lat: -25.39351, lon: 27.01762, approximate: true },
  // Halls
  "Old Town Hall": { lat: -25.6727, lon: 27.2431, approximate: true },
  "Civic Centre halls": { lat: -25.68286, lon: 27.24899 },
  "Tlhabane Community Hall": { lat: -25.63986, lon: 27.21271 },
  "Zinniaville Community Hall": { lat: -25.64655, lon: 27.24172, approximate: true },
  "Ben Marais Hall": { lat: -25.65559, lon: 27.24259, approximate: true },
  "Monnakato Community Hall": { lat: -25.35969, lon: 27.27591, approximate: true },
  "Phatsima Community Hall": { lat: -25.39351, lon: 27.01762, approximate: true },
  "Marikana Community Hall": { lat: -25.69706, lon: 27.47976, approximate: true },
  // Sport
  "Olympia Park Stadium": { lat: -25.66254, lon: 27.22204 },
  "Tlhabane Stadium": { lat: -25.6321, lon: 27.2189 },
  "Zinniaville Sports Ground": { lat: -25.64663, lon: 27.24254 },
  "Rustenburg Tennis Club": { lat: -25.67534, lon: 27.24824 },
  "Rustenburg Bowling Club": { lat: -25.67274, lon: 27.24594, approximate: true },
  "Impala Rugby Club": { lat: -25.67262, lon: 27.24734, approximate: true },
  // Parks and cemeteries
  "Paul Bodenstein Park": { lat: -25.68221, lon: 27.2518 },
  "Noord Park, Kloofspruit": { lat: -25.65932, lon: 27.2387 },
  "Rietvlei Cemetery": { lat: -25.63668, lon: 27.16699 },
  "Donkerhoek Cemetery": { lat: -25.67, lon: 27.21515 },
  "Phatsima Cemetery": { lat: -25.40232, lon: 27.01129 },
  "Monnakato Cemetery": { lat: -25.36183, lon: 27.27204 },
  "Zinniaville and Karlienpark Cemetery": { lat: -25.64741, lon: 27.24697, approximate: true },
  // Waste and fire
  "Waterval Landfill Site": { lat: -25.67389, lon: 27.28278 },
  "Rustenburg Fire Station": { lat: -25.6647, lon: 27.23445 },
};

export type OtherPlace = Position & { name: string; group: PlaceGroup; /** Who runs it. */ operator: string; address?: string; phone?: string };
const police = msg("South African Police Service"), province = msg("Provincial health department"), privately = msg("Private hospital"), municipal = msg("Municipal service"), national = msg("National government"), justice = msg("Department of Justice");

/** Places that are not in the facilities table, most of them run by the province or the national government. */
export const otherPlaces: OtherPlace[] = [
  { name: "Rustenburg Police Station", group: "emergency", operator: police, address: "94 Beyers Naudé Drive", phone: "014 590 4100", lat: -25.66901, lon: 27.2483 },
  { name: "Tlhabane Police Station", group: "emergency", operator: police, address: "3582 Moumo Street, Tlhabane", phone: "10111", lat: -25.64768, lon: 27.21416 },
  { name: "Boitekong Police Station", group: "emergency", operator: police, address: "Paardekraal, Boitekong", phone: "10111", lat: -25.60503, lon: 27.29681 },
  { name: "Phokeng Police Station", group: "emergency", operator: police, address: "Salema Section, Phokeng", phone: "10111", lat: -25.5733, lon: 27.16279 },
  { name: "Marikana Police Station", group: "emergency", operator: police, address: "Marikana Road, Marikana", phone: "10111", lat: -25.70488, lon: 27.48699 },
  { name: "Lethabong Police Station", group: "emergency", operator: police, address: "14 Molatlhegi Street, Lethabong", phone: "10111", lat: -25.43606, lon: 27.50924 },
  { name: "Bethanie Police Station", group: "emergency", operator: police, address: "Tribal Authority Street, Bethanie", phone: "10111", lat: -25.55135, lon: 27.60209 },

  { name: "Job Shimankana Tabane Hospital", group: "health", operator: province, address: "Corner of Heystek and Bosch streets", phone: "014 590 5100", lat: -25.67838, lon: 27.24638 },
  { name: "Life Peglerae Hospital", group: "health", operator: privately, address: "173 Beyers Naudé Drive", phone: "014 597 7200", lat: -25.67403, lon: 27.24215 },
  { name: "Netcare Ferncrest Hospital", group: "health", operator: privately, address: "Moumo Street, Tlhabane", phone: "014 568 4399", lat: -25.64812, lon: 27.21381 },
  { name: "Medicare Hospital", group: "health", operator: privately, address: "54 Zand Street", lat: -25.68546, lon: 27.22718, approximate: true },
  { name: "Tlhabane Community Health Centre", group: "health", operator: province, address: "Monareng Street, Tlhabane", lat: -25.63772, lon: 27.21607 },
  { name: "Boitekong Community Health Centre", group: "health", operator: province, address: "Boitekong", lat: -25.59851, lon: 27.28522, approximate: true },
  { name: "Bafokeng Community Health Centre", group: "health", operator: province, address: "Luka Road, Phokeng", lat: -25.56032, lon: 27.15606, approximate: true },
  { name: "Boitekong Clinic", group: "health", operator: province, address: "2415 Matalaneng Street, Boitekong", lat: -25.61292, lon: 27.31446 },
  { name: "Karlienpark Clinic", group: "health", operator: province, address: "Sackville Street, Karlienpark", lat: -25.64295, lon: 27.23728 },
  { name: "Seraleng Clinic", group: "health", operator: province, address: "Seraleng", lat: -25.60924, lon: 27.24153 },
  { name: "Anna Legoale Clinic", group: "health", operator: province, address: "Lethabong", lat: -25.43834, lon: 27.48515, approximate: true },
  { name: "Bethanie Clinic", group: "health", operator: province, address: "Moseja Section, Bethanie", lat: -25.55013, lon: 27.60082, approximate: true },
  { name: "Chaneng Clinic", group: "health", operator: province, address: "Chaneng", lat: -25.41317, lon: 27.12455, approximate: true },
  { name: "Ikemeleng Clinic", group: "health", operator: province, address: "Ikemeleng, Kroondal", lat: -25.71197, lon: 27.32002, approximate: true },
  { name: "Luka Clinic", group: "health", operator: province, address: "Luka", lat: -25.50625, lon: 27.18157, approximate: true },
  { name: "Monnakato Clinic", group: "health", operator: province, address: "Monnakato", lat: -25.35729, lon: 27.27651, approximate: true },
  { name: "Rankelenyane Clinic", group: "health", operator: province, address: "Rankelenyane", lat: -25.56559, lon: 27.40921, approximate: true },
  { name: "Tlaseng Clinic", group: "health", operator: province, address: "Tlaseng", lat: -25.47233, lon: 27.34982, approximate: true },

  { name: "Traffic Department and Licensing and Testing Station", group: "licensing", operator: municipal, address: "Swartruggens Road and Dr Moroka Drive", phone: "014 590 3639", lat: -25.65358, lon: 27.21722 },

  { name: "Bojanala Platinum District Municipality", group: "government", operator: msg("District municipality"), address: "Corner of Fatima Bhayat Street and Beyers Naudé Drive", lat: -25.67215, lon: 27.24471 },
  { name: "Home Affairs, Rustenburg", group: "government", operator: national, address: "127 Bethlehem Drive", lat: -25.66387, lon: 27.23615 },
  { name: "Labour Centre, Rustenburg", group: "government", operator: national, address: "Nelson Mandela Drive", lat: -25.67195, lon: 27.24287 },
  { name: "Rustenburg Magistrate's Court", group: "government", operator: justice, address: "Corner of Nelson Mandela Drive and Klopper Street", lat: -25.66571, lon: 27.2371 },
  { name: "Bafokeng Magistrate's Court", group: "government", operator: justice, address: "Motsatsi Street, Tlhabane", lat: -25.64587, lon: 27.21387 },

  { name: "Rustenburg Showgrounds", group: "hall", operator: msg("Event grounds"), lat: -25.67707, lon: 27.25391 },
  { name: "Rustenburg municipal swimming pool", group: "sport", operator: municipal, address: "43 Marais Street", phone: "014 590 3334", lat: -25.67462, lon: 27.23404 },
  { name: "Waste Management depot", group: "waste", operator: municipal, address: "Bethlehem Drive", phone: "014 590 3671", lat: -25.66254, lon: 27.23453, approximate: true },
];

/** Names of towns and villages that help visitors to find their way on the map. */
export const towns: [name: string, lat: number, lon: number][] = [
  ["Rustenburg", -25.6657, 27.2415], ["Tlhabane", -25.6403, 27.2175], ["Boitekong", -25.6151, 27.321], ["Phokeng", -25.5754, 27.1565], ["Marikana", -25.6879, 27.4915], ["Kroondal", -25.7198, 27.306],
  ["Lethabong", -25.43, 27.4833], ["Bethanie", -25.5553, 27.6086], ["Phatsima", -25.395, 27.0114], ["Monnakato", -25.3528, 27.2722], ["Tlaseng", -25.473, 27.3494], ["Luka", -25.5136, 27.1842],
  ["Chaneng", -25.4144, 27.1228], ["Rankelenyane", -25.5697, 27.4178], ["Mathopestad", -26.0142, 27.2008], ["Freedom Park", -25.5632, 27.235], ["Zinniaville", -25.644, 27.241], ["Cashan", -25.6872, 27.2381], ["Geelhoutpark", -25.6758, 27.2103],
];

export const directionsTo = ({ lat, lon }: { lat: number; lon: number }) => `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}`;
