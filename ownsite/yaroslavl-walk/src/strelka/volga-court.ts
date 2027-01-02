import type { Support } from './alignment.ts';
import { atBridge, bearing, bridgeCoordinates } from './crossing.ts';
import { surface, type Vec } from './geometry.ts';
import { Site, white } from './scenery.ts';
import { line, pad } from './sports-ground.ts';
import { paint, type Structure } from './structures.ts';

// PastVu 495354 and 1906313 show the hoops in 1964 and 1972. 1975 is
// the last display year chosen for them. The 1983 winter view (1392368)
// leaves the hollow open. Volga_tennis.jpg documents tennis in July 2010.
export const courtYear = 1964;
export function courtPhase(year: number) {
  if (year < courtYear) return;
  if (year <= 1975) return 'basketball';
  return year < 2010 ? 'grass' : 'tennis';
}

// OSM w44896204, fitted between the model's upper rim and descending
// roadway. Shorten the apron to leave the head of the slope undisturbed.
const u0 = -60.5,
  v0 = -10.5;
const centre = atBridge(u0, v0);
const grade = 11.25;

export function inCourt(x: number, y: number) {
  const [u, v] = bridgeCoordinates(x, y);
  return Math.abs(u - u0) <= 35.5 && Math.abs(v - v0) <= 14;
}

export function courtHeight(x: number, y: number, previous: number) {
  const [u, v] = bridgeCoordinates(x, y);
  // A 3.5 m atlas triangle spans up to 4.67 m along u and 3.16 m
  // across v. Include its far corner to keep turf below the playing lines.
  // Bevel the uphill corner. Its next mesh vertices also support the
  // road shoulder where the carriageway converges with the terrace.
  const t = Math.max(
    (Math.abs(u - u0) - 40) / 7,
    (Math.abs(v - v0) - 16.6) / 0.9,
    (v - 5 - (u + 95) * 0.25) / 1.2
  );
  if (t >= 1) return previous;
  if (t <= 0) return grade;
  return grade + (previous - grade) * t * t * (3 - 2 * t);
}

function basketball(site: Site) {
  const m = site.mesh;
  const steel: Vec = [0.435, 0.226, 0.172];
  const stroke = (a: Vec, b: Vec) => m.tube(a, b, 0.035, 0.035, steel, surface.iron, 5);
  pad(m, [0, 0, 34, 17.5, 1.4], 0.067, [0.645, 0.526, 0.393]);
  // The arched ladders carry wooden boards. The summer court markings
  // are estimated. Keep the 26 x 14 m layout free of a three-point line.
  line(m, [0, 0, 26, 14, 0.13], 0.096, 0, 0.075, white);
  line(m, [0, 0, 3.6, 3.6, 1.8], 0.096, 0, 0.075, white);
  m.box([0, 0, 0.093], [0.074, 13.86, 0.016], white);
  for (const s of [-1, 1]) {
    const arc = (i: number, side: number): Vec => {
      const t = (i * Math.PI) / 16;
      return [s * (11.885 + 3.535 * Math.cos(t)), side * 0.63, 3.45 * Math.sin(t)];
    };
    for (let i = 0; i < 8; i++) {
      for (const side of [-1, 1]) stroke(arc(i, side), arc(i + 1, side));
      stroke(arc(i, -1), arc(i, 1));
    }
    site.block(s * 15.32, 0, 0.48, 1.33);
    m.box([s * 11.84, 0, 3.6], [0.12, 1.8, 1.2], white, surface.wood);
    m.box([s * 11.7, 0, 3.12], [0.19, 0.18, 0.055], steel);
    const rim = (i: number): Vec => [
      s * (11.4 + 0.225 * Math.cos((i * Math.PI) / 6)),
      0.225 * Math.sin((i * Math.PI) / 6),
      3.12,
    ];
    for (let i = 0; i < 12; i++) stroke(rim(i), rim(i + 1));
  }
}

function tennis(site: Site) {
  const m = site.mesh;
  const green: Vec = [0.219, 0.371, 0.288];
  const fence: Vec = [0.149, 0.255, 0.207];
  // Four courts across the ravine, green interiors and red surrounds.
  m.box([0, 0, -0.035], [70.6, 26.6, 0.24], [0.555, 0.302, 0.228]);
  for (const x of [-26.25, -8.75, 8.75, 26.25]) {
    pad(m, [x, 0, 10.97, 23.77, 0.12], 0.111, green);
    line(m, [x, 0, 10.97, 23.77, 0.12], 0.144, 0, 0.088, white);
    for (const side of [-1, 1]) {
      m.box([x + side * 4.115, 0, 0.14], [0.082, 23.6, 0.015], white);
      m.box([x, side * 6.4, 0.14], [8.14, 0.082, 0.015], white);
      m.box([x + side * 6.4, 0, 0.63], [0.1, 0.1, 1.18], paint.iron);
    }
    m.box([x, 0, 0.14], [0.08, 12.72, 0.015], white);
    m.box([x, 0, 0.585], [12.79, 0.048, 0.91], fence);
    m.box([x, 0, 1.072], [12.8, 0.075, 0.075], white);
    site.block(x, 0, 12.9, 0.15);
  }

  for (const x of [-35, -17.5, 0, 17.5, 35]) {
    // Leave a walk-through at each end of the dividing screens.
    const half = Math.abs(x) === 35 ? 13 : 11.35;
    for (let i = -4; i <= 4; i++) m.box([x, (half * i) / 4, 1.43], [0.084, 0.084, 2.85], fence);
    for (const z of [0.2, 1.65, 2.79]) m.box([x, 0, z], [0.071, 2 * half, 0.067], fence);
    site.block(x, 0, 0.1, 2 * half);
  }
  for (const s of [-1, 1]) {
    const y = s * 13;
    for (const side of [-1, 1]) {
      // Gate faces the road; the opposite side has a solid windscreen.
      const width = s > 0 ? 33.25 : 35;
      const x = side * (35 - width / 2);
      const count = s < 0 && side < 0 ? 9 : 10;
      for (let i = 1; i <= count; i++)
        m.box([side * (35 - (width * i) / 10), y, 1.43], [0.091, 0.09, 2.85], fence);
      m.box([x, y, 1.12], [width, 0.059, 1.96], fence);
      m.box([x, y, 2.79], [width, 0.07, 0.067], fence);
      site.block(x, y, width, 0.1);
    }
  }
}

export function volgaCourt(year: number, level: Support): Structure[] {
  const phase = courtPhase(year);
  if (!phase || phase === 'grass') return [];
  const site = new Site(centre, bearing, level);
  if (phase === 'basketball') basketball(site);
  else tennis(site);
  return [{ ...site.finish(), key: 'volga-court', source: centre, triangles: site.mesh.count / 3 }];
}
