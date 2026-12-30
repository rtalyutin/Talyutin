import type { Vec2 } from '../contract.ts';
import { Mesh, shade, surface, type Finish, type Vec } from '../strelka/geometry.ts';
import { along, bristol, centre, crossing, frontage, type Body } from './parcel.ts';

// Working dimensions of two *street* volumes, in metres. Only the outer
// street lines are tied to the survey. Do not copy the modern courtyard
// projections, the Stalin-era pilasters or the plan of Sovetskaya 7.
const split = 27;
const seam = along(split, 12.35);
const end: Vec2 = [-54.72, 153.53];
const returnWall: Vec2 = [-88.98, 193.2];
const back: Vec2 = crossing.map((v, i) => v + (returnWall[i] - v) * 0.77) as Vec2;
export function perimeter(body: Body): Vec2[] {
  return body === 'manor' ? [along(split), crossing, back, seam] : [bristol, along(split), seam, end];
}
const plaster: Vec = [0.86, 0.798, 0.7];
const lime: Vec = [0.946, 0.91, 0.82];
const tile: Vec = [0.911, 0.88, 0.774];
const base: Vec = [0.47, 0.389, 0.346];
const iron: Vec = [0.365, 0.422, 0.427];
const oak: Vec = [0.277, 0.188, 0.137];
const glass: Vec = [0.213, 0.282, 0.312];
const sill: Vec = [0.716, 0.665, 0.566];

function local([x, y]: Vec2, height: number): Vec {
  return [x - centre[0], y - centre[1], height];
}

// Each face has its own basis. Out is positive towards the pavement, also
// around the oblique corner on Maksimova. Openings are typological.
function wall(mesh: Mesh, a: Vec2, b: Vec2, height: number, body: Body, side: number, far: boolean) {
  const width = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const dx = (b[0] - a[0]) / width,
    dy = (b[1] - a[1]) / width;
  const at = (u: number, z: number, out: number): Vec =>
    local([a[0] + dx * u + dy * out, a[1] + dy * u - dx * out], z);
  function panel(
    l: number,
    r: number,
    lo: number,
    hi: number,
    out: number,
    colour: Vec,
    finish: Finish = surface.matte,
    depth = 0
  ) {
    const p = at(l, lo, out),
      q = at(r, lo, out),
      s = at(r, hi, out),
      t = at(l, hi, out);
    mesh.quad(p, q, s, t, colour, finish);
    if (!depth || far) return;
    const inset = out - depth;
    const left = at(l, lo, inset),
      right = at(r, lo, inset),
      top = at(r, hi, inset),
      last = at(l, hi, inset);
    mesh.quad(left, p, t, last, colour, finish);
    mesh.quad(q, right, top, s, colour, finish);
    mesh.quad(t, s, top, last, colour, finish);
    mesh.quad(left, right, q, p, shade(colour, 0.82), finish);
  }
  const manor = body === 'manor',
    shop = !manor && side === 0;
  const glazed = body === 'confectionery' && shop && !far;
  const street = side === 0 || (manor && side === 1);
  panel(0, width, -1.2, height, 0, glazed ? sill : shop ? tile : plaster);
  if (side === 3 || (!manor && side === 1)) return;
  const belt = (z: number, h: number, out: number, tone: Vec) =>
    panel(0, width, z, z + h, out, tone, surface.matte, out);
  belt(height - 0.18, 0.18, 0.28, lime);
  if (!far) {
    belt(height - 0.45, 0.26, 0.075, shade(lime, 0.9));
    belt(height - 0.47, 0.052, 0.15, lime);
    belt(height - 0.26, 0.08, 0.19, lime);
    belt(height - 0.07, 0.09, 0.302, iron);
    if (manor) belt(3.84, 0.14, 0.125, lime);
  }

  const bays = shop ? 8 : Math.round((width - 0.5) / (street ? 2.95 : 3.84));
  const span = (width - 0.55) / bays;
  const openings = Array.from({ length: bays }, (_, i) => {
    const door = side === 0 && (shop ? i === 1 || i === 5 : i === bays - 1);
    const mid = 0.275 + (i + 0.5) * span;
    const half = door ? 0.73 : shop ? 1.18 : 0.645;
    return { mid, l: mid - half, r: mid + half, door };
  });

  function plinth(l: number, r: number) {
    panel(l, r, -0.9, 0.54, 0.085, base, surface.matte, 0.085);
    if (!far) panel(l, r, 0.54, 0.623, 0.101, sill, surface.matte, 0.101);
  }
  let edge = 0;
  for (const { l, r, door } of openings) {
    if (!door) continue;
    plinth(edge, l - 0.09);
    edge = r + 0.09;
  }
  plinth(edge, width);

  // One thin rectangular facing with staggered joints, without a guessed
  // firm tile or a transposed modern shop sign. Glass and frames stand proud of the facing.
  if (glazed) panel(0, width, 0.625, height - 0.45, 0.016, tile, surface.glaze);
  for (const { mid, l, r, door } of openings) {
    for (let storey = 0; storey < (manor ? 2 : 1); storey++) {
      const entrance = door && !storey;
      const lo = entrance ? 0.15 : storey ? 4.86 : shop ? 0.625 : 0.89;
      const hi = storey ? 6.99 : shop ? 3.61 : 3.16;
      const low = entrance ? 0.87 : lo;
      const frame = shop || entrance ? oak : shade(lime, 0.87);
      const tint = shade(glass, 0.91 + 0.07 * ((Math.round(mid) + storey) % 4));
      panel(l, r, lo, hi, 0.032, tint, surface.glass);
      if (far) continue;
      const bar = (x: number, y: number, z: number, h: number) =>
        panel(x, y, z, h, 0.074, frame, surface.wood, 0.042);
      bar(l, l + 0.095, lo, hi);
      bar(r - 0.095, r, lo, hi);
      bar(l + 0.095, r - 0.095, hi - 0.1, hi);
      const transom = hi - (shop ? 0.68 : 0.54);
      bar(l + 0.095, r - 0.095, transom, transom + 0.07);
      bar(mid - 0.035, mid + 0.035, low, transom);
      if (shop && !entrance) {
        for (const x of [mid - 0.56, mid, mid + 0.56]) bar(x - 0.021, x + 0.021, transom + 0.07, hi - 0.1);
      }
      if (entrance) {
        panel(l, r, lo, low, 0.078, oak, surface.wood);
        for (const x of [l + 0.105, mid + 0.06])
          panel(x, x + 0.56, lo + 0.1, low - 0.12, 0.089, shade(oak, 1.32), surface.wood);
        panel(mid - 0.022, mid + 0.022, lo, low, 0.087, shade(oak, 0.68), surface.wood);
        panel(mid - 0.095, mid - 0.071, 1.08, 1.31, 0.142, iron, surface.sheet, 0.05);
        panel(l - 0.08, r + 0.08, -0.21, lo, 0.29, sill, surface.matte, 0.29);
      } else {
        panel(l - 0.105, r + 0.105, lo - 0.085, lo, 0.17, sill, surface.matte, 0.15);
      }
      const surround = shop ? shade(oak, 1.29) : lime;
      panel(l - 0.093, l, lo, hi, 0.135, surround, surface.matte, 0.12);
      panel(r, r + 0.093, lo, hi, 0.135, surround, surface.matte, 0.12);
      panel(l - 0.095, r + 0.095, hi, hi + 0.105, 0.14, surround, surface.matte, 0.13);
      if (storey && street)
        panel(l - 0.15, r + 0.15, hi + 0.105, hi + 0.205, 0.208, lime, surface.matte, 0.206);
    }
  }
}

