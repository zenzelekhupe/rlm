import { mainRoads, otherRoads, raster, rasterRows } from "./raster";

export type Point = { lat: number; lon: number };
/** The centre of the map and how many degrees of latitude fit in its height. */
export type View = Point & { span: number };
export type Size = { width: number; height: number };

/** A degree of longitude is shorter than a degree of latitude at Rustenburg. */
export const LON = Math.cos((25.65 * Math.PI) / 180);
export const project = (p: Point, view: View, { width, height }: Size) => ({
  x: width / 2 + ((p.lon - view.lon) * LON * height) / view.span,
  y: height / 2 - ((p.lat - view.lat) * height) / view.span,
});

const cells = rasterRows.split("|").map((row) => {
  const line = new Uint8Array(raster.cols);
  let at = 0;
  for (const [, sign, count] of row.matchAll(/([.#-])(\d*)/g)) {
    const n = Number(count || 1);
    if (sign !== ".") line.fill(sign === "#" ? 2 : 1, at, at + n);
    at += n;
  }
  return line;
});
const cellAt = (lat: number, lon: number) => cells[Math.floor((raster.north - lat) / raster.step)]?.[Math.floor((lon - raster.west) / raster.step)] ?? 0;
export const isInside = (p: Point) => cellAt(p.lat, p.lon) > 0;

/** What a dot stands for: the ground under it, not only its centre, so that small towns still show on the whole map. */
function ground(lat: number, lon: number, reach: number) {
  const steps = Math.min(6, Math.max(1, Math.round((2 * reach) / raster.step)));
  let land = 0, town = 0;
  for (let i = 0; i < steps; i++) for (let j = 0; j < steps; j++) {
    const cell = cellAt(lat + reach * ((2 * i + 1) / steps - 1), lon + (reach / LON) * ((2 * j + 1) / steps - 1));
    if (cell) land++;
    if (cell === 2) town++;
  }
  return town >= steps * steps * 0.2 ? 2 : land >= steps * steps * 0.4 ? 1 : 0;
}

/** Rows of dots, drawn as dashed lines so that thousands of dots stay two short paths: open land and towns. */
export function dots(view: View, size: Size, gap: number) {
  const paths = ["", "", ""], scale = view.span / size.height;
  for (let y = gap / 2; y < size.height; y += gap) {
    let kind = 0, start = 0, x = gap / 2;
    const close = (end: number) => { if (kind) paths[kind] += `M${start.toFixed(1)} ${y.toFixed(1)}H${(end - gap + 0.1).toFixed(1)}`; };
    for (; x < size.width; x += gap) {
      const next = ground(view.lat - (y - size.height / 2) * scale, view.lon + ((x - size.width / 2) * scale) / LON, (gap * scale) / 2);
      if (next !== kind) { close(x); kind = next; start = x; }
    }
    close(x);
  }
  return { land: paths[1], town: paths[2] };
}

const lines = (text: string) => text.split("|").map((line) => {
  let x = 0, y = 0;
  return line.split(" ").map((pair) => { const [dx, dy] = pair.split(",").map(Number); x += dx; y += dy; return { lon: raster.west + x / 1e4, lat: raster.north - y / 1e4 }; });
});
const main = lines(mainRoads), other = lines(otherRoads);
export function roads(view: View, size: Size) {
  const draw = (list: Point[][]) => list.map((line) => line.map((p, i) => { const { x, y } = project(p, view, size); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join("")).join("");
  return { main: draw(main), other: draw(other) };
}

/** Pins that would overlap are drawn as one pin with a number. */
export function cluster<T extends Point>(places: T[], view: View, size: Size, distance: number) {
  const groups: { x: number; y: number; members: T[] }[] = [];
  for (const place of places) {
    const { x, y } = project(place, view, size);
    const near = groups.find((g) => Math.hypot(g.x - x, g.y - y) < distance);
    if (near) near.members.push(place); else groups.push({ x, y, members: [place] });
  }
  return groups;
}

/** The view that shows all the points with some room around them. */
export function fit(points: Point[], size: Size, smallest = 0.012): View {
  const lats = points.map((p) => p.lat), lons = points.map((p) => p.lon);
  const [south, north, west, east] = [Math.min(...lats), Math.max(...lats), Math.min(...lons), Math.max(...lons)];
  return { lat: (south + north) / 2, lon: (west + east) / 2, span: Math.max(smallest, (north - south) / 0.7, ((east - west) * LON * size.height) / size.width / 0.7) };
}

export function kilometres(a: Point, b: Point) {
  const rad = Math.PI / 180, h = Math.sin(((b.lat - a.lat) * rad) / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(((b.lon - a.lon) * rad) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
}

type Box = [left: number, top: number, right: number, bottom: number];
/** Puts a label beside each point where there is room for it. A label without room is left out. */
export function placeLabels(items: { id: string; text: string; x: number; y: number }[], pins: { x: number; y: number }[], size: Size, reach: number) {
  const taken: Box[] = pins.map((p) => [p.x - reach, p.y - reach, p.x + reach, p.y + reach]);
  const result = new Map<string, { left: number; top: number }>();
  for (const { id, text, x, y } of items) {
    const w = text.length * 7.6 + 6, h = 18, off = reach + 3;
    const options: Box[] = [[x + off, y - h / 2, x + off + w, y + h / 2], [x - off - w, y - h / 2, x - off, y + h / 2], [x - w / 2, y + off, x + w / 2, y + off + h], [x - w / 2, y - off - h, x + w / 2, y - off]];
    const free = options.find((o) => o[0] > 2 && o[1] > 2 && o[2] < size.width - 2 && o[3] < size.height - 2 && !taken.some((b) => o[0] < b[2] && o[2] > b[0] && o[1] < b[3] && o[3] > b[1]));
    if (free) { taken.push(free); result.set(id, { left: free[0], top: free[1] }); }
  }
  return result;
}
