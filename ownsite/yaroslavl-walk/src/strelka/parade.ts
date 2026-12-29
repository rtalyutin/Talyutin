import type { Point } from './plan.ts';
import { belfry } from './alignment.ts';
import { project } from './structures.ts';
import size from './dimensions.json' with { type: 'json' };

// M030 and M032 share a vertex on D01. The absolute sign is off by some
// 33 m. Register the axis to the surveyed monument and the adjusted tower,
// without adding the curved length of the visitor route to the chord.
export const pillar: Point = [436.2, 0.5];
const axis = Math.atan2(pillar[1] - belfry[1], pillar[0] - belfry[0]) - Math.PI / 2;
const c = Math.cos(axis),
  s = Math.sin(axis);
export const gardenGate = project(belfry, axis)(0, size['T28.03']);
export const gardenAt = project(gardenGate, axis);
export const gardenAngle = axis;
export function gardenFrame(x: number, y: number): Point {
  const a = x - gardenGate[0],
    b = y - gardenGate[1];
  return [a * c + b * s, b * c - a * s];
}
export const gardenLength = size['T28.01'];
export const radius = size['T28.02'] * 0.5;
export const crossingStation = gardenFrame(...pillar)[1];
export const fountainStation = 74;
export const fountain = gardenAt(0, fountainStation);
export const gardenWidth = size['T28.05'];
export const crossWidth = size['T28.06'];

export function entranceArc(sign: number) {
  const cut = gardenWidth * 0.5 + 0.08;
  return Array.from({ length: 14 }, (_, i) => {
    const a = ((i / 13) * Math.PI) / 2;
    return gardenAt(sign * (cut + (radius - cut) * Math.sin(a)), 12.5 * (1 - Math.cos(a)));
  });
}
export function outerArc(sign: number) {
  return Array.from({ length: 17 }, (_, i) => {
    const a = (i / 16) * Math.PI * 0.5;
    return gardenAt(sign * radius * Math.cos(a), gardenLength - 19 * (1 - Math.sin(a)));
  });
}
export const boundary = [
  ...entranceArc(1),
  ...outerArc(1),
  ...outerArc(-1).toReversed().slice(1),
  ...entranceArc(-1).toReversed(),
];

// Axial walks fork before each obstruction. Endpoints of the crossing
// coincide with the two breaks in the outer rail.
export function avenues() {
  const p = gardenAt,
    h = crossingStation,
    f = fountainStation;
  const paths: Point[][] = [
    [p(0, -4), p(0, f - 7)],
    [p(0, f + 7), p(0, h - 11)],
    [p(0, h + 11), p(0, gardenLength - 2.6)],
  ];
  const crossing: Point[][] = [];
  for (const sign of [-1, 1]) {
    paths.push(
      [p(0, f - 7), p(sign * 3.58, f - 2.75), p(sign * 3.91, f), p(sign * 3.58, f + 2.75), p(0, f + 7)],
      [p(0, h - 11), p(sign * 5.45, h - 4.9), p(sign * 5.45, h + 4.9), p(0, h + 11)]
    );
    crossing.push([p(sign * 5.45, h), p(sign * (radius + 5.1), h)]);
  }
  return { paths, crossing };
}

export const gateToFork = [gardenGate, gardenAt(0, -4), gardenAt(15, -7), [549.7, -91.6] as Point];
export const flankRoads = [-1, 1].map((s) => [
  gardenAt(s * 32, -58),
  gardenAt(s * 31, -12),
  gardenAt(s * 32.1, 18),
  gardenAt(s * 32.1, 134),
  gardenAt(s * 32.1, 238),
  gardenAt(s * 31, 267),
]);
