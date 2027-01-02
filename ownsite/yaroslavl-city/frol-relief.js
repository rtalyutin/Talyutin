import {
  atFrol,
  frolChurch,
  frolCoordinates,
  frolFloor,
  frolMarket,
  frolYards,
  secondOffset,
} from './frol-calendar.js';

const mix = (a, b, f) => a + (b - a) * f;
function smooth(a, b, n) {
  const u = Math.max(0, Math.min(1, (n - a) / (b - a)));
  return u * u * (3 - 2 * u);
}

// Continue the two unequal cuts into the existing river slopes. The
// narrowing on the Kremlin side follows the surviving line of the wall.
function bed(r) {
  return (
    17 * smooth(-73, -207, r) +
    6 * smooth(95, 194, r) +
    1.55 * Math.sin(0.056 * r) * smooth(8, 50, Math.abs(r))
  );
}
function section(t, r) {
  const shifted = t - bed(r);
  const lip =
    shifted > 0
      ? 26 + 8 * smooth(93, 169, r) + 6 * smooth(-85, -168, r)
      : 33 + 3 * Math.sin(r * 0.069) + 5 * smooth(32, 121, r);
  return [Math.abs(shifted), lip];
}
const reach = (r) => smooth(-218, -153, r) * smooth(193, 129, r);
const shelf = (t, r, w, h) => smooth(w + 8.5, w, Math.abs(t)) * smooth(h + 8.5, h, Math.abs(r));

// One absolute profile across both source eras. The import flattened
// this part of the valley in 1785. The dated backfill belongs to 1832.
export function frolHeight(state, x, y, z) {
  const [t, r] = frolCoordinates(x, y);
  if (state.filled) {
    const fill = smooth(63, 24, Math.abs(r)) * smooth(49, 33, Math.abs(t));
    return mix(z, frolFloor, fill);
  }
  if (r <= -218 || r >= 193 || t < -101 || t > 68) return z;
  const [d, lip] = section(t, r);
  const deep = 12.02 - 2.45 * smooth(-74, -199, r) - 1.6 * smooth(112, 201, r);
  const apron = smooth(4.3, lip, d);
  const connected = state.linked ? 1 : smooth(4, 86, Math.abs(r + 6));
  const bank = mix(deep, frolFloor, apron);
  const main = mix(frolFloor, bank, connected);
  let result = mix(z, main, reach(r) * smooth(lip + 12, lip, d));
  if (!state.linked) return result;

  // Low berm inside the connecting cut and steep shoulders at the
  // masonry abutments. Neither the springings nor the arch are buried.
  const approach = Math.min(Math.abs(r), Math.abs(r - secondOffset));
  const foot = smooth(24, 9, approach) * smooth(48, 34, Math.abs(t));
  const span = mix(12.02, 13.65, smooth(4, 18, Math.abs(t)));
  result = mix(result, mix(span, frolFloor, smooth(18.9, 26.2, Math.abs(t))), foot);
  if (state.church || state.woodChurch)
    result = mix(result, frolFloor, shelf(t - frolChurch[0], r - frolChurch[1], 14, 14));
  if (state.market) {
    for (const [a, b, c, d] of frolMarket)
      result = mix(result, frolFloor, shelf(t - (a + b) / 2, r - (c + d) / 2, (b - a) / 2, (d - c) / 2));
  }
  if (state.yards) {
    for (const [u, v] of frolYards) result = mix(result, 16, shelf(t - u, r - v, 5.6, 5.6));
  }
  return result;
}

export function frolClearing(state, t, r, plant) {
  if (state.filled || Math.abs(r) > 160) return false;
  const [d, lip] = section(t, r);
  if (!plant) return d < lip + 3 || (Math.abs(r) < 11 && Math.abs(t) < 54);
  return (
    (state.linked && (d < 9 || (t > 15 && t < 32 && r >= -95 && r < 88))) ||
    ((state.bridge || state.works) && Math.abs(t) < 44 && Math.abs(r) < 10) ||
    (state.second && Math.abs(t) < 45 && Math.abs(r - secondOffset) < 8)
  );
}

