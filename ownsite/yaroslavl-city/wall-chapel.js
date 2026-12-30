// The 1731 view shows one head above the enclosure. The plan marks the church
// south of the residence. The profile, facade divisions and colours are estimates.
// X points to the altar. The enclosure meets the two ends at X = ±7.7 m.
function apse(m, coarse, { lime, trim, plinth, copper }) {
  const count = coarse ? 4 : 12;
  const section = (z, length, width) =>
    Array.from({ length: count + 1 }, (_, i) => {
      const angle = Math.PI * (i / count - 0.5);
      return [4.5 + length * Math.cos(angle), width * Math.sin(angle), z];
    });
  m.solid(lime, section(-1.6, 3.36, 2.7), section(7.21, 3.36, 2.7));
  if (!coarse) {
    m.solid(plinth, section(-0.4, 3.43, 2.8), section(0.52, 3.43, 2.8));
    m.solid(trim, section(3.12, 3.42, 2.79), section(3.35, 3.42, 2.79));
    m.solid(trim, section(6.94, 3.4, 2.77), section(7.22, 3.46, 2.85));
  }
  m.solid(copper, section(7.2, 3.5, 2.98), [[4.5, 0, 8.52]]);
}

function dome(m, coarse, { lime, trim, recess, copper, tin }) {
  const count = coarse ? 8 : 16;
  const ring = (radius, z) =>
    Array.from({ length: count }, (_, i) => {
      const a = (2 * Math.PI * i) / count;
      return [1 + radius * Math.cos(a), radius * Math.sin(a), z];
    });
  // Shared rims avoid a horizontal face through the curved metal covering.
  let previous = ring(1.38, 10.48);
  m.face(lime, previous.slice().reverse());
  function band(material, radius, z) {
    const next = ring(radius, z);
    m.sides(material, previous, next);
    previous = next;
  }
  band(trim, 1.38, 11.02);
  band(lime, 1.16, 11.19);
  band(lime, 1.16, 13.23);
  band(trim, 1.33, 13.42);
  if (!coarse) {
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * Math.PI) / 4;
      const point = (u, z) => [
        1 + 1.18 * Math.cos(a) - u * Math.sin(a),
        1.18 * Math.sin(a) + u * Math.cos(a),
        z,
      ];
      m.face(recess, [
        point(-0.12, 11.54),
        point(0.12, 11.54),
        point(0.12, 12.76),
        point(0, 12.91),
        point(-0.12, 12.76),
      ]);
    }
    band(trim, 1.33, 13.56);
    band(copper, 1.12, 13.68);
  }
  band(copper, 1.56, 14.12);
  if (!coarse) band(copper, 1.64, 14.54);
  band(copper, 1.43, 14.98);
  if (!coarse) band(copper, 0.82, 15.46);
  band(copper, 0.24, 16.08);
  band(tin, 0.09, 16.43);
  m.face(tin, previous);
  m.box(tin, 0.94, 1.06, -0.06, 0.06, 16.39, 18);
  m.box(tin, 0.51, 1.49, -0.05, 0.05, 17.33, 17.44);
}

// The two outer faces have opposite winding. The inner end of each arched
// surround is embedded in the masonry, with the reveal slightly proud of it.
function opening(m, coarse, side, x, depth, bottom, spring, width, { trim, recess }, infill = recess) {
  // Retain the dark openings in the distant silhouette when the surrounds
  // are smaller than a pixel.
  if (coarse) {
    const y = side * (depth + 0.03),
      half = side * width,
      top = spring + 0.7 * width;
    m.face(infill, [
      [x - half, y, bottom],
      [x - half, y, top],
      [x + half, y, top],
      [x + half, y, bottom],
    ]);
    return;
  }
  function arch(half, base, y) {
    const points = [
      [-half, base],
      [-half, spring],
      [-half * 0.7, spring + half * 0.7],
      [0, spring + half],
      [half * 0.7, spring + half * 0.7],
      [half, spring],
      [half, base],
    ];
    return points.map(([u, z]) => [x + u, side * y, z]);
  }
  const wall = arch(width + 0.14, bottom - 0.1, depth - 0.05);
  const lip = arch(width + 0.14, bottom - 0.1, depth + 0.1);
  m.solid(trim, side > 0 ? wall : lip, side > 0 ? lip : wall);
  const panel = arch(width, bottom, depth + 0.125);
  m.face(infill, side > 0 ? panel : panel.reverse());
}

export function leontyChurch(m, coarse, colors) {
  const { lime, trim, render, plinth, oak, copper } = colors;
  const square = (half, z) => [
    [1 - half, -half, z],
    [1 + half, -half, z],
    [1 + half, half, z],
    [1 - half, half, z],
  ];
  m.box(lime, -2.65, 4.65, -3.65, 3.65, -1.6, 9.4);
  m.solid(copper, square(4, 9.38), square(0.96, 11));
  // Lower western room, with a hipped roof below the nave cornice.
  m.box(lime, -7.86, -2.58, -2.86, 2.86, -1.6, 6.37);
  m.solid(
    copper,
    [
      [-8, -3.13, 6.35],
      [-2.6, -3.13, 6.35],
      [-2.6, 3.13, 6.35],
      [-8, 3.13, 6.35],
    ],
    [
      [-5.7, -0.26, 7.99],
      [-4.9, -0.26, 7.99],
      [-4.9, 0.26, 7.99],
      [-5.7, 0.26, 7.99],
    ]
  );
  apse(m, coarse, colors);
  dome(m, coarse, colors);
  for (const side of [-1, 1]) {
    for (const x of [-1.12, 1, 3.12]) {
      opening(m, coarse, side, x, 3.65, 4.51, 6.86, 0.37, colors);
      opening(m, coarse, side, x, 3.65, 1.31, 2.03, 0.22, colors);
    }
    for (const x of [-6.53, -3.98]) opening(m, coarse, side, x, 2.86, 3.88, 5.08, 0.29, colors);
  }
  opening(m, coarse, 1, -5.24, 2.86, 0.26, 2, 0.63, colors, oak);
  if (coarse) return;

  m.box(plinth, -7.93, -2.6, -2.93, 2.93, -0.4, 0.52);
  m.box(trim, -7.92, -2.6, -2.98, 2.98, 3.12, 3.35);
  m.box(trim, -7.96, -2.6, -3.04, 3.04, 6.05, 6.37);
  m.box(plinth, -2.78, 4.78, -3.78, 3.78, -0.42, 0.54);
  m.box(trim, -2.81, 4.81, -3.81, 3.81, 3.11, 3.36);
  m.box(render, -2.79, 4.79, -3.79, 3.79, 8.68, 8.93);
  m.box(trim, -2.89, 4.89, -3.89, 3.89, 8.92, 9.41);
  for (const side of [-1, 1]) {
    for (const x of [-2.46, 4.46]) {
      const y = side * 3.68;
      m.box(trim, x - 0.18, x + 0.18, y - 0.12, y + 0.12, 0.51, 8.74);
    }
  }
  m.box(plinth, -6.12, -4.36, 2.83, 3.55, -0.33, 0.27);
}
