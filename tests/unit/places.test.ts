import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { cluster, fit, isInside, kilometres, project } from "@/components/site/map/geometry";
import { directionsTo, facilityPositions, otherPlaces, towns } from "@/content/places";

const seed = readFileSync("supabase/seed_official.sql", "utf8");
const all = [...Object.entries(facilityPositions).map(([name, p]) => ({ name, ...p })), ...otherPlaces];

describe("the places on the maps", () => {
  it("uses names that exist in the facilities table", () => {
    expect(Object.keys(facilityPositions).filter((name) => !seed.includes(`'${name}'`))).toEqual([]);
  });
  it("has every municipal library", () => {
    const libraries = [...seed.matchAll(/^ {2}\('library'(?:::text)?, '([^']+)'/gm)].map((m) => m[1]);
    expect(libraries).toHaveLength(14);
    expect(libraries.filter((name) => !facilityPositions[name])).toEqual([]);
  });
  it("lies inside the municipality, so that no pin sends visitors to another town", () => {
    expect(all.filter((p) => !isInside(p)).map((p) => p.name)).toEqual([]);
    expect(towns.filter(([, lat, lon]) => !isInside({ lat, lon }))).toEqual([]);
  });
  it("opens directions to the position of the pin", () => {
    expect(directionsTo(facilityPositions["Tlhabane Library"])).toBe("https://www.google.com/maps/dir/?api=1&destination=-25.63903,27.21563");
  });
});

describe("the geometry of the map", () => {
  const size = { width: 600, height: 720 }, a = { lat: -25.66, lon: 27.24 }, b = { lat: -25.7, lon: 27.48 };
  it("puts the centre of the view in the middle and north above south", () => {
    expect(project(a, { ...a, span: 0.2 }, size)).toEqual({ x: 300, y: 360 });
    expect(project(b, { ...a, span: 0.2 }, size).y).toBeGreaterThan(360);
  });
  it("joins pins that touch and parts them after zooming in", () => {
    expect(cluster([a, b], { lat: -25.7, lon: 27.3, span: 40 }, size, 30)).toHaveLength(1);
    expect(cluster([a, b], fit([a, b], size), size, 30)).toHaveLength(2);
  });
  it("measures distances", () => expect(kilometres(a, b)).toBeCloseTo(24.5, 0));
});