// No horizontal water plane between the Kotorosl and the Volga. Only
// a shallow pool in the closed central reach, tapering at the ends.
export function pool(r) {
  const centre = -1.32 + 0.75 * Math.sin(0.104 * r) + 0.36 * Math.sin(0.29 * r);
  const half = (2.65 + 0.54 * Math.cos(0.126 * r) + 0.38 * Math.sin(0.32 * r)) * smooth(79, 57, Math.abs(r));
  return [centre, half];
}

export function inPool(state, x, y, margin) {
  if (!state.wet) return false;
  const [t, r] = frolCoordinates(x, y);
  if (Math.abs(r) >= 79) return false;
  const [centre, half] = pool(r);
  return Math.abs(t - centre) < half + margin;
}

// A narrow worn strip by the water goes *under* the bridge. The outer
// bends climb out of the hollow before joining the two bank paths.
export function lowerPath(year) {
  const points = [
    [16.55, -213.01],
    [17, -203],
    [19, -192],
    ...[-182, -169, -150, -126, -102, -85].map((r) => [bed(r) + 4, r]),
    [6, -69],
    [5, -52],
    [6.4, -32],
    [5.5, -11],
    [5.5, 10],
    [6.1, 24],
    [4.9, 40],
    [5.5, 50],
    [5.5, 60],
    [6.4, 71],
    [4, 87],
    [2, 104],
    ...(year < 1820
      ? [[0, 122]]
      : [
          [4, 121],
          [2, 136],
          [-3, 155],
        ]),
  ];
  return points.map(([t, r]) => atFrol(t, r));
}

// Paint a cropped part of the existing garden texture, once per phase.
// Feathering follows the banks. Dry faces, turf and silt share a pattern
// in world metres, so the two sides of a comparison cannot shimmer.
export function paintRavine(ctx, state, level) {
  const { a: scale, e, f } = ctx.getTransform();
  const west = 360,
    south = -310;
  const image = ctx.createImageData(Math.ceil(350 * scale), Math.ceil(340 * scale));
  const { width, height, data } = image;
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const x = west + (i + 0.5) / scale,
        y = south + (j + 0.5) / scale;
      const [t, r] = frolCoordinates(x, y);
      if (Math.abs(t) > 60 || !reach(r)) continue;
      const [d, lip] = section(t, r);
      const depth = 19.5 - level(x, y);
      const mottling =
        Math.sin(0.24 * r + 0.39 * t) + Math.cos(0.34 * r - 0.17 * t) + 0.47 * Math.sin(1.7 * t + 0.69 * r);
      const strength = reach(r) * smooth(lip + 5 + mottling, lip - 6, d);
      if (!strength) continue;
      const grain = 5 * Math.sin(x * 11 + y * 37) * Math.sin(x * 7 - y * 13) + 3 * mottling;
      const turf = smooth(-0.3, 1.3, depth) * smooth(9.8, 6, depth);
      const face = smooth(
        0.37,
        1.83,
        Math.abs(level(x + 1.1, y - 0.99) - level(x - 1.1, y + 0.99)) + 0.29 * mottling
      );
      const silt = smooth(5.5, 7.2, depth) * (0.61 + 0.09 * mottling);
      const [centre, half] = pool(r);
      const damp = state.wet && half > 0 ? smooth(half + 3, half, Math.abs(t - centre)) : 0;
      const light = grain - 20 * silt - 27 * damp;
      const fill = state.filled ? smooth(46, 23, Math.abs(r)) : 0;
      const k = 4 * (i + j * width);
      data[k] = mix(147 - 35 * turf + 27 * face + light, 185 + grain, fill);
      data[k + 1] = mix(144 - 10 * turf - 9 * face + light, 161 + grain, fill);
      data[k + 2] = mix(82 - 9 * turf + 10 * face + light * 0.43, 116 + grain, fill);
      data[k + 3] = 255 * strength * (state.linked ? 1 : smooth(4, 70, Math.abs(r + 6)));
    }
  ctx.putImageData(image, Math.round(e + west * scale), Math.round(f + south * scale));
}
