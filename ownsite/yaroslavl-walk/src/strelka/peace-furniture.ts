import type { Support } from './alignment.ts';
import { shade, surface, type Vec } from './geometry.ts';
import { angle, at, lane, origin } from './peace.ts';
import { Site, type Scenery } from './scenery.ts';
import { paint } from './structures.ts';

// The two OSM nodes (12594996402/3) mark the inscription slabs in the grass.
// Their long faces look across the approach. Only the height is published.
// Stroke outlines and paragraph widths are a reading of the winter views.
const letters: Record<string, string> = {
  А: '002640 1232',
  Б: '4606003041423303',
  В: '00063645443303 3342413000',
  Г: '000646',
  Д: '00014140 11263631',
  Е: '46060040 0333',
  Ё: '46060040 0333 1718 3738',
  И: '06004640',
  Й: '06004640 08173748',
  Л: '0010264640',
  М: '0006234640',
  Н: '0006 4046 0343',
  О: '100105163645413010',
  П: '00064640',
  Р: '00063645443303',
  С: '4536160501103041',
  Т: '0646 2620',
  Ф: '2620 15253544423313020415',
  Ы: '06002031322303 4640',
  Я: '0033 40461605041343',
  ',': '2110',
  '!': '2622 2120',
};
function tablet(level: Support, side: number) {
  const left = side > 0;
  const point = left ? at(7.06, 41.73) : at(-9.46, 40.06);
  const site = new Site(point, angle + (side * Math.PI) / 2, level);
  const m = site.mesh;
  m.box([0, 0, 0.94], [1.86, 0.56, 2.12], [0.33, 0.334, 0.338]);
  site.block(0, 0, 1.86, 0.56);
  // Paint the lettering as flat strokes. Positive horizontal coordinates
  // run leftwards for a visitor standing on the paving.
  const ink: Vec = [0.937, 0.927, 0.885];
  const heading = left ? 'ВСТАВАЙ, СТРАНА ОГРОМНАЯ!' : 'ВСЁ ДЛЯ ФРОНТА! ВСЁ ДЛЯ ПОБЕДЫ!';
  for (const [i, letter] of [...heading].entries()) {
    if (letter === ' ') continue;
    const centre = ((heading.length - 1) / 2 - i) * 0.037;
    for (const path of letters[letter].split(' ')) {
      for (let j = 2; j < path.length; j += 2) {
        const x = centre + (2 - Number(path[j - 2])) * 0.006;
        const z = 1.615 + Number(path[j - 1]) * 0.008;
        const dx = (Number(path[j - 2]) - Number(path[j])) * 0.006;
        const dz = (Number(path[j + 1]) - Number(path[j - 1])) * 0.008;
        const s = 0.0034 / Math.hypot(dx, dz);
        const p = (t: number, sign: number): Vec => [
          x + dx * t - dz * sign * s,
          0.283,
          z + dz * t + dx * sign * s,
        ];
        m.quad(p(0, 1), p(1, 1), p(1, -1), p(0, -1), ink);
      }
    }
  }
  // Eleven lines on each slab. Short bars suggest groups of words without
  // reproducing either text or projecting a photograph onto the granite.
  const lines = left
    ? [0.86, 1.21, 0.96, 1.28, 1.16, 1.33, 1.31, 1.26, 1.32, 1.04, 1.12]
    : [0.81, 1.03, 1.06, 1.02, 1.21, 1.31, 0.94, 1.22, 1.23, 1.52, 1.31];
  for (const [i, width] of lines.entries()) {
    const z = 1.385 - 0.068 * i;
    const n = Math.round(width * 6);
    for (let k = 0; k < n; k++) {
      const edge = (j: number) => (j / n - 0.5) * width + (j && j < n ? 0.035 * Math.sin(i * 13 + j * 4) : 0);
      const a = edge(k),
        b = edge(k + 1) - 0.019;
      m.quad([a, 0.283, z], [a, 0.283, z + 0.024], [b, 0.283, z + 0.024], [b, 0.283, z], shade(ink, 0.84));
    }
  }
  return site.finish();
}

const metal = shade(paint.iron, 0.79);
function litterBin(site: Site, x: number) {
  const m = site.mesh,
    z = site.height(x, 0) + 0.05;
  m.turn(
    x,
    0,
    [
      [z - 0.04, 0.186, metal],
      [z + 0.54, 0.18, metal, surface.iron],
      [z + 0.541, 0, shade(metal, 0.45)],
    ],
    10
  );
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const p = (r: number, h: number, d: number): Vec => [x + r * Math.cos(a + d), r * Math.sin(a + d), z + h];
    m.quad(
      p(0.2, 0, -0.09),
      p(0.2, 0, 0.09),
      p(0.2, 0.54, 0.09),
      p(0.2, 0.54, -0.09),
      paint.iron,
      surface.iron
    );
    m.tube(p(0.2, 0.54, 0), p(0.292, 0.81, 0), 0.019, 0.017, metal, surface.iron, 3);
  }
  m.tube([x, 0, z + 0.79], [x, 0, z + 0.82], 0.293, 0.298, metal, surface.iron, 12);
  site.block(x, 0, 0.49, 0.49);
}

