import { Mesh, material, unit, scale, add, tau, stride } from './mesh.js';

const { metal, wood, darkWood, screw, socket } = material;

// Section of the two flat steel braces as viewed from the side, in [height, depth].
// The curled brace is swept along cubic curves, not projected onto the board.
// The small scroll lies beneath the arch, the large one runs towards the front lip.
const arch = [
  [
    [3.45, 3.3],
    [4.45, 4.35],
    [1.8, 5],
    [1.5, 3.35],
  ],
  [
    [1.5, 3.35],
    [1.15, 1.43],
    [2.6, 0.42],
    [4.1, 1.06],
  ],
  [
    [4.1, 1.06],
    [6.85, 2.23],
    [7.65, 5.9],
    [4.6, 7.1],
  ],
  [
    [4.6, 7.1],
    [2, 8.12],
    [0.65, 9.3],
    [1.45, 11.1],
  ],
  [
    [1.45, 11.1],
    [2.03, 12.4],
    [3.65, 11.35],
    [2.9, 10.6],
  ],
];

// Sweep a strip with true quarter-round edges. Each cross-section specifies its
// two edges in the YZ plane and outward normals. The ends close on the same rim.
function strip(mesh, { sections, bends = 50, toe = false }, x, half, fillet, color) {
  const profile = [];
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j <= 4; j++) {
      const t = ((k + j / 4) * Math.PI) / 2;
      profile.push([k === 0 || k === 3 ? 1 : -1, k < 2 ? 0 : 1, Math.cos(t), Math.abs(Math.sin(t))]);
    }
  }
  function section(i, j) {
    const [sign, side, nx, ny] = profile[j % profile.length];
    const [y, z, a, b] = sections[i][side];
    const d = (ny - 1) * fillet;
    return [
      [x + sign * (half - fillet) + nx * fillet, y + a * d, z + b * d],
      [nx, a * ny, b * ny],
    ];
  }
  const last = sections.length - 1;
  const corners = [0, 4, 5, 9, 10, 14, 15, 19, 20];
  const reverse = (i) => (profile.length - 1 - i + profile.length) % profile.length;
  mesh.surface(profile.length, last, color, metal, (_, __, i, j) => section(j, reverse(i)), corners, bends);
  for (const i of [0, last]) {
    if (toe && i === last) {
      // The toe rolls onto its front face at both corners. Join matching
      // positions across that face so the narrow corner fillets continue.
      mesh.surface(9, 1, color, metal, (_, t, j) => section(i, t ? j : 19 - j), [0, 4, 5, 9]);
      continue;
    }
    const [[y, z], [v, w]] = sections[i];
    const center = [x, (y + v) / 2, (z + w) / 2];
    const n = scale(unit([0, z - w, v - y]), i ? 1 : -1);
    mesh.surface(
      profile.length,
      1,
      color,
      metal,
      (_, t, j) => [t ? center : section(i, i ? reverse(j) : j)[0], n],
      corners
    );
  }
}

function frame(y, z, dy, dz, width) {
  const [, a, b] = unit([0, -dz, dy]);
  return [1, -1].map((k) => [y + k * a * width, z + k * b * width, k * a, k * b]);
}

function curvedRail() {
  const sections = [];
  for (const [a, b, c, d] of arch) {
    for (let i = 0; i < 40; i++) {
      const t = i / 40,
        s = 1 - t;
      const p = a.map((x, j) => s ** 3 * x + 3 * s * s * t * b[j] + 3 * s * t * t * c[j] + t ** 3 * d[j]);
      const tangent = a.map((x, j) => s * s * (b[j] - x) + 2 * s * t * (c[j] - b[j]) + t * t * (d[j] - c[j]));
      sections.push(frame(...p, ...tangent, 0.29));
    }
  }
  const [, , c, d] = arch.at(-1);
  sections.push(frame(...d, d[0] - c[0], d[1] - c[1], 0.29));
  return { sections };
}
const scroll = curvedRail();

