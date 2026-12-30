// North elevation towards the theatre, east and west returns towards the tower.
// Five bays per section, corner pediments, balcony and later extra storey follow
// pastvu.com/p/2169418, /207835 and /208514. The court and the earlier Berlin
// hotel are estimates within the same plot, not surveyed floor plans.
const east = 16.5,
  front = 22.55,
  back = -24,
  bevel = 1.75,
  centre = 6.25,
  court = 11.6,
  low = 8.55,
  high = 11.48;

export const kokuevWalls = [
  [-east, back],
  [-centre, back],
  [-centre, court],
  [centre, court],
  [centre, back],
  [east, back],
  [east, front - bevel],
  [east - bevel, front],
  [-east + bevel, front],
  [-east, front - bevel],
];

// Strokes on a 2 by 4 grid, from the bottom left of each sign letter.
// Geometry keeps the lettering visible in the atlas and the object viewer.
const lettering = {
  А: [
    [0, 0, 1, 4, 2, 0],
    [0.4, 1.5, 1.6, 1.5],
  ],
  Б: [[2, 4, 0, 4, 0, 0, 2, 0, 2, 2, 0, 2]],
  В: [
    [0, 0, 0, 4, 1.6, 4, 2, 3.5, 2, 2.5, 1.6, 2, 0, 2],
    [1.6, 2, 2, 1.5, 2, 0.5, 1.6, 0, 0, 0],
  ],
  Г: [[0, 0, 0, 4, 2, 4]],
  Е: [
    [2, 4, 0, 4, 0, 0, 2, 0],
    [0, 2, 1.6, 2],
  ],
  З: [
    [0, 3.55, 0.5, 4, 1.6, 4, 2, 3.5, 2, 2.5, 1.6, 2, 0.75, 2],
    [1.6, 2, 2, 1.5, 2, 0.5, 1.6, 0, 0.5, 0, 0, 0.45],
  ],
  Й: [
    [0, 4, 0, 0, 2, 4, 2, 0],
    [0.5, 4.7, 1, 4.46, 1.5, 4.7],
  ],
  Ы: [
    [0, 4, 0, 0, 1.1, 0, 1.1, 2, 0, 2],
    [2, 4, 2, 0],
  ],
  И: [[0, 4, 0, 0, 2, 4, 2, 0]],
  К: [
    [0, 4, 0, 0],
    [2, 4, 0, 2, 2, 0],
  ],
  Л: [[0, 0, 0.7, 4, 2, 4, 2, 0]],
  М: [[0, 0, 0, 4, 1, 2, 2, 4, 2, 0]],
  Н: [
    [0, 0, 0, 4],
    [0, 2, 2, 2],
    [2, 0, 2, 4],
  ],
  О: [[0, 0.5, 0, 3.5, 0.5, 4, 1.5, 4, 2, 3.5, 2, 0.5, 1.5, 0, 0.5, 0, 0, 0.5]],
  Р: [[0, 0, 0, 4, 1.6, 4, 2, 3.5, 2, 2.5, 1.6, 2, 0, 2]],
  С: [[2, 3.3, 1.5, 4, 0.5, 4, 0, 3.5, 0, 0.5, 0.5, 0, 1.5, 0, 2, 0.7]],
  Т: [
    [0, 4, 2, 4],
    [1, 4, 1, 0],
  ],
  У: [
    [0, 4, 1.15, 1.4],
    [2, 4, 0.7, 0, 0, 0],
  ],
  Ц: [
    [0, 4, 0, 0, 2, 0, 2, 4],
    [2, 0, 2.35, 0, 2.35, -0.65],
  ],
  Ъ: [[0, 4, 0.55, 4, 0.55, 0, 1.65, 0, 2, 0.5, 2, 1.5, 1.65, 2, 0.55, 2]],
  Ь: [[0, 4, 0, 0, 1.6, 0, 2, 0.5, 2, 1.5, 1.6, 2, 0, 2]],
  Я: [
    [2, 0, 2, 4, 0.4, 4, 0, 3.5, 0, 2.5, 0.4, 2, 2, 2],
    [1.4, 2, 0, 0],
  ],
};

