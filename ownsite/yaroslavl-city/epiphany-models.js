import { Mesh, paint } from './wall-models.js';

const plaster = paint(0xf5ebd3, 3);
const trim = paint(0xfff9e9, 3);
const roof = paint(0x456158, 2);
const dome = paint(0x414951, 9);
const glass = paint(0x36434d, 5);
const ochre = paint(0x76513f, 3);
const surround = paint(0xcbb88d, 3);
const brass = paint(0xe4b55c, 9);
const bronze = paint(0x4c4940, 9);
const patina = paint(0x343b37, 9);
const highlight = paint(0x766956, 9);

// An octagon presents a flat face to each cardinal direction.
function profile(m, color, x, y, sections, count = 8) {
  const rings = sections.map(([z, a, b = a, dx = 0, dy = 0]) =>
    Array.from({ length: count }, (_, i) => {
      const t = ((2 * i + 1) * Math.PI) / count;
      return [x + dx + a * Math.cos(t), y + dy + b * Math.sin(t), z];
    })
  );
  m.face(color, rings[0].slice().reverse());
  for (let i = 1; i < rings.length; i++) m.sides(color, rings[i - 1], rings[i]);
  m.face(color, rings.at(-1));
}

function cross(m, x, y, z, scale) {
  const w = 0.065 * scale;
  m.box(brass, x - w, x + w, y - w, y + w, z - w, z + 2.4 * scale);
  for (const [h, a] of [
    [1.7, 0.66],
    [2.15, 0.32],
  ]) {
    m.box(
      brass,
      x - w * 1.1,
      x + w * 1.1,
      y - a * scale,
      y + a * scale,
      z + h * scale,
      z + h * scale + 2 * w
    );
  }
}

// The horizontal vector (u, v) runs to the viewer's right.
function arch(m, color, x, y, u, v, bottom, spring) {
  const points = [
    [x - u, y - v, bottom],
    [x + u, y + v, bottom],
  ];
  for (let i = 0; i <= 6; i++) {
    const t = (i * Math.PI) / 6;
    points.push([x + u * Math.cos(t), y + v * Math.cos(t), spring + Math.hypot(u, v) * Math.sin(t)]);
  }
  m.face(color, points);
}

// Three shrinking, open octagonal tiers in the pre-1930 western view.
// The paired wedges leave a true opening through each arch.
function belfry(m, x) {
  profile(m, plaster, x, 0, [
    [4, 3.4],
    [11.4, 3.4],
  ]);
  for (const [r, z, eave, next] of [
    [3.4, 11.4, 15.8, 2.38],
    [2.38, 17.1, 20.25, 1.55],
    [1.55, 21.55, 23.8, 0.64],
  ]) {
    const spring = eave - 0.39 * r;
    for (let i = 0; i < 8; i++) {
      const t = (i * Math.PI) / 4;
      const c = Math.cos(t);
      const s = Math.sin(t);
      const point = (a, depth, h) => [x + r * (c * depth - s * a), r * (s * depth + c * a), h];
      const section = (a, b, h) => [
        point(a, 0.92, h),
        point(b, 0.92, h),
        point(b, 0.68, h),
        point(a, 0.68, h),
      ];
      for (const side of [-1, 1]) {
        const pier = (a, h) => (side < 0 ? section(-0.385, -a, h) : section(a, 0.385, h));
        m.sides(plaster, pier(0.225, z), pier(0.225, spring));
        m.sides(plaster, pier(0.225, spring), pier(0.16, spring + 0.16 * r));
        m.sides(plaster, pier(0.16, spring + 0.16 * r), pier(0, spring + 0.225 * r));
      }
    }
    profile(m, trim, x, 0, [
      [spring + 0.225 * r, r],
      [eave, r * 1.04],
    ]);
    profile(m, roof, x, 0, [
      [eave, r * 1.08],
      [eave + 0.65, next],
    ]);
    profile(m, plaster, x, 0, [
      [eave + 0.65, next],
      [eave + 1.3, next],
    ]);
    profile(m, bronze, x, 0, [
      [z + 0.17 * r, 0.46 * r],
      [z + 0.38 * r, 0.32 * r],
      [spring + 0.2 * r, 0.19 * r],
    ]);
    profile(m, patina, x, 0, [
      [spring, 0.065 * r],
      [eave, 0.065 * r],
    ]);
  }
  profile(m, dome, x, 0, [
    [25.1, 0.49],
    [25.45, 0.73],
    [25.9, 0.62],
    [26.65, 0.09],
  ]);
  cross(m, x, 0, 26.65, 0.84);
}

