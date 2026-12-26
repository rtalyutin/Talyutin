import { Mesh, material, tau, unit } from './mesh.js';
import { vase, stack, tree, plant, bowl, frame, book, books, coffee, roundedProfile } from './props.js';

const { plaster, fabric, joinery: wood, metal, ceramic } = material;

function cushion(m, origin, size, tint, angles) {
  const [w, h, d] = size.map((v) => v / 2);
  const power = (x) => Math.sign(x) * Math.abs(x) ** 0.48;
  m.group(origin, angles, () => {
    m.surface(
      64,
      32,
      tint,
      fabric,
      (u, v) => {
        const a = u * tau,
          b = (v - 0.5) * Math.PI;
        const x = power(Math.cos(b) * Math.sin(a)),
          y = power(Math.sin(b)),
          z = power(Math.cos(b) * Math.cos(a));
        const wrinkle = 0.061 * Math.cos(21 * x + 2 * y) * y ** 8 + 0.035 * Math.sin(32 * y + 5 * x) * x ** 8;
        return [
          [w * x, h * y * (0.92 + 0.08 * x * x), d * z * (1 + wrinkle)],
          unit([x ** 3 / w, y ** 3 / h, z ** 3 / d]),
        ];
      },
      16,
      10
    );
    // Narrow piped seam following the squeezed equator of the cushion.
    m.surface(
      104,
      8,
      tint,
      fabric,
      (u, v) => {
        const a = u * tau;
        const x = power(Math.sin(a)),
          y = power(Math.cos(a));
        const c = Math.cos(v * tau),
          s = Math.sin(v * tau);
        const [nx, ny] = unit([x ** 3 / w, y ** 3 / h, 0]);
        return [
          [w * x + 0.24 * nx * c, h * y * (0.92 + 0.08 * x * x) + 0.24 * ny * c, 0.24 * s],
          [nx * c, ny * c, s],
        ];
      },
      0
    );
  });
}

function living(m) {
  m.box([63, -114, 42], [221, 27, 83], 0xc6b296, 3.8, fabric);
  for (const x of [-10, 63, 136]) {
    m.box([x, -69, 5], [73, 50, 12], 0xcdbea7, 3.8, fabric);
    cushion(m, [x, -61, 18], [73, 49, 21], 0xd4c4ae, [0, 0.16]);
    cushion(m, [x, -94, 50], [73, 17, 68], 0xd4c4ae, []);
  }
  for (const x of [-51, 177]) {
    m.box([x, -97, 43], [10, 60, 85], 0xcab79f, 3.4, fabric);
    for (const z of [8, 76]) m.rod([x, -136, z], [x, -125, z], 2.7, 0x775332, wood);
  }
  cushion(m, [20, -54, 34], [41, 41, 17], 0x8c966d, [-0.17, 0.23, 0.21]);
  cushion(m, [-24, -58, 30], [46, 46, 16], 0xe8dbc4, [0.18, 0.24, -0.16]);
  m.lathe(
    [-69, -136, 20],
    [
      [0, 0],
      [0, 11],
      [43, 14],
      [57, 13],
      [58, 12],
      [56, 0],
    ],
    0xbca887,
    ceramic
  );
  tree(m, [-64, -21, 17]);
}

function cabinet(m, y, tint = 0xb58053) {
  m.box([0, y - 1.6, 22], [188, 3.2, 44], tint, 0.29, wood);
  const height = y + 133;
  m.box([0, y - height / 2 - 1.6, 20], [186, height - 3.2, 40], 0x423528);
  m.box([0, -134.5, 20], [182, 3, 36], 0x392d22);
  for (const x of [-62, 0, 62]) {
    const h = (height - 3.25) / 3;
    for (let i = 0; i < 3; i++) {
      const top = y - 3.25 - i * h;
      m.box([x, top - h / 2, 41], [61.7, h - 0.3, 2], tint, 0.24, wood);
      m.rod([x, top - 9, 42], [x, top - 9, 43.2], 0.42, 0x443020, metal);
      m.rod([x, top - 9, 43.2], [x, top - 9, 44], 1.2, 0xa37b42, metal, 22);
    }
  }
  for (const x of [-93, 93]) m.box([x, y - height / 2 - 1.6, 20], [1, height - 3.2, 40], tint, 0.29, wood);
}

