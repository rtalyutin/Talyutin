import { add, cross, material, scale, tau, unit } from './mesh.js';

const { matte, wood, metal, fabric, ceramic, leaf, paper } = material;

export function random(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function blade(m, base, direction, width, tint) {
  const edge = unit(cross([0, 1, 0.03], direction));
  const top = unit(cross(direction, edge));
  m.surface(4, 2, tint, leaf, (u, v) => {
    const t = 2 * v - 1,
      arch = Math.sin(Math.PI * u);
    const curl = scale(top, (0.4 * arch - 0.32 * Math.abs(t) * arch - 0.6 * u * u) * width);
    const p = add(base, add(scale(direction, u), add(scale(edge, width * t * arch), curl)));
    const n = unit(add(top, add(scale(edge, 0.48 * t), scale(unit(direction), 0.7 * u - 0.3))));
    return [p, n];
  });
}

function sprig(m, base, bend, height, size, rand) {
  const count = 9;
  let previous = base;
  const colors = [0x747e46, 0x829252, 0x516639, 0x9ca762, 0x59683d];
  for (let i = 1; i <= count; i++) {
    const t = i / count;
    const point = add(base, [bend[0] * t * t, height * t, bend[1] * t]);
    m.rod(previous, point, (0.11 - 0.065 * t) * size, 0x665238, matte, 5);
    previous = point;
    if (i < 3) continue;
    const a = rand() * tau;
    for (const angle of [a, a + Math.PI]) {
      const length = (2 + rand() * 2.2) * size;
      const direction = [
        Math.sin(angle) * length,
        0.45 * length + rand() * size,
        Math.cos(angle) * length * 0.74,
      ];
      blade(m, point, direction, (0.42 + rand() * 0.32) * size, colors[Math.floor(rand() * colors.length)]);
    }
  }
}

export function vase(m, origin, { tint = 0xe6d6ba, height = 11, greenery = true } = {}) {
  const h = height;
  m.footprint(origin, 3.55);
  m.lathe(
    origin,
    [
      [0, 0],
      [0, 2.7],
      [0.38, 3.55],
      [0.23 * h, 4.24],
      [0.45 * h, 4.6],
      [0.64 * h, 4.18],
      [0.76 * h, 3.35],
      [0.85 * h, 2.18],
      [0.91 * h, 1.66],
      [h, 1.65],
      [h + 0.07, 1.5],
      [h, 1.26],
      [h - 2, 1.1],
      [h - 2.1, 0],
    ],
    tint,
    ceramic,
    40
  );
  if (!greenery) return;
  const rand = random(134);
  for (const [x, z, rise] of [
    [-8, 1, 11],
    [4, -1, 12],
    [0.5, 2, 14],
    [7, 1, 9],
    [-6, -1, 6],
  ]) {
    sprig(m, add(origin, [0, h - 0.6, 0]), [x, z], rise, 0.85, rand);
  }
}

export function plant(m, origin, tint = 0x9f4d30, size = 1) {
  const s = size;
  m.footprint(origin, 3.45 * s);
  m.lathe(
    origin,
    [
      [0, 0],
      [0, 3.1 * s],
      [0.25 * s, 3.3 * s],
      [5.6 * s, 4 * s],
      [5.7 * s, 4.35 * s],
      [6.8 * s, 4.44 * s],
      [7 * s, 4.3 * s],
      [7 * s, 3.85 * s],
      [6 * s, 3.6 * s],
    ],
    tint,
    matte
  );
  m.rod(add(origin, [0, 5 * s, 0]), add(origin, [0, 6.45 * s, 0]), 3.83 * s, 0x433322);
  const rand = random(92);
  for (let i = 0; i < 10; i++) {
    const a = (tau * i) / 10;
    const r = (2.8 + rand() * 2.8) * s;
    sprig(
      m,
      add(origin, [Math.cos(a) * s, 6.25 * s, Math.sin(a) * s]),
      [r * Math.cos(a), r * Math.sin(a) * 0.7],
      s * (3 + rand() * 6.5),
      s * 0.81,
      rand
    );
  }
}

export function tree(m, origin) {
  const rand = random(123);
  for (let i = 0; i < 7; i++) {
    const start = add(origin, [0, -58, 0]);
    const tip = add(origin, [(rand() - 0.36) * 18, rand() * 25, rand() * 14]);
    m.rod(start, tip, 0.28, 0x705038);
    for (let j = 0; j < 12; j++) {
      const a = rand() * tau;
      const d = (j * 3) / (tip[1] - start[1]);
      const stem = add(scale(tip, 1 - d), scale(start, d));
      const node = add(stem, [Math.sin(a) * 4, 3, Math.cos(a) * 3]);
      m.rod(stem, node, 0.15, 0x5e6130, matte, 5);
      blade(
        m,
        node,
        [Math.sin(a) * (7 + rand() * 5), rand() * 6 - 1, Math.cos(a) * 9],
        2.7 + rand() * 1.7,
        [0x293f21, 0x506829, 0x758330, 0x3e5125][j % 4]
      );
    }
  }
}

export function book(m, origin, tint, width = 16, h = 2.1, yaw = 0) {
  const d = 10;
  m.group(origin, [yaw], () => {
    for (const y of [0.09, h - 0.09]) m.box([0, y, 0], [width, 0.18, d], tint, 0.07, fabric);
    m.box([0, h * 0.5, 0], [width - 0.46, h - 0.34, d - 0.55], 0xf6e8d2, 0.07, paper);
    m.box([0, h * 0.5, 4.81], [width, h, 0.42], tint, 0.19, fabric);
    for (const x of [-0.4, -0.36, 0.37])
      m.box([x * width, h * 0.5, 5.026], [0.09, h - 0.21, 0.015], 0xddbc7b, 0, metal);
  });
}

export function stack(m, x, y, z, width = 15) {
  m.footprint([x, y, z], width * 0.5, 5, false);
  book(m, [x, y, z], 0x925439, width, 2.2, -0.07);
  book(m, [x - 0.35, y + 2.2, z], 0xe9d9be, width - 1.6, 1.9, 0.05);
  book(m, [x + 0.41, y + 4.1, z], 0x54675b, width - 0.6, 2.05, 0.01);
}

export function books(m, x, y, z) {
  m.footprint([x + 3.65, y, z], 6, 5, false);
  for (const [i, tint] of [0x344745, 0x8c4f30, 0xf0dcbb, 0xb4a287, 0x435361].entries()) {
    const width = 14 + ((i * 3) % 5);
    m.group([x + 2.4 * i, y + width / 2, z], [0, 0, Math.PI / 2], () => book(m, [0, 0, 0], tint, width, 2.3));
  }
}

export function coffee(m, x, y, z, tint = 0xf5ebd4, s = 1) {
  const radius = 3.45 * s,
    height = 6.5 * s;
  m.footprint([x, y, z], 2.65 * s);
  m.lathe(
    [x, y, z],
    [
      [0, 0],
      [0, 2.36 * s],
      [0.5 * s, 2.6 * s],
      [1.2 * s, 3.15 * s],
      [3 * s, radius],
      [height, radius * 1.03],
      [height + 0.08, radius],
      [height - 0.06, radius - 0.19],
      [height - 1.4, radius - 0.24],
      [1.3, 2.51 * s],
      [1, 0],
    ],
    tint,
    ceramic
  );
  m.group([x - 3.15 * s, y + 3.68 * s, z], [], () => {
    m.surface(22, 8, tint, ceramic, (u, v) => {
      const a = u * Math.PI * 1.28 - 0.14 * Math.PI;
      const b = v * tau;
      const n = [-Math.sin(a) * Math.cos(b), Math.cos(a) * Math.cos(b), Math.sin(b)];
      return [add([-2.28 * s * Math.sin(a), s * 2.08 * Math.cos(a), 0], scale(n, 0.43 * s)), n];
    });
  });
}

export function bowl(m, origin, tint = 0xa66537, size = 1) {
  const s = size;
  m.footprint(origin, 3.65 * s);
  m.lathe(
    origin,
    [
      [0, 0],
      [0, 3 * s],
      [0.55 * s, 3.2 * s],
      [1.7 * s, 5 * s],
      [3.6 * s, 6.25 * s],
      [4 * s, 6.4 * s],
      [4.1 * s, 6.33 * s],
      [4 * s, 6 * s],
      [2 * s, 4.5 * s],
      [0.85 * s, 2.6 * s],
      [0.72 * s, 0],
    ],
    tint,
    ceramic,
    40
  );
}

export function frame(m, origin, width = 13, height = 16, tint = 0xb87847) {
  // A small original geometric print within a timber frame.
  const w = width,
    h = height,
    r = 0.065 * w;
  m.group(origin, [], () => {
    m.footprint([0, 0, 0.85], w * 0.5, 0.85, false);
    m.box([0, h / 2, 0.61], [w - 1, h - 1, 1.2], 0xefe5ce);
    for (const sign of [-1, 1]) {
      m.box([(sign * (w - r)) / 2, h / 2, 0.85], [r, h, 1.7], tint, 0.13, wood);
      m.box([0, h / 2 + (sign * (h - r)) / 2, 0.85], [w - 2 * r, r, 1.7], tint, 0.13, wood);
    }
    m.box([0, h * 0.5, 1.21], [w * 0.68, h * 0.7, 0.02], 0xdac6a9);
    m.rod([w * 0.115, h * 0.65, 1.22], [w * 0.115, h * 0.65, 1.24], w * 0.126, 0xc96d36, matte, 32);
    for (const [i, t] of [0x97795d, 0x697365, 0x324343].entries()) {
      m.surface(28, 1, t, matte, (u, v) => {
        const y = 0.48 - 0.085 * i + 0.057 * Math.sin(5.3 * u + i * 4.2) + 0.047 * Math.sin(3 * u + i);
        return [
          [(u - 0.5) * w * 0.68, h * (0.15 + v * (y - 0.15)), 1.25 + i * 0.025],
          [0, 0, 1],
        ];
      });
    }
  });
}
