// Sovetskaya 19, building 3. The 1998 passport (plans 9–11, photos 12–16)
// supplies the fenestration. Dimensions of the relief and roof are estimates.
// Local +Y faces the entrance. The north side is on the viewer's right (-X).
const halfWidth = 7.425,
  halfDepth = 6.5,
  entrance = 8.45,
  eaves = 8.78;
const glass = [55, 75, 86, 5],
  sash = [238, 222, 188, 14],
  iron = [49, 48, 51, 14],
  door = [99, 55, 35, 14],
  roof = [105, 121, 127, 2],
  flashing = [147, 161, 163, 7];

// Counterclockwise outline. Each opening is centred relative to its wall.
const w = halfWidth,
  h = halfDepth,
  cut = 0.39;
const outline = [
  [-w + cut, -h, [[-3.18], [0, 1.38], [3.18]]],
  [w - cut, -h],
  [w, -h + cut, [[-5.22, 0.57], [-4.18, 0.57], [-2.27], [0.12], [2.51], [4.9]]],
  [w, h - cut],
  [w - cut, h, [[0.88]]],
  [2.03, h, [[0, 0.6, 'side']]],
  [2.03, entrance - cut],
  [2.03 - cut, entrance, [[0, 1.38, 'entry']]],
  [-2.03 + cut, entrance],
  [-2.03, entrance - cut, [[0, 0.6, 'side']]],
  [-2.03, h, [[-0.88]]],
  [-w + cut, h],
  [-w, h - cut, [[-4.58], [-2.29], [0], [2.29], [4.58]]],
  [-w, -h + cut],
];
export const houseWalls = outline.map(([x, y]) => [x, y]);

