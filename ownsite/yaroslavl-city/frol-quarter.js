import { shade, surface } from '../yaroslavl-walk/src/strelka/geometry.ts';
import { Site } from '../yaroslavl-walk/src/strelka/scenery.ts';
import { paint, project } from '../yaroslavl-walk/src/strelka/structures.ts';
import {
  atFrol,
  frolAngle,
  frolAt,
  frolChurch,
  frolCoordinates,
  frolMarket,
  frolYards,
} from './frol-calendar.js';

const { chalk, plaster, panes, stone, iron, wood } = paint;
const beam = shade(wood, 0.71);
const shingles = [0.399, 0.335, 0.27];
const tile = [0.175, 0.431, 0.316];
const timberOffset = 4.86;
const brass = [0.906, 0.717, 0.317];
const churchCentre = atFrol(...frolChurch);

// Reserve the whole plot, including roof projections and room for the trees
// already present in the town layer. The two approach lanes stay outside it.
export function frolPlot(year, x, y) {
  const { church, woodChurch, market, yards } = frolAt(year);
  const [t, r] = frolCoordinates(x, y);
  if ((church || woodChurch) && Math.abs(t - frolChurch[0]) < 15 && Math.abs(r - frolChurch[1]) < 18)
    return true;
  if (yards && frolYards.some(([u, v]) => Math.abs(t - u) < 8 && Math.abs(r - v) < 8)) return true;
  return market && frolMarket.some(([a, b, c, d]) => t >= a - 3 && t <= b + 3 && r >= c - 3 && r <= d + 3);
}

function cross(m, x, y, h, s) {
  m.box([x, y, h + s], [0.1, 0.1, 2.05 * s], brass, surface.iron);
  m.box([x, y, h + 1.32 * s], [0.1, 1.12 * s, 0.1], brass, surface.iron);
  m.box([x, y, h + 1.75 * s], [0.1, 0.59 * s, 0.08], brass, surface.iron);
  m.tube(
    [x, y - 0.41 * s, h + 0.43 * s],
    [x, y + 0.41 * s, h + 0.69 * s],
    0.058,
    0.058,
    brass,
    surface.iron,
    4
  );
}

function timberRoof(m, x, y, z, w, d, rise) {
  const peak = [x, y, z + rise];
  for (const s of [-1, 1]) {
    const a = [x - (w * s) / 2, y - (d * s) / 2, z],
      b = [x + (w * s) / 2, y - (d * s) / 2, z],
      c = [x + (w * s) / 2, y + (d * s) / 2, z];
    m.triangle(a, b, peak, shingles, surface.wood);
    m.triangle(b, c, peak, shade(shingles, 0.87), surface.wood);
    for (const p of [a, b]) m.tube(p, peak, 0.073, 0.064, beam, surface.wood, 4);
  }
  m.box([x, y, z - 0.1], [w, d, 0.2], beam, surface.wood);
}

// The 1695 petition describes two adjoining wooden churches. The two
// footprints and their relative heights are conjectural (Rutman, p. 157).
function woodenChurch(level, offset, h) {
  const site = new Site([churchCentre[0], churchCentre[1] + offset], 0, level);
  const m = site.mesh;
  for (const [x, w, d, z] of [
    [-4.52, 3.54, 4.35, 3.51],
    [0, 5.5, 5.67, h],
    [4.12, 2.74, 4.26, 3.85],
  ]) {
    site.block(x, 0, w, d);
    m.box([x, 0, z / 2 - 0.17], [w, d, z + 0.34], wood, surface.wood);
    for (const k of [-1, 1]) {
      for (const j of [-1, 1])
        m.box([x + k * (w / 2 - 0.12), (j * d) / 2, z / 2], [0.26, 0.31, z], beam, surface.wood);
      for (const u of x === 0 ? [-1.28, 1.28] : [x]) {
        m.box([u, (k * d) / 2, z - 1.6], [0.92, 0.19, 1.47], shade(wood, 1.28), surface.wood);
        m.box([u, k * (d / 2 + 0.11), z - 1.6], [0.61, 0.07, 1.23], iron);
      }
    }
    timberRoof(m, x, 0, z, w + 0.79, d + 0.75, x === 0 ? 3.38 : 1.75);
  }
  m.box([-6.31, 0, 1.13], [0.24, 1.6, 2.36], beam, surface.wood);
  m.turn(0, 0, [
    [h + 2.25, 0.71, wood],
    [h + 3.99, 0.71, shade(wood, 1.18), surface.wood],
    [h + 4.08, 0.83, beam, surface.wood],
    [h + 4.69, 1.16, shingles, surface.wood],
    [h + 5.23, 1.03, shingles, surface.wood],
    [h + 6.27, 0.08, shingles, surface.wood],
  ]);
  cross(m, 0, 0, h + 6.22, 0.75);
  return site.finish();
}

