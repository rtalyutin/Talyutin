import type { Support } from './alignment.ts';
import { type Point } from './plan.ts';
import { Mesh, shade, type Vec } from './geometry.ts';
import { type Placement, instance } from './furniture.ts';
import { add, along, length, side } from './outdoors.ts';
import { distance } from './field.ts';
import { hip } from './structures.ts';
import size from './dimensions.json' with { type: 'json' };
import lines from './lines.json' with { type: 'json' };

// O160 supports a low continuous mass beyond the river. These are colour
// and silhouette samples, never parcel geometries, pick IDs or obstacles.
export const contrast = size['T36.02'] / 100;
export const lightFraction = size['T36.03'] / 100;
const coast = lines['Z12-V1'].slice(2, -1).map(([x, y]): Point => [x, y]);
const island = lines['Z12-I2'].map(([x, y]): Point => [x, y]);
export type Band = { kind: 'canopy' | 'village'; placement: Placement };

export function distantBank(level: Support): Band[] {
  const band: Band[] = [];
  const place = (kind: Band['kind'], p: Point, yaw: number, scale: Vec, tint: number) => {
    const z = level(...p);
    if (z !== null && z > 0.25) band.push({ kind, placement: instance([...p, z], yaw, scale, tint) });
  };
  const extent = coast.reduce((s, p, i) => (i ? s + length(coast[i - 1], p) : 0), 0);
  const groups = [0.056, 0.171, 0.29, 0.348, 0.448, 0.605, 0.69, 0.851, 0.943];
  const breadth = (extent * lightFraction) / groups.length;
  let passed = 0;
  for (let i = 1; i < coast.length; i++) {
    const a = coast[i - 1],
      b = coast[i];
    const span = length(a, b),
      n = Math.ceil(span / 12.3);
    const yaw = Math.atan2(a[1] - b[1], a[0] - b[0]);
    const station = (t: number, d: number) => add(along(a, b, t), side(a, b, d));
    for (let k = 0; k < n; k++) {
      const t = (k + 0.5) / n;
      const arc = passed + span * t;
      const path = groups.some((g) => Math.abs(g * extent - arc) < breadth / 2 + 3.4);
      const h = 0.88 + 0.16 * Math.cos(0.034 * arc) + 0.118 * Math.sin(0.28 * arc);
      const l = 0.95 + 0.106 * Math.sin(0.135 * arc);
      place(
        'canopy',
        station(t, 38 + 11 * Math.cos(arc)),
        yaw + 0.251 * Math.sin(k * 1.03),
        [1.18, 1.115, 1.017 * h],
        l
      );
      if (!path)
        place(
          'canopy',
          station(t, 19 + 3.4 * Math.sin(arc)),
          yaw + 0.13 * Math.cos(k),
          [1, 0.893, 0.84 * h],
          l + 0.086
        );
    }
    for (const g of groups) {
      const offset = g * extent - passed;
      if (offset >= 0 && offset < span)
        place(
          'village',
          station(offset / span, 21.5),
          yaw + Math.PI * Number(Math.cos(g * 41) < 0),
          [breadth / 16, 1, 0.98 + 0.2 * Math.sin(g * 29.46)],
          0.98 + 0.042 * Math.cos(g * 31)
        );
    }
    passed += span;
  }
  // Draw only the part marked green on the island, not its bare northern bar.
  for (let j = 0; j < 21; j++)
    for (let i = 0; i < 8; i++) {
      const p: Point = [1406 + i * 15.25 + 3 * Math.sin(j), -927 + j * 17.84 + 3.95 * Math.cos(i)];
      if (distance(island, ...p, true) < 10) continue;
      const k = j * 8 + i;
      place(
        'canopy',
        p,
        0.5 * k,
        [1.15, 1.16, 0.52 + 0.179 * Math.sin(k * 1.03)],
        0.93 + 0.131 * Math.sin(k * 0.7)
      );
    }
  return band;
}

const leaves: Vec = [0.354, 0.454, 0.249];
function crown(m: Mesh, x: number, y: number, r: number, h: number, tone: Vec) {
  m.turn(
    x,
    y,
    [
      [-1.25, r * 0.406, shade(tone, 0.616)],
      [0.19 * h, r * 0.739, shade(tone, 0.738)],
      [0.52 * h, r, tone],
      [0.803 * h, r * 0.841, shade(tone, 1.081)],
      [0.962 * h, r * 0.433, shade(tone, 1.202)],
      [h, 0, shade(tone, 1.23)],
    ],
    7
  );
}
// The opposite bank can project to just a handful of pixels per grove.
// Keep the two outer crowns and the central summit against the sky.
export function distantCanopy() {
  const mesh = new Mesh();
  for (const [x, y, r, h] of [
    [-4.73, 0.516, 4.114, 7.63],
    [0.219, -2.576, 5.156, 10.82],
    [4.227, 0.909, 4.991, 8.851],
  ]) {
    mesh.turn(
      x,
      y,
      [
        [-1.25, 0, leaves],
        [0.49 * h, r * 1.25, shade(leaves, 0.83)],
        [h, 0, shade(leaves, 1.08)],
      ],
      5
    );
  }
  return mesh;
}
export function canopy() {
  const m = new Mesh();
  crown(m, -4.73, 0.516, 4.114, 7.63, leaves);
  crown(m, 0.219, -2.576, 5.156, 10.82, shade(leaves, 0.83));
  crown(m, 4.227, 0.909, 4.991, 8.851, shade(leaves, 1.077));
  crown(m, -1.34, 2.426, 3.717, 6.83, shade(leaves, 1.126));
  return m;
}

// The pale accents represent unresolved groups, not the footprint at Z12-05.
export function village() {
  const m = new Mesh();
  const tone: Vec = [0.904, 0.856, 0.744];
  m.box([-3.785, 0, 1.919], [8.43, 6.793, 8.445], tone);
  m.box([4.171, -1.063, 1.351], [7.658, 6.547, 7.012], shade(tone, 0.938));
  hip(m, [-3.785, 0, 6.135], 8.94, 7.27, 2.675, [0.362, 0.397, 0.318]);
  hip(m, [4.17, -1.063, 4.833], 7.997, 6.943, 2.661, [0.487, 0.341, 0.246]);
  crown(m, -0.48, 2.753, 1.91, 3.93, leaves);
  return m;
}