function bedroom(m) {
  for (let i = 0; i < 8; i++) {
    m.box([-10 + 16 * i, -59, 6], [15.94, 58, 12], 0xc29781, 2.1, fabric);
  }
  cushion(m, [21, -57, 19], [60, 47, 19], 0xffeddb, [-0.11, 0.25, -0.12]);
  cushion(m, [5, -62, 36], [44, 44, 18], 0xc68968, [0.1, 0.2, 0.08]);
  m.box([46, -109, 99], [128, 43, 198], 0xa87f69, 3, fabric);
  m.box([46, -84, 104], [128, 16, 184], 0xe7d8c8, 4, fabric);
  cushion(m, [46, -75, 124], [138, 13, 157], 0xf1dfd0, []);
  cushion(m, [46, -69, 94], [139, 7, 66], 0xbb826a, []);
  m.box([-43, -58, 17], [44, 24, 34], 0xc39265, 1, wood);
  for (const x of [-62, -24]) for (const z of [3, 31]) m.rod([x, -136, z], [x, -70, z], 1.65, 0x915c35, wood);
  m.footprint([-40, -46, 14], 6);
  m.lathe(
    [-40, -46, 14],
    [
      [0, 0],
      [0, 6],
      [3, 7],
      [9, 2],
      [13, 1.3],
    ],
    0xa26b43,
    ceramic
  );
  m.lathe(
    [-40, -35, 14],
    [
      [0, 0],
      [0, 11],
      [13, 6.6],
      [13, 0],
    ],
    0xffe6bf,
    material.light,
    48
  );
}

function kitchen(m) {
  m.box([0, -31, 0.05], [400, 30, 0.1], 0xe8dfce, 0, material.tile);
  cabinet(m, -46, 0xca935a);
  m.group([28, -46, 4], [0.08, -0.14, -0.07], () => {
    m.box([0, 13, 0], [17, 26, 2], 0xa26034, 0.98, wood);
    m.box([0, 26.8, 0], [4, 7, 1.8], 0xa26034, 0.81, wood);
    m.rod([0, 28.9, 0.91], [0, 28.9, 0.94], 0.6, 0x583017);
  });
  m.lathe(
    [42, -46, 12],
    [
      [0, 0],
      [0, 5],
      [0.4, 5.4],
      [13, 5.3],
      [13.2, 4.82],
      [12, 4.6],
    ],
    0x586557,
    ceramic
  );
  m.footprint([42, -46, 12], 5.4);
  for (let i = -1; i <= 1; i++) {
    m.rod([42 + i, -38, 12], [42 + i * 6, -25 + i * 2, 12], 0.55, 0xd7a063, wood);
    m.ball([42 + i * 6, -24 + i * 2, 12], [1.65, 3, 0.54], 0xd7a063, wood);
  }
  plant(m, [-41, -46, 11], 0xd5c8aa, 1.54);
  bowl(m, [-19, -46, 21], 0x415c50, 1.65);
  for (const [x, y, z] of [
    [-24, -40, 21],
    [-16, -39, 18],
    [-18, -38, 24],
  ]) {
    m.group([x, y, z], [x * 0.5, 0.35, 0.19], () => {
      m.ball([0, 0, 0], [3.3, 3.2, 3.3], 0xe59525, material.citrus);
      m.rod([0, 3.1, 0], [0.09, 3.48, 0], 0.13, 0x64502b);
      for (let i = 0; i < 5; i++) {
        m.group([0, 3.17, 0], [(i * tau) / 5], () => {
          m.ball([0.24, 0, 0], [0.43, 0.071, 0.15], 0x627239, material.leaf, 12);
        });
      }
    });
  }
}

