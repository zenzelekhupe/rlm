import type { Metadata } from "next";
import { PageHeader } from "@/components/ui";
export const metadata: Metadata = { title: "Image credits" };
const commons = (file: string) => `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
const credits: [string, string, string, string, string][] = [
  ["Low cloud over the Magaliesberg", "JMK", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", commons("Daeraad-miswolke oor Magaliesberg, a.jpg")],
  ["Magaliesberg cliffs near Olifantsnek", "Androstachys", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", commons("Magaliesberg10.jpg")],
  ["Waterfall in the Magaliesberg", "South African Tourism", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", commons("Hiking in the Magaliesberg - South Africa (2417726837).jpg")],
  ["Kgaswane Mountain Reserve", "Marco Schmidt", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", commons("Kgaswane Mountain Reserve MS2011ZA481.jpg")],
  ["Historic building, Plein Street", "PHParsons", "CC BY-SA 3.0", "https://creativecommons.org/licenses/by-sa/3.0/", commons("Dutch Reformed Church Rustenburg 013.JPG")],
  ["Royal Bafokeng Stadium", "2010 World Cup - Shine 2010", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", commons("Royal Bafokeng Stadium, Phokeng.jpg")],
  ["Balloons over Pilanesberg", "Derek Keats", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", commons("Baloon safari over Pilanesberg National Park, Northwest Province, South Africa.jpg")],
  ["The Lost City, Sun City", "South African Tourism", "CC BY 2.0", "https://creativecommons.org/licenses/by/2.0/", commons("Lost City Eatery, Sun City - South Africa (2417717031).jpg")],
];
export default function Page() {
  return <><PageHeader title="Image credits" crumbs={[{ label: "Image credits" }]} intro="Photographs are used under open licences. Some have been cropped and resized." /><div className="wrap mt-6"><ul className="max-w-4xl divide-y divide-line border-y border-line">{credits.map(([t, a, l, lu, u]) => <li key={t} className="flex flex-wrap justify-between gap-x-8 gap-y-1 py-4"><a href={u} className="text-link">{t}</a><span className="text-muted">{a}, <a href={lu} className="underline underline-offset-2">{l}</a></span></li>)}<li className="flex flex-wrap justify-between gap-x-8 py-4"><span className="font-semibold">Missionary Mpheni House, and the municipal logo</span><span className="text-muted">Rustenburg Local Municipality</span></li></ul></div></>;
}
