import { floodplain, meadowExtent, openRim } from './channel.ts';
import size from './dimensions.json' with { type: 'json' };
import { distance, sampleIndex, sealed, type Field, type Terrain } from './field.ts';
import { instance, type Placement } from './furniture.ts';
import { interval } from './plan.ts';

export const tileSize = 8;
export type GroundDetail = 'grass' | 'head' | 'herb' | 'gravel' | 'leaf' | 'twig' | 'root';
export interface Detail extends Placement {
  kind: GroundDetail;
  range: number;
}
export const scatterLimit = { desktop: 43, compact: 29 };
// At 14 m only the first ten candidates per m² can survive. At 21 m
// only three grass candidates remain. No geometry changes at these cuts.
export type DetailFloor = 0 | 14 | 21;

// Separate hash lanes keep old placements stable when a new trait is added.
// The low profile is a prefix of each square metre, never a new random field.
function roll(x: number, y: number, n: number) {
  let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(n + interval.from, 83492791);
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// W33 does not place a tree line on this bank. Use a single sparse
// population in both profiles so its silhouette is stable across the water.
export const meadowLimit = 126;
function floodGrass(site: Terrain, left: number, bottom: number) {
  const items: Detail[] = [];
  for (let a = left; a < left + tileSize; a += 2)
    for (let b = bottom; b < bottom + tileSize; b += 2) {
      const x = a + 2 * roll(a, b, 1),
        y = b + 2 * roll(a, b, 2);
      const chance =
        0.48 + 0.22 * Math.cos(0.26 * x + Math.sin(0.24 * y)) + 0.173 * Math.sin(0.53 * y + 0.071 * x);
      if (roll(a, b, 3) > chance || distance(floodplain, x, y, true) < 0.47) continue;
      const z = site.level(x, y);
      if (z === null || z <= openRim) continue;
      const h = (size['T12.03'] * (0.66 + 0.68 * roll(a, b, 4))) / 1.04;
      items.push({
        ...instance([x, y, z], roll(a, b, 5) * 2 * Math.PI, [0.72, 0.47, h], 0.98 + 0.37 * roll(a, b, 6)),
        kind: 'grass',
        range: meadowLimit,
      });
    }
  return items;
}

export function scatter(
  site: Terrain,
  field: Field,
  tx: number,
  ty: number,
  compact: boolean,
  floor: DetailFloor = 0
): Detail[] {
  const list: Detail[] = [];
  const left = tx * tileSize,
    bottom = ty * tileSize;
  if (bottom < meadowExtent[1] + meadowExtent[3]) return floodGrass(site, left, bottom);
  const far = compact ? scatterLimit.compact : scatterLimit.desktop;
  const { data, shelter, blocked } = field;
  const count = floor === 21 ? 3 : floor === 14 || compact ? 10 : 21;
  for (let a = left; a < left + tileSize; a++)
    for (let b = bottom; b < bottom + tileSize; b++) {
      for (let n = 0; n < count; n++) {
        const rand = (k: number) => roll(a, b, n * 16 + k);
        const x = a + rand(1),
          y = b + rand(2),
          i = sampleIndex(x, y);
        if (i < 0 || blocked[i] || data[4 * i + 3] < 65) continue;
        const green = data[i * 4] / 255,
          shade = shelter[i] / 255;
        const margin = data[4 * i + 1] / 255;
        const patch =
          0.51 +
          0.24 * Math.sin(1.74 * x - 0.58 * y + Math.cos(y)) +
          0.15 * Math.sin(3.13 * y + x) +
          0.1 * Math.cos(4.7 * x - 2.6 * y);
        const odds = rand(3);
        let kind: GroundDetail, length: number, width: number, height: number, range: number;
        if (odds < green * (0.08 + 1.54 * patch) * (1 - 0.28 * shade)) {
          const herb = rand(4) < 0.112 + 0.44 * shade;
          const seed = rand(5) < 0.084 && green > 0.47;
          kind = herb ? 'herb' : seed ? 'head' : 'grass';
          height =
            (0.022 + 0.267 * green * (0.28 + 0.72 * patch) * (0.27 + 1.08 * rand(6))) *
            (herb ? 0.45 : seed ? 1.23 : 1);
          length = herb ? 0.064 + 0.114 * rand(7) : 0.124 + height * 0.78 + rand(7) * 0.144;
          width = length * (0.6 + 0.58 * rand(12));
          range = herb
            ? 12
            : n < 3
              ? far * (0.75 + 0.25 * rand(8))
              : n < 10
                ? 13.5 + 7 * rand(8)
                : 8 + 6 * rand(8);
        } else if (n < 7 && rand(9) < shade * (0.64 + 0.65 * patch)) {
          kind = rand(4) < 0.143 ? 'twig' : 'leaf';
          length = kind === 'twig' ? 0.12 + 0.216 * rand(5) : 0.055 + 0.079 * rand(5);
          width = length * (0.78 + 0.21 * rand(6));
          height = length;
          range = 8 + 6 * rand(7);
        } else if (n < 6 && rand(10) < (0.104 + margin * 0.468) * (1 - green * 0.85) * (0.09 + 1.3 * patch)) {
          kind = 'gravel';
          length = 0.023 + 0.106 * rand(4) ** 2;
          width = length * (0.48 + 0.38 * rand(5));
          height = length * (0.49 + 0.53 * rand(6));
          range = 8 + 5 * rand(7);
        } else continue;
        if (range <= floor) continue;
        const z = site.level(x, y);
        if (z === null || !(z > 0.35)) continue;
        const tint = (0.76 + rand(0) * 0.435 + 0.081 * patch) * (1 - 0.21 * shade);
        list.push({
          kind,
          ...instance([x, y, z], rand(11) * Math.PI * 2, [length, width, height], tint),
          range,
        });
      }
    }
  if (floor) return list;
  for (const [x, y, r] of site.stems) {
    if (x < left || x >= left + tileSize || y < bottom || y >= bottom + tileSize) continue;
    const i = sampleIndex(x, y),
      z = site.level(x, y);
    if (i < 0 || data[i * 4 + 3] < 65 || blocked[i] & sealed || z === null || !(z > 0.35)) continue;
    const sx = Math.round(x * 10),
      sy = Math.round(y * 10);
    const phase = roll(sx, sy, 0) * Math.PI * 2;
    const spurs = 3 + Math.floor(roll(sx, sy, 33) * 3);
    for (let n = 0; n < spurs; n++) {
      const rand = (k: number) => roll(sx, sy, n * 8 + k);
      const yaw = phase + n * 2.39996 + rand(1) * 0.72;
      const length = r + 0.24 + rand(2) * 0.78;
      const u = x + length * Math.cos(yaw),
        v = y + length * Math.sin(yaw);
      const j = sampleIndex(u, v),
        end = site.level(u, v);
      if (j < 0 || blocked[j] & sealed || end === null || Math.abs(end - z) > 0.16) continue;
      let supported = true;
      for (let i = 1; i < 6; i++) {
        const t = i / 6,
          a = x + (u - x) * t,
          b = y + (v - y) * t;
        const h = site.level(a, b);
        if (h === null || Math.abs(h - z - (end - z) * t) > 0.025 || blocked[sampleIndex(a, b)] & sealed) {
          supported = false;
          break;
        }
      }
      if (!supported) continue;
      const pitch = Math.atan2(end - z, length);
      list.push({
        kind: 'root',
        ...instance(
          [x, y, z],
          yaw,
          [length, 0.57 + rand(3) * 0.62, 0.65 + rand(4) * 0.39],
          0.91 + 0.28 * rand(5),
          pitch
        ),
        range: 14,
      });
    }
  }
  return list;
}
