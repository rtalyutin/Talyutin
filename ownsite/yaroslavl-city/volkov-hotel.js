// Svobody 2, w101513784. Metres from the SW corner of the survey in tile 94.
// The projecting portico only rises two floors. The main east wall continues
// behind its columns. Bays face the street, then return around the courtyard.
const east = 78.76,
  portico = 3.61;
const outline = [
  [0, 0, 3, 'end'],
  [10.83, 0],
  [10.83, 1.03, 17, 'south'],
  [69.46, 1.03],
  [69.46, 0, 3, 'end'],
  [80.8, 0, 3, 'corner'],
  [80.8, 10.71],
  [east, 10.71, 11, 'east'],
  [east, 49.54],
  [80.8, 49.54, 3, 'corner'],
  [80.8, 59.6, 4, 'north'],
  [64.23, 59.6, 3],
  [64.23, 49],
  [65.27, 49, 4],
  [65.27, 33.89],
  [64.03, 33.89, 3],
  [64.03, 23.38],
  [65.27, 23.38, 2],
  [65.27, 15.1, 15],
  [11.39, 15.1],
  [11.39, 16.42, 3],
  [0, 16.42, 4],
];
const local = (x, y) => [-53.359 + 0.99573 * x + 0.09233 * y, -14.076 - 0.09233 * x + 0.99573 * y];
export const hotelWalls = outline.flatMap(([x, y, , side]) =>
  side === 'east'
    ? [
        [x, y],
        [x, 24.56],
        [x + portico, 24.56],
        [x + portico, 35.89],
        [x, 35.89],
      ].map(([u, v]) => local(u, v))
    : [local(x, y)]
);

const stone = [111, 84, 74],
  brick = [176, 97, 72, 8],
  timber = [151, 110, 67, 6],
  metal = [88, 103, 107, 7],
  iron = [75, 74, 69, 9];
const eaves = 19.65,
  ridge = 22.25;