function nursery(m) {
  cabinet(m, -42, 0xe2be87);
  for (let i = 0; i < 6; i++) {
    m.group([-31 + i * 7.7, -38.5, 12], [-0.16], () => {
      m.footprint([0, -3.5, 0], 3.5, 3.5, false);
      m.box([0, 0, 0], [7, 7, 7], [0xc8856a, 0xe6b865, 0x889f8c][i % 3], 0.48, wood);
      if (i % 2 === 0) m.ball([0, 0, 3.5], [1.92, 1.92, 0.1], 0xffedd6);
    });
  }
  frame(m, [28, -42, 3], 16, 20, 0xf5ebd6);
  for (const [x, h, s] of [
    [-32, 34, 1],
    [29, 46, 0.8],
  ]) {
    for (const [dx, dy, r] of [
      [-5, 0, 4],
      [0, 1.4, 5],
      [5, 0, 3.5],
    ]) {
      m.ball([x + dx * s, h + dy * s, 1.1], [r * s, r * s, 0.95], 0xf1eddd);
    }
  }
}

function office(m) {
  for (let x = 47; x <= 110; x += 3.8) m.box([x, 0, 1.4], [3.45, 220, 2.8], 0x70442d, 0.17, wood);
  m.box([0, -47, 30], [204, 4, 60], 0x9b6239, 0.32, wood);
  for (const x of [-99, 99]) for (const z of [3, 57]) m.box([x, -92.5, z], [3, 87, 3], 0x272927, 0.25, metal);
  m.footprint([-43, -45, 10], 8);
  m.rod([-43, -45, 10], [-43, -44, 10], 8, 0x2d2927, metal, 30);
  m.rod([-43, -44, 10], [-43, -25, 10], 0.48, 0xb38a4c, metal);
  m.rod([-43, -25, 10], [-34, -18, 10], 0.48, 0xb38a4c, metal);
  m.group([-34, -18, 10], [0.02, 0, 0.52], () => {
    m.lathe(
      [0, -9, 0],
      [
        [0, 7.3],
        [0.4, 7.4],
        [5, 5],
        [8, 3.2],
        [9, 2.3],
        [9, 0],
      ],
      0x2e3332,
      metal
    );
    m.ball([0, -8, 0], [4.4, 3.7, 4.4], 0xffe4b7, material.light);
  });
  m.group([12, -45, 19], [0.03], () => {
    m.footprint([0, 0, 8], 21, 13.5, false);
    m.box([0, 0.6, 8], [42, 1.2, 27], 0x797875, 0.4, metal);
    m.box([0, 1.215, 15.95], [13, 0.04, 7.3], 0x666665, 0.018, metal);
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < 14; col++) {
        if (row === 4 && col > 3 && col < 10) continue;
        m.box([(col - 6.5) * 2.5, 1.28, -0.45 + row * 2.35], [2.25, 0.18, 2.1], 0x272929);
      }
    }
    m.box([0, 1.28, 8.95], [14.72, 0.18, 2.1], 0x272929);
    m.group([0, 1.2, -4], [0, -0.17], () => {
      m.box([0, 12, 0], [42, 24, 0.98], 0x222524, 0.48, metal);
      m.box([0, 12, 0.51], [40, 22, 0.12], 0x314349);
    });
  });
  plant(m, [42, -45, 14], 0xcdc0a8, 1.31);
}

function hall(m) {
  cabinet(m, -42, 0x93603e);
  // Round mirror and a console below the shelf.
  m.rod([-76, 1, 0], [-76, 1, 2], 33, 0x967649, metal, 90);
  m.rod([-76, 1, 2], [-76, 1, 2.1], 31.4, 0xbacaca, material.mirror, 90);
  vase(m, [-36, -42, 14], { height: 9, tint: 0xd9c4a4 });
  bowl(m, [3, -42, 14], 0x6a4432, 1.6);
  stack(m, 36, -42, 15, 19);
}

