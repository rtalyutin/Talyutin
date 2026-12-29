import { boundary, zones, type Point, type Zone } from './plan.ts';

export interface Corridor {
  points: readonly Point[];
  width: number;
}
export type Stem = readonly [east: number, north: number, radius: number];
export interface Site {
  stems: Stem[];
  walls: Point[][];
  ways: Corridor[];
  verge: Corridor[];
  level: (x: number, y: number) => number | null;
}
export type Terrain = Pick<Site, 'stems' | 'level'>;

// Texture allocation only. The historical boundary is the polygon in plan.ts.
// Continuous world-space sampling crosses both street pages and grass tiles.
export const extent = [620, -370, 176, 160] as const;
const [west, south, w, h] = extent;
const scale = 2.5;
// Classify a whole texel for placement. A diagonal path can touch a
// corner even when all four edge midpoints lie outside the corridor.
const halfDiagonal = Math.SQRT1_2 / scale;
export const columns = w * scale,
  rows = h * scale;
const count = columns * rows;
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (x: number) => {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
};
const byte = (x: number) => Math.round(255 * clamp(x));

export function sampleIndex(x: number, y: number) {
  const u = Math.floor((x - west) * scale),
    v = Math.floor((y - south) * scale);
  return u < 0 || v < 0 || u >= columns || v >= rows ? -1 : u + v * columns;
}

// Smallest distance to the centreline. For closed rings, positive inside.
// Non-zero segments and winding are checked in the plan contract tests.
export function distance(points: readonly Point[], x: number, y: number, closed = false) {
  let nearest = Infinity,
    inside = false;
  const start = points[closed ? points.length - 1 : 0];
  let a = start[0],
    b = start[1];
  for (let k = closed ? 0 : 1; k < points.length; k++) {
    const u = points[k][0],
      v = points[k][1],
      dx = u - a,
      dy = v - b;
    const t = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1));
    const ex = x - a - dx * t,
      ey = y - b - dy * t;
    nearest = Math.min(nearest, ex * ex + ey * ey);
    if (closed && b > y !== v > y && x < a + ((y - b) * dx) / dy) inside = !inside;
    a = u;
    b = v;
  }
  return Math.sqrt(nearest) * (closed && !inside ? -1 : 1);
}

type Visit = (i: number, x: number, y: number) => void;
function raster(points: readonly Point[], pad: number, fn: Visit) {
  let l: number = w,
    r = 0,
    b: number = h,
    t = 0;
  for (const [x, y] of points) {
    l = Math.min(l, x - west - pad);
    r = Math.max(r, x - west + pad);
    b = Math.min(b, y - south - pad);
    t = Math.max(t, y - south + pad);
  }
  const x0 = Math.max(0, Math.floor(l * scale)),
    x1 = Math.min(columns, Math.ceil(r * scale));
  const y0 = Math.max(0, Math.floor(b * scale)),
    y1 = Math.min(rows, Math.ceil(t * scale));
  for (let j = y0; j < y1; j++)
    for (let i = x0; i < x1; i++) fn(i + j * columns, west + (i + 0.5) / scale, south + (j + 0.5) / scale);
}

// Scanline fill avoids a per-texel walk through hundreds of window reveals.
// Two sweeps down and up the grid give the contact penumbra in ground metres.
function wallDistances(walls: Site['walls']) {
  const d = new Float32Array(count).fill(10);
  const cuts: number[] = [];
  for (const ring of walls) {
    if (ring.length < 3) continue;
    let b: number = h,
      t = 0;
    for (const [, y] of ring) {
      b = Math.min(b, y - south);
      t = Math.max(t, y - south);
    }
    for (let j = Math.max(0, Math.floor(b * scale)); j < Math.min(rows, Math.ceil(t * scale)); j++) {
      cuts.length = 0;
      const y = south + (j + 0.5) / scale;
      let [a, bottom] = ring[ring.length - 1];
      for (const [u, v] of ring) {
        if (bottom > y !== v > y) cuts.push((a + ((u - a) * (y - bottom)) / (v - bottom) - west) * scale);
        a = u;
        bottom = v;
      }
      cuts.sort((a, b) => a - b);
      for (let k = 1; k < cuts.length; k += 2) {
        const l = Math.max(0, Math.floor(cuts[k - 1])),
          r = Math.min(columns, Math.ceil(cuts[k]));
        if (r > l) d.fill(0, j * columns + l, j * columns + r);
      }
    }
  }
  for (const sign of [1, -1]) {
    const off = sign * columns;
    for (let row = 1; row < rows; row++) {
      const base = sign === 1 ? row * columns : count - 1 - row * columns;
      for (let col = 0; col < columns; col++) {
        const k = base + col * sign;
        let best = Math.min(d[k], d[k - off] + 1 / scale);
        if (col > 0) best = Math.min(best, d[k - sign] + 1 / scale, d[k - off - sign] + Math.SQRT2 / scale);
        if (col + 1 < columns) best = Math.min(best, d[k - off + sign] + Math.SQRT2 / scale);
        d[k] = best;
      }
    }
  }
  return d;
}