// The 1800 inventory puts the bell tower on a corner of the porch.
// The side, openings and the arrangement of the five bells are inferred.
function belfry(site) {
  const m = site.mesh;
  const x = -7.65,
    y = -3.4;
  site.block(x, y, 3.14, 3.14);
  m.box([x, y, 3.26], [3.14, 3.14, 7.47], plaster);
  m.box([x, y, 0.25], [3.33, 3.33, 0.71], stone);
  m.box([x, y, 3.96], [3.35, 3.35, 0.18], chalk);
  m.box([x, y - 1.62, 5.56], [0.55, 0.13, 1.46], panes, surface.glass);
  for (const z of [7.03, 10.36]) m.box([x, y, z], [3.53, 3.53, 0.38], chalk);
  for (const u of [-1.25, 1.25])
    for (const v of [-1.25, 1.25]) m.box([x + u, y + v, 8.7], [0.53, 0.53, 3.23], plaster);
  m.box([x, y, 9.89], [0.24, 3.06, 0.36], beam, surface.wood);
  for (const [v, r] of [
    [-1.07, 0.15],
    [-0.66, 0.21],
    [0, 0.38],
    [0.68, 0.23],
    [1.13, 0.16],
  ])
    m.turn(
      x,
      y + v,
      [
        [9.58 - r * 1.14, r, iron],
        [9.74 - r, r * 0.68, iron, surface.iron],
        [9.71, r * 0.46, iron, surface.iron],
      ],
      8
    );
  timberRoof(m, x, y, 10.65, 3.98, 3.98, 4.35);
  cross(m, x, y, 14.93, 0.71);
}

