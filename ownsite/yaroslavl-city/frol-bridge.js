import { Mesh, shade, surface } from '../yaroslavl-walk/src/strelka/geometry.ts';
import { paint, rectangle } from '../yaroslavl-walk/src/strelka/structures.ts';
import { atFrol, frolAngle, frolAt, frolFloor, secondOffset } from './frol-calendar.js';

// A reconstructed profile, in metres relative to the carriageway. The plans
// locate the crossing but do not give sections or a construction drawing.
export const halfSpan = 30;
const arches = [
  { centre: -16.5, half: 5.1, rise: 2.12 },
  { centre: 0, half: 7.35, rise: 2.45 },
  { centre: 16.5, half: 5.1, rise: 2.12 },
];
const spring = -3.52;
const piles = [8.4, 16.5, 23.8];
const mainEdge = 4.8,
  smallEdge = 3.2;
const timber = shade(paint.wood, 0.79);
const joint = shade(paint.wood, 0.54);
const floorboard = [0.656, 0.501, 0.341];
const brick = [0.648, 0.45, 0.314];
const ashlar = [0.832, 0.754, 0.618];
const courses = 24;

// Lift only the last few boards over the co-planar landings. At most
// three centimetres including the wearing course and its dark backing.
const wearingCourse = (t) => (Math.abs(t) > 24 ? 0.029 : 0);

// Use the actual chords of the barrel vault in the collision test too.
function archProfile({ centre, half, rise }, i) {
  const phi = (Math.PI * i) / courses;
  return [centre - half * Math.cos(phi), spring + rise * Math.sin(phi)];
}

function masonry(mesh) {
  const edge = mainEdge;
  const eaves = -0.3;
  let previous = -halfSpan;
  function pier(end) {
    const centre = (previous + end) / 2;
    const bottom = -10.6;
    mesh.box([centre, 0, (bottom + eaves) / 2], [end - previous, 2 * edge, eaves - bottom], paint.stone);
    mesh.box([centre, 0, spring - 0.18], [end - previous + 0.12, 2 * edge + 0.26, 0.36], ashlar);
    mesh.box([centre, 0, -7.42], [end - previous + 0.22, 2 * edge + 0.41, 1.26], shade(paint.stone, 0.72));
  }
  for (const arch of arches) {
    pier(arch.centre - arch.half);
    previous = arch.centre + arch.half;
    for (let i = 0; i < courses; i++) {
      const [x, z] = archProfile(arch, i),
        [u, h] = archProfile(arch, i + 1);
      const tone = shade(brick, 0.75 + 0.07 * Math.cos(4.2 * i));
      mesh.quad([x, -edge, z], [x, edge, z], [u, edge, h], [u, -edge, h], tone);
      for (const sign of [-1, 1]) {
        const v = sign * edge;
        const face = (a, b, c, d, colour) =>
          sign < 0 ? mesh.quad(a, b, c, d, colour) : mesh.quad(d, c, b, a, colour);
        // Keep the decorative voussoirs coplanar with the spandrel. There
        // is only one exposed surface, even at grazing incidence.
        const band = (j) => {
          const [a, b] = archProfile(arch, j);
          return [a, b + 0.48 + 0.06 * Math.sin((Math.PI * j) / courses)];
        };
        const [a, b] = band(i),
          [c, d] = band(i + 1);
        const stone = shade(ashlar, 1.02 + 0.061 * Math.cos(3.75 * i));
        face([x, v, z], [u, v, h], [c, v, d], [a, v, b], stone);
        face([a, v, b], [c, v, d], [c, v, eaves], [a, v, eaves], paint.stone);
      }
    }
  }
  pier(halfSpan);
  mesh.box([0, 0, -0.164], [halfSpan * 2, edge * 2 + 0.16, 0.272], shade(paint.stone, 0.66));
  // Stagger the warm, worn setts. Gaps reveal a continuous bed of mortar.
  const row = 0.56,
    pitch = 0.6;
  for (let j = -7; j <= 7; j++) {
    const y = row * j;
    for (let i = 0; i <= 100; i++) {
      const start = pitch * (i - (Math.abs(j) % 2) * 0.5) - halfSpan;
      const a = Math.max(start, -halfSpan),
        b = Math.min(start + pitch - 0.022, halfSpan);
      if (b <= a) continue;
      const hue = 0.943 + 0.077 * Math.cos(j * 11.4 + i * 43.2) - (Math.abs(j) === 2 ? 0.074 : 0);
      const colour = shade([0.703, 0.593, 0.455], hue);
      const z = wearingCourse(a),
        h = wearingCourse(b);
      mesh.quad([a, y - 0.27, z], [b, y - 0.27, h], [b, y + 0.27, h], [a, y + 0.27, z], colour);
    }
  }
  for (const sign of [-1, 1]) {
    const v = sign * (edge - 0.32);
    mesh.box([0, v, 0.45], [2 * halfSpan, 0.64, 1.01], ashlar);
    mesh.box([0, v, 0.1], [2 * halfSpan, 0.83, 0.23], paint.stone);
    mesh.box([0, v, 1.01], [2 * halfSpan, 0.76, 0.16], paint.plaster);
    for (const t of [-29.5, -24, -9, 9, 24, 29.5]) {
      mesh.box([t, v, 0.39], [0.83, 0.87, 1.6], paint.stone);
      mesh.box([t, v, 1.19], [0.95, 0.97, 0.145], paint.plaster);
    }
  }
}

