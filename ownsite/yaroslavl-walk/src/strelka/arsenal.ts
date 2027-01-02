import type { Point } from './plan.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { hip, paint, rectangle, type Structure } from './structures.ts';
import { arsenal, atBridge, bearing, crossing, span, soffit, serviceLanding } from './crossing.ts';
import size from './dimensions.json' with { type: 'json' };

const stone: Vec = [0.725, 0.646, 0.516],
  mortar: Vec = [0.647, 0.565, 0.454],
  ashlar: Vec = [0.847, 0.783, 0.672];
const brick: Vec = [0.673, 0.417, 0.294];
const roof: Vec = [0.275, 0.326, 0.298];

function barrel(m: Mesh) {
  const { edge, top, opening } = span;
  const count = 36;
  function curve(side: number, i: number, radial = 0, overhang = 0): Vec {
    const angle = Math.PI * (i / count - 0.5);
    const v = Math.sin(angle) * opening;
    return [
      side * (edge + overhang),
      v + radial * Math.sin(angle),
      soffit(side * edge, v) - top + radial * Math.cos(angle),
    ];
  }
  const cap = (p: Vec): Vec => [p[0], p[1], -0.36];
  for (let i = 1; i <= count; i++) {
    const tone = shade(stone, 0.876 + 0.09 * Math.sin(i * 37));
    m.quad(curve(1, i - 1), curve(-1, i - 1), curve(-1, i), curve(1, i), tone);
    for (const side of [-1, 1]) {
      const a = curve(side, i - 1),
        b = curve(side, i);
      m.quad(a, b, cap(b), cap(a), mortar);
      const lower = curve(side, i - 1, 0, 0.126),
        upper = curve(side, i, 0, 0.126);
      const stone1 = curve(side, i - 1, 0.57, 0.126),
        stone2 = curve(side, i, 0.57, 0.126);
      m.quad(lower, upper, stone2, stone1, shade(ashlar, 0.92 + 0.076 * Math.sin(i * 3.47)));
      m.quad(a, b, upper, lower, stone);
      m.quad(stone1, stone2, curve(side, i, 0.57), curve(side, i - 1, 0.57), mortar);
    }
  }
}

function balustrade(m: Mesh, side: number, entry: boolean) {
  const { edge, clear, start, end } = span;
  const width = edge - clear;
  const x = side * (edge + clear) * 0.5;
  const length = end - start;
  const { v, half } = serviceLanding;
  const opening = entry && side === 1;
  const runs = opening
    ? [
        [start, v - half],
        [v + half, end],
      ]
    : [[start, end]];
  for (const [a, b] of runs) {
    const mid = (a + b) / 2;
    m.box([x, mid, 0.096], [width * 0.939, b - a, 0.204], stone);
    for (const z of [0.323, 0.931, 1.05]) m.box([x, mid, z], [0.086, b - a, 0.072], paint.iron, surface.iron);
  }
  if (opening)
    for (const edge of [v - half, v + half])
      m.box([x, edge, 0.57], [0.125, 0.12, 1.14], paint.iron, surface.iron);
  for (let i = 0; i <= 16; i++) {
    const y = start + 0.29 + ((length - 0.58) * i) / 16;
    if (i % 4 === 0) {
      m.box([x, y, 0.552], [width * 0.89, 0.48, 1.113], ashlar);
      m.box([x, y, 1.13], [width, 0.569, 0.105], stone);
      m.box([x, y, 1.204], [width * 0.8, 0.486, 0.072], ashlar);
    } else m.box([x, y, 0.656], [0.121, 0.121, 0.986], paint.iron, surface.iron);
    if (i === 16) continue;
    for (let j = 1; j <= 10; j++) {
      const v = y + (j * (length - 0.58)) / 176;
      if (opening && Math.abs(v - serviceLanding.v) < half) continue;
      m.box([x, v, 0.619], [0.039, 0.039, 0.693], paint.iron, surface.iron);
    }
  }
}