export function hotelMesh(id, stage) {
  const works = stage === 'works',
    bare = works || stage === 'hospital',
    office = stage === 'office';
  const finish = bare ? brick : office ? [235, 190, 170] : [225, 197, 149],
    trim = bare ? [193, 169, 142] : [250, 239, 213],
    glass = works ? [61, 43, 35] : [52, 74, 79, 11],
    shadow = bare ? [112, 62, 47] : [167, 133, 109];
  const vertices = [];
  function face([r, g, blue, kind = 14], a, b, c, d) {
    const ink = r | (g << 8) | (blue << 16) | (kind << 24);
    // The survey shader draws window sashes from the two high corner bits.
    const add = (point, uv) => vertices.push(...point, kind === 11 ? ink | (uv << 28) : ink, id);
    add(a, 0);
    add(b, 1);
    add(c, 3);
    if (d) {
      add(c, 3);
      add(d, 2);
      add(a, 0);
    }
  }

  const point = (x, y, z) => [...local(x, y), z];
  const peak = (x, y) => point(x, y, works ? 7.72 : ridge);
  const west = peak(8, 8),
    elbow = peak(72, 8),
    north = peak(72, 51.4),
    stair = peak(72, 28.64);
  // The two returns of the stairwell must drain towards opposite sides.
  const axis = outline.map(([x, y]) => {
    if (x < 20) return west;
    if (y < 20) return elbow;
    if (y < 40) return stair;
    return north;
  });

  function wall([x, y, bays = 0, side], i) {
    const next = (i + 1) % outline.length;
    const [X, Y] = outline[next];
    const length = Math.hypot(X - x, Y - y),
      dx = (X - x) / length,
      dy = (Y - y) / length;
    const at = (u, z, out = 0) => point(x + dx * u + dy * out, y + dy * u - dx * out, z);
    const panel = (l, r, b, t, d, color) => face(color, at(l, b, d), at(r, b, d), at(r, t, d), at(l, t, d));
    function relief(l, r, b, t, d, color, back = 0) {
      panel(l, r, b, t, d, color);
      face(color, at(l, t, d), at(r, t, d), at(r, t, back), at(l, t, back));
      face(shadow, at(l, b, back), at(r, b, back), at(r, b, d), at(l, b, d));
      face(color, at(l, b, back), at(l, b, d), at(l, t, d), at(l, t, back));
      face(color, at(r, b, d), at(r, b, back), at(r, t, back), at(r, t, d));
      if (back !== 0) panel(r, l, b, t, back, color);
    }

    const top = works ? 7.72 : eaves;
    panel(0, length, -0.87, 0.54, 0, stone);
    panel(0, length, 0.54, top, 0, finish);
    // A continuous hipped roof follows both wings, with a valley from the
    // inside elbow. The same triangulation closes the unfinished second slab.
    const roof = works ? shadow : metal;
    face(roof, at(0, top), at(length, top), axis[next]);
    if (axis[i] !== axis[next]) face(roof, at(0, top), axis[next], axis[i]);
    if (!works) {
      relief(0, length, 19.28, eaves, 0.51, trim);
      for (const z of [8.14, 15.92]) {
        panel(0, length, z - 0.44, z, 0.025, trim);
        relief(0, length, z, z + 0.19, 0.32, trim);
      }
    }
    if (!bays) return;

    const pitch = length / bays;
    const centre = side === 'south' || side === 'east';
    function balcony(u) {
      relief(u - 1.08, u + 1.08, 11.67, 11.9, 1.05, trim);
      relief(u - 1.08, u + 1.08, 12.68, 12.8, 1.03, trim, 0.9);
      for (let j = -4; j <= 4; j++) {
        const s = u + j * 0.244;
        panel(s - 0.052, s + 0.052, 11.9, 12.68, 0.96, trim);
      }
      for (const edge of [u - 1, u + 1]) {
        relief(edge - 0.08, edge + 0.08, 11.9, 12.68, 1.03, trim, 0.87);
        face(trim, at(edge, 12.68), at(edge, 12.68, 0.9), at(edge, 12.8, 0.9), at(edge, 12.8));
      }
    }
    for (let j = 0; j < bays; j++) {
      const u = (j + 0.5) * pitch;
      const balconyBay =
        (side === 'east' && j % 2 === 1) ||
        (side === 'south' && [11, 13, 15].includes(j)) ||
        (side === 'corner' && j === 1) ||
        (side === 'north' && (j === 1 || j === 2));
      const door = centre && j === (bays - 1) / 2;
      for (let floor = 0; floor < (works ? 2 : 5); floor++) {
        const shop = side && floor === 0;
        const half = shop ? 1.09 : 0.71;
        const sill =
          shop && door ? 0.42 : floor === 3 && balconyBay ? 11.9 : [0.96, 4.96, 8.94, 12.5, 16.45][floor];
        const lintel = [3.51, 6.97, 10.81, 14.4, 18.3][floor];
        const framed = !bare && floor === 4 && (centre ? j % 2 === 1 || door : balconyBay);
        panel(
          u - half - 0.105,
          u + half + 0.105,
          sill - 0.08,
          lintel + (framed ? 0.21 : 0.08),
          0.05,
          framed ? trim : shadow
        );
        panel(u - half, u + half, sill, lintel, 0.08, glass);
        if (side && !works) panel(u - half - 0.13, u + half + 0.13, sill - 0.09, sill, 0.12, trim);
      }
      if (!works && balconyBay) balcony(u);
      if (door && !works) {
        // The tall ground-floor bays flank a recessed double door with a
        // transom. Keep both leaves and their handles clear of the steps.
        const frame = office ? iron : [94, 63, 45, 6];
        for (const edge of [-1.03, 0, 1.03])
          relief(u + edge - 0.06, u + edge + 0.06, 0.42, 3.51, 0.158, frame);
        for (const edge of [0.46, 1.04, 2.85, 3.49])
          relief(u - 1.09, u + 1.09, edge - 0.055, edge + 0.055, 0.166, frame);
        for (const sign of [-1, 1]) {
          const leaf = u + sign * 0.517;
          relief(leaf - 0.45, leaf + 0.45, 0.51, 0.99, 0.132, frame);
          relief(leaf - 0.36, leaf + 0.36, 0.59, 0.91, 0.15, [122, 91, 64]);
          const handle = u + sign * 0.135;
          relief(handle - 0.025, handle + 0.025, 1.32, 1.72, 0.23, [197, 156, 88]);
        }

        for (let s = 0; s < 3; s++)
          relief(u - 1.51, u + 1.51, -0.45 + s * 0.29, 0.14 + s * 0.14, 1.1 - s * 0.32, stone);
      }
    }
    if (!side) return;
    if (works) {
      // Provisional staging along the street, before the upper floors.
      for (let j = 0; j <= bays; j++)
        relief(j * pitch - 0.058, j * pitch + 0.058, -0.3, 8.5, 1.15, timber, 1.04);
      for (const z of [3.8, 7.53]) relief(0, length, z, z + 0.13, 1.2, timber, 0.19);
      return;
    }
    // Deep shadows cast by the closely spaced blocks beneath the roof cornice.
    for (let j = 0; j < bays * 4; j++) {
      const u = ((j + 0.5) * pitch) / 4;
      panel(u - 0.125, u + 0.125, 19.09, 19.28, 0.37, trim);
      face(
        shadow,
        at(u - 0.125, 19.09),
        at(u + 0.125, 19.09),
        at(u + 0.125, 19.09, 0.37),
        at(u - 0.125, 19.09, 0.37)
      );
    }
    for (let j = 0; j <= bays; j++) {
      const u = Math.max(0.48, Math.min(length - 0.48, j * pitch));
      relief(u - 0.4, u + 0.4, 0.48, 7.49, 0.26, trim);
      relief(u - 0.48, u + 0.48, 7.49, 7.7, 0.34, trim);
      if (!centre || j === 0 || j === bays) continue;
      // Two-storey Tuscan engaged columns with a narrower neck.
      const shaft = (a, z, r) => at(u + r * Math.sin(a), z, r * Math.cos(a));
      for (let k = -3; k < 3; k++) {
        const a = (k * Math.PI) / 6,
          b = ((k + 1) * Math.PI) / 6;
        face(trim, shaft(a, 8.5, 0.37), shaft(b, 8.5, 0.37), shaft(b, 15.21, 0.29), shaft(a, 15.21, 0.29));
      }
      relief(u - 0.43, u + 0.43, 8.33, 8.5, 0.43, trim);
      relief(u - 0.42, u + 0.42, 15.21, 15.52, 0.42, trim);
    }
    if (side === 'east') {
      const l = 24.56 - y,
        r = 35.89 - y;
      for (let j = 0; j < 4; j++) {
        const u = l + 0.54 + (j * (r - l - 1.08)) / 3;
        relief(u - 0.43, u + 0.43, -0.48, 7.62, portico, trim, portico - 0.86);
        relief(u - 0.54, u + 0.54, -0.51, 0.55, portico + 0.11, stone, portico - 0.97);
        relief(u - 0.54, u + 0.54, 7.37, 7.62, portico + 0.11, trim, portico - 0.97);
        relief(u - 0.42, u + 0.42, 8.46, 9.12, portico, trim, portico - 0.68);
      }
      relief(l, r, 7.62, 8.28, portico + 0.13, office ? [86, 112, 123, 7] : trim);
      relief(l - 0.18, r + 0.18, 8.28, 8.46, portico + 0.31, trim);
    }
    if (centre) {
      // Narrow iron railing between the higher masonry parapets.
      for (let j = 0; j <= bays; j++) {
        const u = j * pitch;
        relief(u - 0.26, u + 0.26, eaves, 20.53, 0.24, trim, -0.13);
      }
      panel(0, length, 20.42, 20.5, 0.15, iron);
      for (let j = 1; j < bays * 9; j++) {
        const u = (j * pitch) / 9;
        panel(u - 0.028, u + 0.028, eaves, 20.42, 0.16, iron);
      }
    } else {
      relief(0, length, 20.03, 21.14, 0.19, finish, -0.15);
      relief(0, length, 21.14, 21.26, 0.27, metal, -0.25);
      for (let j = 0; j <= bays; j++) {
        const u = Math.max(0.72, Math.min(length - 0.72, j * pitch));
        relief(u - 0.72, u + 0.72, eaves, 20.03, 0.18, trim, -0.14);
      }
    }
  }
  outline.forEach(wall);
  const result = new Float32Array(vertices);
  const colors = new Uint32Array(result.buffer);
  for (let i = 3; i < vertices.length; i += 5) colors[i] = vertices[i];
  return result;
}