function wood(mesh, edge, gate) {
  const finish = surface.wood;
  const count = edge === mainEdge ? 7 : 5;
  for (let j = 0; j < count; j++) {
    const y = (edge - 0.36) * ((2 * j) / (count - 1) - 1);
    mesh.box([0, y, -0.41], [2 * halfSpan, 0.38, 0.53], timber, finish);
    for (const sign of [-1, 1]) {
      for (const t of piles) {
        const x = sign * t;
        mesh.box([x, y, -5.58], [0.45, 0.45, 9.12], timber, finish);
        if (t === 23.8) continue;
        for (const dir of [-1, 1])
          mesh.tube([x, y, -3.15], [x + dir * 1.94, y, -0.57], 0.19, 0.19, paint.wood, finish, 4);
      }
    }
  }
  for (const sign of [-1, 1]) {
    for (const t of piles) {
      const x = sign * t;
      mesh.box([x, 0, -0.854], [0.65, 2 * edge + 0.2, 0.394], paint.wood, finish);
      if (t === 23.8) continue;
      for (const dir of [-1, 1]) {
        mesh.tube(
          [x + dir * 0.28, dir * (0.39 - edge), -5.74],
          [x + dir * 0.28, dir * (edge - 0.39), -1.07],
          0.194,
          0.194,
          timber,
          finish,
          4
        );
      }
    }
  }
  mesh.box([0, 0, -0.113], [2 * halfSpan, 2 * edge, 0.176], joint, finish);
  const boards = 160;
  for (let i = 0; i < boards; i++) {
    const start = ((2 * i) / boards - 1) * halfSpan;
    const end = start + (2 * halfSpan) / boards - 0.017;
    const shadeBoard = shade(floorboard, 1 + 0.1 * Math.cos(i * 2.7));
    const z = wearingCourse(start),
      h = wearingCourse(end);
    mesh.quad([start, -edge, z], [end, -edge, h], [end, edge, h], [start, edge, z], shadeBoard, finish);
  }
  const end = gate ? 24.48 : halfSpan;
  for (const sign of [-1, 1]) {
    const y = sign * (edge - 0.24);
    const mid = (end - halfSpan) / 2;
    mesh.box([mid, y, 0.093], [end + halfSpan, 0.375, 0.27], timber, finish);
    for (const z of [0.48, 1.04]) mesh.box([mid, y, z], [end + halfSpan, 0.167, 0.16], paint.wood, finish);
    const bays = gate ? 18 : 20;
    for (let i = 0; i <= bays; i++) {
      const x = -halfSpan + 0.15 + ((halfSpan + end - 0.3) * i) / bays;
      mesh.box([x, y, 0.54], [0.23, 0.235, 1.29], timber, finish);
      if (i % 2 === 0) mesh.box([x, y, 1.196], [0.22, 0.222, 0.046], floorboard, finish);
    }
  }
}

function structure(key, mesh, offset = 0, walls = []) {
  const centre = atFrol(0, offset);
  return {
    key,
    centre,
    source: centre,
    triangles: mesh.count / 3,
    angle: frolAngle,
    floor: frolFloor,
    walls,
    data: mesh.data,
  };
}