export function upravaHouse(id, modern = false) {
  const vertices = [];
  const brick = modern ? [232, 183, 166, 8] : [193, 95, 63, 8],
    shade = modern ? [164, 112, 99, 8] : [126, 54, 38, 8],
    trim = modern ? [255, 215, 187, 8] : [238, 173, 125, 8],
    lime = modern ? [255, 229, 205, 14] : [250, 212, 169, 14],
    base = modern ? [104, 126, 146, 14] : [108, 91, 80, 14];

  function face(paint, a, b, c, d) {
    const [r, g, blue, kind] = paint;
    const rgba = r | (g << 8) | (blue << 16) | (kind << 24);
    for (const [x, y, z] of d ? [a, b, c, c, d, a] : [a, b, c]) vertices.push(x, y, z, rgba, id);
  }

  const sides = outline.map(([x, y, openings = []], i) => {
    const [X, Y] = outline[(i + 1) % outline.length];
    const length = Math.hypot(X - x, Y - y);
    const dx = (X - x) / length,
      dy = (Y - y) / length;
    const point = (u, z, out = 0) => [(x + X) / 2 + u * dx + out * dy, (y + Y) / 2 + u * dy - out * dx, z];
    return { point, length, dx, dy, openings };
  });

  // Mitre horizontal courses at each bevel, including the two re-entrant
  // corners where the projecting stairwell meets the main volume.
  function ring(i, z, out) {
    const { dx, dy } = sides[i],
      prev = sides[(i + sides.length - 1) % sides.length];
    const [x, y] = outline[i];
    const scale = out / (1 + dx * prev.dx + dy * prev.dy);
    return [x + scale * (dy + prev.dy), y - scale * (dx + prev.dx), z];
  }

  function wall({ point, length, openings }, index) {
    const half = length / 2;
    const panel = (l, r, b, t, depth, paint) =>
      face(paint, point(l, b, depth), point(r, b, depth), point(r, t, depth), point(l, t, depth));
    function moulding(l, r, b, t, depth, paint, back = 0) {
      panel(l, r, b, t, depth, paint);
      face(paint, point(l, t, depth), point(r, t, depth), point(r, t, back), point(l, t, back));
      face(shade, point(l, b, back), point(r, b, back), point(r, b, depth), point(l, b, depth));
      for (const u of [l, r])
        face(paint, point(u, b, back), point(u, b, depth), point(u, t, depth), point(u, t, back));
    }
    function window(x, width, role, upper) {
      const l = x - width / 2,
        r = x + width / 2;
      const isDoor = role === 'entry' && !upper;
      const top = upper ? 6.92 : role === 'side' ? 2.18 : isDoor ? 2.38 : 3.14;
      const sill = upper
        ? role === 'entry'
          ? 4.43
          : width < 0.8
            ? 5.85
            : 5.04
        : isDoor
          ? 0.14
          : width < 0.8
            ? 1.49
            : 1.24;
      const b = upper ? 4.07 : -0.85,
        t = upper ? eaves : 4.07;
      panel(l, r, b, sill, 0, brick);
      panel(l, r, top, t, 0, brick);
      // Deep reveals, with the glazing set behind both the sash and the outer grille.
      for (const u of [l, r])
        face(shade, point(u, sill), point(u, sill, -0.2), point(u, top, -0.2), point(u, top));
      face(shade, point(l, top), point(r, top), point(r, top, -0.2), point(l, top, -0.2));
      panel(l, r, sill, top, -0.2, isDoor ? door : glass);
      moulding(l - 0.13, r + 0.13, sill - 0.11, sill, 0.135, isDoor ? base : trim, -0.2);
      if (isDoor) {
        moulding(l - 0.2, r + 0.2, -0.25, 0.14, 0.48, base);
        for (const u of [x - 0.32, x + 0.32]) {
          for (const z of [0.34, 1.31]) {
            panel(u - 0.26, u + 0.26, z, z + 0.86, -0.18, [151, 83, 45, 14]);
            panel(u - 0.21, u + 0.21, z + 0.055, z + 0.8, -0.16, door);
          }
          panel(u - 0.02, u + 0.02, 1.02, 1.15, -0.135, [206, 158, 78, 14]);
        }
        return;
      }
      const light = width < 0.8;
      for (const u of light ? [l, r - 0.065] : [l, x - 0.035, r - 0.065])
        panel(u, u + 0.065, sill, top, -0.163, sash);
      for (const z of light ? [sill, top - 0.07] : [sill, top - 0.07, top - (top - sill) * 0.31])
        panel(l, r, z, z + 0.07, -0.15, sash);
      if (modern) {
        for (let i = 1; i < 8; i++) {
          const u = l + (i * width) / 8;
          panel(u - 0.012, u + 0.012, sill, top, -0.045, iron);
        }
        for (const z of [sill + 0.17, top - 0.2]) panel(l, r, z, z + 0.027, -0.04, iron);
      }
      // The splayed header is formed from separate wedge-shaped bricks.
      const rise = light ? 0.23 : 0.34;
      const fan = (u, high) =>
        point(x + (u - 0.5) * (width + (high ? 0.31 : 0)), top + (high ? rise : 0), 0.047);
      const n = light ? 5 : 9;
      for (let j = 0; j < n; j++) {
        const a = j / n,
          c = (j + 1) / n;
        face(j % 2 ? trim : lime, fan(a, false), fan(c, false), fan(c, true), fan(a, true));
      }
      face(shade, point(l, top), point(r, top), fan(1, false), fan(0, false));
      moulding(l - 0.1, r + 0.1, sill - 0.035, sill + 0.012, 0.16, flashing);
    }
    for (const upper of [false, true]) {
      let end = -half;
      for (const [x, width = 1.04, role] of openings) {
        if (upper && role === 'side') continue;
        panel(end, x - width / 2, upper ? 4.07 : -0.85, upper ? eaves : 4.07, 0, brick);
        window(x, width, role, upper);
        end = x + width / 2;
      }
      panel(end, half, upper ? 4.07 : -0.85, upper ? eaves : 4.07, 0, brick);
    }
    const front = openings[0]?.[2] === 'entry';
    if (front) {
      for (const sign of [-1, 1]) {
        const u = sign * 1.04;
        moulding(u - 0.26, u + 0.26, -0.25, 2.52, 0.14, brick);
        moulding(u - 0.3, u + 0.3, -0.35, 0.6, 0.22, base);
        moulding(u - 0.35, u + 0.35, 2.42, 2.54, 0.23, trim);
      }
      moulding(-1.3, 1.3, 2.54, 3.04, 0.13, brick);
      moulding(-1.38, 1.38, 3.04, 3.2, 0.2, trim);
      face(brick, point(-1.31, 3.2, 0.09), point(1.31, 3.2, 0.09), point(0, 3.86, 0.09));
      for (const s of [-1, 1]) {
        face(
          trim,
          point(0, 3.73, 0.21),
          point(s * 1.34, 3.09, 0.21),
          point(s * 1.34, 3.23, 0.21),
          point(0, 3.87, 0.21)
        );
        face(
          flashing,
          point(0, 3.87),
          point(s * 1.34, 3.23),
          point(s * 1.34, 3.23, 0.21),
          point(0, 3.87, 0.21)
        );
      }
    }
    const next = (index + 1) % sides.length;
    const strip = (b, d, t, D, color) =>
      face(color, ring(index, b, d), ring(next, b, d), ring(next, t, D), ring(index, t, D));
    if (!front) {
      strip(-0.88, 0.06, 0.55, 0.06, base);
      strip(0.55, 0.06, 0.63, 0, trim);
    }
    // Stepped cornice and belt course.
    for (const [b, t, d, D, color] of [
      [3.92, 4.03, 0, 0.09, shade],
      [4.03, 4.14, 0.09, 0.14, trim],
      [4.14, 4.18, 0.14, 0, modern ? iron : lime],
      [7.54, 7.61, 0, 0.065, trim],
      [7.61, 7.68, 0.065, 0.025, lime],
      [7.68, 8.13, 0.025, 0.025, shade],
      [8.13, 8.2, 0.025, 0.09, lime],
      [8.2, 8.41, 0.09, 0.15, brick],
      [8.41, 8.47, 0.15, 0.2, trim],
      [8.47, 8.53, 0.2, 0.2, shade],
      [8.53, 8.58, 0.2, 0.26, lime],
      [8.58, 8.72, 0.26, 0.26, brick],
      [8.72, eaves, 0.26, 0.34, iron],
    ])
      strip(b, d, t, D, color);
    // Staggered crosses and pairs of half-crosses in the brick frieze.
    const count = Math.max(1, Math.round(length / 0.85)),
      step = length / count;
    for (let i = 0; i < count; i++) {
      const centre = -half + (i + 0.5) * step;
      for (const [shift, width, b, t] of [
        [0, 0.22, 7.85, 7.96],
        [0, 0.1, 7.76, 7.85],
        [0, 0.1, 7.96, 8.05],
        [-0.38, 0.12, 8.04, 8.13],
        [-0.38, 0.066, 7.96, 8.04],
        [0.38, 0.12, 7.68, 7.77],
        [0.38, 0.066, 7.77, 7.85],
      ]) {
        const x = centre + shift * step;
        panel(x - width * step, x + width * step, b, t, 0.075, lime);
        face(
          trim,
          point(x - width * step, b, 0.025),
          point(x + width * step, b, 0.025),
          point(x + width * step, b, 0.075),
          point(x - width * step, b, 0.075)
        );
      }
    }
  }
  sides.forEach(wall);

  // The main hipped roof and the shorter hip over the stairwell share
  // a valley on each side. Its upper end lies on the main east slope.
  const leftRidge = [-1.3, 0, 10.48],
    rightRidge = [1.3, 0, 10.48];
  const edge = (i) => ring(i, eaves, 0.34);
  face(roof, edge(0), edge(1), rightRidge, leftRidge);
  for (const i of [1, 2, 3]) face(roof, edge(i), edge(i + 1), rightRidge);
  for (const i of [11, 12, 13]) face(roof, edge(i), edge((i + 1) % sides.length), leftRidge);
  const valley = [0, 4.47, eaves + (10.48 - eaves) * (1 - 4.47 / (h + 0.34))];
  face(roof, edge(4), edge(5), valley, rightRidge);
  face(roof, edge(10), edge(11), leftRidge, valley);
  face(roof, rightRidge, valley, leftRidge);
  const peak = [0, 6.24, valley[2]];
  face(roof, edge(5), edge(6), peak, valley);
  for (const i of [6, 7, 8]) face(roof, edge(i), edge(i + 1), peak);
  face(roof, edge(9), edge(10), valley, peak);
  // Louvered dormer above the right-hand window, on the entrance slope.
  const bay = (x, y, z) => [x - 3.69, y, z];
  face(
    flashing,
    bay(-0.56, 6.14, 8.85),
    bay(0.56, 6.14, 8.85),
    bay(0.56, 6.14, 9.52),
    bay(-0.56, 6.14, 9.52)
  );
  face(flashing, bay(-0.56, 6.14, 9.52), bay(0.56, 6.14, 9.52), bay(0, 6.14, 9.91));
  face(iron, bay(-0.47, 6.16, 9.01), bay(0.47, 6.16, 9.01), bay(0.47, 6.16, 9.47), bay(-0.47, 6.16, 9.47));
  for (const s of [-1, 1]) {
    const x = s * 0.56;
    face(flashing, bay(x, 6.14, 8.85), bay(x, 3.58, 9.52), bay(x, 6.14, 9.52));
    face(roof, bay(0, 6.26, 9.94), bay(1.14 * x, 6.26, 9.5), bay(1.14 * x, 3.58, 9.5), bay(0, 2.14, 9.94));
    face(sash, bay(0, 6.26, 9.94), bay(1.14 * x, 6.26, 9.5), bay(1.14 * x, 6.26, 9.43), bay(0, 6.26, 9.87));
    if (modern) {
      const end = entrance + 1.36;
      const edge = s * 1.57;
      face(iron, [0, entrance, 4.18], [edge, entrance, 3.49], [edge, end, 3.49], [0, end, 4.18]);
      face(iron, [0, end, 4.18], [edge, end, 3.49], [edge, end, 3.4], [0, end, 4.09]);
      face(iron, [0, end, 3.38], [edge, end, 3.38], [edge, end, 3.31], [0, end, 3.31]);
      const u = s * 1.36;
      face(iron, [u, entrance, 2.28], [u, end, 3.39], [u, end, 3.49], [u, entrance, 2.38]);
      face(iron, [u, entrance, 3.42], [u, end, 3.42], [u, end, 3.54], [u, entrance, 3.54]);
    }
  }
  const result = new Float32Array(vertices);
  const words = new Uint32Array(result.buffer);
  for (let i = 3; i < result.length; i += 5) words[i] = vertices[i];
  return result;
}
