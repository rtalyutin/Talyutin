import { stoneBridge } from './arsenal.ts';
import { bearing, crossing, span } from './crossing.ts';
import { Mesh, shade, stride, surface, type Vec } from './geometry.ts';
import { paint, type Structure } from './structures.ts';

// Atlas year boundaries. The two lamp changes are representative dates.
const phases = [1820, 1823, 1829, 1831, 1832, 1852, 1857, 1944, 1961, 2010];
export function volgaBridgePhase(year: number) {
  return phases.findLast((start) => year >= start);
}

// D. Chekmasov, GAYaO, notes 37–42. The early timber crossing is fitted
// to the later landings. Bay widths and joinery are conjectural. The two
// outer bays receive cellar walls by the end of the 1820s.
function timberBridge(year: number): Structure {
  const { edge, start, end, opening, clear } = span;
  const length = end - start,
    mid = (start + end) / 2;
  const mesh = new Mesh();
  const wall = year >= 1823 ? paint.plaster : paint.stone;
  const beam = shade(paint.wood, 0.74);
  const pier = opening + 1.05;
  for (const sign of [-1, 1]) {
    const v = sign * pier;
    // GAYaO, Sobolev, notes 148 and 189. The piers were rebuilt
    // before the cast-iron railing was fitted on the wooden deck.
    if (year < 1831) {
      for (let i = -3; i <= 3; i++) {
        const x = 1.45 * i;
        mesh.box([x, v, -6.25], [0.48, 0.51, 10.96], beam, surface.wood);
        for (const dir of [-1, 1])
          mesh.tube([x, v, -2.94], [x, v + dir * 2.37, -0.61], 0.21, 0.21, beam, surface.wood, 4);
      }
      mesh.box([0, v, -0.85], [2 * edge, 0.7, 0.43], paint.wood, surface.wood);
    } else {
      for (const x of [-3.84, -1.28, 1.28, 3.84]) {
        mesh.box([x, v, -6.25], [1.88, 2.1, 10.96], wall);
      }
      mesh.box([0, v, -0.84], [2 * edge + 0.28, 2.38, 0.44], paint.stone);
    }
    const landing = sign < 0 ? start : end;
    const abutment = sign < 0 ? start + 1.8 : 16;
    mesh.box([0, (landing + abutment) / 2, -6.16], [2 * edge, Math.abs(landing - abutment), 11], wall);
    if (year >= 1829) {
      mesh.box(
        [0, (v + abutment) / 2, -6.16],
        [2 * edge - 0.98, Math.abs(v - abutment), 11],
        shade(wall, 0.82)
      );
    }
  }

  for (let i = -3; i <= 3; i++) mesh.box([i * 1.45, mid, -0.42], [0.35, length, 0.54], beam, surface.wood);
  mesh.box([0, mid, -0.111], [2 * edge, length, 0.172], beam, surface.wood);
  // Transverse floorboards over a continuous dark soffit.
  const boards = 148,
    step = length / boards;
  for (let i = 0; i < boards; i++) {
    const v = start + i * step;
    const far = v + step - (i === boards - 1 ? 0 : 0.014);
    mesh.quad(
      [-edge, v, 0],
      [edge, v, 0],
      [edge, far, 0],
      [-edge, far, 0],
      shade(paint.wood, 1.21 + 0.097 * Math.cos(i * 2.86)),
      surface.wood
    );
  }
  for (const sign of [-1, 1]) {
    const x = (sign * (edge + clear)) / 2;
    mesh.box([x, mid, 0.08], [edge - clear, length, 0.24], beam, surface.wood);
    const iron = year >= 1832;
    const finish = iron ? surface.iron : surface.wood;
    const rail = iron ? paint.iron : paint.wood;
    for (const z of [0.33, 1.07]) mesh.box([x, mid, z], [0.164, length, 0.134], rail, finish);
    const bay = (length - 0.32) / 18;
    for (let j = 0; j <= 18; j++) {
      const v = start + 0.16 + j * bay;
      mesh.box([x, v, 0.62], [0.22, 0.22, 1.24], iron ? rail : beam, finish);
      if (j % 3 === 0) mesh.box([x, v, 1.26], [0.3, 0.3, 0.104], rail, finish);
      if (j === 18) continue;
      if (iron) {
        for (let i = 1; i < 9; i++) mesh.box([x, v + (i * bay) / 9, 0.7], [0.047, 0.047, 0.74], rail, finish);
      } else {
        mesh.tube([x, v, 0.33], [x, v + bay, 1.07], 0.078, 0.078, rail, finish, 4);
        mesh.tube([x, v, 1.07], [x, v + bay, 0.33], 0.078, 0.078, rail, finish, 4);
      }
    }
  }
  return {
    // Registration identifies the retired catalogue mesh in both phases.
    key: 'volga-stone',
    source: [663.8, 19.1],
    triangles: 2512,
    centre: crossing,
    angle: bearing,
    floor: span.top,
    walls: [],
    data: mesh.data,
  };
}

