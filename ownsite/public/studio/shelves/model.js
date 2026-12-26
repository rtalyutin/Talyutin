import { Mesh, material, unit, scale } from './mesh.js';

const { metal, wood, darkWood } = material;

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
    [1.1, 1.4],
    [2.6, 0.65],
    [4.1, 1.25],
  ],
  [
    [4.1, 1.25],
    [6.85, 2.4],
    [7.65, 5.9],
    [4.6, 7.1],
  ],
  [
    [4.6, 7.1],
    [2, 8.15],
    [0.65, 9.3],
    [1.45, 11.1],
  ],
  [
    [1.45, 11.1],
    [2.05, 12.4],
    [3.65, 11.35],
    [2.9, 10.6],
  ],
];

function ribbon(mesh, path, width, color) {
  const edges = path.map(([y, z], i) => {
    const a = path[Math.max(0, i - 1)],
      b = path[Math.min(path.length - 1, i + 1)];
    const direction = unit([0, b[0] - a[0], b[1] - a[1]]);
    const side = [0, -direction[2], direction[1]];
    return { y, z, direction, side };
  });
  const point = ({ y, z, side }, x, k) => [
    x * 0.09,
    y + (side[1] * k * width) / 2,
    z + (side[2] * k * width) / 2,
  ];
  for (const sign of [-1, 1]) {
    mesh.surface(edges.length - 1, 1, color, metal, (_, v, i) => [
      point(edges[i], sign, sign * (v * 2 - 1)),
      [sign, 0, 0],
    ]);
    mesh.surface(edges.length - 1, 1, color, metal, (_, v, i) => [
      point(edges[i], sign * (1 - 2 * v), sign),
      scale(edges[i].side, sign),
    ]);
    const end = edges.at(sign === 1 ? -1 : 0);
    mesh.surface(1, 1, color, metal, (u, v) => [
      point(end, u * 2 - 1, sign * (1 - 2 * v)),
      scale(end.direction, sign),
    ]);
  }
}

function curvedRail() {
  const points = [];
  for (const [a, b, c, d] of arch) {
    for (let i = 0; i < 16; i++) {
      const t = i / 16,
        s = 1 - t;
      points.push(a.map((x, j) => s ** 3 * x + 3 * s * s * t * b[j] + 3 * s * t * t * c[j] + t ** 3 * d[j]));
    }
  }
  return [...points, arch.at(-1)[3]];
}
const rail = curvedRail();

function bracket(mesh, item, sign, x) {
  const white = item.hardware === 'white';
  const color = white ? 0xfaf8ee : 0x262524;
  const depth = item.depthMm / 10;
  mesh.group([x, -0.15, 0.25], [], () => {
    // Folded rear mounting tab, underside support and side lip.
    mesh.box([-sign * 1.14, 3.5, -0.13], [2.46, 7, 0.21], color, 0.1, metal);
    mesh.box([-sign * 1.14, 0.04, depth / 2 - 0.14], [2.46, 0.21, depth + 0.2], color, 0.065, metal);
    mesh.box([0, 0.69, depth / 2 - 0.14], [0.18, 1.45, depth + 0.2], color, 0.087, metal);
    mesh.box([0, 3.5, 0.15], [0.18, 7, 0.72], color, 0.085, metal);
    if (item.bracket === 'straight')
      ribbon(
        mesh,
        [
          [6.75, 0.28],
          [1.12, 6.7],
        ],
        0.73,
        color
      );
    else ribbon(mesh, rail, 0.58, color);

    // Slightly domed screw heads and matching recessed cross slots.
    const inset = white ? 0x746e64 : 0x080809;
    const screw = white ? 0xe6e1d5 : 0x383837;
    function fastener(p, angles) {
      mesh.group(p, angles, () => {
        mesh.lathe(
          [0, 0, 0],
          [
            [0, 0],
            [0, 0.36],
            [0.05, 0.39],
            [0.13, 0.33],
            [0.17, 0.23],
            [0.18, 0],
          ],
          screw,
          metal,
          20
        );
        for (const shape of [
          [0.42, 0.022, 0.075],
          [0.075, 0.022, 0.42],
        ])
          mesh.box([0, 0.176, 0], shape, inset);
      });
    }
    fastener([-sign * 1.22, 5.72, -0.025], [0.18, Math.PI / 2]);
    for (const z of [2.4, depth - 2.1]) fastener([-sign * 1.22, -0.064, z], [0.2, Math.PI]);
  });
}

export function shelfLevels(pack) {
  return pack === 2 ? [14, -14] : [0];
}

// The same right bracket, centred on the orbit axis for close inspection.
export function bracketMesh(item) {
  const mesh = new Mesh();
  bracket(mesh, item, 1, 1.14);
  return mesh.finish();
}

export function kitMesh(item, separated = 0) {
  const mesh = new Mesh();
  const palette = { white: 0xf9f6ec, oak: 0xd5995b, wenge: 0x572e20 };
  const size = [item.lengthMm / 10, item.thicknessMm / 10, item.depthMm / 10];
  for (const level of shelfLevels(item.pack)) {
    mesh.group([0, level, 0], [], () => {
      mesh.box(
        [0, size[1] / 2, 0.25 + size[2] / 2],
        size,
        palette[item.finish],
        0.16,
        item.finish === 'wenge' ? darkWood : wood
      );
      for (const sign of [-1, 1]) bracket(mesh, item, sign, sign * (size[0] / 2 + 0.11 + separated));
    });
  }
  return mesh.finish();
}