const styles = {
  living: [0x797f68, living],
  bedroom: [0xcbb4a7, bedroom],
  kitchen: [0xb7aa96, kitchen],
  nursery: [0x90adbb, nursery],
  office: [0x747873, office],
  hall: [0xb5795c, hall],
};

export function roomMesh(room) {
  const m = new Mesh();
  const [tint, draw] = styles[room];
  // The full envelope remains visible even at the widest orbit on a tall screen.
  m.box([0, 14, -1], [400, 300, 2], tint, 0, plaster);
  m.box([0, -137, 165], [400, 2, 330], 0xc4986e, 0, material.floor);
  m.box([0, 165, 165], [400, 2, 330], 0xf0ebe3, 0, plaster);
  m.box([0, 14, 331], [400, 300, 2], 0xe3dbcf, 0, plaster);
  m.box([0, -132, 0.6], [400, 8, 1.2], 0xe3dbcf, 0.1);
  for (const x of [-201, 201]) {
    m.box([x, 14, 165], [2, 300, 330], 0xe0dacf, 0, plaster);
    m.box([x * 0.991, -132, 165], [1.7, 8, 330], 0xe3dbcf, 0.1);
  }
  for (const z of [84, 152, 220]) {
    m.box([-199, 18, z], [2, 180, 67.8], 0xf2eee6, 0, material.light);
    for (const y of [-70, 56, 106]) m.box([-197.5, y, z], [4, 4, 68], 0xe8dfce);
    for (const side of [-1, 1]) m.box([-197.5, 18, z + side * 33], [4, 180, 2], 0xe8dfce);
  }
  for (const z of [48, 252])
    m.surface(72, 1, 0xe4ddca, fabric, (u, v) => {
      const t = u * tau * 6;
      return [[-187 + 4.4 * Math.cos(t), -134 + 272 * v, z + (u - 0.5) * 53], unit([1, 0, 3 * Math.sin(t)])];
    });
  draw(m);
  return m.finish();
}

function toy(m, x, y) {
  m.footprint([x, y, 9], 5, 4);
  const fur = 0xc0895d,
    pad = 0xeec995;
  const ball = (a, b, z, w, h, d, c) => m.ball([x + a, y + b, z], [w, h, d], c, fabric, 36);
  for (const i of [-1, 1]) {
    ball(3.35 * i, 13.4, 7, 1.74, 1.84, 1.2, fur);
    ball(3.35 * i, 13.4, 7.6, 1.28, 1.37, 0.78, pad);
    ball(4.21 * i, 5.2, 8, 1.61, 2.78, 1.65, fur);
    ball(3.21 * i, 2, 10, 2.05, 2, 2.85, fur);
    ball(3.21 * i, 2, 12.31, 1.32, 1.42, 0.65, pad);
    for (let toe = -1; toe <= 1; toe++)
      ball(
        3.21 * i + 0.51 * toe,
        2.52 - 0.11 * toe ** 2,
        12.88 - 0.07 * toe ** 2,
        0.15,
        0.23,
        0.09,
        0xb87e53
      );
  }
  ball(0, 5.18, 7, 4.34, 4.96, 3.81, fur);
  ball(0, 5.18, 9.78, 2.72, 3.17, 1.4, pad);
  ball(0, 10.6, 7.75, 4.75, 4.34, 3.96, fur);
  ball(0, 9.35, 11, 2.26, 1.82, 1.65, pad);
  for (const i of [-1, 1]) {
    m.ball([x + i * 1.72, y + 11.38, 11.37], [0.35, 0.42, 0.3], 0x2c1d18, ceramic);
    m.ball([x + i * 1.72 - 0.11, y + 11.51, 11.62], [0.068, 0.068, 0.04], 0xfff2d9, material.light, 12);
    m.rod([x, y + 9.27, 12.67], [x + i * 0.43, y + 9.42, 12.63], 0.058, 0x684431, fabric, 10);
  }
  m.rod([x, y + 9.27, 12.67], [x, y + 9.83, 12.69], 0.048, 0x684431, fabric, 10);
  ball(0, 9.97, 12.5, 0.7, 0.5, 0.5, 0x482919);
}

