// Plan coordinates in metres (east, north), clockwise. The centres retain
// Y3D1 precision. The catalogue rounds them to a tenth of a metre.
const centres = {
  16350: [-72.09066, 672.8837],
  15892: [-50.790497, 639.3788],
  16351: [-38.15659, 599.17664],
  16816: [-108.503624, 611.2224],
};
// Modern walls: OpenStreetMap ways 44892928, 150447099, 44892931, 82251197.
// The earlier pairs are separate, conjectural footprints along the same fronts.
const manor = [
  [-91.2, 677.48],
  [-75.9, 689.95],
  [-69.94, 689.4],
  [-53, 668.72],
  [-71.6, 653.55],
];
const annex = [
  [-67.98, 635.74],
  [-44.11, 656.41],
  [-34.16, 642.32],
  [-56.71, 622.79],
];
// Likely break between the street gable and rear wing, using the
// intermediate survey vertices. These remain one footprint for navigation.
const streetEnd = [[-49.86, 651.42], annex[1], annex[2], [-38.6, 638.47]];
const rearWing = [annex[0], streetEnd[0], streetEnd[3], annex[3]];
const streetEaves = 4.65;
const salmon = [232, 176, 154],
  russet = [130, 77, 66, 2];
const school = [
  [-51.55, 617.84],
  [-28.42, 634.15],
  [0.02, 593.94],
  [-43.91, 562.99],
  [-51.55, 573.77],
  [-30.74, 588.44],
  [-44.41, 607.76],
  [-60.56, 594.35],
  [-81.07, 575.74],
  [-89.42, 584.9],
  [-69.07, 603.37],
];
const apartments = [
  [-132.13, 577.68],
  [-121.2, 601.51],
  [-118.38, 600.22],
  [-105.71, 627.88],
  [-108.54, 629.17],
  [-98.52, 651.03],
  [-86.95, 645.75],
  [-94.95, 628.29],
  [-92.8, 627.31],
  [-109.7, 590.42],
  [-111.85, 591.4],
  [-120.56, 572.4],
];
const pair = [
  [
    [-44.11, 656.41],
    [-39.83, 650.35],
    [-60.22, 632.69],
    [-65, 638.32],
  ],
  [
    [-38.44, 648.38],
    [-34.16, 642.32],
    [-53.89, 625.23],
    [-58.67, 630.86],
  ],
];
const kazanskaya = [
  [
    [-129.31, 583.84],
    [-121.37, 601.15],
    [-112.37, 597.02],
    [-120.31, 579.71],
  ],
  [
    [-113.24, 618.9],
    [-106.08, 634.53],
    [-97.08, 630.4],
    [-104.24, 614.77],
  ],
];
const ivory = [248, 237, 211],
  shadow = [146, 129, 114],
  stone = [141, 129, 115],
  glass = [74, 94, 105, 5],
  slate = [100, 119, 124, 2],
  timber = [108, 73, 53, 6],
  rose = [226, 161, 142],
  warm = [234, 211, 172];

// Roof nodes identify the ridge over each arm. The two sides of every
// internal valley meet at the same node, leaving the school court open.
function ridges(ring) {
  if (ring === school) {
    const a = [-36, 617.6],
      b = [-16.5, 592.9],
      c = [-42.5, 572.4],
      d = [-64.8, 598.9],
      e = [-80.2, 583.9];
    return [a, a, b, c, c, b, a, d, e, e, d];
  }
  if (ring === manor) {
    const a = [-75.2, 676.65],
      b = [-69.2, 669.3];
    return [a, a, a, b, b];
  }
  // Opposite short ends share the hip point nearest their midpoint.
  const length = (i) => Math.hypot(...ring[i].map((x, k) => x - ring[i + 1][k]));
  const short = length(0) < length(1) ? 0 : 1;
  const mid = (i) => ring[i].map((x, k) => (x + ring[(i + 1) % 4][k]) / 2);
  const a = mid(short),
    b = mid(short + 2);
  const t = Math.min(0.4, (length(short) * 0.45) / length(1 - short));
  const l = a.map((x, k) => x + t * (b[k] - x)),
    r = b.map((x, k) => x + t * (a[k] - x));
  return short ? [r, l, l, r] : [l, l, r, r];
}