export function kokuevMesh(id, stage) {
  if (!['berlin', 'kokuev', 'central', 'closed'].includes(stage))
    throw new RangeError('Неизвестный период гостиницы Кокуева');
  const data = [];
  const early = stage === 'berlin',
    soviet = stage === 'central' || stage === 'closed',
    middle = early ? low : high,
    eastern = soviet ? high : low;
  const plaster = soviet ? [218, 200, 163] : [238, 211, 167],
    lime = [255, 238, 205],
    relief = [241, 222, 193],
    shade = [163, 134, 103],
    granite = [139, 133, 121],
    glass = [54, 73, 82, 5],
    iron = [49, 51, 50],
    oak = [92, 55, 33],
    crimson = [115, 33, 26],
    gold = [255, 216, 139],
    metal = soviet ? [107, 120, 128, 7] : [82, 105, 93, 7],
    seam = soviet ? [139, 150, 155, 7] : [111, 134, 117, 7];

  function face([r, g, blue, kind = 14], a, b, c, d) {
    const paint = r | (g << 8) | (blue << 16) | (kind << 24);
    for (const point of d ? [a, b, c, c, d, a] : [a, b, c]) data.push(...point, paint, id);
  }

  // Each facade runs from the observer's left to right. Positive depth
  // projects into the street. The two chamfers share the same bay details.
  function wall([x, y], [X, Y], height, count, role = 'yard') {
    const length = Math.hypot(X - x, Y - y),
      dx = (X - x) / length,
      dy = (Y - y) / length;
    const at = (u, z, out = 0) => [(x + X) / 2 + dx * u + dy * out, (y + Y) / 2 + dy * u - dx * out, z];
    const panel = (l, r, b, t, d, color) => face(color, at(l, b, d), at(r, b, d), at(r, t, d), at(l, t, d));
    const half = length / 2,
      step = length / count;
    const main = role === 'middle',
      street = role !== 'yard',
      corner = role === 'corner',
      side = role === 'west' || role === 'east';

    function shelf(l, r, b, t, d, color, base = 0) {
      panel(l, r, b, t, d, color);
      face(color, at(l, t, d), at(r, t, d), at(r, t, base), at(l, t, base));
      face(shade, at(l, b, base), at(r, b, base), at(r, b, d), at(l, b, d));
      for (const u of [l, r]) face(color, at(u, b, base), at(u, b, d), at(u, t, d), at(u, t, base));
    }

    function arch(u, z, w, h, color, round = false) {
      const rim = (angle, extra, depth) =>
        at(u + (w + extra) * Math.cos(angle), z + (h + extra) * Math.sin(angle), depth);
      for (let i = 0; i < (round ? 20 : 10); i++) {
        const a = (i * Math.PI) / 10,
          b = ((i + 1) * Math.PI) / 10;
        face(color, at(u, z, 0.068), rim(a, 0, 0.068), rim(b, 0, 0.068));
        face(lime, rim(a, 0.115, 0.14), rim(b, 0.115, 0.14), rim(b, 0, 0.14), rim(a, 0, 0.14));
        face(shade, rim(a, 0, 0.14), rim(b, 0, 0.14), rim(b, 0, 0.068), rim(a, 0, 0.068));
      }
    }

    function sign(text, u, z, w, h, depth, color = gold) {
      const advance = w / text.length;
      for (const [i, char] of [...text].entries()) {
        if (char === ' ') continue;
        const left = u - w / 2 + (i + 0.18) * advance;
        for (const path of lettering[char]) {
          for (let j = 2; j < path.length; j += 2) {
            const a = left + path[j - 2] * advance * 0.32,
              b = z + (path[j - 1] * h) / 4;
            const dx = (path[j] - path[j - 2]) * advance * 0.32,
              dz = ((path[j + 1] - path[j - 1]) * h) / 4;
            const scale = (0.055 * h) / Math.hypot(dx, dz),
              du = dz * scale,
              dv = -dx * scale;
            face(
              color,
              at(a + du, b + dv, depth),
              at(a + dx + du, b + dz + dv, depth),
              at(a + dx - du, b + dz - dv, depth),
              at(a - du, b - dv, depth)
            );
          }
        }
      }
    }
    function board(text, u, z, width) {
      shelf(u - width / 2, u + width / 2, z, z + 0.78, 0.22, crimson);
      for (const y of [z + 0.04, z + 0.7]) panel(u - width / 2, u + width / 2, y, y + 0.036, 0.24, gold);
      sign(text, u, z + 0.16, width - 0.43, 0.46, 0.255);
    }

    panel(-half, half, -0.85, 0.46, 0, granite);
    panel(-half, half, 0.46, height, 0, plaster);
    for (const [b, t, d, color] of [
      [3.83, 3.96, 0.14, shade],
      [3.96, 4.14, 0.18, lime],
      [height - 0.53, height - 0.36, 0.1, relief],
      [height - 0.36, height - 0.26, 0.17, shade],
      [height - 0.26, height - 0.08, 0.26, lime],
      [height - 0.08, height, 0.32, metal],
    ])
      shelf(-half, half, b, t, d, color);
    if (height === high) shelf(-half, half, 8.12, 8.32, 0.17, lime);

    if (main || side) {
      // Rainwater pipes mark the change from the centre to the lower wings.
      const offset = half - 0.14;
      for (const u of side ? [-offset, -step * 4, step * 4, offset] : [-offset, offset]) {
        shelf(u - 0.061, u + 0.061, 0.28, height - 0.1, 0.28, metal, 0.15);
        for (const z of [0.48, 4.35, height - 0.72]) panel(u - 0.093, u + 0.093, z, z + 0.09, 0.29, iron);
      }
    }

    for (let i = 0; i < count; i++) {
      const u = (i + 0.5) * step - half;
      const entrance =
        (main && i === 2) || (role === 'west' && (i === 4 || i === 11)) || (role === 'east' && i === 7);
      const width = Math.min(step * 0.6, street ? 1.32 : 1.04);
      // Rusticated shop piers, deep sills and lighter upper-storey drip caps.
      if (street) {
        const a = u - step / 2 + 0.025,
          b = u - width / 2 - 0.055;
        for (let j = 0; j < 7; j++) {
          const z = 0.5 + 0.46 * j;
          panel(a, b, z, z + 0.42, 0.042, relief);
          panel(2 * u - b, 2 * u - a, z, z + 0.42, 0.042, relief);
        }
      }
      function opening(bottom, top, w, arched = false, door = false) {
        const l = u - w / 2,
          r = u + w / 2;
        panel(l - 0.09, r + 0.09, bottom - 0.08, top + 0.08, 0.047, shade);
        panel(l, r, bottom, top, 0.068, door ? oak : glass);
        if (arched) arch(u, top, w / 2, w / 2, glass);
        if (!door) {
          panel(u - 0.032, u + 0.032, bottom, top, 0.095, relief);
          panel(l, r, top - 0.56, top - 0.5, 0.098, relief);
        } else {
          for (const d of [l + 0.08, u + 0.04])
            panel(d, d + w / 2 - 0.12, bottom + 0.61, top - 0.18, 0.105, glass);
          shelf(l - 0.19, r + 0.19, -0.24, 0.14, 0.41, granite);
        }
        if (!street) return;
        for (const a of [l - 0.075, r]) panel(a, a + 0.075, bottom, top, 0.135, lime);
        if (!door) shelf(l - 0.095, r + 0.095, bottom - 0.09, bottom, 0.19, relief);
        if (!arched && bottom > 4) {
          panel(l - 0.09, r + 0.09, top + 0.05, top + 0.24, 0.105, relief);
          shelf(l - 0.16, r + 0.16, top + 0.22, top + 0.34, 0.23, lime);
        }
      }
      opening(entrance ? 0.13 : 0.79, 3.12, width, false, entrance);
      // The postcard shows closed wooden shop shutters alongside the balcony.
      if (stage === 'kokuev' && role === 'north-east' && i < 4) {
        for (const s of [-1, 1]) {
          const hinge = u + s * (width / 2 + 0.065);
          panel(hinge - 0.13, hinge + 0.13, 0.8, 3.11, 0.16, crimson);
          for (const z of [1.01, 2.85]) panel(hinge - 0.11, hinge + 0.11, z, z + 0.07, 0.175, oak);
        }
      }
      opening(main && !early ? 4.27 : 4.7, main && !early ? 6.74 : 7.18, width * 0.9, main && !early);
      if (height === high) {
        if (main && !soviet && i === 2) arch(u, 9.67, 0.51, 0.51, glass, true);
        else opening(8.99, 10.17, width * 0.86);
      }
    }

    if (corner && !early) {
      face(relief, at(-half, height, 0.12), at(half, height, 0.12), at(0, height + 0.77, 0.12));
      for (const s of [-1, 1])
        face(
          lime,
          at(s * half, height - 0.04, 0.2),
          at(0, height + 0.68, 0.2),
          at(0, height + 0.84, 0.2),
          at(s * half, height + 0.12, 0.2)
        );
    }
    if (main && !early) {
      arch(0, height - 0.02, 1.16, 0.83, relief);
      if (!soviet) {
        // Covered iron balcony on the middle three axes. Its outer posts
        // carry the valance and the railing wraps back to the facade.
        shelf(-3.98, 3.98, 3.92, 4.14, 1.58, iron);
        for (let i = -2; i <= 2; i++) {
          const u = i * 1.93;
          shelf(u - 0.046, u + 0.046, 4.14, 7.16, 1.5, iron, 1.405);
        }
        for (const z of [4.23, 4.86, 5.02]) panel(-3.91, 3.91, z, z + 0.061, 1.515, iron);
        for (let i = -25; i <= 25; i++) panel(i * 0.155 - 0.02, i * 0.155 + 0.02, 4.14, 5.05, 1.51, iron);
        for (const u of [-3.88, 3.88]) {
          face(iron, at(u, 5.02, 0), at(u, 5.02, 1.5), at(u, 5.09, 1.5), at(u, 5.09, 0));
          for (let j = 1; j <= 9; j++) {
            const d = j * 0.155;
            face(iron, at(u, 4.14, d), at(u, 5.02, d), at(u, 5.02, d + 0.04), at(u, 4.14, d + 0.04));
          }
        }
        for (const u of [-3.82, -0.89, 0.89, 3.82]) {
          face(iron, at(u, 3.08, 0.04), at(u, 3.22, 0.04), at(u, 3.93, 1.48), at(u, 3.83, 1.48));
        }
        for (let i = 0; i < 24; i++) {
          const a = (i - 12) * 0.35,
            b = a + 0.35;
          face(
            i % 2 ? metal : seam,
            at(a, 7.12, 1.75),
            at(b, 7.12, 1.75),
            at(b, 7.93, 0.12),
            at(a, 7.93, 0.12)
          );
          panel(a, b, 6.99, 7.12, 1.75, metal);
        }
        board('ГОСТИНИЦА КОКУЕВА', 0, 8.17, 8.35);
      }
    }
    if (early && main) board('БЕРЛИН', 0, 3.22, 4.43);
    if (stage === 'kokuev') {
      if (role === 'north-east' || role === 'east') board('КОКУЕВЪ', 0, 3.19, 6.62);
      if (role === 'north-west') board('МАГАЗИНЪ', 0, 3.19, 7.63);
      if (role === 'west') board('ВИННЫЙ МАГАЗИНЪ', 0, 3.19, 10.6);
    }
    // Signs had been removed by the pre-demolition photograph, pastvu.com/p/947363.
    if (stage === 'central' && role === 'north-west') {
      for (const u of [-3, -1, 1, 3]) panel(u - 0.035, u + 0.035, height - 0.04, height + 1.97, -0.24, iron);
      for (const z of [height + 0.26, height + 1.18]) panel(-3.72, 3.72, z, z + 0.06, -0.2, iron);
      sign('ЦЕНТРАЛЬНАЯ', 0, height + 0.3, 7.5, 0.86, -0.16, crimson);
      sign('ГОСТИНИЦА', 0, height + 1.22, 5.8, 0.66, -0.16, iron);
    }
    if (stage === 'central' && role === 'west') board('МОСКВА', 0, 3.2, 5.44);
  }

  const northEast = [centre, front],
    northWest = [-centre, front];
  for (let i = 0; i < kokuevWalls.length; i++) {
    const a = kokuevWalls[i],
      b = kokuevWalls[(i + 1) % kokuevWalls.length];
    if (i === 7) {
      wall(a, northEast, eastern, 5, 'north-east');
      wall(northEast, northWest, middle, 5, 'middle');
      wall(northWest, b, low, 5, 'north-west');
    } else {
      const level = i === 2 ? middle : i >= 3 && i <= 6 ? eastern : low;
      const role = { 5: 'east', 6: 'corner', 8: 'corner', 9: 'west' }[i];
      wall(a, b, level, role === 'corner' ? 1 : role ? 16 : i === 1 || i === 3 ? 10 : 4, role);
    }
  }

  // Hipped wings meet the raised centre by the court. The Soviet alteration
  // brought the entire east range up to the level of the former mezzanine.
  for (const s of [-1, 1]) {
    const z = s === 1 ? eastern : low,
      mid = (s * (east + centre)) / 2;
    const rim = (x, y) => [s * x, y, z];
    const ridgeS = [mid, back + 5, z + 2.18],
      ridgeN = [mid, front - 5, z + 2.18];
    const a = rim(centre, back),
      b = rim(east, back),
      c = rim(east, front - bevel),
      d = rim(east - bevel, front),
      e = rim(centre, front);
    face(metal, a, b, ridgeS);
    face(metal, b, c, ridgeN, ridgeS);
    face(metal, c, d, ridgeN);
    face(metal, d, e, ridgeN);
    face(metal, e, a, ridgeS, ridgeN);
    // Folded ridge cap with a subtly lighter finish than the pitched sheets.
    const cap = (u, v) => [mid + u, v, z + 2.2 - 0.34 * Math.abs(u)];
    for (const d of [-0.11, 0.11])
      face(seam, cap(0, back + 5), cap(d, back + 5), cap(d, front - 5), cap(0, front - 5));
    if (middle > z)
      face(plaster, e, rim(centre, court), [s * centre, court, middle], [s * centre, front, middle]);
    for (const y of [-16, -2, 13]) {
      const X = mid + s * 1.52;
      for (const [r, b, t, color] of [
        [0.33, z + 1.1, z + 2.82, shade],
        [0.43, z + 2.82, z + 2.99, relief],
      ]) {
        const corners = [
          [X - r, y - r],
          [X + r, y - r],
          [X + r, y + r],
          [X - r, y + r],
        ];
        corners.forEach((v, i) => {
          const w = corners[(i + 1) % 4];
          face(color, [...v, b], [...w, b], [...w, t], [...v, t]);
        });
        face(iron, ...corners.map((v) => [...v, t]));
      }
    }
  }
  const ridge = [0, (front + court) / 2, middle + 2.15];
  const edges = [northEast, northWest, [-centre, court], [centre, court]];
  edges.forEach((a, i) => face(metal, [...a, middle], [...edges[(i + 1) % 4], middle], ridge));
  const result = new Float32Array(data);
  const words = new Uint32Array(result.buffer);
  for (let i = 3; i < data.length; i += 5) words[i] = data[i];
  return result;
}
