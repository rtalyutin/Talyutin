import { Mesh, shade, surface, type Vec } from './geometry.ts';
import size from './dimensions.json' with { type: 'json' };

const iron: Vec = [0.135, 0.151, 0.143],
  trim: Vec = [0.269, 0.246, 0.193],
  stone: Vec = [0.727, 0.687, 0.589];
const pale: Vec = [0.804, 0.772, 0.673],
  timber: Vec = [0.232, 0.155, 0.106];
const { wood, glass } = surface;
const metal = surface.iron;

// Heights are relative to the terrain at the shaft, not to the tower.
export const cap = 1.029;
export const attachment = 0.815;
export const bracket = { reach: 0.92, level: 5.15, angle: 1.139 };

export function bollard(detail: boolean) {
  const m = new Mesh();
  if (!detail) {
    m.turn(
      0,
      0,
      [
        [-0.14, 0.161, stone],
        [0.9, 0.13, stone],
        [cap, 0, iron],
      ],
      6
    );
    return m;
  }
  m.turn(
    0,
    0,
    [
      [-0.14, 0.175, stone],
      [0.085, 0.175, shade(stone, 0.6)],
      [0.124, 0.16, stone],
      [0.16, 0.158, shade(stone, 0.86)],
      [0.187, 0.142, pale],
      [0.763, 0.137, stone],
      [0.773, 0.14, trim, metal],
      [0.86, 0.14, iron, metal],
      [0.87, 0.137, trim, metal],
      [0.92, 0.137, pale],
      [0.938, 0.149, iron, metal],
      [0.971, 0.149, trim, metal],
      [1.016, 0.057, iron, metal],
      [cap, 0, trim, metal],
    ],
    8
  );
  for (const side of [-1, 1]) {
    m.tube([side * 0.11, 0, attachment], [side * 0.175, 0, attachment], 0.029, 0.025, iron, metal, 6);
  }
  return m;
}

// The longitudinal plane of alternate links rotates by a quarter turn.
// One closed tubular strip has a real opening, including in grazing views.
export function chainLink() {
  const m = new Mesh();
  const at = (i: number, j: number): Vec => {
    const angle = (i * Math.PI) / 6,
      section = (j * Math.PI) / 2 + 0.785;
    const r = 0.0096 * Math.cos(section);
    return [(0.064 + r) * Math.cos(angle), 0.0096 * Math.sin(section), (0.03 + r) * Math.sin(angle)];
  };
  for (let i = 0; i < 12; i++)
    for (let j = 0; j < 4; j++) m.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), iron, metal);
  return m;
}
export function cable() {
  const m = new Mesh();
  m.tube([-0.51, 0, 0], [0.51, 0, 0], 0.017, 0.017, iron, metal, 5);
  return m;
}

export function porticoLight() {
  const m = new Mesh();
  m.turn(0, 0, [
    [-0.18, 0.18, iron],
    [0.14, 0.18, iron],
    [0.21, 0.12, trim],
    [0.65, 0.105, iron],
    [0.71, 0.077, trim],
    [2.95, 0.048, iron],
    [3.22, 0.164, iron],
  ]);
  m.turn(
    0,
    0,
    [
      [3.19, 0.25, iron],
      [3.25, 0.25, trim],
      [3.68, 0.301, [0.695, 0.72, 0.69], glass],
      [3.692, 0.347, iron],
      [3.742, 0.34, trim],
      [3.938, 0.076, iron],
      [4.032, 0, trim],
    ],
    4
  );
  for (const x of [-1, 1])
    for (const y of [-1, 1])
      m.tube([0.175 * x, 0.175 * y, 3.239], [0.217 * x, 0.217 * y, 3.68], 0.022, 0.025, iron, metal, 4);
  return m;
}

