// Schmidt Avenue 11, r1453596. Metres from the corner with Sovetskaya,
// u along the avenue, v into the court. The passage follows the paired
// nodes on the two long walls. The breach, finishes and relief are estimates.
const width = 66.72,
  depth = 14.45,
  height = 16.93;
const axis = 49.1,
  radius = 3.75,
  spring = height * 0.72 - radius;
const west = axis - radius,
  east = axis + radius;
const cutLeft = 37,
  cutRight = 60,
  chip = 61.2,
  ledge = 11.85;
const annex = 13.9,
  end = 35,
  stair = 29.84,
  stairEnd = 40.54,
  back = 17.8;

function local(u, v) {
  return [-28.71 + 0.79011 * u + 0.61296 * v, -7.87 + 0.61296 * u - 0.79011 * v];
}

function bounds(damaged) {
  const left = damaged ? cutLeft : west;
  return { left, right: damaged ? cutRight : east, stairRight: Math.min(left, stairEnd) };
}

// Two ground-level rings even when the upper storeys span the passage.
export function archWalls(damaged) {
  const { left, right, stairRight } = bounds(damaged);
  const main = [
    [0, 0],
    [0, end],
    [annex, end],
    [annex, depth],
    [stair, depth],
    [stair, back],
    [stairRight, back],
  ];
  if (left > stairRight) main.push([stairRight, depth], [left, depth]);
  main.push([left, 0]);
  const wing = [
    [right, 0],
    [right, depth],
    [width, depth],
    [width, 0],
  ];
  return [main, wing].map((ring) => ring.map(([u, v]) => local(u, v)));
}

const stucco = [223, 204, 168],
  limestone = [249, 235, 206],
  shadow = [148, 127, 105],
  stone = [157, 145, 128],
  iron = [75, 74, 69, 7],
  roof = [105, 117, 121, 7],
  brick = [153, 89, 64, 8],
  soot = [91, 62, 53, 8],
  glass = [57, 78, 89, 11];

