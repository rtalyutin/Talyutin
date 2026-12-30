import { earlyRing, stoneBank } from './wall-history.js';

// All distances are in metres. Only the local patches are visited, even though
// the shared WebGL surface extends well beyond the historic centre.
function patch(meta, x0, y0, x1, y1, visit) {
  const {
    grid: [width, height],
    origin: [west, south],
    cell,
  } = meta;
  const left = Math.max(0, Math.ceil((x0 - west) / cell));
  const right = Math.min(width - 1, Math.floor((x1 - west) / cell));
  const bottom = Math.max(0, Math.ceil((y0 - south) / cell));
  const top = Math.min(height - 1, Math.floor((y1 - south) / cell));
  for (let j = bottom; j <= top; j++) {
    for (let i = left; i <= right; i++) visit(j * width + i, west + i * cell, south + j * cell);
  }
}

function fade(distance, core, edge) {
  const t = Math.max(0, Math.min(1, (edge - distance) / (edge - core)));
  return t * t * (3 - 2 * t);
}

function cape(meta, source) {
  const values = source.slice();
  const [[x, y], [X, Y]] = earlyRing;
  const length = Math.hypot(X - x, Y - y);
  const c = (X - x) / length,
    s = (Y - y) / length;
  patch(
    meta,
    Math.min(x, X) - 20,
    Math.min(y, Y) - 20,
    Math.max(x, X) + 20,
    Math.max(y, Y) + 20,
    (i, u, v) => {
      const along = (u - x) * c + (v - y) * s;
      const outside = (v - y) * c - (u - x) * s;
      // Leave the gate on its own level causeway. Do not cut the river banks.
      if (along <= 4.5 || along >= length || source[i] <= 0) return;
      const weight = fade(length - along, 0, 7);
      const bank = 1.25 * fade(Math.abs(outside), 2.5, 7);
      const ditch = 1.65 * fade(Math.abs(outside - 11), 2, 6);
      values[i] += (bank - ditch) * (1 - weight) * (1 - fade(along, 4.5, 12));
    }
  );
  return values;
}

// Offset to the left of the clockwise wall, intersecting adjacent parallels
// at bends. A constant world-space shift puts the moat inside some stretches.
function outsideLine(path, distance) {
  const normals = path.slice(1).map(([x, y], i) => {
    const dx = x - path[i][0],
      dy = y - path[i][1],
      length = Math.hypot(dx, dy);
    return [-dy / length, dx / length];
  });
  return path.map(([x, y], i) => {
    const [a, b] = normals[i - 1] ?? normals[i];
    const [c, d] = normals[i] ?? normals[i - 1];
    const scale = distance / (1 + a * c + b * d);
    return [x + (a + c) * scale, y + (b + d) * scale];
  });
}

const ditchLine = outsideLine(stoneBank, 23);

function strip(meta, source, values, path, height, core, edge, front) {
  for (let k = 1; k < path.length; k++) {
    const [x, y] = path[k - 1],
      [X, Y] = path[k];
    const dx = X - x,
      dy = Y - y,
      square = dx * dx + dy * dy;
    patch(
      meta,
      Math.min(x, X) - edge,
      Math.min(y, Y) - edge,
      Math.max(x, X) + edge,
      Math.max(y, Y) + edge,
      (i, u, v) => {
        const t = Math.max(0, Math.min(1, ((u - x) * dx + (v - y) * dy) / square));
        const distance = Math.sqrt((u - x - t * dx) ** 2 + (v - y - t * dy) ** 2);
        if (distance >= edge || source[i] <= 0) return;
        const remaining = front === undefined ? 1 : 1 - fade(v, front, front + 32);
        if (!remaining) return;
        const level = source[i] + height * remaining * fade(distance, core, edge);
        // Never stack two copies of the profile at a shared corner.
        values[i] = height > 0 ? Math.max(values[i], level) : Math.min(values[i], level);
      }
    );
  }
}

// End year (exclusive), residual bank and ditch fractions, northing where
// levelling stops. The southern part was cleared before the two boulevards.
// The exact work fronts and intervening fractions are interpretive.
const phases = [
  [1768, 1, 1],
  [1778, 0.88, 0.95],
  [1785, 0.65, 0.82],
  [1795, 0.43, 0.6, -125],
  [1810, 0.25, 0.34, 50],
  [1821, 0.14, 0.21, 165],
  [1823, 0.06, 0.09, 720],
];