function cupola(m, x, y, central) {
  const r = central ? 1.88 : 1.27;
  const z = central ? 20.8 : 19;
  profile(
    m,
    plaster,
    x,
    y,
    [
      [16, 0.67 * r],
      [z, 0.67 * r],
    ],
    12
  );
  profile(
    m,
    trim,
    x,
    y,
    [
      [z - 0.28, 0.69 * r],
      [z, 0.77 * r],
    ],
    12
  );
  profile(
    m,
    dome,
    x,
    y,
    [
      [z, 0.71 * r],
      [z + 0.38 * r, r],
      [z + 0.83 * r, 0.93 * r],
      [z + 1.18 * r, 0.6 * r],
      [z + 1.52 * r, 0.23 * r],
      [z + 2.08 * r, 0.06 * r],
    ],
    12
  );
  cross(m, x, y, z + 2.08 * r, central ? 1.06 : 0.95);
}

// Approximate dimensions from the west and east photographs in Yarwiki, article 159.
export function nativityChurch() {
  const m = new Mesh();
  const nave = 5.2;
  m.box(plaster, -1, 11.4, -6.2, 6.2, 0, 15.5);
  m.box(trim, -1.14, 11.54, -6.34, 6.34, 13.18, 13.38);
  m.box(trim, -1.2, 11.6, -6.4, 6.4, 15.36, 15.66);
  const corners = (a, z) => [
    [nave - a, -a, z],
    [nave + a, -a, z],
    [nave + a, a, z],
    [nave - a, a, z],
  ];
  m.solid(roof, corners(6.6, 15.66), corners(1.2, 18.1));
  for (const side of [-1, 1]) {
    const wall = side * 6.2;
    // Painted lunettes immediately below the cornice.
    for (const offset of [-4.65, -1.55, 1.55, 4.65]) {
      for (const [material, depth, width] of [
        [surround, 0.03, 1.5],
        [ochre, 0.07, 1.24],
      ]) {
        const d = wall + side * depth;
        arch(m, material, nave + offset, d, -side * width, 0, 13.38, 13.55);
        arch(m, material, nave + d, offset, 0, side * width, 13.38, 13.55);
      }
    }
    for (const x of [3.1, 7.3]) {
      m.box(trim, x - 0.92, x + 0.92, wall - 0.09, wall + 0.09, 5.9, 10.1);
      m.box(glass, x - 0.67, x + 0.67, wall - 0.13, wall + 0.13, 6.15, 9.83);
      m.box(trim, x - 0.055, x + 0.055, wall - 0.15, wall + 0.15, 6.15, 9.83);
    }
    for (const x of [-0.8, 11.2]) m.box(trim, x - 0.38, x + 0.38, wall - 0.17, wall + 0.17, 0, 13.18);
    for (const x of [2, 8.4]) cupola(m, x, 3.2 * side, false);
  }
  cupola(m, nave, 0, true);

  // The refectory and the low sanctuary have independent roof ridges.
  for (const [x0, x1, w, side] of [
    [-16, -0.8, 7.5, -1],
    [11.3, 16, 4.7, 1],
  ]) {
    const end = side < 0 ? x0 : x1;
    m.box(plaster, x0, x1, -w, w, 0, 4.85);
    m.box(trim, x0 - 0.15, x1 + 0.15, -w - 0.15, w + 0.15, 4.65, 4.95);
    const pediment = (x) => [
      [x, -w - 0.4, 4.95],
      [x, w + 0.4, 4.95],
      [x, 0, 7.4],
    ];
    m.solid(roof, pediment(x0 - 0.25), pediment(x1 + 0.25));
    m.face(trim, [
      [end + side * 0.28, -side * w, 5],
      [end + side * 0.28, side * w, 5],
      [end + side * 0.28, 0, 7.2],
    ]);
    if (side < 0) {
      m.face(ochre, [
        [-16.31, 6.35, 5.14],
        [-16.31, -6.35, 5.14],
        [-16.31, 0, 6.93],
      ]);
      arch(m, surround, -16.34, 0, 0, -0.64, 5.21, 5.94);
    }
    for (const y of [-0.9, -0.42, 0.42, 0.9]) {
      m.box(trim, end - 0.28, end + 0.28, y * w - 0.24, y * w + 0.24, 0, 4.7);
    }
    for (const y of [-0.65, 0, 0.65]) {
      const door = !y && side < 0;
      arch(
        m,
        door ? bronze : glass,
        end + side * 0.04,
        y * w,
        0,
        side * (door ? 0.88 : 0.58),
        door ? 0 : 1.05,
        3.05
      );
    }
    for (const direction of [-1, 1]) {
      const n = side < 0 ? 5 : 1;
      for (let j = 0; j < n; j++) {
        const x = x0 + ((j + 0.5) * (x1 - x0)) / n;
        arch(m, trim, x, direction * (w + 0.04), -direction * 0.83, 0, 0.85, 3.05);
        arch(m, glass, x, direction * (w + 0.08), -direction * 0.62, 0, 1.05, 3.05);
      }
    }
  }
  belfry(m, -8.7);
  return m.finish();
}