export interface Field {
  // R: live turf, G: compaction/dry fines, B: metres from the axle / 2.5.
  // A: 0–128 is the edge blend. Above 128 the polygon is fully opaque and
  // stores contact shade. CPU-only shelter and exclusion guide the scatter.
  data: Uint8Array;
  shelter: Uint8Array;
  blocked: Uint8Array;
}
// No root may grow across a wall, a route, or water even if its tip is on
// open soil. A trunk excludes other scatter but admits its own root flare.
export const sealed = 1;
const trunk = 2;
// Keep the district texture and distant bank when a local fixture is missing.
// Zero alpha lets the original square remain visible without a false overlay.
export function unadorned(level: Site['level']) {
  const field: Field = {
    data: new Uint8Array(count * 4),
    shelter: new Uint8Array(count),
    blocked: new Uint8Array(count).fill(sealed),
  };
  const terrain: Terrain = { level, stems: [] };
  return { field, terrain, fixtures: undefined };
}
export function groundField(site: Site, feet: readonly Stem[]): Field {
  const data = new Uint8Array(count * 4),
    shelter = new Uint8Array(count),
    blocked = new Uint8Array(count);
  const offset = new Float32Array(count);
  const contact = wallDistances(site.walls);
  raster(boundary.points, 0, (i, x, y) => {
    const edge = distance(boundary.points, x, y, true);
    if (edge <= 0 || (site.level(x, y) ?? 0) < 0.35) return;
    const k = 4 * i;
    // The edge is irregular across a footfall, but the centreline and the
    // exclusion underneath it have no noise. No camera or clock dependence.
    offset[i] =
      0.46 * Math.sin(x * 1.03 - y * 0.69) +
      0.32 * Math.sin(y * 1.7 + x * 0.72) +
      0.22 * Math.cos(x * 3.1 + y * 2.7);
    data[k + 1] = byte(0.28 + 0.047 * offset[i]);
    data[k + 2] = 255;
    data[k + 3] = Math.round(128 * smooth(edge / 8));
  });
  function blend(k: number, target: number, a: number) {
    data[k] = Math.round(data[k] + (target - data[k]) * a);
  }
  function patch(zone: Zone) {
    const { points, cover } = zone;
    raster(points, 0, (i, x, y) => {
      const k = i * 4;
      if (!data[k + 3]) return;
      const d = distance(points, x, y, true);
      const v = smooth((d + 1.23 * offset[i]) / (cover === 'bank' ? 6 : 3));
      if (cover === 'court') blend(k + 1, 110, v);
      else {
        const density = cover === 'bank' ? 0.94 : cover === 'worn' ? 0.58 : 0.8;
        blend(k, byte(density + 0.15 * offset[i]), v);
      }
    });
  }
  function lane({ points, width }: Corridor, cover: 'cart' | 'foot' | 'sand' | 'verge') {
    const half = width * 0.5;
    raster(points, half + 1.7, (i, x, y) => {
      const k = i * 4;
      if (!data[k + 3]) return;
      const lateral = distance(points, x, y),
        d = half - lateral;
      const pressure = smooth(0.49 + d * 0.71 + 0.345 * offset[i]);
      if (cover === 'verge') {
        blend(k, 204, pressure);
        return;
      }
      if (d >= -halfDiagonal) blocked[i] = sealed;
      blend(k, 0, Math.max(pressure, smooth(0.68 + d * 1.6)));
      const wear = (cover === 'sand' ? 228 : cover === 'foot' ? 189 : 158) + offset[i] * 13;
      blend(k + 1, wear, pressure);
      if (cover === 'cart') data[k + 2] = byte(lateral / 2.5);
    });
  }
  for (const zone of [...zones].sort((a, b) => a.priority - b.priority)) {
    if (zone === boundary) continue;
    const { cover } = zone;
    if (cover === 'cart' || cover === 'foot' || cover === 'sand') lane(zone, cover);
    else patch(zone);
  }
  // Respect pre-existing dated ways even where their width straddles the
  // reconstruction boundary. The street finish has the last word on colour.
  for (const path of site.verge) lane(path, 'verge');
  for (const path of site.ways) lane(path, 'sand');
  function collar([u, v, r]: Stem, tree: boolean) {
    const reach = tree ? 3.5 + r : 1.05 + r;
    raster([[u, v]], reach, (i, x, y) => {
      const d = Math.hypot(u - x, v - y) - r,
        k = i * 4;
      if (d > reach || !data[k + 3]) return;
      if (tree) {
        const shade = smooth(1 - d / 3.5);
        shelter[i] = Math.max(shelter[i], byte(shade));
        data[k] = Math.round(data[k] * (1 - shade * 0.68));
        data[k + 1] = Math.round(data[k + 1] * (1 - shade * 0.67));
        if (d < 0.62) blocked[i] |= trunk;
      } else if (d < 0.28) blocked[i] |= sealed;
      contact[i] = Math.min(contact[i], Math.max(0, d) * (tree ? 0.83 : 1.86));
    });
  }
  for (let i = 0; i < count; i++) if (contact[i] < 0.51) blocked[i] = sealed;
  for (const stem of site.stems) collar(stem, true);
  for (const foot of feet) collar(foot, false);
  for (let i = 0; i < count; i++) {
    const k = i * 4;
    if (!data[k + 3]) {
      blocked[i] = sealed;
      continue;
    }
    const d = contact[i];
    if (d < 2.1) {
      data[k] = Math.round(data[k] * smooth(d / 0.93));
      if (data[k + 3] === 128) data[k + 3] += Math.round(127 * Math.exp(-d * 1.97));
    }
  }
  return { data, shelter, blocked };
}