function seat(site: Site, bins: boolean) {
  const m = site.mesh;
  // The long wooden bench sits on a small apron, flush with the edge band.
  const end = bins ? 2.34 : 1.91;
  const apron = (x: number, y: number): Vec => [x, y, site.height(x, y) + 0.05];
  const ring = [apron(-end, -0.66), apron(end, -0.66), apron(end, 0.66), apron(-end, 0.66)] as const;
  m.quad(...ring, [0.675, 0.668, 0.647]);
  for (const [i, a] of ring.entries()) {
    const b = ring[(i + 1) % 4];
    m.quad(a, [a[0], a[1], a[2] - 0.12], [b[0], b[1], b[2] - 0.12], b, [0.46, 0.46, 0.44]);
  }
  for (const x of [-1.53, -0.08, 0.08, 1.53]) {
    for (const side of [-1, 1]) {
      const y = side * 0.264;
      m.tube(
        [x, y, site.height(x, y) - 0.035],
        [x, side * 0.116, 0.482],
        0.041,
        0.054,
        metal,
        surface.iron,
        4
      );
    }
    m.tube([x, -0.195, 0.426], [x, -0.347, 0.983], 0.05, 0.042, metal, surface.iron, 4);
    m.box([x, 0, 0.446], [0.078, 0.515, 0.055], metal, surface.iron);
    if (Math.abs(x) > 1) {
      m.tube([x, -0.245, 0.694], [x, 0.19, 0.659], 0.045, 0.038, metal, surface.iron, 5);
      m.tube([x, 0.19, 0.659], [x, 0.086, 0.482], 0.036, 0.046, metal, surface.iron, 4);
    }
  }
  for (let i = 0; i < 5; i++) {
    const wood = shade([0.463, 0.256, 0.178], 0.94 + 0.03 * ((3 * i) % 5));
    m.box([0, 0.233 - 0.094 * i, 0.493], [3.114, 0.08, 0.045], wood, surface.wood);
    m.box([0, -0.167 - 0.028 * i, 0.579 + 0.093 * i], [3.114, 0.049, 0.074], wood, surface.wood);
  }
  m.box([0, -0.206, 0.769], [0.184, 0.158, 0.436], metal, surface.iron);
  site.block(0, -0.042, 3.17, 0.64);
  if (bins) for (const x of [-1.94, 1.94]) litterBin(site, x);
  return site.finish();
}

function lamp(site: Site, x: number, y: number) {
  const z = site.height(x, y);
  const m = site.mesh;
  m.turn(
    x,
    y,
    [
      [z - 0.11, 0.119, metal],
      [z + 0.23, 0.104, metal, surface.iron],
      [z + 0.3, 0.071, metal, surface.iron],
      [z + 3.52, 0.05, metal, surface.iron],
      [z + 3.64, 0.159, metal, surface.iron],
    ],
    6
  );
  m.turn(
    x,
    y,
    [
      [z + 3.64, 0.207, metal],
      [z + 4.076, 0.292, [0.784, 0.811, 0.79], surface.glass],
      [z + 4.094, 0.391, metal, surface.iron],
      [z + 4.337, 0.055, metal, surface.iron],
      [z + 4.45, 0, metal, surface.iron],
    ],
    4
  );
  for (const a of [-1, 1])
    for (const b of [-1, 1])
      m.tube(
        [x + a * 0.146, y + b * 0.146, z + 3.64],
        [x + a * 0.206, y + b * 0.206, z + 4.09],
        0.022,
        0.025,
        metal,
        surface.iron,
        3
      );
  site.block(x, y, 0.25, 0.25);
}

export function peaceFurniture(year: number, level: Support): Scenery[] {
  if (year < 2020) return [];
  const pieces: Scenery[] = [];
  const lights = new Site(origin, angle, level);
  for (const side of [-1, 1]) {
    // The spacing along the outside verge is approximate. Keep transverse
    // lanes open and do not carry the 2024 pockets back to the old walks.
    for (const v of [-26, -64, -83, -125, -160]) lamp(lights, lane(side, v) + 3.15 * side, v);
    if (year < 2024) continue;
    pieces.push(tablet(level, side));
    lamp(lights, side > 0 ? 7.06 : -9.46, 36.5);
    for (const v of [-53, -116]) {
      const u = lane(side, v);
      const yaw = angle + Math.atan2(side, lane(side, v + side) - u);
      const site = new Site(at(u + side * 3.15, v), yaw, level);
      pieces.push(seat(site, true));
    }
    pieces.push(seat(new Site(at(22, -100 + 2.65 * side), angle + (side > 0 ? Math.PI : 0), level), true));
  }
  if (year >= 2024)
    for (const u of [25.5, 29.7, 33.9])
      pieces.push(seat(new Site(at(u, 13.02), angle + Math.PI, level), false));
  return [lights.finish(), ...pieces];
}