function pedestal(m) {
  const granite = paint(0x9c9b95, 14);
  const graniteEdge = paint(0xb9b6aa, 14);
  const foot = paint(0x777771, 14);
  for (const [w, z, top, stone] of [
    [2.4, 0, 0.26, granite],
    [2.11, 0.26, 0.52, graniteEdge],
    [1.32, 0.52, 1.24, foot],
    [1.12, 1.24, 3.42, granite],
    [1.19, 3.42, 3.75, graniteEdge],
    [0.96, 3.75, 3.92, bronze],
  ]) {
    m.box(stone, -w, w, -w, w, z, top);
  }

  // The arms of Yaroslavl on the front tablet, two narrative reliefs on the sides.
  m.box(patina, -0.5, 0.5, -1.19, -1.1, 1.62, 2.92);
  m.box(bronze, -0.46, 0.46, -1.2, -1.1, 3.05, 3.21);
  const relief = (depth, outline) => {
    const layer = (y) => outline.map(([x, z]) => [x, y, z]);
    m.solid(highlight, layer(-1.17), layer(depth));
  };
  // Separate convex parts of the rearing bear and the poleaxe.
  relief(-1.23, [
    [-0.1, 1.99],
    [0.2, 1.98],
    [0.16, 2.45],
    [0.02, 2.57],
    [-0.1, 2.37],
  ]);
  relief(-1.25, [
    [-0.26, 2.53],
    [0.15, 2.43],
    [0.07, 2.67],
    [-0.07, 2.7],
    [-0.26, 2.58],
  ]);
  relief(-1.26, [
    [-0.34, 2.22],
    [0.08, 2.29],
    [0.05, 2.41],
    [-0.34, 2.32],
  ]);
  relief(-1.24, [
    [-0.35, 1.73],
    [-0.2, 1.73],
    [0.09, 2.06],
    [-0.1, 2.13],
  ]);
  relief(-1.25, [
    [0.13, 1.73],
    [0.31, 1.73],
    [0.19, 2.09],
    [0.03, 2.08],
  ]);
  relief(-1.29, [
    [-0.4, 1.95],
    [0.4, 2.8],
    [0.36, 2.84],
    [-0.44, 1.99],
  ]);
  relief(-1.31, [
    [0.13, 2.76],
    [0.29, 2.74],
    [0.36, 2.81],
    [0.24, 2.88],
  ]);
  for (const side of [-1, 1]) {
    const x = side * 1.16;
    m.box(patina, x - 0.06, x + 0.06, -0.69, 0.69, 1.63, 2.94);
    profile(m, bronze, x, 0, [
      [1.75, 0.1, 0.53],
      [2.34, 0.14, 0.3],
      [2.57, 0.13, 0.16],
    ]);
    profile(m, highlight, x, -0.04, [
      [2.5, 0.09],
      [2.68, 0.14],
      [2.81, 0.09],
    ]);
  }
}