export function stoneBridge(entry = false): Structure {
  const m = new Mesh();
  const { edge, start, end, opening } = span;
  m.box([0, (start + end) / 2, -0.216], [2 * edge, end - start, 0.44], stone);
  m.box([0, (start + end) / 2, -0.497], [2 * edge + 0.332, end - start, 0.176], ashlar);
  for (const side of [-1, 1]) {
    const back = side > 0 ? end : start;
    const length = Math.abs(back) - opening;
    const v = (back + side * opening) / 2;
    m.box([0, v, -6.2], [2 * edge, length, 11.413], mortar);
    for (const u of [-1, 1]) {
      const x = u * (edge + 0.084);
      m.box([x, v, -1.03], [0.265, length, 0.39], stone);
      m.box([x, v, -0.745], [0.36, length, 0.213], ashlar);
      // Alternating dressed courses. The underside runs down into the
      // embankment rather than hovering above a nominal fixed ground level.
      for (let j = 0; j < 20; j++) {
        const z = -1.426 - j * 0.449;
        m.box(
          [u * (edge + 0.016), v, z],
          [0.14, length - 0.025, 0.435],
          shade(stone, 0.94 + 0.051 * Math.sin(j * 23 + side))
        );
      }
      m.box([x, side * (opening + 0.276), -8.67], [0.29, 0.552, 4.09], ashlar);
      m.box([x, side * (opening + 0.483), -6.64], [0.46, 0.96, 0.287], stone);
    }
    balustrade(m, side, entry);
  }
  barrel(m);
  return {
    key: 'volga-stone',
    source: [663.8, 19.1],
    triangles: 2512,
    centre: crossing,
    angle: bearing,
    floor: span.top,
    walls: [],
    data: m.data,
  };
}

function guard(m: Mesh, x: number, z: number) {
  const h = size['T25.05'];
  for (const s of [-1, 1]) {
    m.box([x + s * 0.437, 0.0, z + h * 0.404], [0.095, 0.978, h * 0.81], paint.chalk, surface.wood);
    for (let i = 0; i < 5; i++) {
      const dz = z + 0.157 + i * 0.326;
      m.tube(
        [x + s * 0.49, -0.466, dz + 0.107],
        [x + s * 0.49, 0.466, dz - 0.11],
        0.069,
        0.069,
        paint.iron,
        surface.wood,
        5
      );
    }
    m.triangle(
      [x - 0.497, s * 0.49, z + h * 0.804],
      [x + 0.497, s * 0.49, z + h * 0.804],
      [x, s * 0.49, z + h - 0.042],
      paint.chalk,
      surface.wood
    );
    m.quad(
      [x, -0.584, z + h],
      [x, 0.584, z + h],
      [x + s * 0.595, 0.584, z + h * 0.799],
      [x + s * 0.595, -0.584, z + h * 0.799],
      roof,
      surface.iron
    );
  }
  m.box([x, 0.466, z + h * 0.405], [0.911, 0.07, h * 0.805], paint.wood, surface.wood);
  m.box([x, 0.418, z + 0.733], [0.671, 0.05, 1.388], shade(paint.wood, 0.32), surface.wood);
}
function serviceBridge(m: Mesh, back: number, withGuard: boolean) {
  const d = serviceLanding.length,
    w = serviceLanding.half * 2;
  const z = span.top - arsenal.base;
  const mid = -back - d / 2;
  m.box([mid, 0, z - 0.179], [d + 0.061, w, 0.356], shade(paint.wood, 0.82), surface.wood);
  for (const s of [-1, 1]) {
    m.box([mid, s * w * 0.478, z + 0.795], [d, 0.069, 0.11], paint.iron, surface.iron);
    m.tube(
      [-back, -s * w * 0.358, z - 3.61],
      [-back - d * 0.79, -s * w * 0.358, z - 0.19],
      0.127,
      0.127,
      paint.wood,
      surface.wood
    );
    for (let j = 0; j < 7; j++)
      m.box([-back - (j * d) / 6, s * w * 0.478, z + 0.39], [0.071, 0.071, 0.891], paint.iron, surface.iron);
  }
  if (withGuard) guard(m, mid - 0.725, z);
}

// The river elevation changed, but the entrance still meets the measured
// landing at the same height as the upper embankment.
export function towerWalkway() {
  const mesh = new Mesh();
  serviceBridge(mesh, arsenal.width / 2, false);
  return mesh.data;
}

