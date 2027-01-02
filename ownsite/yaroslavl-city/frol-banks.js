import { Mesh, paint } from './wall-models.js';
import { atFrol, frolAt } from './frol-calendar.js';
import { pool } from './frol-relief.js';

const deep = paint(0x467474, 0);
const margin = paint(0x597c6c, 0);
const glint = paint(0x7d9a8b, 0);
const blades = [0x7c8238, 0x697734, 0x929143, 0x596d36].map((rgb) => paint(rgb, 0));

// Quiet water is confined to the reach indicated on the late 18th-century
// plan. Its banks return into the terrain. No river level is changed.
export function pond(year, level, parts) {
  if (!frolAt(year).wet) return;
  const mesh = new Mesh();
  const line = (r) => {
    const [mid, w] = pool(r);
    return [-1.12, -1, -0.77, 0.76, 1, 1.12].map((offset) => [
      ...atFrol(mid + w * offset, r),
      Math.abs(offset) > 1 ? 11.84 : 12.15,
    ]);
  };
  let before = line(-79);
  for (let r = -78; r <= 79; r++) {
    const after = line(r);
    for (let i = 0; i < 5; i++)
      mesh.face(i === 2 ? deep : margin, [before[i], before[i + 1], after[i + 1], after[i]]);
    before = after;
    if (Math.abs(r) > 73 || Math.abs(r) < 5 || (r > 49 && r < 61)) continue;
    const [mid, w] = pool(r);
    if (r % 2 === 0) {
      const offset = mid + 0.37 * w * Math.sin(r * 2.7);
      const point = (t, u) => [...atFrol(offset + t, r + u), 12.167];
      mesh.face(glint, [point(-0.43, 0), point(0.57, 0.03), point(-0.02, 0.12)]);
    }
    // Clumps on moist edges. Placement is stable through the drainage works.
    if (Math.sin(2.89 * r) < 0.24) continue;
    const t = mid + (Math.sin(1.39 * r) < 0 ? 1 : -1) * (w + 0.14);
    for (let j = 0; j < 7; j++) {
      const [x, y] = atFrol(t + 0.17 * Math.sin(j), r + 0.51 * Math.cos(j));
      const z = level(x, y),
        h = 0.42 + 0.17 * Math.sin(13 * r + j * 5);
      const a = [x - 0.07, y - 0.03, z - 0.13],
        b = [x + 0.07, y + 0.03, z - 0.13];
      const tip = [x + 0.19 * Math.sin(j), y + 0.21 * Math.cos(j), z + h];
      const ink = blades[j % blades.length];
      mesh.face(ink, [a, b, tip]);
      mesh.face(ink, [b, a, tip]);
    }
  }
  parts.push({ x: 518, y: -142, z: 12.15, radius: 81, data: mesh.finish().data });
}

// Low willow and grass groups at the foot of the banks. Leave the two
// crossings, landing shelves, enclosures and the side path clear.
export function bankPlants(year, level, parts) {
  if (year < 1101 || year >= 1832) return;
  const mesh = new Mesh();
  const colors = [0x62743b, 0x75823c, 0x566d36, 0x7f873c, 0x536a3a].map((rgb) => paint(rgb, 0));
  const bases = [
    [-11, -119],
    [17, -97],
    [-6, -75],
    [11, -68],
    [-10, -57],
    [13, -38],
    [-9, -25],
    [-6, -17],
    [11, -21],
    [10, 15],
    [-9, 24],
    [-14, 34],
    [12, 39],
    [-8, 67],
    [12, 81],
    [-9, 101],
    [17, 105],
  ];
  for (const [t, r] of bases) {
    if (year < 1218 && Math.abs(r) < 52) continue;
    for (let i = 0; i < 5; i++) {
      const [x, y] = atFrol(t + 1.6 * Math.sin(i * 1.72 + r), r + 4.1 * Math.cos(i * 2.52 + t));
      const z = level(x, y);
      if (z > 15.9) continue;
      const radius = 0.89 + 0.36 * Math.sin(13 * i + r);
      const ring = (size, h, twist) =>
        Array.from({ length: 5 }, (_, k) => {
          const angle = (k * 2 * Math.PI) / 5 + twist;
          return [x + size * Math.cos(angle), y + size * Math.sin(angle), z + h];
        });
      const top = ring(radius * 0.63, radius * 0.61, i + 0.28);
      mesh.sides(colors[(i + 2) % 5], ring(radius, -0.32, i), top);
      mesh.sides(colors[i], top, [[x + 0.12, y - 0.08, z + radius * (0.89 + 0.31 * Math.cos(t + i))]]);
    }
  }
  parts.push({ x: 514, y: -144, z: 13, radius: 135, data: mesh.finish().data });
}
