import { hallMeeting, meetingRoom, roadRoller, surfacedRoad } from "@/content/municipal-photos";
import { msg } from "@/i18n/translate";

/**
 * Photographs of the municipality for notices, projects, meetings, vacancies and tenders, which have no photo of their own.
 * They are always labelled as file photos. The first rule that matches the English words is used; without a match no photo is shown.
 */
const rules: [RegExp, string, string][] = [
  [/r104|station super|central station|\bbus(es)?\b|transport/i, "/images/gallery/yarona-fleet.jpg", msg("Row of orange Yarona buses photographed from the air")],
  [/plumber/i, "/images/gallery/hydrant-flushing.jpg", msg("Worker flushing water from a hydrant beside a paved road")],
  [/resurfacing/i, roadRoller.src, roadRoller.alt],
  [/contractor introduction/i, "/images/gallery/road-paving.jpg", msg("Block-paved road with traffic cones and a worker in blue overalls")],
  [/road marking/i, "/images/gallery/road-marking.jpg", msg("Newly painted pedestrian crossing on a municipal road")],
  [/stormwater/i, "/images/gallery/road-construction.jpg", msg("Earthworks beside a main road at dusk")],
  [/\broads?\b|street/i, surfacedRoad.src, surfacedRoad.alt],
  [/reservoir|pump|\bwater\b/i, "/images/gallery/water-pumps.jpg", msg("Large blue water pipes inside a municipal pump station")],
  [/meeting of council|council meeting|by-law/i, "/images/gallery/council-chamber.jpg", msg("Three officials at the front table of the council chamber")],
  [/forum|stakeholder/i, meetingRoom.src, meetingRoom.alt],
  [/public participation/i, hallMeeting.src, hallMeeting.alt],
  [/community meeting/i, "/images/gallery/community-meeting.jpg", msg("Residents standing in a wide circle at an outdoor community meeting")],
  [/municipal buildings|financial management|credit control|revenue/i, "/images/gallery/mpheni-house.jpg", msg("Missionary Mpheni House, the municipal office tower")],
];

export function filePhoto(words: string) {
  const match = rules.find(([test]) => test.test(words));
  return match ? { src: match[1], alt: match[2], portrait: false, archive: true } : null;
}
