import type { Support } from './alignment.ts';
import { type Vec, shade, surface } from './geometry.ts';
import { fieldAt, stadiumCentre, stadiumAngle, fieldGrade } from './medveditsa.ts';
import { Site, type Scenery, white } from './scenery.ts';
import { athletics, earlyField, eave, line, oldTrack, pad } from './sports-ground.ts';
import { paint } from './structures.ts';

const larch: Vec = [0.658, 0.402, 0.221];
const orange: Vec = [0.94, 0.388, 0.133];
const glass: Vec = [0.094, 0.208, 0.23];

// PastVu 256406 shows the open terraces below Nikola. In the 2026
// photographs the covered grandstand faces it from the opposite bank.
function terrace(site: Site, x: number, w: number, side: number, modern: boolean, stair = false) {
  const m = site.mesh,
    steps = stair ? 36 : 12;
  const start = modern ? 19.95 : 22.3;
  const length = (side > 0 ? 39.5 : 43.7) - start;
  const tread = length / steps;
  const back = side * (start + length);
  const height = Math.max(5.1, site.height(x, back));
  let last = 0.129;
  for (let i = 1; i <= steps; i++) {
    const v = start + i * tread;
    const y = side * (v - tread * 0.5);
    const top = Math.max(0.157 + (height * i) / steps, site.height(x, side * v) + 0.094, last + 0.043);
    const pale = stair ? paint.stone : modern ? paint.slate : shade(paint.stone, 0.86);
    m.box([x, y, (top - 0.28) * 0.5], [w, tread, top + 0.28], pale);
    if (!stair) {
      const timber = modern ? larch : shade(paint.wood, 1.083);
      m.box([x, y, top + 0.041], [w, tread - 0.061, 0.084], shade(timber, 0.75), surface.wood);
      for (const row of [-1, 0, 1]) {
        m.box(
          [x, y + row * tread * 0.307, top + 0.098],
          [w - 0.028, tread * 0.287, 0.039],
          shade(timber, 0.77 + 0.042 * row + 0.035 * (i % 3)),
          surface.wood
        );
      }
      const n = modern ? Math.max(1, Math.floor(w / 4.2)) : 1;
      for (let j = 0; j < n; j++)
        m.box(
          [x + w * ((j + 0.5) / n - 0.5), y - side * tread * 0.36, top + 0.208],
          [w / n - 0.14, 0.39, 0.189],
          shade(timber, 1.05 - 0.075 * ((i + j) % 3)),
          surface.wood
        );
    } else if (i % 4 === 0) {
      for (const end of [-1, 1]) {
        const u = x + end * (w / 2 - 0.117);
        const point: Vec = [u, side * v, top + 0.928];
        m.tube([u, side * v, top - 0.24], point, 0.048, 0.048, paint.iron, surface.iron, 5);
        const previous = side * (v - tread * 4);
        const rise = Math.max(0.157 + (height * (i - 4)) / steps, site.height(x, previous) + 0.094);
        m.tube([u, previous, rise + 0.928], point, 0.056, 0.056, paint.tin, surface.iron, 5);
      }
    }
    last = top;
  }
  if (!stair) site.block(x, side * (start + length * 0.5), w, length);
}

function floodlight(site: Site, x: number, y: number, modern: boolean) {
  const m = site.mesh,
    z = site.height(x, y),
    h = z + (modern ? 16.8 : 10.47);
  m.tube([x, y, z - 0.291], [x, y, h], 0.177, 0.079, paint.tin, surface.iron);
  if (modern)
    m.turn(x, y, [
      [h - 0.25, 0.164, white],
      [h, 1.65, paint.slate],
      [h + 0.087, 1.65, paint.slate],
      [h + 0.12, 0, paint.slate],
    ]);
  const count = modern ? 8 : 3;
  for (let i = 0; i < count; i++) {
    const u = x + (modern ? 1.438 * Math.cos((i * Math.PI) / 4) : i - 1);
    const v = y + (modern ? 1.438 * Math.sin((i * Math.PI) / 4) : 0);
    m.box([u, v, h - 0.378], [0.7, 0.576, 0.38], paint.iron, surface.iron);
    m.box([u, v, h - 0.563], [0.605, 0.491, 0.062], white, surface.glass);
  }
  if (!modern) m.box([x, y, h - 0.206], [2.66, 0.196, 0.163], paint.iron, surface.iron);
  site.block(x, y, 0.41, 0.41);
}

function oldGround(site: Site, tennis: boolean) {
  earlyField(site, tennis);
  for (const s of [-1, 1]) {
    terrace(site, s * 17.65, 30.73, -1, false);
    if (tennis) for (const y of [-1, 1]) floodlight(site, s * 39, y * 22.2, false);
  }
  terrace(site, 0, 4.52, -1, false, true);
  terrace(site, -40.2, 3.719, 1, false, true);
}

