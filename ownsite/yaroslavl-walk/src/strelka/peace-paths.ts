import type { Support } from './alignment.ts';
import { shade, type Vec } from './geometry.ts';
import { angle, origin, entrance, forecourtEnd, lane, crossways, peaceTrees } from './peace.ts';
import { Site, type Scenery } from './scenery.ts';
import { paint } from './structures.ts';

const pink: Vec = [0.69, 0.495, 0.422],
  granite: Vec = [0.57, 0.555, 0.545],
  light: Vec = [0.774, 0.737, 0.672],
  edge: Vec = [0.422, 0.34, 0.31];

// Walking surfaces are strips of small terrain-following slabs. Reuse the
// same subdivision on both sides of every seam, including the narrow trim.
function pavement(site: Site, year: number) {
  const fresh = year >= 2024,
    modern = year >= 2010;
  const m = site.mesh;
  const point = (u: number, v: number, h: number): Vec => [u, v, site.height(u, v) + h];
  function band(
    a: number,
    b: number,
    lo: number,
    hi: number,
    colour: Vec,
    h = 0.055,
    offset = (v: number) => v * 0,
    step = 1.2
  ) {
    const nx = Math.ceil((b - a) / step),
      ny = Math.ceil((hi - lo) / step);
    const patch = (i: number, j: number): Vec => {
      const v = lo + ((hi - lo) * j) / ny;
      return point(a + ((b - a) * i) / nx + offset(v), v, h);
    };
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) {
        const tint = 0.99 + 0.035 * Math.sin(i * 78.87 + j * 12.7 + a);
        const p = patch(i, j),
          q = patch(i + 1, j),
          r = patch(i + 1, j + 1),
          s = patch(i, j + 1);
        m.quad(p, q, r, s, shade(colour, tint));
        const down = ([x, y, z]: Vec): Vec => [x, y, z - 0.15];
        if (!i) m.quad(down(s), down(p), p, s, edge);
        if (i === nx - 1) m.quad(down(q), down(r), r, q, edge);
        if (!j) m.quad(down(p), down(q), q, p, edge);
        if (j === ny - 1) m.quad(down(r), down(s), s, r, edge);
      }
  }
  const hall = year >= 2009 ? ([0.749, 0.668, 0.607] as const) : light;
  band(-16, 16, -1.8, 19, hall, 0.055, undefined, 0.84);
  // Expansion joints, deliberately subdued at low angles.
  for (let u = -14; u <= 14; u += 2)
    band(u, u + 0.021, -1.8, 19, shade(granite, 0.83), 0.061, undefined, 0.84);
  for (let v = 0; v < 19; v += 2) band(-16, 16, v, v + 0.021, shade(granite, 0.82), 0.062, undefined, 0.84);
  // Darker parallel courses in Pomerantsev’s November 1968 view.
  if (year < 2009) {
    for (const u of [-8, -4, 0, 4, 8]) band(u - 0.21, u + 0.21, 6.36, 19, granite, 0.068);
    for (const v of [10, 14, 18]) band(-16, 16, v - 0.21, v + 0.21, granite, 0.072);
  }
  const [a, b] = entrance;
  const centre = fresh ? pink : year >= 2009 ? edge : light;
  band(a, b, 19, forecourtEnd, fresh ? granite : light, 0.055, undefined, 0.76);
  band(-4.8, 2.9, 19, forecourtEnd, centre, 0.076, undefined, 0.76);
  const width = modern ? 2.5 : 2;
  for (const s of [-1, 1]) {
    const axis = (v: number) => (modern ? lane(s, v) : s * 12);
    // Leave the final junction open at the site of the cathedral works.
    const end = year >= 2006 && year < 2010 ? -163 : -180;
    const trim = fresh ? 0.47 : 0.13;
    band(-width + trim, width - trim, end, -1.8, modern ? light : granite, 0.055, axis, 1.55);
    for (const side of [-1, 1]) {
      const u = side === 1 ? width - trim : -width;
      band(u, u + trim, end, -1.8, fresh ? shade(pink, 0.78) : edge, 0.055, axis, fresh ? 0.65 : 1.55);
    }
  }
  if (modern) {
    for (const v of crossways) {
      const right = v === -31 || v === -100 ? 36 : lane(1, v) + 2.5;
      band(lane(-1, v) - 2.5, right, v - 2, v + 2, light, 0.073);
      if (fresh)
        for (const side of [-1, 1]) {
          const z = v + (side > 0 ? 1.61 : -2);
          band(lane(-1, v) + 2.5, lane(1, v) - 2.5, z, z + 0.39, shade(pink, 0.78), 0.081);
        }
    }
    band(16, 36, 8.37, 12.37, light, 0.055);
  }
}