function earthworks(meta, values, source, year) {
  // The only difference between the exported 1536 and 1010 fields here is
  // the former bank/ditch pair. Remove that local relief before realignment.
  if (year < 1785) {
    // Nonzero differences in this edition extend up to 48 m beyond the
    // extrema of the plan. Pad for interpolation and limit work to that area.
    const xs = stoneBank.map((p) => p[0]),
      ys = stoneBank.map((p) => p[1]);
    patch(
      meta,
      Math.min(...xs) - 64,
      Math.min(...ys) - 64,
      Math.max(...xs) + 64,
      Math.max(...ys) + 64,
      (i) => {
        if (values[i] !== source[i]) values[i] = source[i];
      }
    );
  }
  const [, bank, moat, front] = phases.find(([end]) => year < end);
  strip(meta, source, values, stoneBank, 4.1 * bank, 3.5, 12.5, front);
  strip(meta, source, values, ditchLine, -3.07 * moat, 2.8, 10.5, front);
}

function landing(meta, values, x, y, level, halfWidth, extra = 0) {
  patch(
    meta,
    x - halfWidth - extra - 10,
    y - halfWidth - 10,
    x + halfWidth + 10,
    y + halfWidth + 10,
    (i, u, v) => {
      const d = Math.hypot(u - Math.max(x - extra, Math.min(u, x)), v - y);
      values[i] += (level - values[i]) * fade(d, halfWidth, halfWidth + 10);
    }
  );
}

// The deck models already include their piers and have fixed elevations.
// At both abutments keep the ground just below the planks. The interpolation
// margin covers a full terrain cell, including diagonals near a skew crossing.
function crossing(meta, values, x, y, degrees, half, deck, depth, gateLevel = deck - 0.08) {
  const angle = (degrees * Math.PI) / 180;
  const c = Math.cos(angle),
    s = Math.sin(angle),
    extent = half + 20;
  patch(meta, x - extent, y - extent, x + extent, y + extent, (i, u, v) => {
    const forward = (u - x) * c + (v - y) * s;
    const along = Math.abs(forward);
    const across = Math.abs((v - y) * c - (u - x) * s);
    const weight = fade(across, 5.2, 13) * fade(along, half + 2, half + 13);
    const approach = gateLevel + (deck - 0.08 - gateLevel) * fade(forward, half + 1.5, half + 6.5);
    const target = approach - depth * fade(along, half * 0.25, half - 4.5);
    values[i] += (target - values[i]) * weight;
  });
}

// Read the unmodified grid of each epoch. Callers must cache the original,
// never the derived field, or walking backwards in time would stack ridges.
export function wallTerrain(meta, grid, year, natural) {
  if (year < 1218) return cape(meta, grid.values);
  if (year < 1635 || year >= phases.at(-1)[0]) return undefined;
  const replace = year >= 1658 && year < 1785;
  if (replace && (natural?.era !== 1010 || natural.values?.length !== grid.values.length)) {
    throw new RangeError('The 1536 earthworks require the matching 1010 terrain grid');
  }
  const values = grid.values.slice();
  if (year >= 1658) earthworks(meta, values, replace ? natural.values : grid.values, year);
  if (year < 1785) {
    landing(meta, values, -39.4, -264.9, 19.8, 8);
    crossing(meta, values, -61.1, -272.5, 14, 15.05, 19.8, 3.65);
  }
  if (year >= 1659 && year < 1821) {
    landing(meta, values, -87, 713, 17, 11);
    if (year < 1711) crossing(meta, values, -106.4, 734.5, -48, 21, 18, 3.86, 17);
    // A passable road after the fire is conjectural. No replacement bridge.
    else crossing(meta, values, -106.4, 734.5, -48, 21, 17, 0);
  }
  if (year >= 1659 && year < 1795) {
    landing(meta, values, -300.3, 40, 19, 12, 14);
    if (year < 1790) crossing(meta, values, -325.4, 16.8, 23.3, 16.6, 19, 3.35);
    else crossing(meta, values, -336.2, 27.3, 18.5, 16.28, 19, 3.75);
  }
  return values;
}