function tins(m, x, y) {
  for (const i of [-1, 1]) {
    const h = i === 1 ? 10 : 7.8;
    m.footprint([x + i * 4.2, y, 7], 3.45);
    m.lathe(
      [x + i * 4.2, y, 7],
      roundedProfile([
        [0, 0, 0],
        [0, 2.92, 0],
        [0.19, 3.31, 0],
        [0.44, 3.47, 0],
        [0.85, 3.47, 0.038],
        [h - 1, 3.47, 0.038],
        [h - 0.53, 3.47, 0],
        [h - 0.32, 3.48, 0],
        [h, 3.15, 0],
        [h, 0, 0],
      ]),
      i === 1 ? 0x93492b : 0x5d715e,
      ceramic,
      144,
      24
    );
    m.lathe(
      [x + i * 4.2, y + h, 7],
      roundedProfile([
        [-0.03, 0],
        [-0.03, 2.88],
        [0.046, 3.19],
        [0.11, 3.52],
        [0.88, 3.52],
        [1, 3.38],
        [1, 0],
      ]),
      0xc59050,
      wood,
      64
    );
    m.rod([x + i * 4.2, y + h - 0.11, 7], [x + i * 4.2, y + h + 0.09, 7], 3.29, 0x53432e, metal, 64);
    m.ball([x + i * 4.2, y + h + 1.24, 7], [0.81, 0.68, 0.81], 0xa67247, wood);
  }
}

export function decorMesh(room, item) {
  const m = new Mesh();
  const x = item.lengthMm / 50;
  const pair = item.pack === 2,
    y = pair ? -12 : 2;
  switch (room) {
    case 'living':
      vase(m, [-x, pair ? 16 : 2, 7], { height: pair ? 9 : 11 });
      stack(m, x, y, 7, Math.min(16, 1.68 * x));
      if (pair) frame(m, [-x - 4, y, 2], 11, 14);
      break;
    case 'bedroom':
      frame(m, [x - 4, pair ? 16 : y, 1], 14, 17, 0x895b39);
      vase(m, [-x, y, 7], { height: 9, tint: 0xdfb798, greenery: false });
      if (pair) stack(m, x, y, 7, 13);
      break;
    case 'kitchen':
      tins(m, x, pair ? 16 : y);
      coffee(m, -x - 2, y, 7, 0xf4debb);
      if (pair) {
        coffee(m, -x + 7, y, 7, 0xf1dfbf, 0.84);
        plant(m, [x + 1, y, 7], 0xcdab80, 0.88);
      }
      break;
    case 'nursery':
      toy(m, -x, pair ? 16 : y);
      m.footprint([x, y, 7], 6, 5, false);
      book(m, [x, y, 7], 0xca7556, 12, 1.72);
      book(m, [x, y + 1.72, 7], 0xffe0b0, 11.5, 1.78, -0.1);
      m.ball([x, y + 6.6, 7], [3.1, 3.1, 3.1], 0xdc9d3e);
      if (pair) frame(m, [-x - 3, y, 1], 11, 15, 0xe7d1aa);
      break;
    case 'office':
      books(m, -x, pair ? 16 : y, 7);
      plant(m, [x, y, 7], 0xe0d5c2, 0.85);
      if (pair) stack(m, -x, y, 7, 14);
      break;
    case 'hall':
      bowl(m, [-x, y, 7], 0xefcfac, 0.96);
      frame(m, [x - 6, pair ? 16 : y, 1], 12, 14, 0x583c2e);
      if (pair) vase(m, [x, y, 6], { tint: 0x454239, greenery: false });
      break;
  }
  return m.finish();
}