// In the end plate the two legs have different widths and different bending
// radii. Follow the outside and inside of the bend separately to keep a flat face.
function plate(depth, side) {
  const bottom = side ? -0.035 : -0.065;
  const back = side ? -0.215 : -0.235;
  const rise = side ? 1.415 : 0.145;
  const lip = side ? 0.51 : -0.025;
  const outer = side ? 0.23 : 0.37;
  const inner = side ? 0.4 : 0.16;
  const front = depth - 0.04;
  const rows = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i * Math.PI) / 32;
    const c = Math.cos(a),
      s = Math.sin(a);
    rows.push([
      [bottom + outer * (1 - s), back + outer * (1 - c), -s, -c],
      [rise + inner * (1 - s), lip + inner * (1 - c), s, c],
    ]);
  }
  rows.unshift([
    [7, back, 0, -1],
    [7, lip, 0, 1],
  ]);
  if (side) {
    // A rounded toe at the exposed end, tangent to the top of the side rail.
    for (let i = 0; i <= 12; i++) {
      const a = (i * Math.PI) / 24;
      rows.push([
        [bottom + 0.16 * (1 - Math.cos(a)), front - 0.16 + 0.16 * Math.sin(a), -Math.cos(a), Math.sin(a)],
        [rise - 0.54 * (1 - Math.cos(a)), front - 0.54 + 0.54 * Math.sin(a), Math.cos(a), Math.sin(a)],
      ]);
    }
  } else
    rows.push([
      [bottom, front, -1, 0],
      [rise, front, 1, 0],
    ]);
  return { sections: rows, bends: side ? [0, 1, 6, 12, 17, 18, 24, 30] : [0, 1, 6, 12, 17, 18], toe: side };
}

// The head is a dome terminating in a chamfered Phillips recess. The same
// angular samples meet the rim, sloping drive walls and floor without overlays.
const quadrant = [
  [0, 0.222],
  [0.02, 0.222],
  [0.035, 0.22],
  [0.044, 0.214],
  [0.048, 0.204],
  [0.048, 0.152],
  [0.049, 0.116],
  [0.052, 0.092],
  [0.061, 0.071],
  [0.071, 0.061],
  [0.092, 0.052],
  [0.116, 0.049],
  [0.152, 0.048],
  [0.204, 0.048],
  [0.214, 0.044],
  [0.22, 0.035],
  [0.222, 0.02],
];
const drive = Array.from({ length: 4 }, (_, k) =>
  quadrant.map(
    ([x, z]) =>
      [
        [x, z],
        [z, -x],
        [-x, -z],
        [-z, x],
      ][k]
  )
).flat();
const rim = drive.map(([x, z], i) => {
  const a = drive.at(i - 1),
    b = drive[(i + 1) % drive.length];
  const normal = unit([b[1] - a[1], 0, a[0] - b[0]]);
  return { x, z, normal, radial: unit([x, 0, z]) };
});

function fastener(mesh, center, tilt, turn, white) {
  const paint = white ? 0xd7d3c8 : 0x48494a;
  const inner = white ? 0x817e75 : 0x23252a;
  mesh.group(center, [0, tilt], () =>
    mesh.group([0, 0, 0], [turn], () => {
      // Profile entries are radius, elevation and angle of normal from the head axis.
      const head = [
        [0.0, 0, 180],
        [0.328, 0, 180],
        [0.357, 0.006, 150],
        [0.383, 0.022, 122],
        [0.395, 0.044, 103],
        [0.395, 0.065, 82],
        [0.387, 0.089, 63],
        [0.364, 0.116, 42],
        [0.326, 0.141, 27],
        [0.281, 0.162, 18],
        [0.246, 0.171, 12],
      ];
      mesh.surface(
        rim.length,
        head.length + 1,
        paint,
        screw,
        (_, __, i, j) => {
          const { x, z, normal, radial } = rim[i % rim.length];
          if (j >= head.length) {
            const bevel = j === head.length;
            const k = bevel ? 1.064 : 1;
            return [
              [x * k, bevel ? 0.18 : 0.169, z * k],
              unit(add([0, 1, 0], scale(normal, bevel ? 0.16 : 0.94))),
            ];
          }
          const [r, h, degrees] = head[j];
          const a = (degrees * tau) / 360;
          return [add([0, h, 0], scale(radial, r)), add([0, Math.cos(a), 0], scale(radial, Math.sin(a)))];
        },
        16,
        [0, 3, 6, 9, 11, 12]
      );
      mesh.surface(
        rim.length,
        3,
        inner,
        socket,
        (_, __, i, j) => {
          const { x, z, normal } = rim[i % rim.length];
          const k = [1, 0.72, 0.62, 0][j];
          return [
            [x * k, [0.169, 0.065, 0.052, 0.052][j], z * k],
            unit(add([0, [0.18, 0.32, 1, 1][j], 0], scale(normal, [1, 0.9, 0.28, 0][j]))),
          ];
        },
        16,
        1
      );
    })
  );
}