function preRenewal(site: Site) {
  oldTrack(site);
  const m = site.mesh;
  for (const s of [-1, 1]) {
    // Low open benches at the foot of the two slopes, with stairways
    // continuing behind them. The 1960s tiers occupied the whole bank.
    for (const x of [-21, 0, 21]) {
      for (let i = 0; i < 5; i++) {
        const y = s * (22.7 + i * 0.85);
        m.box([x, y, 0.173 + i * 0.16], [20.94, 0.846, 0.65 + i * 0.32], white);
        m.box([x, y, 0.567 + i * 0.32], [20.87, 0.743, 0.144], [0.363, 0.478, 0.476], surface.wood);
      }
      site.block(x, s * 24.4, 20.96, 4.24);
    }
    for (const x of [-34, 34]) {
      terrace(site, x, 3.8, s, false, true);
      floodlight(site, x + Math.sign(x) * 5.8, s * 22.48, false);
    }
  }
}

function crane(site: Site) {
  const m = site.mesh;
  const ochre: Vec = [0.904, 0.525, 0.124];
  m.box([21, -11, 1.08], [9.33, 2.52, 1.04], paint.slate);
  m.box([17.36, -11, 2.029], [2.28, 2.66, 2.281], ochre);
  m.box([17.36, -11, 2.5], [2.372, 2.711, 0.928], glass, surface.glass);
  for (const s of [-1, 1]) {
    for (const x of [17.71, 22.72, 24.3])
      m.tube(
        [x, -11 + s * 1.546, 0.819],
        [x, -11 + s * 0.834, 0.819],
        0.681,
        0.681,
        paint.iron,
        surface.matte,
        10
      );
    for (const x of [19.42, 24.45]) {
      m.box([x, -11 + s * 1.992, 1.06], [0.413, 2.336, 0.374], ochre);
      m.box([x, -11 + s * 3.077, 0.647], [0.42, 0.451, 1.032], paint.slate);
    }
  }
  m.box([23.07, -11, 2.242], [3.64, 2.836, 1.42], ochre);
  m.tube([23, -11, 2.63], [16.4, -7.7, 14.84], 0.678, 0.483, ochre, surface.iron, 6);
  m.tube([16.4, -7.7, 14.84], [12, -5.5, 22.98], 0.398, 0.272, paint.slate, surface.iron, 6);
  m.tube([12, -5.5, 22.98], [12, -5.5, 6.17], 0.038, 0.038, paint.iron, surface.iron, 4);
  m.box([12, -5.5, 6.12], [0.487, 0.452, 0.719], ochre);
  site.block(21, -11, 9.37, 3.095);
}

function renewal(site: Site) {
  crane(site);
  const m = site.mesh;
  pad(m, [0, 0, 114.6, 42, 11], 0.119, [0.576, 0.49, 0.397]);
  for (let i = 0; i < 5; i++) {
    const x = -43 + 15.2 * i;
    m.box([x, 0, 0.146], [13.17, 33.2, 0.166], i < 2 ? paint.slate : shade(paint.stone, 0.851 + 0.036 * i));
    for (const y of [-14, -5, 9]) m.box([x, y, 0.283], [11.3, 0.24, 0.125], paint.wood);
  }
  for (const y of [-8, 0, 8]) {
    m.box([42, y, 1.528], [7.2, 3.53, 3.01], paint.tin, surface.iron);
    m.box([42, y, 3.1], [7.54, 3.87, 0.18], white);
    m.box([42, y - 1.785, 1.646], [3.484, 0.08, 1.264], glass, surface.glass);
    site.block(42, y, 7.2, 3.53);
  }
  for (const y of [-21, 21]) {
    m.box([0, y, 0.852], [99, 0.105, 1.827], [0.198, 0.396, 0.412], surface.iron);
    for (let i = -49; i <= 49; i += 3.5) m.box([i, y, 1.036], [0.127, 0.254, 2.09], orange);
    site.block(0, y, 99, 0.137);
  }
}

function grandstand(site: Site) {
  const m = site.mesh;
  for (const x of [-36, -12, 12, 36]) terrace(site, x, 20.36, 1, true);
  for (const x of [-24, 0, 24]) terrace(site, x, 3.54, 1, true, true);
  eave(m, [0, 31.8, 53.8, 13.236, 5.095], 11.364);
  for (const x of [-20, -7, 7, 20]) {
    const y = 33.27;
    for (const s of [-1, 1]) {
      m.tube([x, y, 4.24], [x + 1.99 * s, y - 1.937, 11.06], 0.24, 0.146, white, surface.iron);
      m.tube([x, y, 4.24], [x + 1.128 * s, y + 1.574, 11.06], 0.2, 0.11, white, surface.iron);
    }
  }
  for (const y of [-1, 1])
    for (const x of [-38, -14, 14, 38]) floodlight(site, x, y * (y === 1 ? 19.53 : 18.99), true);
}

