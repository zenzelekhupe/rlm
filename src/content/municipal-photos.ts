import { msg } from "@/i18n/translate";

/**
 * Photographs of municipal work, supplied for the website in December 2026. They came without captions, so the words
 * here say only what the picture shows. Add names, dates and places once the municipality confirms them.
 * `focus` is the part that stays visible when a tall photo is cropped. Photos with the same `occasion` look like one event.
 */
export type MunicipalPhoto = { src: string; alt: string; caption: string; occasion: string; focus?: string };

const photo = (file: string, occasion: string, caption: string, alt: string, focus?: string): MunicipalPhoto => ({ src: `/images/municipal/${file}.jpg`, occasion, caption, alt, focus });

export const roadRoller = photo("road-roller", "road", msg("Road surfacing"), msg("Road roller on fresh tar in a residential street while two people look on"));
export const surfacedRoad = photo("newly-surfaced-road", "road", msg("Walking a newly surfaced road"), msg("Five people walking down a freshly tarred street towards a truck"));
export const hallMeeting = photo("meeting-in-hall", "hall", msg("A meeting in a hall"), msg("Speaker in a reflective vest seen from behind, facing people seated at tables in a hall"));
export const panel = photo("municipal-panel", "hall", msg("At a municipal event"), msg("Three people seated at a table in front of a Rustenburg Local Municipality banner"));
export const microphone = photo("speaker-with-microphone", "hall", msg("Speaking at a municipal event"), msg("Speaker in a reflective vest holding a microphone in front of a municipal banner"), "50% 14%");
export const schoolShoes = photo("school-shoes", "banner", msg("New school shoes"), msg("Four people holding new school shoes in front of a municipal banner, with more pairs on boxes before them"));
export const group = photo("group-at-banner", "banner", msg("Group photo at the municipal banner"), msg("Eight people smiling in front of a Rustenburg Local Municipality banner"));
export const meetingRoom = photo("meeting-room", "meeting room", msg("Around the table"), msg("People in discussion around a large square of tables in a wood-panelled meeting room"));
export const makingAPoint = photo("making-a-point", "meeting room", msg("Making a point"), msg("Person in navy work clothes speaking and gesturing at a meeting table"), "50% 78%");
export const listening = photo("listening", "meeting room", msg("Listening"), msg("Person with glasses and a grey beard listening with folded hands at a meeting table"), "50% 48%");
export const seated = photo("seated-in-meeting-room", "meeting room", msg("In the meeting room"), msg("Person in a dark suit seated at a table in the meeting room, looking to one side"));
export const withPapers = photo("seated-with-papers", "meeting room", msg("With the papers at hand"), msg("Person in a dark suit seated at a table with papers and a phone"), "50% 62%");

/** The order keeps photos of one occasion apart. */
export const atWork = [roadRoller, meetingRoom, schoolShoes, hallMeeting, surfacedRoad, group];
export const withResidents = [hallMeeting, group, microphone, schoolShoes, panel];
export const inMeetings = [meetingRoom, makingAPoint, seated, listening, withPapers];