// A narrow, unmarked walking surface meets the three thresholds. The
// height sits just above this plot's common Y3D1 ground (−.10 to +.02 m).
// It is not a wall, an excavated pavement pattern or a change to the street.
function approach(mesh: Mesh, manor: boolean) {
  const start = manor ? split : 0,
    end = manor ? frontage : split;
  const at = (u: number, offset: number, height: number) => local(along(u, -offset), height);
  const surface: Vec = [0.715, 0.666, 0.576];
  mesh.quad(at(start, 2.25, 0.032), at(end, 2.25, 0.032), at(end, 0, 0.05), at(start, 0, 0.05), surface);
  mesh.quad(at(start, 2.25, -0.23), at(end, 2.25, -0.23), at(end, 2.25, 0.032), at(start, 2.25, 0.032), base);
  if (!manor)
    mesh.quad(at(start, 0, -0.23), at(start, 2.25, -0.23), at(start, 2.25, 0.032), at(start, 0, 0.05), base);
  if (manor) mesh.quad(at(end, 2.25, -0.23), at(end, 0, -0.23), at(end, 0, 0.05), at(end, 2.25, 0.032), base);
}

export function architecture(body: Body, far = false, streetside = true) {
  const mesh = new Mesh(),
    ring = perimeter(body);
  const manor = body === 'manor',
    height = manor ? 8.04 : 4.94;
  // The mansion owns the shared blind wall. Do not introduce a second
  // coincident surface or open a spurious alley between the two houses.
  for (let i = 0; i < 4; i++) {
    if (streetside && !manor && i === 1) continue;
    wall(mesh, ring[i], ring[(i + 1) % 4], height, body, i, far);
  }
  if (streetside) approach(mesh, manor);
  const [a, b, c, d] = ring.map((xy) => local(xy, height));
  const ridge = height + (manor ? 2.24 : 1.39);
  const l = local(along(manor ? split + 5.9 : 5.2, 6.17), ridge);
  const r = local(along(manor ? frontage - 4.1 : split - 5.2, 6.17), ridge);
  const metal = manor ? iron : shade(iron, 0.88);
  mesh.quad(a, b, r, l, metal, surface.sheet);
  mesh.triangle(b, c, r, metal, surface.sheet);
  mesh.quad(c, d, l, r, metal, surface.sheet);
  mesh.triangle(d, a, l, metal, surface.sheet);
  if (!far) {
    mesh.tube(l, r, 0.061, 0.061, metal, surface.sheet, 5);
    for (const [x, y] of [
      [a, l],
      [b, r],
      [c, r],
      [d, l],
    ])
      mesh.tube(x, y, 0.037, 0.037, metal, surface.sheet, 5);
  }
  return mesh.data;
}