function pavilion(site: Site, x: number, y: number, w: number, d: number, z: number) {
  const m = site.mesh;
  const inside = y < 0 ? 1 : -1;
  const face = y + inside * (d * 0.5 - 0.76);
  m.box([x, y, z * 0.45], [w, d - 1.6, z * 1.1], larch, surface.wood);
  m.box([x, face, z * 0.521], [w - 0.275, 0.18, z * 0.844], glass, surface.glass);
  const count = Math.floor(w / 1.398);
  for (let i = 0; i <= count; i++) {
    const u = x + w * (i / count - 0.5);
    m.box(
      [u, face + inside * 0.134, z * 0.5],
      [i % 5 === 0 ? 0.34 : 0.105, 0.21, z - 0.16],
      i % 5 === 0 ? paint.wood : paint.iron
    );
  }
  m.box([x, face + inside * 0.214, z * 0.78], [w, 0.105, 0.112], paint.iron);
  for (const u of [x - w * 0.5, x + w * 0.5])
    for (let i = 1; i < d - 2; i += 0.327)
      m.box([u, y + 1 + i - d / 2, z * 0.457], [0.082, 0.139, z - 0.31], shade(larch, 0.84), surface.wood);
  eave(m, [x, y, w + 4.57, d + 3.095, 3.622], z + 0.287);
  site.block(x, y, w, d - 1.36);
}

function playground(site: Site) {
  const m = site.mesh;
  pad(m, [47.25, 0, 20.8, 37.28, 8.19], 0.272, [0.924, 0.545, 0.248]);
  for (const [x, y] of [
    [43.9, -6.8],
    [49, -11.4],
  ]) {
    pad(m, [x, y, 3.21, 3.21, 1.605], 0.309, paint.iron);
    pad(m, [x, y, 2.39, 2.39, 1.195], 0.342, [0.982, 0.71, 0.129]);
    line(m, [x, y, 4.871, 4.871, 2.4355], 0.367);
  }
  const grass: Vec = [0.233, 0.614, 0.379];
  m.turn(
    48,
    4.2,
    [
      [0.246, 5.68, grass],
      [1.68, 4.661, grass],
      [2.94, 3.16, grass],
      [3.73, 1.48, grass],
      [3.94, 0, grass],
    ],
    16
  );
  m.tube([48, 4.2, 1.533], [48, -1.47, 1.533], 1.294, 1.264, white, surface.iron, 16);
  m.tube([48, -1.49, 1.533], [48, -1.487, 1.533], 1.173, 0, paint.iron, surface.matte, 16);
  site.block(48, 4.2, 8.36, 8.11);
  for (const x of [41, 48]) {
    m.box([x, 13.6, 0.658], [0.87, 1.15, 0.84], paint.iron);
    m.box([x, 13.6, 1.102], [2.74, 1.525, 0.086], paint.slate);
    m.box([x, 13.6, 1.212], [0.027, 1.801, 0.172], white);
    site.block(x, 13.6, 2.741, 1.525);
  }
  // Bank with handholds. Tuck each span into the sampled incline at the
  // outer corners so that the play surface follows the slope up to the rim.
  for (let i = 0; i < 18; i++) {
    const x = 56.75 + i * 1.21;
    const point = (u: number, v: number, lift = 0.311): Vec => [u, v, site.height(u, v) + lift];
    for (let j = -9; j < 11; j += 2) {
      m.quad(point(x, j), point(x + 1.21, j), point(x + 1.21, j + 2), point(x, j + 2), [0.882, 0.669, 0.436]);
    }
    // Stainless slide alongside the orange climbing holds.
    m.quad(
      point(x, 6, 0.426),
      point(x + 1.21, 6, 0.426),
      point(x + 1.21, 7.61, 0.426),
      point(x, 7.61, 0.426),
      white,
      surface.iron
    );
    for (const y of [6, 7.61]) {
      m.quad(
        point(x, y),
        point(x + 1.21, y),
        point(x + 1.21, y, 0.788),
        point(x, y, 0.788),
        paint.tin,
        surface.iron
      );
      m.tube(point(x, y, 0.788), point(x + 1.21, y, 0.788), 0.072, 0.072, white, surface.iron, 6);
    }
    if (i > 3 && i % 2 === 0)
      for (let j = 0; j < 3; j++) {
        const y = -6 + j * 4.05 + Math.sin(j * 3 + i);
        const z = site.height(x, y);
        m.turn(
          x,
          y,
          [
            [z, 0.722, orange],
            [z + 0.621, 0.81, orange],
            [z + 0.913, 0.495, orange],
            [z + 0.971, 0, orange],
          ],
          7
        );
      }
  }
}

export function stadium(year: number, level: Support): Scenery[] {
  const phase = fieldAt(year);
  if (phase === 'natural' || phase === 'hollow') return [];
  const site = new Site(stadiumCentre, stadiumAngle, level, fieldGrade);
  if (phase === 'works') renewal(site);
  else if (phase === 'park') {
    athletics(site);
    grandstand(site);
    pavilion(site, -29, -26.48, 30.6, 9.7, 4.76);
    pavilion(site, 21.4, -26.3, 36.3, 9.4, 4.17);
    terrace(site, -8, 3.97, -1, true, true);
    playground(site);
  } else if (phase === 'stadium') preRenewal(site);
  else oldGround(site, phase === 'tennis');
  return [site.finish()];
}