export function archHouse(id, damaged) {
  const { left, right, stairRight } = bounds(damaged);
  const vertices = [];
  const point = (u, v, z) => [...local(u, v), z];
  function face([r, g, blue, kind = 14], a, b, c, d) {
    const paint = r | (g << 8) | (blue << 16) | (kind << 24);
    // Kind 11 stores the horizontal and vertical sash coordinates in bits 4 and 5.
    const vertex = (p, uv) => vertices.push(...p, kind === 11 ? paint | (uv << 28) : paint, id);
    vertex(a, 0);
    vertex(b, 1);
    vertex(c, 3);
    if (d) {
      vertex(c, 3);
      vertex(d, 2);
      vertex(a, 0);
    }
  }
  function cover(l, r, near, far, z = height, paint = roof) {
    face(paint, point(l, near, z), point(l, far, z), point(r, far, z), point(r, near, z));
  }

  // Wall coordinates run clockwise in the u,v frame. Positive relief is outside.
  function wall(u, v, U, V, bays, street = false, bottom = -0.85, top = height) {
    const length = Math.hypot(U - u, V - v);
    const dx = (U - u) / length,
      dy = (V - v) / length;
    const at = (x, z, out = 0) => point(u + x * dx + out * dy, v + x * dy - out * dx, z);
    const panel = (l, r, b, t, out, color) =>
      face(color, at(r, b, out), at(l, b, out), at(l, t, out), at(r, t, out));
    function band(l, r, b, t, out, color) {
      panel(l, r, b, t, out, color);
      face(color, at(r, t, out), at(l, t, out), at(l, t), at(r, t));
      face(shadow, at(l, b, out), at(r, b, out), at(r, b), at(l, b));
      for (const x of [l, r]) face(color, at(x, b), at(x, b, out), at(x, t, out), at(x, t));
    }
    if (bays === 0) {
      // Exposed party walls and slab edges, without invented openings.
      panel(0, length, bottom, top, 0, brick);
      for (const z of [0, 4, 7, 10, 13, 16]) {
        if (z < bottom || z + 0.18 > top) continue;
        panel(0, length, z, z + 0.18, 0.025, stone);
        for (let x = 1; x < length - 2; x += 3.6)
          panel(x, x + 1.8, z + 0.2, Math.min(top, z + 1.44), 0.02, soot);
      }
      return;
    }
    panel(0, length, bottom, top, 0, stucco);
    if (bottom < 0) {
      panel(0, length, bottom, 0.48, 0.018, stone);
      band(0, length, 3.79, 4.04, street ? 0.48 : 0.19, limestone);
      if (street) {
        for (let z = 0.49; z < 3.7; z += 0.54) panel(0, length, z, z + 0.035, 0.02, shadow);
      }
    }
    if (top === height) {
      band(0, length, 16.63, top, 0.28, limestone);
      if (street) band(0, length, 12.85, 13.03, 0.19, limestone);
    }

    // Recesses over the balcony stacks and circular attic vents.
    function arch(x, z, size, full) {
      const n = full ? 12 : 8;
      const rim = (angle, r) => at(x + r * Math.cos(angle), z + r * Math.sin(angle), 0.062);
      for (let i = 0; i < n; i++) {
        const a = (i * Math.PI * (full ? 2 : 1)) / n,
          b = ((i + 1) * Math.PI * (full ? 2 : 1)) / n;
        face(full ? iron : shadow, at(x, z, 0.062), rim(b, size), rim(a, size));
        face(limestone, rim(a, size), rim(b, size), rim(b, size + 0.105), rim(a, size + 0.105));
      }
    }
    function balcony(x, z) {
      const l = x - 0.99,
        r = x + 0.99;
      band(l, r, z - 0.13, z + 0.03, 0.84, limestone);
      panel(l, r, z + 0.76, z + 0.86, 0.8, iron);
      for (let i = 0; i <= 8; i++) {
        const post = l + (i * (r - l)) / 8;
        panel(post - 0.036, post + 0.036, z + 0.03, z + 0.76, 0.8, limestone);
      }
      for (const edge of [l, r])
        face(iron, at(edge, z + 0.76), at(edge, z + 0.76, 0.8), at(edge, z + 0.86, 0.8), at(edge, z + 0.86));
    }
    for (let i = 0; i < bays; i++) {
      const x = ((i + 0.5) * length) / bays;
      const stack = street && bays > 2 && i % 3 === 1;
      if (stack) {
        panel(x - 1.12, x + 1.12, 13.05, 14.83, 0.055, shadow);
        arch(x, 14.83, 1.12, false);
      } else if (street && top === height) arch(x, 15.92, 0.205, true);
      for (let floor = 0; floor < 5; floor++) {
        const z = floor ? 1 + floor * 3 : 0;
        const shop = !floor && street,
          door = shop && i % 4 === 2;
        const sill = z + (door ? 0.08 : stack && floor ? 0.13 : 0.72);
        const lintel = floor ? z + 2.37 : 3.32;
        if (sill < bottom || lintel > top) continue;
        const half = shop && !door ? 1.03 : 0.65;
        panel(x - half - 0.085, x + half + 0.085, sill - 0.07, lintel + 0.08, 0.076, limestone);
        panel(x - half, x + half, sill, lintel, 0.09, glass);
        if (stack && floor) balcony(x, z + 0.1);
        else if (street) {
          panel(x - half - 0.1, x + half + 0.1, sill - 0.12, sill, 0.115, shadow);
          if (floor === 4) band(x - 0.87, x + 0.87, lintel + 0.06, lintel + 0.22, 0.22, limestone);
        }
      }
    }
  }

  // The surviving bays keep their positions in both versions.
  wall(0, 0, cutLeft, 0, 12, true);
  wall(0, end, 0, 0, 11, true);
  wall(annex, end, 0, end, 4);
  wall(annex, depth, annex, end, 7);
  wall(stair, depth, annex, depth, 5);
  wall(stair, back, stair, depth, 1);
  wall(cutLeft, back, stair, back, 2);
  wall(width, 0, width, depth, 4);
  wall(chip, 0, width, 0, 2, true);
  wall(width, depth, chip, depth, 2);
  cover(0, left, 0, depth);
  cover(0, annex, depth, end);
  cover(stair, stairRight, depth, back);
  cover(damaged ? chip : right, width, 0, depth);

  if (damaged) {
    wall(left, 0, left, back, 0);
    wall(right, depth, right, 0, 0, false, -0.85, ledge);
    wall(chip, depth, chip, 0, 0, false, ledge);
    wall(right, 0, chip, 0, 0, false, -0.85, ledge);
    wall(chip, depth, right, depth, 0, false, -0.85, ledge);
    cover(right, chip, 0, depth, ledge, brick);
  } else {
    wall(cutLeft, 0, west, 0, 3, true);
    wall(stairEnd, back, cutLeft, back, 1);
    wall(stairEnd, depth, stairEnd, back, 1);
    wall(west, depth, stairEnd, depth, 1);
    wall(east, 0, chip, 0, 3, true);
    wall(chip, depth, east, depth, 3);

    // A continuous barrel vault, open at both ends up to the crown.
    const crown = spring + radius;
    cover(west, east, 0, depth);
    wall(west, 0, east, 0, 2, true, crown);
    wall(east, depth, west, depth, 2, false, crown);
    for (const u of [west, east])
      face(shadow, point(u, 0, -0.85), point(u, depth, -0.85), point(u, depth, spring), point(u, 0, spring));
    const arc = (i, v, r = radius) => {
      const angle = (Math.PI * i) / 24;
      return point(axis - r * Math.cos(angle), v, spring + r * Math.sin(angle));
    };
    for (let i = 0; i < 24; i++) {
      face(shadow, arc(i, 0), arc(i + 1, 0), arc(i + 1, depth), arc(i, depth));
      for (const v of [0, depth]) {
        const a = arc(i, v),
          b = arc(i + 1, v);
        const A = [a[0], a[1], crown],
          B = [b[0], b[1], crown];
        if (i !== 11) face(stucco, a, b, B);
        if (i !== 12) face(stucco, a, B, A);
        const out = v ? v + 0.06 : -0.06;
        face(
          limestone,
          arc(i, out),
          arc(i + 1, out),
          arc(i + 1, out, radius + 0.32),
          arc(i, out, radius + 0.32)
        );
      }
    }
  }
  const result = new Float32Array(vertices);
  const words = new Uint32Array(result.buffer);
  for (let i = 3; i < result.length; i += 5) words[i] = vertices[i];
  return result;
}