export function frolBridge(key, year) {
  const mesh = new Mesh();
  const second = key === 'frol-second';
  if (key === 'frol-stone') masonry(mesh);
  else wood(mesh, second ? smallEdge : mainEdge, frolAt(year).gate);
  const edge = second ? smallEdge : mainEdge;
  for (const sign of [-1, 1])
    mesh.box(
      [sign * 27.5, 0, -0.024],
      [5, 2 * edge, 0.07],
      key === 'frol-stone' ? shade(paint.stone, 0.66) : joint
    );
  return structure(key, mesh, second ? secondOffset : 0);
}

// Railings mark the lip of the works. By 1831 the wet excavation has
// drained and most of the dismantled stone has been carted away.
export function frolWorks(year, level) {
  const phase = frolAt(year);
  if (!phase.works) return [];
  const mesh = new Mesh(),
    walls = [];
  const height = (t, r) => level(...atFrol(t, r)) - frolFloor;
  for (const sign of [-1, 1]) {
    const t = sign * halfSpan;
    const limit = phase.wet ? 15 : 24;
    let last;
    for (let r = -limit; r <= limit; r += 3) {
      const z = height(t, r);
      mesh.box([t, r, z + 0.42], [0.2, 0.2, 1.44], timber, surface.wood);
      if (last !== undefined)
        for (const h of [0.44, 1])
          mesh.tube([t, r - 3, last + h], [t, r, z + h], 0.109, 0.109, paint.wood, surface.wood, 4);
      last = z;
    }
    walls.push(rectangle(atFrol(t), frolAngle, 0.21, limit * 2 + 0.24));
    for (let k = 0; k < (phase.wet ? 3 : 1); k++) {
      const x = t + sign * 2.9,
        y = sign * (3.3 + k * 3.25);
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 3; i++) {
          const a = x + i * 0.72,
            b = y + j * 0.57;
          const z = height(a, b);
          const top = 0.35 + 0.13 * Math.cos(j + 3 * i);
          mesh.box(
            [a, b, z + (top - 0.34) / 2],
            [0.69, 0.54, top + 0.34],
            shade(ashlar, 0.93 + 0.075 * Math.cos(j - i))
          );
          if (j > 0 && j < 3 && i !== 1) mesh.box([a, b, z + top + 0.16], [0.6, 0.5, 0.32], paint.stone);
        }
      walls.push(rectangle(atFrol(x + 0.72, y + 0.855), frolAngle, 2.13, 2.25));
    }
  }
  return [structure('frol-works', mesh, 0, walls)];
}

function ceiling(t, radius, stone) {
  if (!stone) {
    if (piles.some((x) => Math.abs(x - Math.abs(t)) < 0.525 + radius)) return -Infinity;
    // The knees below the stringers narrow the opening near each bent.
    const d = Math.min(...piles.map((x) => Math.abs(x - Math.abs(t)))) - radius;
    return frolFloor + Math.min(-0.7, -3.51 + 1.33 * d);
  }
  for (const arch of arches) {
    const edge = Math.abs(t - arch.centre) + radius + 0.11;
    if (edge >= arch.half) continue;
    const i = Math.floor((Math.acos(-edge / arch.half) * courses) / Math.PI);
    const [x, z] = archProfile(arch, i),
      [u, h] = archProfile(arch, i + 1);
    return frolFloor + z + ((h - z) * (arch.centre + edge - x)) / (u - x);
  }
  return -Infinity;
}

// Enter only from a landing, never by walking across the shadow of a
// parapet. 'highest' is reserved for an initial click from the air.
export function crossingLevel(phase, t, r, height, radius, body, from) {
  const secondary = phase.second && r > secondOffset / 2;
  const v = Math.abs(secondary ? r - secondOffset : r);
  const edge = secondary ? smallEdge : mainEdge;
  const inset = halfSpan - Math.abs(t);
  if (!phase.bridge || inset < -radius || v >= edge + 0.19 + radius) return 'ground';
  const stone = phase.bridge === 'frol-stone' && !secondary;
  const lane = v + radius <= edge - (stone ? 0.83 : 0.45);
  if (inset < 0) return lane ? 'ground' : 'wall';
  if (lane && (from !== 'ground' || (inset <= 0.46 && Math.abs(height - frolFloor) <= 0.1))) return 'frol';
  if (from === 'frol') return 'wall';
  return height + body + 0.06 <= ceiling(t, radius, stone) ? 'ground' : 'wall';
}