export function hangingLight(detail: boolean) {
  const m = new Mesh();
  m.turn(
    0,
    0,
    [
      [-0.19, 0.166, timber],
      [0.13, 0.16, iron, metal],
      [0.23, 0.116, trim, metal],
      [5.7, 0.079, timber, wood],
      [5.82, 0.095, iron, metal],
      [5.85, 0, trim, metal],
    ],
    detail ? 10 : 6
  );
  const x = bracket.reach;
  // The negative curl is a return on the bracket, not a second light.
  const arm: Vec[] = [
    [-0.29, 0, 5.62],
    [0.04, 0, 5.67],
    [0.29, 0, 5.95],
    [0.61, 0, 6.052],
    [0.8, 0, 6.009],
    [x, 0, 5.89],
    [x, 0, 5.49],
  ];
  const join = (p: Vec[], r: number) => {
    for (let i = 1; i < p.length; i++) m.tube(p[i - 1], p[i], r, r, iron, metal, 6);
  };
  join(arm, 0.029);
  if (detail) {
    join(
      [
        [0, 0, 5.17],
        [0.24, 0, 5.61],
        [0.51, 0, 5.81],
        [0.91, 0, 5.83],
      ],
      0.018
    );
    join(
      [
        [-0.05, 0, 5.62],
        [-0.19, 0, 5.88],
        [-0.32, 0, 5.92],
        [-0.39, 0, 5.83],
        [-0.33, 0, 5.75],
        [-0.26, 0, 5.79],
      ],
      0.021
    );
    for (const z of [0.48, 0.63, 2.1, 5.13, 5.64])
      m.tube([0, 0, z], [0, 0, z + 0.073], 0.135 - z * 0.007, 0.135 - z * 0.007, iron, metal, 10);
  }
  const milk: Vec = [0.71, 0.737, 0.69];
  m.turn(
    x,
    0,
    [
      [4.91, 0, iron],
      [4.964, 0.088, trim, metal],
      [5.044, 0.182, milk, glass],
      [5.171, 0.206, milk, glass],
      [5.271, 0.157, milk, glass],
      [5.288, 0.237, iron, metal],
      [5.326, 0.24, trim, metal],
      [5.379, 0.115, iron, metal],
      [5.485, 0.09, iron, metal],
      [5.516, 0, trim, metal],
    ],
    detail ? 12 : 6
  );
  return m;
}

// The canopy in the west-porch photograph (yw165) has a low curved
// silhouette and a raised central crest. The scrollwork is approximate.
function canopy(m: Mesh, detail: boolean) {
  const edge = -1.128,
    fascia = 4.12,
    width = 1.527,
    paint: Vec = [0.74, 0.695, 0.566],
    roof: Vec = [0.225, 0.231, 0.229];
  const arch = (i: number, x: number): Vec => {
    const t = i / 8;
    const crest = Math.max(0, 1 - t * t * 13);
    return [x, width * t, fascia + 0.032 + 0.39 * (1 - t * t) + 0.19 * crest - 0.08 * (edge - x)];
  };
  m.box([edge, 0, fascia], [0.103, 3.292, 0.102], paint, metal);
  for (let i = -8; i < 8; i++) {
    const a = arch(i, edge),
      b = arch(i + 1, edge);
    m.quad(a, arch(i, 0), arch(i + 1, 0), b, roof, metal);
    m.tube(a, b, 0.043, 0.043, paint, metal, 6);
    if (detail && i % 3 === 0) m.tube(a, arch(i, 0), 0.015, 0.015, trim, metal, 4);
  }
  for (const s of [-1, 1]) {
    const y = s * 1.29;
    m.box([-0.55, y, fascia], [1.1, 0.106, 0.094], trim, metal);
    m.box([-1.034, y, 0.633], [0.214, 0.214, 0.59], stone);
    m.tube([-1.034, y, 0.9], [-1.034, y, fascia], 0.07, 0.054, paint, metal, 8);
    m.tube([-1.034, y, 3.54], [-1.034, 0.66 * y, fascia], 0.028, 0.028, paint, metal, 6);
    m.tube([-1.034, y, 3.54], [-0.63, y, fascia], 0.028, 0.028, trim, metal, 6);
    if (!detail) continue;
    for (const z of [0.95, 1.121, 1.669, 1.837, 3.661, 4.039])
      m.turn(
        -1.034,
        y,
        [
          [z - 0.058, 0.059, trim],
          [z, 0.112, trim, metal],
          [z + 0.038, 0.106, paint, metal],
          [z + 0.075, 0.052, trim, metal],
        ],
        8
      );
    for (const [u, z, r] of [
      [0.149, 4.368, 0.122],
      [0.436, 4.297, 0.089],
      [1.139, 3.933, 0.107],
    ]) {
      const curl = (i: number): Vec => {
        const angle = (i * Math.PI) / 6,
          radius = r * (1.385 - 0.069 * i);
        return [edge, s * (u + radius * Math.sin(angle)), z - radius * Math.cos(angle)];
      };
      for (let j = 0; j < 15; j++) m.tube(curl(j), curl(j + 1), 0.019, 0.019, paint, metal, 4);
    }
    m.tube([edge, 0, fascia], [edge, s * 0.398, 4.47], 0.025, 0.025, paint, metal, 5);
    m.tube([edge, s * 0.42, 4.14], [edge, s * 1.1, 4.332], 0.02, 0.02, paint, metal, 5);
  }
  if (detail) {
    for (let i = -10; i <= 10; i++)
      m.tube([edge, i * 0.115, 4.084], [edge, i * 0.115, 3.971], 0.043, 0.01, paint, metal, 4);
    m.turn(
      edge,
      0,
      [
        [4.68, 0.061, trim],
        [4.776, 0.077, paint, metal],
        [4.887, 0, paint, metal],
      ],
      8
    );
  }
}