// One green tiled head above a column-free church with a refectory.
// Both plans constrain its situation, not the height or the facade.
function sanctuary(level) {
  const site = new Site(churchCentre, 0, level);
  const m = site.mesh;
  for (const [x, w, d, h, rise, bays] of [
    [-6, 6, 6.4, 5.18, 1.86, [-7.3, -4.7]],
    [1.5, 9, 8.6, 8.49, 2.67, [-1.23, 1.5, 4.23]],
  ]) {
    site.block(x, 0, w, d);
    m.box([x, 0, 0], [w + 0.19, d + 0.38, 1.09], stone);
    m.box([x, 0, h / 2 + 0.21], [w, d, h - 0.42], plaster);
    for (const [z, b, e] of [
      [0.56, 0.22, 0.23],
      [h - 0.56, 0.16, 0.21],
      [h - 0.15, 0.3, 0.44],
    ]) {
      m.box([x, 0, z], [w + e, d + e, b], chalk);
    }
    timberRoof(m, x, 0, h + 0.14, w + 0.82, d + 0.8, rise);
    for (const side of [-1, 1]) {
      const y = (side * d) / 2;
      for (const edge of [-1, 1]) m.box([x + edge * (w / 2 - 0.21), y, h / 2], [0.42, 0.29, h - 0.58], chalk);
      for (const u of bays) {
        m.box([u, y + side * 0.036, 1.14], [0.41, 0.09, 0.56], panes);
        const sill = h * 0.38;
        const top = h - 1.68;
        m.box([u, y, sill - 0.09], [1.44, 0.5, 0.18], chalk);
        m.box([u, y, (sill + top) / 2], [1.16, 0.27, top - sill], chalk);
        m.box([u, y + side * 0.14, (sill + top) / 2], [0.85, 0.045, top - sill], panes, surface.glass);
        m.box([u, y + side * 0.17, top - 0.68], [0.9, 0.04, 0.06], stone);
        m.box([u, y + side * 0.17, (sill + top) / 2], [0.06, 0.04, top - sill], stone);
        const at = (i, r, z) => [
          u + side * r * Math.cos((i * Math.PI) / 6),
          y + side * z,
          top + r * Math.sin((i * Math.PI) / 6),
        ];
        for (let i = 0; i < 6; i++) {
          m.triangle(
            [u, y + side * 0.16, top],
            at(i + 1, 0.43, 0.16),
            at(i, 0.43, 0.16),
            panes,
            surface.glass
          );
          m.quad(at(i, 0.43, 0.16), at(i + 1, 0.43, 0.16), at(i + 1, 0.64, 0.14), at(i, 0.64, 0.14), chalk);
        }
      }
    }
  }
  m.box([-9, 0, 1.61], [0.42, 2.38, 3.26], chalk);
  m.box([-9.22, 0, 1.5], [0.16, 1.87, 2.97], beam, surface.wood);
  m.box([-9.37, 0, 0.16], [0.91, 2.56, 0.39], stone);
  m.box([-9.19, 0, 3.36], [0.89, 2.73, 0.26], shingles, surface.wood);
  site.block(-9.33, 0, 0.96, 2.57);
  // Match the collision outline to the exposed half of the polygonal apse.
  const arc = (i) => (i * Math.PI) / 6;
  const apseRadius = 3.05;
  site.walls.push(
    Array.from({ length: 8 }, (_, i) =>
      site.world(6 + apseRadius * Math.cos(arc(i - 3.5)), apseRadius * Math.sin(arc(i - 3.5)))
    )
  );
  m.turn(
    6,
    0,
    [
      [-0.5, 3.17, stone],
      [0.56, 3.17, stone],
      [0.62, apseRadius, chalk],
      [4.67, apseRadius, plaster],
      [4.92, 3.29, chalk],
      [5.01, 3.42, shingles],
      [6.88, 0, shingles, surface.wood],
    ],
    12
  );
  for (const i of [-2, 0, 2]) {
    const pane = project([6, 0], arc(i));
    const p = (u, z) => [...pane(2.98, u), z];
    m.quad(p(-0.35, 1.7), p(0.35, 1.7), p(0.35, 3.86), p(-0.35, 3.86), panes, surface.glass);
  }
  m.turn(
    1.5,
    0,
    [
      [9.58, 1.72, stone],
      [10.61, 1.72, chalk],
      [10.79, 1.42, plaster],
      [13.31, 1.42, plaster],
      [13.52, 1.59, chalk],
      [13.77, 1.59, chalk],
      [13.94, 1.32, tile],
      [14.5, 1.84, tile, surface.glaze],
      [15.19, 2.01, tile, surface.glaze],
      [15.94, 1.77, tile, surface.glaze],
      [16.77, 0.86, tile, surface.glaze],
      [17.51, 0.23, tile, surface.glaze],
      [17.94, 0.12, brass, surface.iron],
      [18.03, 0, brass, surface.iron],
    ],
    12
  );
  for (let i = 0; i < 12; i += 2) {
    const pane = project([1.5, 0], arc(i));
    const p = (u, z) => [...pane(1.39, u), z];
    m.quad(p(-0.22, 11.02), p(0.22, 11.02), p(0.22, 13.07), p(-0.22, 13.07), panes, surface.glass);
  }
  cross(m, 1.5, 0, 17.86, 1);
  belfry(site);
  return site.finish();
}