export function shelfLevels(pack) {
  return pack === 2 ? [14, -14] : [0];
}

function rightBracket(item) {
  const mesh = new Mesh();
  const white = item.hardware === 'white';
  const color = white ? 0xf0efe9 : 0x303135;
  const depth = item.depthMm / 10;
  mesh.group([1.14, -0.15, 0.25], [], () => {
    strip(mesh, plate(depth, false), -1.14, 1.23, 0.05, color);
    strip(mesh, plate(depth, true), 0, 0.09, 0.056, color);
    const diagonal = [frame(6.7, 0.26, -5.58, 6.44, 0.365), frame(1.12, 6.7, -5.58, 6.44, 0.365)];
    strip(mesh, item.bracket === 'straight' ? { sections: diagonal } : scroll, 0, 0.082, 0.046, color);
    fastener(mesh, [-1.22, 5.72, -0.025], Math.PI / 2, 0.27, white);
    fastener(mesh, [-1.22, -0.065, 2.4], Math.PI, 0.72, white);
    fastener(mesh, [-1.22, -0.065, depth - 2.1], Math.PI, -0.33, white);
  });
  return mesh.finish();
}

// Four bracket variants, shared by every length and finish. Only translate and
// mirror their typed arrays on selection, never rebuild the bends or screw heads.
const brackets = new Map();
export function bracketMesh(item) {
  const key = [item.bracket, item.hardware, item.depthMm].join('/');
  if (!brackets.has(key)) brackets.set(key, rightBracket(item));
  return brackets.get(key);
}

export const boardBevel = 8;
export function boardMesh(item) {
  const mesh = new Mesh();
  const palette = { white: 0xf2eee6, oak: 0xce9459, wenge: 0x502e24 };
  const size = [item.lengthMm / 10, item.thicknessMm / 10, item.depthMm / 10];
  mesh.box(
    [0, size[1] / 2, 0.25 + size[2] / 2],
    size,
    palette[item.finish],
    0.16,
    item.finish === 'wenge' ? darkWood : wood,
    boardBevel
  );
  return mesh.finish();
}

export function kitMesh(item, separated = 0) {
  const board = boardMesh(item),
    bracket = bracketMesh(item);
  const vertices = new Float32Array((board.vertices.length + 2 * bracket.vertices.length) * item.pack);
  const indices = new Uint32Array((board.indices.length + 2 * bracket.indices.length) * item.pack);
  const motion = new Uint32Array((board.motion.length + 2 * bracket.motion.length) * item.pack);
  let offset = 0,
    index = 0,
    preview = 0;
  function copy(source, target, cursor, base, sign) {
    for (let i = 0; i < source.length; i += 3) {
      target[cursor++] = base + source[i];
      target[cursor++] = base + source[i + (sign === 1 ? 1 : 2)];
      target[cursor++] = base + source[i + (sign === 1 ? 2 : 1)];
    }
    return cursor;
  }
  function place(mesh, x, y, sign) {
    const base = offset / stride;
    vertices.set(mesh.vertices, offset);
    for (let i = 0; i < mesh.vertices.length; i += stride) {
      vertices[offset] = x + vertices[offset] * sign;
      vertices[offset + 1] += y;
      vertices[offset + 3] *= sign;
      offset += stride;
    }
    index = copy(mesh.indices, indices, index, base, sign);
    preview = copy(mesh.motion, motion, preview, base, sign);
  }
  for (const level of shelfLevels(item.pack)) {
    place(board, 0, level, 1);
    for (const sign of [-1, 1]) place(bracket, sign * (item.lengthMm / 20 - 1.03 + separated), level, sign);
  }
  return { vertices, indices, motion, footprints: board.footprints };
}