function prince(m) {
  for (const side of [-1, 1]) {
    profile(m, patina, side * 0.36, -0.06, [
      [3.92, 0.19, 0.43],
      [4.08, 0.17, 0.36],
      [4.6, 0.14, 0.2, 0, 0.1],
    ]);
  }
  // Alternate deep and shallow pleats at the hem. They converge at the belt.
  const skirt = (z, rx, ry, depth) =>
    Array.from({ length: 28 }, (_, i) => {
      const t = (i * Math.PI) / 14;
      const r = i % 2 ? 1 - depth : 1;
      return [r * rx * Math.cos(t), r * ry * Math.sin(t), z];
    });
  const hem = skirt(4.16, 0.81, 0.56, 0.16);
  const waist = skirt(6.39, 0.55, 0.38, 0.035);
  for (let i = 0; i < hem.length; i++) {
    m.face(patina, [[0, 0, 4.16], hem[(i + 1) % hem.length], hem[i]]);
  }
  m.sides(bronze, hem, waist);
  profile(
    m,
    bronze,
    0,
    0,
    [
      [6.28, 0.55, 0.38],
      [6.82, 0.56, 0.39],
      [7.39, 0.72, 0.39],
      [7.66, 0.31, 0.28],
    ],
    12
  );
  profile(
    m,
    patina,
    0,
    0,
    [
      [6.33, 0.58, 0.4],
      [6.48, 0.58, 0.4],
    ],
    12
  );
  profile(m, patina, 0.35, 0.16, [
    [4.83, 0.57, 0.43],
    [7.34, 0.44, 0.41],
    [7.62, 0.26, 0.26, -0.12],
  ]);
  profile(m, highlight, 0, 0, [
    [7.49, 0.52, 0.37],
    [7.62, 0.37, 0.31],
  ]);
  // The chin and high cap project beyond the raised collar.
  profile(m, bronze, 0, -0.055, [
    [7.49, 0.19],
    [7.76, 0.25, 0.31],
    [8.14, 0.27, 0.32],
    [8.29, 0.21],
  ]);
  profile(m, patina, 0, -0.29, [
    [7.45, 0.06, 0.08],
    [7.69, 0.19, 0.16],
    [7.89, 0.22, 0.1],
  ]);
  profile(
    m,
    highlight,
    0,
    -0.35,
    [
      [7.86, 0.08, 0.11],
      [8.04, 0.045, 0.04],
    ],
    5
  );
  profile(m, patina, 0, -0.04, [
    [8.08, 0.32, 0.36],
    [8.21, 0.32, 0.36],
    [8.36, 0.24, 0.26],
    [8.42, 0.09],
  ]);
  for (const side of [-1, 1]) {
    profile(m, patina, side * 0.24, 0.02, [
      [7.67, 0.08],
      [7.85, 0.13],
      [8.14, 0.08],
    ]);
    m.box(patina, side * 0.1 - 0.045, side * 0.1 + 0.045, -0.366, -0.33, 7.98, 8.02);
    const x = side * 0.62;
    profile(m, bronze, x, 0, [
      [6.56, 0.2, 0.22, side * 0.07, -0.15],
      [6.92, 0.24, 0.26, side * 0.07],
      [7.37, 0.19, 0.23, -side * 0.06],
      [7.51, 0.09, 0.12, -side * 0.16],
    ]);
  }
  // Right hand on the pommel of a lowered sword.
  profile(m, bronze, 0, 0, [
    [6.45, 0.17, 0.19, -0.59, -0.19],
    [6.69, 0.32, 0.22, -0.43, -0.39],
    [6.88, 0.12, 0.13, -0.17, -0.58],
  ]);
  profile(m, highlight, -0.1, -0.63, [
    [6.5, 0.12],
    [6.63, 0.2],
    [6.82, 0.16],
  ]);
  profile(
    m,
    highlight,
    -0.1,
    -0.63,
    [
      [3.93, 0.018],
      [6.4, 0.087, 0.056],
    ],
    4
  );
  m.box(bronze, -0.39, 0.19, -0.7, -0.56, 6.37, 6.45);
  profile(m, patina, -0.1, -0.63, [
    [6.4, 0.07],
    [6.93, 0.07],
  ]);
  // Left hand lifts the city, with its own gate and pointed roof.
  profile(m, bronze, 0.68, 0, [
    [6.55, 0.19, 0.18, 0, -0.22],
    [6.85, 0.19, 0.29, 0, -0.45],
    [7.05, 0.21, 0.18, -0.08, -0.63],
  ]);
  m.box(highlight, 0.13, 1.04, -0.94, -0.24, 7.01, 7.09);
  m.box(bronze, 0.17, 1, -0.91, -0.27, 7.09, 7.3);
  for (const x of [0.24, 0.92]) {
    m.box(bronze, x - 0.09, x + 0.09, -0.88, -0.57, 7.28, 7.42);
    profile(
      m,
      patina,
      x,
      -0.72,
      [
        [7.42, 0.2],
        [7.61, 0.02],
      ],
      4
    );
  }
  m.box(highlight, 0.44, 0.72, -0.93, -0.51, 7.3, 7.46);
  arch(m, patina, 0.58, -0.945, 0.08, 0, 7.1, 7.23);
  profile(
    m,
    patina,
    0.58,
    -0.72,
    [
      [7.46, 0.34],
      [7.78, 0.025],
    ],
    4
  );
}

export function yaroslavMonument() {
  const m = new Mesh();
  pedestal(m);
  prince(m);
  return m.finish();
}