// The seventeenth-century text mentions small dwellings in the ditch.
// Both plots fit on dry shelves, with an opening towards the lower path.
function yard(level, centre, side) {
  const site = new Site(centre, frolAngle + Math.PI / 2, level);
  const m = site.mesh;
  const logs = side ? wood : shade(wood, 0.89);
  const roof = side ? [0.41, 0.31, 0.23] : [0.45, 0.39, 0.31];
  site.block(0, 1.15, 4.48, 3.75);
  m.box([0, 1.15, -0.11], [4.45, 3.7, 0.68], beam, surface.wood);
  for (let i = 0; i < 11; i++) {
    const z = 0.28 + i * 0.221;
    const hue = shade(logs, 1 + 0.068 * Math.sin(i * 3.86));
    m.box([0, 1.15, z], [i % 2 ? 4.82 : 4.39, i % 2 ? 3.58 : 4, 0.226], hue, surface.wood);
  }
  const ridge = [1.15, 4.08];
  for (const direction of [-1, 1]) {
    const x = direction * 2.19,
      y = 1.15 + direction * 2.32;
    m.triangle(
      [x, 1.15 - direction * 1.82, 2.54],
      [x, 1.15 + direction * 1.82, 2.54],
      [x, ...ridge],
      beam,
      surface.wood
    );
    m.quad(
      [direction * 2.68, y, 2.32],
      [-direction * 2.68, y, 2.32],
      [-direction * 2.68, ...ridge],
      [direction * 2.68, ...ridge],
      roof,
      surface.wood
    );
    m.box([0, y, 2.28], [5.4, 0.16, 0.14], beam, surface.wood);
    for (const gable of [-2.64, 2.64])
      m.tube([gable, y, 2.28], [gable, ...ridge], 0.11, 0.11, logs, surface.wood, 4);
  }
  m.box([0, 1.15, 4.07], [5.47, 0.19, 0.13], beam, surface.wood);
  m.box([-1.12, -0.8, 1.01], [1.12, 0.22, 2.03], beam, surface.wood);
  m.box([1.05, -0.81, 1.49], [0.92, 0.16, 0.82], shade(wood, 1.26), surface.wood);
  m.box([1.05, -0.91, 1.49], [0.66, 0.08, 0.57], iron);
  for (const [u, y, w, d] of [
    [3.34, 0.31, 0.12, 6.04],
    [2.16, -2.71, 2.36, 0.11],
    [-2.46, -2.71, 1.75, 0.11],
  ]) {
    for (const z of [0.23, 0.46, 0.69, 0.92]) m.box([u, y, z], [w, d, 0.15], logs, surface.wood);
    site.block(u, y, w, d);
  }
  for (const [x, y] of [
    [-3.34, -2.71],
    [-1.59, -2.71],
    [0.98, -2.71],
    [3.34, -2.71],
    [3.34, 0.31],
    [3.34, 3.33],
  ])
    m.box([x, y, 0.42], [0.15, 0.15, 1.53], beam, surface.wood);
  for (let i = 0; i < 3; i++) {
    const x = 1.68 + i * 0.24;
    m.tube([x, -2.58, 0.11], [x, -1.5, 0.11], 0.13, 0.13, logs, surface.wood, 6);
    m.tube([x, -1.5, 0.11], [x, -1.49, 0.11], 0.13, 0, shade(wood, 1.22), surface.wood, 6);
  }
  vat(site, -2.77, -1.23, 0);
  return site.finish();
}

function vat(site, x, y, z) {
  site.mesh.turn(
    x,
    y,
    [
      [z - 0.12, 0.32, wood],
      [z + 0.16, 0.37, wood, surface.wood],
      [z + 0.22, 0.37, iron],
      [z + 0.65, 0.36, wood, surface.wood],
      [z + 0.71, 0.36, iron],
      [z + 0.84, 0.33, wood, surface.wood],
      [z + 0.82, 0, beam, surface.wood],
    ],
    8
  );
  site.block(x, y, 0.69, 0.69);
}

