// Typological reconstruction. The inventory distinguishes the mezzanine,
// but does not fix the spacing of the windows, paint or roof pitch.
const halfWidth = 6,
  halfDepth = 4,
  step = 1.04,
  front = 5.57;
export const wingWalls = [
  [-halfWidth, -halfDepth],
  [halfWidth, -halfDepth],
  [halfWidth, halfDepth],
  [step, halfDepth],
  [step, front],
  [-step, front],
  [-step, halfDepth],
  [-halfWidth, halfDepth],
];

export function upravaWing(id, mezzanine = false) {
  const data = [];
  const boards = mezzanine
    ? [
        [218, 175, 117, 6],
        [223, 182, 123, 6],
        [215, 171, 113, 6],
      ]
    : [
        [166, 125, 88, 6],
        [177, 134, 93, 6],
        [172, 129, 89, 6],
      ];
  const trim = mezzanine ? [248, 233, 196] : [220, 193, 148],
    inlay = mezzanine ? [78, 118, 111] : [112, 78, 54],
    wood = [108, 72, 50, 6],
    shadow = [68, 51, 43],
    glass = [55, 74, 83, 5],
    roof = mezzanine ? [69, 106, 98, 7] : [100, 91, 83, 7],
    flashing = mezzanine ? [98, 134, 121] : [126, 117, 104],
    brick = [162, 93, 69, 8],
    stone = [159, 144, 121];
  const eave = 3.8,
    upperWidth = 2.5;

  function face(paint, a, b, c, d) {
    const [r, g, blue, kind = 14] = paint;
    const packed = r | (g << 8) | (blue << 16) | (kind << 24);
    for (const p of d ? [a, b, c, c, d, a] : [a, b, c]) data.push(...p, packed, id);
  }
  function box(x, X, y, Y, z, Z, paint, top = paint) {
    const a = [x, y, z],
      b = [X, y, z],
      c = [X, Y, z],
      d = [x, Y, z];
    const e = [x, y, Z],
      f = [X, y, Z],
      g = [X, Y, Z],
      h = [x, Y, Z];
    face(paint, a, b, f, e);
    face(paint, b, c, g, f);
    face(paint, c, d, h, g);
    face(paint, d, a, e, h);
    face(top, e, f, g, h);
  }

  // u runs left to right when facing the wall. Positive v projects out.
  function wall(nx, ny, distance, span, low, high, axes, entrance = false) {
    const upper = low === eave;
    const at = (u, v, z) => [nx * (distance + v) - ny * u, ny * (distance + v) + nx * u, z];
    function panel(l, r, b, t, v, color) {
      face(color, at(l, v, b), at(r, v, b), at(r, v, t), at(l, v, t));
    }
    function relief(l, r, b, t, v, color, back = 0) {
      panel(l, r, b, t, v, color);
      face(color, at(l, v, t), at(r, v, t), at(r, back, t), at(l, back, t));
      face(wood, at(l, back, b), at(r, back, b), at(r, v, b), at(l, v, b));
      for (const x of [l, r]) face(color, at(x, back, b), at(x, v, b), at(x, v, t), at(x, back, t));
    }
    // Clip each weatherboard at the jambs. The lap casts its own shadow
    // even on the close-up card, which does not use the city's shaders.
    const pitch = (high - low) / (upper ? 15 : 17);
    function siding(l, r, base, top) {
      for (let i = 0; low + i * pitch < top; i++) {
        const z = low + i * pitch;
        const b = Math.max(z, base),
          t = Math.min(z + pitch, top);
        if (t - b < 0.001) continue;
        const paint = boards[(i * 7 + Math.floor(i / 3)) % boards.length];
        face(paint, at(l, 0.024, b), at(r, 0.024, b), at(r, 0, t), at(l, 0, t));
        face(wood, at(l, 0, b), at(r, 0, b), at(r, 0.024, b), at(l, 0.024, b));
      }
    }
    let start = -span;
    for (const x of axes) {
      const door = entrance && x === 0;
      const radius = door ? 0.62 : upper ? 0.42 : 0.53;
      const l = x - radius,
        r = x + radius;
      const b = door ? low : low + (upper ? 0.61 : 0.78);
      const t = high - (upper ? 0.64 : 0.83);
      siding(start, l, low, high);
      siding(l, r, low, b);
      siding(l, r, t, high);
      start = r;

      relief(l - 0.13, l, b, t, 0.092, trim, -0.13);
      relief(r, r + 0.13, b, t, 0.092, trim, -0.13);
      relief(l, r, t, t + 0.13, 0.094, trim, -0.13);
      relief(l - 0.18, r + 0.18, t + 0.13, t + 0.21, 0.15, inlay);
      relief(l - 0.22, r + 0.22, t + 0.21, t + 0.27, 0.195, trim);
      relief(l - 0.16, r + 0.16, b - 0.085, b, 0.16, door ? wood : trim, -0.13);
      const transom = t - 0.43;
      panel(l, r, b, t, -0.12, glass);
      for (const u of [l, x - 0.026, r - 0.052]) panel(u, u + 0.052, b, t, -0.077, door ? wood : trim);
      for (const z of [b, transom, t - 0.05]) panel(l, r, z, z + 0.05, -0.06, door ? wood : trim);
      if (door) {
        for (const side of [-1, 1]) {
          const center = 0.31 * side;
          panel(center - 0.302, center + 0.302, b, transom, -0.043, wood);
          for (const [bottom, top] of [
            [b + 0.15, b + 0.68],
            [b + 0.86, transom - 0.12],
          ]) {
            panel(center - 0.222, center + 0.222, bottom, top, -0.024, shadow);
            panel(center - 0.18, center + 0.18, bottom + 0.05, top - 0.05, -0.008, [139, 94, 65]);
          }
        }
        relief(0.062, 0.103, 1.33, 1.61, 0.046, [206, 154, 78], -0.043);
      } else {
        panel(l, r, b + 0.5, b + 0.535, -0.055, trim);
        if (mezzanine) {
          relief(l + 0.04, r - 0.04, b - 0.23, b - 0.085, 0.069, inlay);
          for (const u of [l - 0.067, r + 0.067]) {
            panel(u - 0.021, u + 0.021, b + 0.1, t - 0.1, 0.109, inlay);
            relief(u - 0.05, u + 0.05, b - 0.28, b - 0.085, 0.117, trim);
          }
        }
      }
    }
    siding(start, span, low, high);
    for (const u of [-span, span - 0.19]) relief(u, u + 0.19, low, high - 0.24, 0.067, trim);
    relief(-span, span, high - 0.24, high - 0.15, 0.091, inlay);
    relief(-span, span, high - 0.15, high, 0.15, trim);
  }

  const base = 0.51;
  box(-6.035, 6.035, -4.035, 4.035, -0.85, base, stone, wood);
  for (const side of [-1, 1]) {
    wall(0, side, halfDepth, halfWidth, base, eave, [-4.6, -2.29, 0, 2.29, 4.6], side === 1);
    wall(side, 0, halfWidth, halfDepth, base, eave, [-2.46, 0, 2.46]);
  }
  // Steps, landing and a lean-to porch. Posts sit on the landing.
  for (let i = 0; i < 3; i++)
    box(
      -step,
      step,
      halfDepth + 0.04,
      front - i * 0.29,
      i ? i * 0.17 : -0.45,
      (i + 1) * 0.17,
      wood,
      boards[0]
    );
  for (const s of [-1, 1]) {
    const x = s * 0.86;
    box(x - 0.065, x + 0.065, 4.69, 4.82, base, 3.04, trim);
    for (const z of [base, 2.85]) box(x - 0.093, x + 0.093, 4.662, 4.848, z, z + 0.15, inlay);
  }
  box(-1.13, 1.13, 4.68, 4.96, 3, 3.13, trim);
  face(roof, [-1.21, 4, 3.52], [1.21, 4, 3.52], [1.21, 5.17, 3.06], [-1.21, 5.17, 3.06]);
  face(flashing, [-1.21, 5.17, 2.98], [1.21, 5.17, 2.98], [1.21, 5.17, 3.06], [-1.21, 5.17, 3.06]);

  // With the mezzanine the two hips terminate against its walls, leaving
  // a clear opening in the lower roof instead of cutting through windows.
  const rim = 6.43,
    depth = 4.43,
    hip = 3.05,
    ridge = 5.89;
  const inner = mezzanine ? upperWidth : 0;
  for (const s of [-1, 1]) {
    const peak = [s * hip, 0, ridge];
    face(roof, [s * rim, -depth, eave], [s * rim, depth, eave], peak);
    for (const side of [-1, 1]) {
      const y = side * depth;
      face(roof, [s * inner, y, eave], [s * rim, y, eave], peak, [s * inner, 0, ridge]);
      face(
        flashing,
        [s * hip, 0, ridge + 0.034],
        [s * rim, y, eave + 0.034],
        [s * (rim - 0.08), y, eave],
        [s * (hip - 0.08), 0, ridge]
      );
    }
  }
  const sections = mezzanine
    ? [
        [-rim, -inner],
        [inner, rim],
      ]
    : [[-rim, rim]];
  for (const [from, to] of sections) {
    box(from, to, -depth, depth, eave - 0.115, eave, wood);
    box(Math.max(from, -hip), Math.min(to, hip), -0.058, 0.058, ridge - 0.04, ridge + 0.05, flashing);
  }
  if (mezzanine) {
    const cornice = 6.56,
      top = 7.98,
      edge = 2.87;
    for (const s of [-1, 1]) {
      wall(0, s, halfDepth, upperWidth, eave, cornice, [-1.49, 0, 1.49]);
      wall(s, 0, upperWidth, halfDepth, eave, cornice, []);
      const y = s * halfDepth;
      face(boards[1], [-edge, y, cornice], [edge, y, cornice], [0, y, top]);
      // Diamond vent and a narrow painted verge at each gable.
      for (const [v, r, color] of [
        [0.032, 0.3, trim],
        [0.061, 0.2, shadow],
      ]) {
        const Y = y + s * v,
          z = cornice + 0.51;
        face(color, [-r, Y, z], [0, Y, z + r], [r, Y, z], [0, Y, z - r]);
      }
      const end = s * depth;
      for (const x of [-edge, edge])
        face(trim, [x, end, cornice - 0.12], [0, end, top - 0.12], [0, end, top], [x, end, cornice]);
      const x = edge * s;
      face(roof, [x, -depth, cornice], [x, depth, cornice], [0, depth, top], [0, -depth, top]);
      box(
        Math.min(x, s * upperWidth),
        Math.max(x, s * upperWidth),
        -depth + 0.02,
        depth - 0.02,
        cornice - 0.12,
        cornice,
        wood
      );
    }
    box(-0.066, 0.066, -4.46, 4.46, top - 0.06, top + 0.05, flashing);
  }
  for (const s of [-1, 1]) {
    const x = s * 3.48,
      y = s * 0.56;
    box(x - 0.27, x + 0.27, y - 0.215, y + 0.215, 5.1, 6.56, brick);
    box(x - 0.34, x + 0.34, y - 0.28, y + 0.28, 6.56, 6.73, brick, stone);
    box(x - 0.18, x + 0.18, y - 0.12, y + 0.12, 6.73, 6.755, shadow);
  }
  const vertices = new Float32Array(data);
  const words = new Uint32Array(vertices.buffer);
  for (let i = 3; i < words.length; i += 5) words[i] = data[i];
  return vertices;
}
