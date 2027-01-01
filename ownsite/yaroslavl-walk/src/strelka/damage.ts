import { atLyceum, belfry, belfryHeight, lyceum, type Support } from './alignment.ts';
import { belfryFloor } from './belfry.ts';
import { shade, surface, type Vec } from './geometry.ts';
import { Site, type Scenery } from './scenery.ts';
import { paint } from './structures.ts';

const brick: Vec = [0.61, 0.335, 0.23];
const dust: Vec = [0.498, 0.396, 0.316];

// Cut a chip out of a single triangle of the slope. All four edges sit
// on that face, even where the ground falls away from the building.
function chip(site: Site, a: Vec, b: Vec, c: Vec, t: number) {
  const at = (u: number, v: number, rise = 0): Vec => [
    a[0] + (b[0] - a[0]) * u + (c[0] - a[0]) * v,
    a[1] + (b[1] - a[1]) * u + (c[1] - a[1]) * v,
    a[2] + (b[2] - a[2]) * u + (c[2] - a[2]) * v + rise,
  ];
  const tone = shade(t > 0.55 ? paint.stone : brick, 0.92 + 0.18 * t);
  const x = 0.27 + 0.095 * t;
  const p = at(x - 0.09, 0.16),
    q = at(x + 0.24, 0.19),
    r = at(x + 0.16, 0.39),
    s = at(x - 0.17, 0.36),
    u = at(x - 0.07, 0.31, 0.07),
    v = at(x + 0.15, 0.28, 0.104 + 0.036 * t);
  site.mesh.quad(p, q, v, u, tone);
  site.mesh.triangle(q, r, v, shade(tone, 0.7));
  site.mesh.quad(r, s, u, v, shade(tone, 0.84));
  site.mesh.triangle(s, p, u, tone);
}

// YAR1 already contains the walls, column bases and isolated heaps.
// Follow their two faces (v = 9.68 and −6.78), leaving the porticos
// free. The run of broken brick is visible in PastVu 208119. Individual
// profiles and the amount removed between views are interpretive.
function rubble(site: Site, x: number, y: number, dx: number, dy: number, height: number) {
  const length = Math.hypot(dx, dy),
    steps = Math.ceil(length / 0.71);
  const edge = [];
  let previous: Vec[] | undefined;
  for (let i = 0; i <= steps; i++) {
    const k = x + y + i * 2.37;
    const t = (i === 0 || i === steps ? i : i + 0.18 * Math.sin(k * 3.7)) / steps;
    const h = height * Math.min(1, i / 2, (steps - i) / 2) * (0.83 + 0.17 * Math.sin(k));
    const point = (d: number, rise: number): Vec => {
      const u = x + dx * t - (dy * d) / length,
        v = y + dy * t + (dx * d) / length;
      return [u, v, site.height(u, v) + rise];
    };
    const back = point(-0.09, -0.07),
      crest = point(0.1 + 0.55 * h, h - 0.04),
      toe = point(0.27 + 1.94 * h, -0.07);
    if (previous) {
      const [a, b, c] = previous;
      const tone = shade(dust, 0.92 + 0.16 * Math.cos(k));
      site.mesh.quad(a, back, crest, b, shade(tone, 0.8));
      site.mesh.quad(b, crest, toe, c, tone);
      if (i > 1) chip(site, b, crest, toe, Math.sin(k));
      if (i < steps) chip(site, c, b, toe, Math.cos(k));
    }
    previous = [back, crest, toe];
    const [u, v] = point(0.08 + 1.4 * h, 0);
    edge.push(site.world(u, v));
  }
  site.walls.push([site.world(x, y), site.world(x + dx, y + dy), ...edge.reverse()]);
}

// Diagonal shores visible during dismantling (PastVu 208119).
// The upper ends bear on three solid piers of demidov-works.
function shores(site: Site) {
  const face = 9.68;
  for (const x of [14.93, 18.44, 21.95]) {
    const y = 12.62 + 0.22 * Math.sin(x);
    const h = site.height(x, y);
    site.mesh.tube([x, y, h - 0.09], [x, face - 0.13, 5.7], 0.121, 0.091, paint.wood, surface.wood, 7);
    site.block(x, (y + face) / 2, 0.23, y - face + 0.16);
  }
}