// Heights are estimates. The street fronts follow the facade photographs
// Nobility-yar.jpg and Здание_бывшего_коммерческого_училища.jpg on Commons.
// The visible school return is keyed to the 1998 passport, sheet 12.
const models = {
  manor2: [16350, [manor], [3.58, 8.85], 3.72],
  manor3: [16350, [manor], [3.58, 8.85, 12.3], 3.72],
  pair: [15892, pair, [4.38], 1.86],
  annex: [15892, [annex], [4.12, 8.56], 2.65],
  school: [16351, [school], [3.57, 7.68, 12], 2.62],
  kazanskaya: [16816, kazanskaya, [3.95], 2.1],
  apartments: [16816, [apartments], [4.26, 8.18, 12.08, 16.04], 0.26],
};

export function blockModel(id, variant, distant = false) {
  const definition = models[variant];
  if (!definition || definition[0] !== id) throw new Error('Несовместимый контур квартала управы');
  const [, rings, levels, rise] = definition;
  const [cx, cy] = centres[id];
  const eaves = levels.at(-1),
    top = eaves + rise;
  const walls = rings.map((ring) => ring.map(([x, y]) => [x - cx, y - cy]));
  const vertices = [];
  function face(paint, a, b, c, d) {
    const [r, g, blue, kind = 14] = paint;
    const rgba = r | (g << 8) | (blue << 16) | (kind << 24);
    for (const [x, y, z] of d ? [a, b, c, c, d, a] : [a, b, c]) {
      vertices.push(x - cx, y - cy, z, rgba, id);
    }
  }

  function facade(ring, i) {
    const low = ring === streetEnd;
    const floors = low ? [streetEaves] : levels;
    const cornice = floors.at(-1);
    const [x, y] = ring[(i + 1) % ring.length],
      [X, Y] = ring[i];
    const length = Math.hypot(X - x, Y - y),
      dx = (X - x) / length,
      dy = (Y - y) / length;
    const at = (u, z, out = 0) => [x + dx * u + dy * out, y + dy * u - dx * out, z];
    const panel = (l, r, b, t, d, color) => face(color, at(l, b, d), at(r, b, d), at(r, t, d), at(l, t, d));
    function ledge(l, r, b, t, d, color) {
      panel(l, r, b, t, d, color);
      face(color, at(l, t, d), at(r, t, d), at(r, t), at(l, t));
      face(shadow, at(l, b), at(r, b), at(r, b, d), at(l, b, d));
      for (const u of [l, r]) face(color, at(u, b), at(u, b, d), at(u, t, d), at(u, t));
    }
    function pediment(mid, half, b, height, depth) {
      const t = b + height,
        lip = Math.min(0.28, height * 0.32);
      face(ivory, at(mid - half, b, depth), at(mid + half, b, depth), at(mid, t, depth));
      face(
        shadow,
        at(mid - half * 0.74, b + lip * 0.5, depth + 0.02),
        at(mid + half * 0.74, b + lip * 0.5, depth + 0.02),
        at(mid, t - lip, depth + 0.02)
      );
      ledge(mid - half, mid + half, b - lip, b, depth + 0.08, ivory);
      const back = b === eaves ? -2.6 : 0;
      if (b === eaves) face(warm, at(mid + half, b, back), at(mid - half, b, back), at(mid, t + lip, back));
      for (const end of [mid - half, mid + half]) {
        face(
          ivory,
          at(end, b, depth + 0.08),
          at(mid, t, depth + 0.08),
          at(mid, t + lip, depth + 0.08),
          at(end, b + lip, depth + 0.08)
        );
        const pitch = [
          at(end, b + lip, depth + 0.08),
          at(mid, t + lip, depth + 0.08),
          at(mid, t + lip, back),
          at(end, b + lip, back),
        ];
        face(slate, ...(end < mid ? pitch : pitch.reverse()));
        if (b === eaves)
          face(
            ivory,
            at(end, b, back),
            at(end, b, depth + 0.08),
            at(end, b + lip, depth + 0.08),
            at(end, b + lip, back)
          );
      }
    }
    const palace = ring === manor,
      publicFace = palace && i < 3,
      schoolFront = ring === school && i === 1;
    const brick = ring === school && !schoolFront,
      flat = ring === apartments,
      lodge = variant === 'kazanskaya';
    const project = low
      ? salmon
      : ring === rearWing
        ? [208, 198, 176, 3]
        : flat
          ? [211, 178, 126, 3] // Exact Y3D1 palette match for textured plaster.
          : lodge
            ? ring === kazanskaya[0]
              ? [184, 148, 106, 6]
              : [166, 155, 122, 6]
            : warm;
    const pitch = flat ? 3.48 : brick ? 3.87 : 3.05;
    const count =
      low && i === 1
        ? 5
        : schoolFront
          ? 15
          : publicFace
            ? [6, 3, 9][i]
            : length < 4
              ? 0
              : Math.max(1, Math.round((length - 0.8) / pitch));
    const margin = length < 7 ? 0.21 : 0.65;
    const step = (length - 2 * margin) / Math.max(count, 1);
    const middle = Math.floor(count / 2);
    const doorway =
      schoolFront ||
      (palace && i === 3) ||
      (ring === rearWing && i === 0) ||
      (brick && [0, 6, 9].includes(i)) ||
      (flat && [6, 8, 10].includes(i)) ||
      (lodge && i === 2) ||
      (variant === 'pair' && i === 3);
    const pillars = publicFace || schoolFront;
    const skirt = lodge ? 0.35 : 0.5;
    for (const [floor, t] of floors.entries()) {
      const b = floor ? levels[floor - 1] : -1.6;
      const paint = publicFace
        ? floor
          ? rose
          : ivory
        : schoolFront
          ? floor
            ? [216, 200, 176]
            : rose
          : brick
            ? [174, 155, 134, 8]
            : palace
              ? [232, 180, 158]
              : project;
      const backing = (l, r, z, Z) => panel(l, r, z, Z, 0, paint);
      // The eaves, hip valleys, pediments and window centres stay fixed
      // across scales. At city distance a pane needs no interior reveals.
      if (distant) backing(0, length, b, t);
      let cursor = 0;
      for (let j = 0; j < count; j++) {
        const centre = margin + step * (j + 0.5);
        const door = doorway && j === middle && !floor;
        const span = Math.min(
          step * 0.61,
          door ? 1.82 : low ? 1.01 : brick ? 2.36 : schoolFront ? 1.82 : flat ? 1.54 : 1.41
        );
        const l = centre - span / 2,
          r = centre + span / 2;
        const sill = door ? 0.11 : floor ? b + (publicFace && floor === 1 ? 0.79 : 0.84) : 1.01;
        const lintel = t - (floor === floors.length - 1 ? 1.02 : 0.72);
        if (distant) {
          panel(l, r, sill, lintel, 0.08, door ? timber : glass);
          continue;
        }
        backing(cursor, l, b, t);
        backing(l, r, b, sill);
        backing(l, r, lintel, t);
        cursor = r;
        for (const u of [l, r])
          face(shadow, at(u, sill), at(u, sill, -0.23), at(u, lintel, -0.23), at(u, lintel));
        face(shadow, at(l, lintel), at(r, lintel), at(r, lintel, -0.23), at(l, lintel, -0.23));
        face(ivory, at(l, sill), at(r, sill), at(r, sill, -0.23), at(l, sill, -0.23));
        panel(l, r, sill, lintel, -0.23, door ? timber : glass);
        const frame = low ? [94, 75, 67] : schoolFront ? [96, 66, 50] : brick ? [189, 173, 149] : ivory;
        const panes = brick ? 3 : 2;
        for (let k = 1; k < panes; k++) {
          const u = l + (span * k) / panes;
          panel(u - 0.04, u + 0.04, sill, lintel, -0.19, frame);
        }
        panel(l, r, lintel - (lintel - sill) * 0.28, lintel - (lintel - sill) * 0.28 + 0.08, -0.18, frame);
        if (door) {
          ledge(l - 0.22, r + 0.22, -0.31, 0.11, 0.58, stone);
          for (const s of [-1, 1]) {
            const u = centre + s * span * 0.24;
            panel(u - span * 0.18, u + span * 0.18, 1, lintel - 0.17, -0.16, glass);
          }
        } else {
          panel(l - 0.07, r + 0.07, sill - 0.11, sill, 0.09, ivory);
          face(
            ivory,
            at(l - 0.07, sill, 0.09),
            at(r + 0.07, sill, 0.09),
            at(r + 0.07, sill),
            at(l - 0.07, sill)
          );
        }
        if (!brick && !flat && !low) {
          for (const u of [l - 0.11, r]) panel(u, u + 0.11, sill, lintel, 0.032, frame);
          panel(l - 0.11, r + 0.11, lintel, lintel + 0.12, 0.032, frame);
        }
        if (publicFace && floor === 1 && i !== 1 && j % 2) {
          pediment(centre, span * 0.68, lintel + 0.13, 0.34, 0.14);
        } else if ((schoolFront && !floor) || brick) {
          face(
            brick ? [197, 176, 154, 8] : ivory,
            at(l, lintel, 0.052),
            at(r, lintel, 0.052),
            at(r + 0.16, lintel + 0.35, 0.052),
            at(l - 0.16, lintel + 0.35, 0.052)
          );
        } else if (publicFace || ring === rearWing) {
          ledge(l - 0.17, r + 0.17, lintel + 0.09, lintel + 0.22, 0.16, ivory);
        }
      }
      if (distant) continue;
      backing(cursor, length, b, t);
      if (!floor) {
        const stop = doorway ? margin + step * (middle + 0.5) : length + 1.02;
        panel(0, stop - 1.02, -1.62, skirt, 0.06, stone);
        if (doorway) panel(stop + 1.02, length, -1.62, skirt, 0.06, stone);
      }
      if (t < cornice && (!brick || !floor))
        ledge(0, length, t - 0.125, t + 0.105, 0.18, flat ? warm : ivory);
    }
    if (distant) {
      if (schoolFront) {
        for (const mid of [margin + 1.5 * step, length - margin - 1.5 * step])
          pediment(mid, step * 1.65, eaves, 2.14, 0.72);
      }
      return;
    }
    if (pillars) {
      for (const u of [0, length - 0.52]) {
        ledge(u, u + 0.52, skirt, eaves - 0.5, 0.11, ivory);
        for (let z = skirt; z < eaves - 0.6; z += 0.49) panel(u, u + 0.52, z, z + 0.024, 0.125, shadow);
      }
      if (publicFace) {
        for (let z = 0.82; z < 3.41; z += 0.39) {
          let start = 0;
          for (let j = 0; j < count; j++) {
            const mid = margin + step * (j + 0.5);
            panel(start, mid - 0.73, z, z + 0.023, 0.009, shadow);
            start = mid + 0.73;
          }
          panel(start, length, z, z + 0.023, 0.009, shadow);
        }
        for (let j = 0; j < count * 2; j++) {
          const u = ((j + 0.5) * length) / (count * 2);
          ledge(u - 0.105, u + 0.105, eaves - 0.65, eaves - 0.43, 0.16, ivory);
        }
      }
    }
    if (low) {
      // Banded plaster on the five-bay end, photographed in January 2020.
      for (let z = 0.76; z < 4.2; z += 0.4) {
        let start = 0;
        for (let j = 0; j < count; j++) {
          const mid = margin + step * (j + 0.5);
          panel(start, mid - 0.51, z, z + 0.025, 0.018, [175, 114, 97]);
          start = mid + 0.51;
        }
        panel(start, length, z, z + 0.025, 0.018, [175, 114, 97]);
      }
    }
    ledge(0, length, cornice - 0.45, cornice - 0.28, 0.21, brick ? stone : ivory);
    ledge(-0.15, length + 0.15, cornice - 0.28, cornice, 0.39, brick ? warm : ivory);
    if (schoolFront) {
      // Three bays beneath each pediment. Tall columns span both upper floors.
      for (const mid of [margin + 1.5 * step, length - margin - 1.5 * step]) {
        pediment(mid, step * 1.65, eaves, 2.14, 0.72);
      }
      for (const j of [1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14]) {
        const u = margin + step * j;
        const arc = (k, z, r) =>
          at(u + r * Math.cos((k * Math.PI) / 6), z, 0.27 + r * Math.sin((k * Math.PI) / 6));
        for (let k = 0; k < 6; k++)
          face(
            ivory,
            arc(k, 3.98, 0.37),
            arc(k + 1, 3.98, 0.37),
            arc(k + 1, 11.02, 0.29),
            arc(k, 11.02, 0.29)
          );
        for (const z of [3.7, 11.02]) ledge(u - 0.47, u + 0.47, z, z + 0.28, 0.68, ivory);
      }
      for (const j of [3, 12]) {
        const u = margin + j * step;
        ledge(u - 0.5, u + 0.5, 3.66, eaves - 0.43, 0.48, ivory);
      }
      ledge(0, length, 11.3, 11.68, 0.68, ivory);
    }
  }

  function steppedAnnex() {
    for (const i of [0, 1, 2]) facade(streetEnd, i);
    for (const i of [0, 2, 3]) facade(rearWing, i);
    const [a, b, c, d] = streetEnd;
    const mid = (p, q, z) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, z];
    const front = mid(b, c, 9.5),
      joint = mid(a, d, 9.5);
    // The lower gable runs into the blank party wall. A raised flashing
    // separates it from the long roof, which hips down at the courtyard.
    const head = mid(a, d, top),
      end = mid(annex[0], annex[3], top);
    const hip = end.map((v, k) => v * 0.68 + head[k] * 0.32);
    face(russet, [...b, streetEaves], [...a, streetEaves], joint, front);
    face(russet, [...d, streetEaves], [...c, streetEaves], front, joint);
    face(slate, [...a, eaves], [...annex[0], eaves], hip, head);
    face(slate, [...annex[3], eaves], [...d, eaves], head, hip);
    face(slate, [...annex[0], eaves], [...annex[3], eaves], hip);
    face([192, 152, 138], [...d, streetEaves], [...a, streetEaves], [...a, eaves], [...d, eaves]);
    face([192, 152, 138], [...d, eaves], [...a, eaves], head);
    const lintel = [241, 222, 196];
    const width = Math.hypot(b[0] - c[0], b[1] - c[1]),
      ux = (b[0] - c[0]) / width,
      uy = (b[1] - c[1]) / width;
    const point = (u, z, out = 0) => [front[0] + ux * u + uy * out, front[1] + uy * u - ux * out, z];
    face(salmon, [...c, streetEaves], [...b, streetEaves], front);
    for (const sign of [-1, 1]) {
      const x = (sign * width) / 2;
      face(
        lintel,
        point(x, streetEaves - 0.23, 0.11),
        point(0, 9.27, 0.11),
        point(0, 9.5, 0.11),
        point(x, streetEaves, 0.11)
      );
      const verge = [point(x, streetEaves), front, point(0, 9.5, 0.21), point(x, streetEaves, 0.21)];
      face(russet, ...(sign < 0 ? verge.reverse() : verge));
      face(
        lintel,
        point(sign * 0.42, 5.25, 0.1),
        point(sign * 0.57, 5.25, 0.1),
        point(sign * 0.57, 6.65, 0.1),
        point(sign * 0.42, 6.65, 0.1)
      );
      const [x0, y0] = sign === 1 ? a : d;
      const apron = (x, y, z) => [x + uy * 0.058, y - ux * 0.058, z];
      face(
        shadow,
        apron(x0, y0, streetEaves),
        apron(...joint),
        apron(joint[0], joint[1], 9.64),
        apron(x0, y0, streetEaves + 0.14)
      );
    }
    // A round-headed attic light with a central mullion and a small blind
    // panel above it. The fan follows the same spring line as the jambs.
    function panel(l, r, b, t, d, color) {
      face(color, point(l, b, d), point(r, b, d), point(r, t, d), point(l, t, d));
    }
    panel(-0.42, 0.42, 5.25, 6.65, 0.04, glass);
    const arc = (k, r, d) =>
      point(r * Math.cos((k * Math.PI) / 12), 6.65 + r * Math.sin((k * Math.PI) / 12), d);
    for (let i = 0; i < 12; i++) {
      face(glass, point(0, 6.65, 0.04), arc(i, 0.42, 0.04), arc(i + 1, 0.42, 0.04));
      face(lintel, arc(i, 0.42, 0.1), arc(i, 0.57, 0.1), arc(i + 1, 0.57, 0.1), arc(i + 1, 0.42, 0.1));
    }
    panel(-0.034, 0.034, 5.25, 7.06, 0.08, shadow);
    panel(-0.42, 0.42, 6.6, 6.67, 0.09, shadow);
    panel(-0.65, 0.65, 5.17, 5.28, 0.17, ivory);
    panel(-0.24, 0.24, 7.63, 8.29, 0.1, lintel);
    panel(-0.15, 0.15, 7.72, 8.2, 0.12, shadow);
  }

  for (const ring of rings) {
    if (ring === annex) {
      steppedAnnex();
      continue;
    }
    if (ring === apartments) {
      // The rendered block has a flat roof. Triangulate along the offsets
      // between the three bays so neither setback becomes a roof terrace.
      const slab = ring.map(([x, y]) => [x, y, top]);
      for (const [a, b, c] of [
        [11, 0, 1],
        [11, 1, 2],
        [11, 2, 10],
        [2, 3, 7],
        [2, 7, 8],
        [2, 8, 9],
        [2, 9, 10],
        [3, 4, 5],
        [3, 5, 6],
        [3, 6, 7],
      ])
        face([116, 113, 106], slab[c], slab[b], slab[a]);
      for (let i = 0; i < ring.length; i++) {
        facade(ring, i);
        const j = (i + 1) % ring.length;
        face(ivory, [...ring[j], eaves], [...ring[i], eaves], slab[i], slab[j]);
      }
      continue;
    }
    const peaks = ridges(ring);
    const paint =
      variant === 'pair' ? [76, 117, 104, 2] : variant === 'kazanskaya' ? [109, 98, 86, 2] : slate;
    for (let i = 0; i < ring.length; i++) {
      facade(ring, i);
      const j = (i + 1) % ring.length;
      const a = [...ring[i], eaves],
        b = [...ring[j], eaves],
        c = [...peaks[i], top],
        d = [...peaks[j], top];
      face(paint, b, a, c);
      if (peaks[i] !== peaks[j]) face(paint, b, c, d);
    }
  }
  const data = new Float32Array(vertices);
  const words = new Uint32Array(data.buffer);
  let radius = 0;
  for (let i = 0; i < data.length; i += 5) {
    words[i + 3] = vertices[i + 3];
    radius = Math.max(radius, Math.hypot(data[i], data[i + 1], data[i + 2]));
  }
  return { data, walls, radius, top };
}
