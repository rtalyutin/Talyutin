import size from './dimensions.json' with { type: 'json' };
import { Mesh, surface, shade, type Vec } from './geometry.ts';

// The lettering is read in the photograph. Stroke design and colour are
// an interpretation. Coordinates on the frieze use the modeller's frame:
// a visitor looking towards the door sees positive local X on the left.
export const inscription = 'ДЕМИДОВСКІЙ ЮРИДИЧЕСКІЙ ЛИЦЕЙ';
const script: Record<string, string> = {
  Д: '00 01 61 60|11 26 56 51',
  Е: '56 06 00 50|03 43',
  М: '00 06 32 66 60',
  И: '06 00 56 50',
  Й: '06 00 56 50|18 27 37 48',
  О: '10 01 05 16 46 55 51 40 10',
  В: '00 06 46 55 54 43 03|43 52 51 40 00',
  С: '55 46 16 05 01 10 40 51',
  К: '00 06|03 13 56|13 50',
  І: '16 46|26 20|10 40',
  Ю: '00 06|03 23|30 21 25 36 56 65 61 50 30',
  Р: '00 06 46 55 54 43 03',
  Ч: '06 04 13 53|56 50',
  Л: '00 10 26 56 50',
  Ц: '06 01 51 56|51 61 60',
};
const iron: Vec = [0.125, 0.16, 0.17];
const stone: Vec = [0.718, 0.686, 0.621];
const brass: Vec = [0.71, 0.535, 0.248];
const timber: Vec = [0.252, 0.145, 0.082];

function frieze(m: Mesh) {
  const base: Vec = [0.861, 0.831, 0.736];
  // The survey plinth starts 0.59 m below the ground at the door.
  const rise = 14.866 - 0.59;
  // Set the lettering flush with the projecting cornice. Recessing it to
  // the old wall plane hides the lower half of the letters from the road.
  m.box([0, 13.016, rise], [18.2, 0.548, 0.928], base);
  for (const z of [rise - 0.456, rise + 0.456]) m.box([0, 13.291, z], [18.26, 0.105, 0.061], stone);
  for (const [i, character] of [...inscription].entries()) {
    if (character === ' ') continue;
    const x = (inscription.length - 1 - 2 * i) * 0.302;
    const vertex = (p: string): Vec => [
      x + (0.5 - Number(p[0]) / 5) * 0.352,
      13.329,
      rise - 0.277 + Number(p[1]) * 0.083,
    ];
    for (const stroke of script[character].split('|')) {
      const points = stroke.split(' ').map(vertex);
      for (let j = 1; j < points.length; j++)
        m.tube(points[j - 1], points[j], 0.033, 0.033, [0.246, 0.188, 0.107], surface.iron, 5);
    }
  }
}

export const entrance = { back: 9.9, depth: 1.36, halfWidth: 1.46 };
// Z is measured from the ground at the doorway. The base mesh has a
// closed door and metal brackets. Fit the new risers under the same lintel.
export function lyceumDoor(detail: boolean) {
  const m = new Mesh();
  const { back, depth, halfWidth } = entrance;
  const total = size['T14.05'],
    step = size['T14.06'];
  for (let i = 0; i < total; i++) {
    const d = depth - i * 0.242;
    const z = (i + 1) * step;
    const w = 2 * (halfWidth - 0.042 * i);
    m.box([0, back + d / 2 - 0.035, z - 0.117], [w, d, 0.19], shade(stone, 0.84 + 0.034 * i));
    m.box([0, back + d / 2, z - 0.018], [w + 0.025, d, 0.036], stone);
  }
  for (const s of [-1, 1]) {
    const u = s * 0.547;
    m.box([u, back + 0.04, 1.52], [1.08, 0.12, 1.91], timber, surface.wood);
    m.box([s * 1.14, back + 0.1, 1.51], [0.14, 0.2, 2.025], stone);
    if (!detail) continue;
    for (const z of [1.01, 1.91]) {
      m.box([u, back + 0.119, z], [0.85, 0.052, 0.654], shade(timber, 1.58), surface.wood);
      m.box([u, back + 0.146, z], [0.74, 0.039, 0.546], shade(timber, 0.75), surface.wood);
    }
    m.box([s * 0.102, back + 0.141, 1.464], [0.071, 0.048, 0.29], brass, surface.iron);
    m.tube(
      [s * 0.102, back + 0.16, 1.464],
      [s * 0.102, back + 0.26, 1.464],
      0.035,
      0.059,
      brass,
      surface.iron
    );
  }
  const edge = back + size['T14.04'];
  for (const side of [-1, 1]) {
    const tip = side * 1.676;
    m.quad(
      [0, back - 0.08, 3.126],
      [tip, back - 0.08, 2.708],
      [tip, edge, 2.708],
      [0, edge, 3.126],
      iron,
      surface.iron
    );
    m.tube([tip, back, 2.718], [tip, edge, 2.718], 0.073, 0.073, iron, surface.iron);
    m.tube([tip, edge, 2.718], [0, edge, 3.135], 0.056, 0.056, shade(iron, 1.52), surface.iron);
    m.tube(
      [side * 1.369, back + 0.01, 2.065],
      [side * 1.369, edge - 0.16, 2.687],
      0.04,
      0.04,
      iron,
      surface.iron
    );
  }
  m.triangle(
    [-1.66, edge - 0.04, 2.717],
    [0, edge - 0.04, 3.126],
    [1.66, edge - 0.04, 2.717],
    shade(iron, 1.31),
    surface.iron
  );
  if (detail) frieze(m);
  return m;
}

// The compressed overview snaps vertices on a 44-cell lattice. Its
// 2.06 m cell can fuse adjacent pillars. Keep the 12 shafts separate.
export const intercolumniation = 2.02;
export function lyceumColumns() {
  const m = new Mesh();
  function row(n: number, centre: number, y: number, pitch: number) {
    for (let i = 0; i < n; i++) {
      const x = centre + (i - (n - 1) / 2) * pitch;
      const base = y > 0 ? 0.238 : -0.6;
      m.box([x, y, (0.714 + base) / 2], [1.43, y > 0 ? 0.88 : 1.433, 0.714 - base], stone);
      m.turn(
        x,
        y,
        [
          [0.68, 0.653, stone],
          [0.82, 0.658, stone],
          [0.93, 0.567, stone],
          [1.02, 0.593, stone],
          [1.11, 0.563, stone],
          [11.65, 0.43, stone],
          [11.824, 0.578, stone],
          [12.35, 0.67, stone],
        ],
        12
      );
      m.box([x, y, 12.515], [1.44, 1.44, 0.36], stone);
    }
  }
  row(size['T14.01'], 0, 12.1, intercolumniation);
  row(12, 0, -9.43, 1.8);
  for (const sign of [-1, 1]) row(6, sign * 36.88, -11.72, 1.74);
  return m;
}