// Low, open counters facing the entrance route. Keep the cloth, timber
// and goods stable while the user changes years or compares epochs.
function stalls(level, [a, b, c, d], row) {
  const x = (a + b) / 2;
  const y = row ? c + 6 : d - 6;
  const site = new Site(atFrol(x, y), frolAngle + row * Math.PI, level);
  const m = site.mesh;
  const linen = [0.834, 0.738, 0.538];
  const madder = [0.64, 0.311, 0.205];
  const dye = [0.344, 0.47, 0.432];
  const honey = [0.85, 0.54, 0.17];
  const cloth = row ? [linen, madder, dye] : [madder, linen, dye, linen, madder];
  for (const [i, tone] of cloth.entries()) {
    const u = 5.1 * (i - (cloth.length - 1) / 2);
    const v = i % 2 ? -0.3 : 0.21;
    const z = site.height(u, v);
    const h = z + 2.67 + (i % 2) * 0.19;
    site.block(u, v, 4.03, 2.47);
    for (const j of [-1, 1]) {
      for (const k of [-1, 1]) {
        const t = u + j * 1.92,
          r = v + k * 1.08;
        const foot = site.height(t, r) - 0.25;
        m.box([t, r, (foot + h) / 2], [0.14, 0.14, h - foot], beam, surface.wood);
      }
      m.box([u, v + j * 1.08, h - 0.08], [4.26, 0.18, 0.18], beam, surface.wood);
      const p = [u + j * 2.35, v + j * 1.65, h - 0.26],
        q = [u - j * 2.35, v + j * 1.65, h - 0.26];
      const ridge = [u + j * 2.35, v, h + 0.61],
        end = [u - j * 2.35, v, h + 0.61];
      m.quad(p, q, end, ridge, tone);
      const underside = ([x, y, z]) => [x, y, z - 0.032];
      m.quad(underside(ridge), underside(end), underside(q), underside(p), shade(tone, 0.74));
      m.box([u, v + j * 1.65, h - 0.36], [4.7, 0.035, 0.2], tone);
    }
    m.box([u, v + 0.64, z + 0.34], [3.58, 0.88, 0.98], wood, surface.wood);
    m.box([u, v + 0.64, z + 0.85], [3.97, 1.16, 0.12], beam, surface.wood);
    for (const [j, goods] of [linen, honey, madder].entries()) {
      const t = u + (j - 1) * 1.12;
      m.box([t, v + 0.61, z + 1.01], [1, 0.72, 0.21], shade(wood, 1.16), surface.wood);
      m.box([t, v + 0.61, z + 1.16], [0.87, 0.63, 0.12 + 0.04 * ((j + i) % 3)], goods);
    }
  }
  for (const u of [-1, 1]) {
    const t = u * cloth.length * 2.58;
    vat(site, t, 1.04, site.height(t, 1.04));
    vat(site, t + u * 0.72, 1.62, site.height(t + u * 0.72, 1.62));
  }
  return site.finish();
}

export function frolQuarter(year, level) {
  const { church, woodChurch, market, yards } = frolAt(year);
  const pieces = [];
  if (church) pieces.push(sanctuary(level));
  if (woodChurch)
    pieces.push(woodenChurch(level, -timberOffset, 6.17), woodenChurch(level, timberOffset, 7.55));
  if (yards) for (const [i, point] of frolYards.entries()) pieces.push(yard(level, atFrol(...point), i));
  if (market) for (const [i, plot] of frolMarket.entries()) pieces.push(stalls(level, plot, i));
  return pieces;
}

export function quarterGround(year) {
  const { church, woodChurch, market, yards } = frolAt(year);
  const plots = [],
    ways = [];
  if (market)
    for (const [a, b, c, d] of frolMarket) {
      const r = c > 0 ? c + 3 : d - 3;
      plots.push([
        'earth',
        [
          atFrol(a + 2, r - 5),
          atFrol(b - 4, r - 7),
          atFrol(b, r + 3),
          atFrol(b - 8, r + 6),
          atFrol(a + 1, r + 5),
        ],
      ]);
      ways.push(['trail', 2.45, [atFrol(a + 4, r), atFrol(b - 5, r), atFrol(b + 1, 0)]]);
    }
  if (yards)
    for (const [t, r] of frolYards) {
      plots.push([
        'earth',
        [atFrol(t - 3, r - 3), atFrol(t - 2, r + 3), atFrol(t + 4, r + 3), atFrol(t + 3.4, r - 3.5)],
      ]);
    }
  if (church || woodChurch) {
    const [t, r] = frolChurch;
    const [x, y] = churchCentre;
    ways.push(['trail', 2.27, [atFrol(t - 8, 0), atFrol(t - 9, r - 13), [x - 10, y]]]);
    if (woodChurch)
      for (const dy of [-timberOffset, timberOffset])
        ways.push([
          'trail',
          1.72,
          [
            [x - 10, y],
            [x - 8.5, y + dy],
            [x - 6.36, y + dy],
          ],
        ]);
    else
      ways.push([
        'earth',
        3.3,
        [
          [x - 11.2, y - 2.3],
          [x - 11.1, y + 2.4],
        ],
      ]);
  }
  return { plots, ways };
}