// Local -X faces the square. The threshold is modelled against a closed
// facade and is not an entrance to a new interior.
export function westPortal(detail: boolean) {
  const m = new Mesh();
  for (let i = 0; i < 5; i++) {
    const depth = size['T16.09'] - 0.245 * i;
    const width = 3.37 - 0.115 * i;
    const z = (size['T16.08'] * (i + 1)) / 5;
    m.box([-0.5 * depth + 0.05, 0, z - 0.13], [depth, width, 0.2], shade(stone, 0.81 + i * 0.04));
    m.box([-0.5 * depth, 0, z - 0.017], [depth, width + 0.04, 0.034], stone);
  }
  m.box([-0.194, 0, 1.786], [0.298, 2.2, 2.82], shade(timber, 0.57), wood);
  m.box([-0.275, 0, 3.251], [0.316, 2.378, 0.201], shade(stone, 0.77));
  for (const side of [-1, 1]) {
    const y = side * 1.134;
    m.box([-0.237, y, 1.785], [0.346, 0.224, 2.81], shade(stone, 0.9));
    const leaf = side * 0.508;
    m.box([-0.371, leaf, 1.765], [0.055, 0.979, 2.705], shade(timber, 1.31), wood);
    if (!detail) continue;
    for (const [z, h] of [
      [0.871, 0.551],
      [1.442, 0.363],
      [2.192, 0.909],
      [2.873, 0.275],
    ]) {
      m.box([-0.406, leaf, z], [0.031, 0.779, h], shade(timber, 0.79), wood);
      m.box([-0.421, leaf, z], [0.031, 0.715, h - 0.061], shade(timber, 1.6), wood);
      m.box([-0.441, leaf, z], [0.031, 0.602, h - 0.141], shade(timber, 1.23), wood);
    }
    const brass: Vec = [0.689, 0.512, 0.266];
    for (const z of [1.374, 1.588])
      m.tube([-0.403, side * 0.092, z], [-0.518, side * 0.092, z], 0.038, 0.033, brass, metal);
    m.tube([-0.518, side * 0.092, 1.35], [-0.518, side * 0.092, 1.613], 0.026, 0.026, brass, metal);
  }
  canopy(m, detail);
  return m;
}