// The splayed faces and sloping caps follow the 1961 survey (GAYaO,
// R-863/1/358, sheets 3–5). Keep the clear arch and the tower landing free.
function buttresses(mesh: Mesh) {
  for (const sign of [-1, 1]) {
    for (const v of [-10.2, -5.9, 5.9, 12.6]) {
      const foot = sign * (span.edge + 2.57),
        head = sign * (span.edge + 1.64);
      const inner = sign * span.edge;
      const low = -10.86;
      const a: Vec = [foot, v - sign * 1.18, low],
        b: Vec = [foot, v + sign * 1.18, low];
      const c: Vec = [head, v + sign * 0.98, -0.83],
        d: Vec = [head, v - sign * 0.98, -0.83];
      const stone = shade(paint.stone, 0.95);
      mesh.quad(a, b, c, d, stone);
      mesh.quad([inner, a[1], low], a, d, [inner, d[1], -0.83], stone);
      mesh.quad(b, [inner, b[1], low], [inner, c[1], -0.83], c, stone);
      mesh.box([head - sign * 0.8, v, -0.81], [1.95, 2.19, 0.27], paint.plaster);
      const cap = head + sign * 0.175;
      const left = v - sign * 1.095,
        right = v + sign * 1.095;
      const e: Vec = [inner, left, -0.24],
        f: Vec = [cap, left, -0.675];
      const g: Vec = [cap, right, -0.675],
        h: Vec = [inner, right, -0.24];
      mesh.quad(e, f, g, h, paint.stone);
      mesh.triangle(e, [inner, left, -0.675], f, paint.plaster);
      mesh.triangle(h, g, [inner, right, -0.675], paint.plaster);
    }
  }
}

// Two pairs of lamps on the parapets, outside the upper carriageway.
// PastVu 1906313 and the 1961 elevation show the forked fittings.
function deckLamps(mesh: Mesh, triple: boolean) {
  const { iron, plaster } = paint;
  const metal = surface.iron;
  const glass: Vec = [0.93, 0.86, 0.66];
  for (const side of [-1, 1]) {
    const x = (side * (span.edge + span.clear)) / 2;
    for (const v of [-5.9, 5.9]) {
      mesh.box([x, v, 0.61], [0.58, 1.93, 1.22], plaster);
      mesh.box([x, v, 1.22], [0.58, 2.04, 0.13], paint.stone);
      mesh.tube([x, v, 1.27], [x, v, 2.08], 0.145, 0.115, iron, metal, 6);
      mesh.tube([x, v, 2.08], [x, v, 4.77], 0.08, 0.056, iron, metal, 6);
      for (const dir of [-1, 1]) {
        const tip = v + dir * (triple ? 0.51 : 0.82);
        mesh.tube([x, v, triple ? 4.44 : 4.69], [x, tip, triple ? 4.74 : 5.25], 0.051, 0.042, iron, metal, 5);
        if (!triple)
          mesh.tube([x, tip, 5.25], [x, tip + dir * 0.39, 5.46], 0.079, 0.092, plaster, surface.glass, 6);
      }
      if (!triple) continue;
      mesh.box([x, v, 4.76], [0.087, 1.35, 0.077], iron, metal);
      for (const dv of [-0.51, 0, 0.51]) {
        const y = v + dv;
        mesh.turn(
          x,
          y,
          [
            [4.78, 0.06, iron],
            [4.93, 0.16, iron, metal],
            [5.31, 0.18, glass, surface.glass],
            [5.37, 0.21, iron, metal],
            [5.53, 0, iron, metal],
          ],
          6
        );
        for (const s of [-1, 1]) mesh.box([x, y + s * 0.151, 5.12], [0.036, 0.039, 0.42], iron, metal);
      }
    }
  }
}

export function volgaBridge(year: number): Structure | undefined {
  const phase = volgaBridgePhase(year);
  if (!phase) return;
  if (phase < 1852) return timberBridge(phase);
  const bridge = stoneBridge(phase >= 1857);
  if (phase < 1857) return bridge;
  const mesh = new Mesh();
  buttresses(mesh);
  if (phase >= 1961) deckLamps(mesh, phase >= 2010);
  const sides = mesh.data;
  const data = new Float32Array(bridge.data.length + sides.length);
  data.set(bridge.data);
  data.set(sides, bridge.data.length);
  // The upper promenade received asphalt independently of the descent.
  // Keep the 1911 mesh immutable. Pale limewash is visible in the later
  // views of the arch, with the original courses still legible underneath.
  if (phase >= 1944)
    for (let i = 0; i < data.length; i += stride) {
      if (data[i + 9] !== surface.matte) continue;
      if (Math.abs(data[i + 2]) < 0.01 && data[i + 5] > 0.99) {
        data.set([0.373, 0.378, 0.362], i + 6);
      } else if (phase >= 1961 && data[i + 2] < 0) {
        const wash = 0.6 + 0.37 * data[i + 7];
        data[i + 6] = wash;
        data[i + 7] = wash * 0.989;
        data[i + 8] = wash * 0.961;
      }
    }
  return { ...bridge, data };
}