function blockedGate(m: Mesh, u: number, y: number) {
  const r = 1.77,
    z = span.top - arsenal.base + 2.69;
  m.box([u, 0, z - 1.355], [0.22, 2 * r, 2.77], brick);
  for (let i = 1; i <= 20; i++) {
    const at = (n: number, width: number, x: number): Vec => [
      x,
      Math.cos((n * Math.PI) / 20) * width,
      z + Math.sin((n * Math.PI) / 20) * width,
    ];
    m.triangle([u + 0.121, 0, z], at(i, r, u + 0.121), at(i - 1, r, u + 0.121), brick);
    m.quad(
      at(i - 1, r, u + 0.21),
      at(i, r, u + 0.21),
      at(i, r + 0.383, u + 0.21),
      at(i - 1, r + 0.383, u + 0.21),
      shade(ashlar, i % 2 ? 0.92 : 1)
    );
  }
  for (const s of [-1, 1]) m.box([u, s * (r + 0.196), z - 1.406], [0.419, 0.387, 2.842], ashlar);
  for (let i = 1; i < 23; i++) {
    const lift = i * 0.186 - 2.706;
    const half = lift <= 0 ? r : Math.sqrt(Math.max(0, r * r - lift * lift));
    if (half > 0) m.box([u + 0.136, 0, z + lift], [0.033, half * 2, 0.011], mortar);
  }
  m.box([-u, 0, z - 1.27], [0.319, 1.639, 2.656], shade(paint.wood, 0.58), surface.wood);
  for (const h of [z - 0.37, z - 2.13])
    m.box([-u - 0.177, 0, h], [0.09, 1.64, 0.073], paint.iron, surface.iron);
  for (const s of [-1, 1]) m.box([-u - 0.08, s * 0.899, z - 1.27], [0.31, 0.182, 2.793], stone);
  m.box([-u, 0, z + 0.147], [0.531, 2.239, 0.21], ashlar);
  // Lower embrasures face the slope. The bridge side is blind below its sill.
  for (const v of [-1, 1])
    for (const x of [-0.57, 0, 0.57]) {
      m.box([x * u, v * y, 2.76], [0.71, 0.196, 1.014], mortar);
      m.box([x * u, v * (y + 0.107), 2.556], [0.353, 0.04, 0.647], paint.iron);
    }
}

export function powderTower(withGuard = false, withLink = true): Structure {
  const { width: w, depth: d, u, v } = arsenal;
  const centre: Point = atBridge(u, v);
  const m = new Mesh();
  const r = (Math.min(w, d) + 0.84) * 0.5;
  const rise = r * Math.tan((size['T25.03'] * Math.PI) / 180);
  const top = size['T25.04'] - rise;
  const x = w * 0.5,
    y = d * 0.5;
  // The R06 cut reaches five metres below the plinth near the river.
  // Extend the buried masonry instead of lifting the carriageway.
  const footing = 6;
  m.box([0, 0, (top - footing) / 2], [w, d, top + footing], shade(ashlar, 0.938));
  m.box([0, 0, -0.094], [w + 0.491, d + 0.491, 2.29], stone);
  for (const [z, h, t] of [
    [1.168, 0.171, 0.419],
    [5.42, 0.211, 0.292],
    [10.509, 0.238, 0.282],
    [top - 0.52, 0.425, 0.416],
    [top - 0.178, 0.289, 0.714],
  ]) {
    m.box([0, 0, z], [w + t, d + t, h], z > 4 ? ashlar : stone);
  }
  for (const s of [-1, 1]) {
    for (const t of [-1, 1]) {
      m.box([s * (x - 0.461), t * (y - 0.461), top * 0.48], [1.227, 1.227, top * 0.96], stone);
      for (const z of [1.328, 5.48, 10.5, top - 0.691])
        m.box([s * (x - 0.461), t * (y - 0.461), z], [1.391, 1.391, 0.304], ashlar);
    }
    for (const z of [7.705, 12.676])
      for (const k of [-1, 0, 1]) {
        const vertical = z > 11 ? 1.179 : 1.689;
        for (const wall of [0, 1]) {
          if (!wall && k === 0 && z < 10) continue;
          const face = s * (wall ? y : x);
          const recess = (e: number, a: number, b: number, h: number, tone: Vec) => {
            const at: Vec = wall ? [k * 4.06, face + s * e, z + h] : [face + s * e, k * 4.06, z + h];
            m.box(at, wall ? [b, a, vertical] : [a, b, vertical], tone);
          };
          recess(0.016, 0.16, 1.19, 0, mortar);
          recess(0.102, 0.039, 0.897, 0, shade(paint.panes, 0.716));
          for (const off of [-0.272, 0, 0.272])
            m.box(
              wall ? [k * 4.06 + off, face + s * 0.142, z] : [face + s * 0.142, k * 4.06 + off, z],
              [0.045, 0.045, vertical + 0.023],
              paint.iron,
              surface.iron
            );
          m.box(
            wall ? [k * 4.06, face, z - vertical * 0.5] : [face, k * 4.06, z - vertical * 0.5],
            wall ? [1.38, 0.331, 0.15] : [0.331, 1.38, 0.15],
            ashlar
          );
        }
      }
  }
  blockedGate(m, x, y);
  if (withLink) serviceBridge(m, x, withGuard);
  hip(m, [0, 0, top], w + 0.84, d + 0.84, rise, roof);
  return {
    key: 'volga',
    source: [698, 2.8],
    triangles: 2716,
    centre,
    angle: bearing,
    floor: arsenal.base,
    walls: [rectangle(centre, bearing, w + 0.52, d + 0.52)],
    data: m.data,
  };
}