// I. Lazarev, PastVu 1893917. One bay against the surviving north
// corner. Deck and rails share a datum, while the four round poles
// reach the terrain independently.
function scaffold(site: Site) {
  const m = site.mesh,
    wood = shade(paint.wood, 0.79),
    deck = site.height(45.5, 7.8) + 2.12;
  const pole = (a: Vec, b: Vec, r: number) => {
    const end = (t: number): Vec => [
      a[0] + t * (b[0] - a[0]),
      a[1] + t * (b[1] - a[1]),
      a[2] + t * (b[2] - a[2]),
    ];
    m.tube(end(-0.002), a, 0, r, paint.wood, surface.wood, 6);
    m.tube(a, b, r, r * 0.9, wood, surface.wood, 6);
    m.tube(b, end(1.002), r * 0.9, 0, paint.wood, surface.wood, 6);
  };
  for (const y of [6.45, 9.15]) {
    for (const x of [44.98, 46.02]) {
      const h = deck + 2.12 + 0.27 * Math.sin(x * y);
      pole([x, y, site.height(x, y) - 0.16], [x, y, h], 0.092);
    }
    for (const z of [deck - 0.058, deck + 1.13]) pole([44.87, y, z], [46.24, y, z], 0.074);
  }
  for (const z of [deck - 0.2, deck + 0.99]) pole([46.1, 6.25, z], [46.1, 9.32, z], 0.059);
  pole([46.12, 6.44, deck - 2], [46.12, 9.17, deck - 0.19], 0.072);
  for (let i = 0; i < 4; i++)
    m.box(
      [45.17 + i * 0.22, 7.81, deck + 0.024],
      [0.213, 3.11 - i * 0.047, 0.061],
      shade(wood, 1.18 - i * 0.07),
      surface.wood
    );
  site.block(45.5, 7.8, 1.41, 2.93);
}

// ГАЯО АВД П3-1798 and Р-1401/1/31, sheets 119, 155. Suggest losses
// of whitewash in the solid piers, without punching new openings through
// either mesh. Individual scars and the duration of repairs are unknown.
function squareDamage(level: Support) {
  const angle = -0.4328416585922241;
  const church = new Site([719, -282], angle, level, 20.95344);
  const tower = new Site(belfry, angle, level, belfryFloor(level));
  const scale = belfryHeight / 54.88;
  function scar(site: Site, x: number, face: number, z: number, width: number, courses: number) {
    const y = face - 0.022;
    for (let i = 0; i < courses; i++) {
      const k = x * 7 + i * 2.26;
      const half = width * Math.min(1, (i + 1) / 4, (courses - i) / 3) * (0.4 + 0.097 * Math.cos(k));
      const left = x - half + 0.054 * Math.sin(k);
      const right = x + half + 0.043 * Math.sin(k + 1);
      const h = z + 0.106 * i;
      const tone = shade(Math.sin(4.1 * k) > 0.67 ? paint.stone : dust, 0.89 + 0.22 * Math.cos(2.5 * k));
      const a: Vec = [left, y, h],
        b: Vec = [right, y, h];
      const c: Vec = [right + 0.035, y, h + 0.101],
        d: Vec = [left - 0.015, y, h + 0.101];
      site.mesh.quad(a, b, c, d, tone);
      site.mesh.triangle(d, [left - 0.088, face + 0.007, h + 0.04], a, paint.stone);
      site.mesh.triangle(b, [right + 0.117, face + 0.007, h + 0.062], c, paint.stone);
    }
  }
  // The apse is at +v. The west wall of usp-19 lies at −12.65.
  scar(church, -8.47, -12.65, 12.44, 1.06, 14);
  scar(church, -5.31, -12.65, 10.91, 0.84, 19);
  scar(church, -1.84, -12.65, 13.23, 0.63, 8);
  scar(church, 1.71, -12.65, 11.6, 0.91, 12);
  scar(church, 5.29, -12.65, 14.37, 0.57, 6);
  scar(tower, -4.36, -5.67, 12.6 * scale, 0.77, 21);
  scar(tower, 4.35, -5.67, 10.24 * scale, 0.77, 26);
  scar(tower, 4.34, -5.67, 14.17 * scale, 0.61, 14);
  scar(tower, -3.51, -4.56, 23.62 * scale, 0.5, 22);
  scar(tower, 3.52, -4.56, 21.64 * scale, 0.47, 13);
  return [church.finish(), tower.finish()];
}

export function damage(year: number, level: Support): Scenery[] {
  if (year < 1918 || year >= 1929) return [];
  const site = new Site(atLyceum(0, 0), lyceum.angle, level);
  if (year < 1925) {
    const h = year === 1918 ? 0.97 : 0.64;
    rubble(site, -35, 9.68, 21, 0, h);
    rubble(site, 13, 9.68, 14, 0, h * 0.75);
    rubble(site, -12, -6.78, -16, 0, h * 0.86);
    rubble(site, 28, -6.78, -14, 0, h * 0.61);
    if (year >= 1919) shores(site);
  } else {
    rubble(site, -20, 9.68, 6, 0, 0.32);
    rubble(site, -19, -6.78, -7, 0, 0.34);
    rubble(site, 44.78, 6.36, 0, -9, 0.89);
    scaffold(site);
  }
  return year === 1918 ? [site.finish(), ...squareDamage(level)] : [site.finish()];
}