function parterre(level: Support, year: number, winter: boolean) {
  const site = new Site(origin, angle, level);
  const m = site.mesh;
  const p = (x: number, y: number, h: number): Vec => [x, y, site.height(x, y) + h];
  const late = year >= 2024;
  const soil: Vec = winter ? [0.58, 0.605, 0.61] : [0.272, 0.214, 0.146];
  const petal: Vec = [0.74, 0.084, 0.098];
  // Centre of the long bed and five-point motif visible in the 2025 aerial view.
  const u = 1.09;
  const low = late ? -25.5 : year < 2009 ? -12 : -22,
    high = -3.8;
  const w = late ? 4.1 : year < 2009 ? 2.45 : 3.2;
  for (let y = low; y < high; y += 0.75) {
    const to = Math.min(y + 0.75, high);
    m.quad(p(u - w, y, 0.084), p(u + w, y, 0.084), p(u + w, to, 0.084), p(u - w, to, 0.084), soil);
    for (const x of [u - w, u + w]) {
      m.quad(
        p(x - 0.095, y, 0.11),
        p(x + 0.095, y, 0.11),
        p(x + 0.095, to, 0.11),
        p(x - 0.095, to, 0.11),
        paint.stone
      );
      m.quad(p(x, y, -0.035), p(x, to, -0.035), p(x, to, 0.103), p(x, y, 0.103), edge);
    }
  }
  for (const y of [high, low])
    m.quad(p(u - w, y, -0.055), p(u + w, y, -0.055), p(u + w, y, 0.11), p(u - w, y, 0.11), paint.stone);
  const star = (i: number, r: number) =>
    p(u + r * Math.sin((i * Math.PI) / 5), -17 + r * Math.cos((i * Math.PI) / 5), 0.19);
  if (late)
    for (let i = 0; i < 10; i++) {
      const a = i % 2 ? 1.38 : 3.59,
        b = i % 2 ? 3.59 : 1.38;
      m.triangle(p(u, -17, 0.24), star(i + 1, b), star(i, a), winter ? light : petal);
      m.quad(star(i, a), star(i + 1, b), star(i + 1, b + 0.28), star(i, a + 0.28), light);
    }
  if (!winter) {
    for (let i = 0; i < 24; i++) {
      const y = high - 0.55 - i * 0.66;
      if ((late && y < -12.7) || y < low + 0.4) break;
      for (let j = -9; j <= 9; j++) {
        const x = u + j * w * 0.097 + 0.082 * Math.sin(i * 14 + j);
        const red = Math.abs(j) < 8 && i > 0 && i < (late ? 12 : 23);
        const tone = shade(red ? petal : light, 0.76 + 0.23 * Math.sin(j * 16 + i * 7));
        const tip = p(x, y, 0.24 + 0.063 * Math.sin(j * 6 + i));
        for (let k = 0; k < 5; k++) {
          const leaf = (t: number) => p(x + 0.29 * Math.cos(t * 1.257), y + 0.4 * Math.sin(t * 1.257), 0.128);
          m.triangle(leaf(k), leaf(k + 1), tip, shade(tone, k === 3 ? 0.79 : 1));
        }
      }
    }
  }
  return site.finish();
}

// In the December atlas the normal summer tree pass is disabled. Keep
// branch silhouettes and layered blue-green spruce crowns on the same roots.
function decemberStand(level: Support, year: number) {
  const site = new Site(origin, angle, level);
  const m = site.mesh;
  for (const {
    kind,
    root: [x, y],
    height: h,
    radius: r,
    yaw,
  } of peaceTrees(year)) {
    const dx = x - origin[0],
      dy = y - origin[1];
    const a = (dx + dy) * Math.SQRT1_2,
      b = (dy - dx) * Math.SQRT1_2;
    const z = site.height(a, b);
    const branch = (t: number, d: number, f: number): Vec => [
      a + d * r * Math.cos(t),
      b + d * r * Math.sin(t),
      z + h * f,
    ];
    const wood = shade(paint.wood, 0.59);
    m.tube(branch(0, 0, -0.04), branch(0, 0, 0.93), h * 0.014, 0.021, wood, undefined, 6);
    if (kind === 'spruce') {
      for (let j = 0; j < 9; j++) {
        const l = 0.1 + j * 0.091;
        for (let k = 0; k < 16; k++) {
          const rim = (n: number) =>
            branch(
              (n * Math.PI) / 8 + yaw + j * 0.6,
              (1 - j * 0.091) * (n % 2 ? 0.78 : 1),
              l + (n % 2 ? 0.036 : 0)
            );
          m.triangle(
            rim(k),
            rim(k + 1),
            branch(0, 0, l + 0.19),
            shade([0.142, 0.305, 0.275], 0.9 + 0.17 * Math.sin(k * 53 + j))
          );
        }
      }
    } else {
      for (let j = 0; j < 10; j++) {
        const t = j * 2.4 + yaw,
          l = 0.21 + j * 0.054;
        const elbow = branch(t, 0.49, l + 0.25);
        m.tube(branch(0, 0, l), elbow, h * 0.007, 0.018, wood, undefined, 4);
        for (const s of [-1, 1])
          m.tube(elbow, branch(t + s * 0.36, 0.88, l + 0.37), 0.022, 0.004, wood, undefined, 3);
      }
    }
  }
  return site.finish();
}
export function peaceGround(year: number, level: Support, winter = false): Scenery[] {
  if (year < 1968) return [];
  const site = new Site(origin, angle, level);
  pavement(site, year);
  const pieces = [site.finish()];
  pieces.push(parterre(level, year, winter));
  if (winter) pieces.push(decemberStand(level, year));
  return pieces;
}
