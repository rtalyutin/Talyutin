import type { Point } from './plan.ts';
import { gardenAt, gardenFrame, gardenAngle } from './parade.ts';
import { bridgeCoordinates } from './crossing.ts';
import { project } from './structures.ts';

// Display boundaries on the atlas calendar. 1950 is the beginning of the
// dating interval of PastVu 1404002, not a claim about the inaugural match.
// The previous grade is the valley with outbuildings in Ogonyok 38 (1924).
export function fieldAt(year: number) {
  if (year < 1778) return 'natural';
  if (year < 1950) return 'hollow';
  if (year < 1990) return 'cinder';
  // 1993 and 2024 are photo dates. The exact resurfacing year is unknown.
  if (year < 2010) return 'tennis';
  if (year < 2025) return 'stadium';
  return year === 2025 ? 'works' : 'park';
}
export type Field = ReturnType<typeof fieldAt>;

// Long axis and envelope constrained by OSM w44896186 and w392259114.
// Heights are an interpretation of the visible banks and terrace steps.
// Both stadium generations use the same level apron and outer slopes.
export const stadiumCentre = gardenAt(-117, -45);
export const stadiumAngle = gardenAngle + 0.033;
export const stadiumAt = project(stadiumCentre, stadiumAngle);
export const fieldGrade = 11.72;
export function stadiumFrame(x: number, y: number): Point {
  const east = x - stadiumCentre[0],
    north = y - stadiumCentre[1];
  const c = Math.cos(stadiumAngle),
    s = Math.sin(stadiumAngle);
  return [east * c + north * s, north * c - east * s];
}
function smooth(a: number, b: number, value: number) {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
}
function blend(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
export function apronDistance(u: number, v: number) {
  const a = Math.abs(u) - 46.5;
  const b = Math.abs(v) - 10.5;
  return Math.hypot(Math.max(0, a), Math.max(0, b)) + Math.min(Math.max(a, b), 0) - 11.5;
}

// Retain the upper street at the southern end of the garden. A connected
// ditch across the square would cut through the backfill at the Frolov bridge.
function west(field: Field, x: number, y: number, previous: number) {
  const [u, v] = stadiumFrame(x, y);
  if (u < -104 || u > 84 || Math.abs(v) > 55) return previous;
  if (field !== 'hollow') {
    const d = apronDistance(u, v);
    const slope = smooth(3.9, v > 0 ? 17.5 : 21.3, d);
    return blend(fieldGrade, previous, slope);
  }
  const along = smooth(-103, -62, u) * smooth(82, 39, u);
  const channel = v - 0.1 * u - 2.3 * Math.sin(u * 0.053);
  const edge = channel < 0 ? 37 : 34;
  const width = edge - 5 * Math.sin(u * 0.083) - 7 * smooth(32, 73, u);
  const bottom = 10.52 + u * 0.016 + 0.19 * Math.cos(u * 0.082);
  const natural = smooth(6.7, width, Math.abs(channel));
  return blend(previous, Math.min(previous, bottom), along * (1 - natural));
}

// The steep side faces continue inland from the Volga arch. Keep the
// surveyed R06 road and abutments as the final constraint in the 1911 mesh.
function east(x: number, y: number, previous: number) {
  const [u, v] = bridgeCoordinates(x, y);
  if (u < -155 || u > -10 || Math.abs(v) > 42) return previous;
  const along = smooth(-154, -97, u) * smooth(-10, -31, u);
  const axis = -3.1 + 2.3 * Math.sin((u + 33) * 0.064);
  const side = v - axis;
  const slope = smooth(6.2, side > 0 ? 28 : 30, Math.abs(side));
  const bottom = 10.65 - (u + 39) * 0.028;
  return blend(previous, Math.min(previous, bottom), along * (1 - slope));
}

export const valleyBounds = { west: 319, east: 705, south: -323, north: 49 } as const;

export function valleyHeight(field: Field, x: number, y: number, previous: number) {
  if (
    field === 'natural' ||
    x < valleyBounds.west ||
    x > valleyBounds.east ||
    y < valleyBounds.south ||
    y > valleyBounds.north
  )
    return previous;
  if (x < 548) return west(field, x, y, previous);
  return east(x, y, previous);
}

export function bareHollow(x: number, y: number) {
  if (x < 313 || x > 710 || y < -329 || y > 55) return false;
  const [u, v] = stadiumFrame(x, y);
  if (u > -74 && u < 64 && Math.abs(v - u * 0.1) < 14.5) return true;
  const [a, b] = bridgeCoordinates(x, y);
  if (a > -125 && a < -12 && Math.abs(b + 3) < 14) return true;
  const [s, t] = gardenFrame(x, y);
  return s > -20 && s < 27 && t < -4 && t > -158;
}
