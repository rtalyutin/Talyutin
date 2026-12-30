import { random } from './tree-model.js';

const tau = 2 * Math.PI;
const timber = [133, 95, 65, 6],
  bark = [96, 74, 56],
  iron = [56, 67, 65];
const shade = ([r, g, b, tag = 14], factor) =>
  [r, g, b].map((c) => Math.min(255, Math.round(c * factor))).concat(tag);

// All positions are in city metres. The caller owns dates, ground samples,
// public object numbers and the gaps between separate runs of fencing.
export function details(face) {
  function frame(x, y, z, angle, slope = 0) {
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const at = (u, v, h) => [x + c * u - s * v, y + s * u + c * v, z + h + slope * u];
    function box(l, r, b, t, h, H, color, cap = color) {
      const a = at(l, b, h),
        d = at(l, t, h),
        e = at(r, b, h),
        f = at(r, t, h);
      const A = at(l, b, H),
        D = at(l, t, H),
        E = at(r, b, H),
        F = at(r, t, H);
      face(color, a, e, E, A);
      face(color, e, f, F, E);
      face(color, f, d, D, F);
      face(color, d, a, A, D);
      face(cap, A, E, F, D);
    }
    return { at, box };
  }

  function tree(x, y, z, height, type, seed, winter) {
    // Keep the branch pattern fixed when stripping the summer canopy.
    const rand = random((seed | 0) ^ 0x1af623c5),
      leaves = random((seed | 0) ^ 0x53e1b912);
    const point = (angle, r, h) => [
      x + height * r * Math.cos(angle),
      y + height * r * Math.sin(angle),
      z + h * height,
    ];
    const spruce = type === 'spruce',
      apple = type === 'apple';
    const spread = apple ? 0.44 : 0.35;
    const phase = tau * rand(),
      stock = apple ? 0.023 : 0.016;
    function stem(a, b, r, R, count = 3) {
      const ring = ([u, v, w], radius, i) => {
        const angle = phase + (i * tau) / count;
        return [u + radius * height * Math.cos(angle), v + radius * height * Math.sin(angle), w];
      };
      for (let i = 0; i < count; i++)
        face(bark, ring(a, r, i), ring(a, r, i + 1), ring(b, R, i + 1), ring(b, R, i));
    }
    const root = point(0, 0, 0.07);
    stem([x, y, z - 0.39], root, 1.52 * stock, stock, 6);
    if (spruce) {
      stem(root, point(0, 0, 0.94), stock, 0.003, 5);
      // Stagger the drooping tips, with a second, recessed ring for the
      // shadowed underside of each whorl. Snow settles on the upper facets.
      for (let j = 0; j < 7; j++) {
        const h = 0.11 + j * 0.117,
          radius = 0.24 - j * 0.028;
        const top = point(phase + j, 0.008, Math.min(1, h + 0.33 - j * 0.023));
        const ring = Array.from({ length: 16 }, (_, i) => {
          const a = phase + j * 2.4 + (i * tau) / 16;
          return point(
            a,
            radius * (i % 2 ? 0.62 : 0.89 + 0.18 * rand()),
            h + (i % 2 ? 0.074 : rand() * 0.039)
          );
        });
        const bottom = point(0, 0, h + 0.016);
        for (let i = 0; i < 16; i++) {
          const a = ring[i],
            b = ring[(i + 1) % 16];
          const light = 0.84 + 0.23 * rand() + 0.036 * j;
          const paint = winter && leaves() < 0.28 ? [190, 207, 204] : [57, 103, 81];
          face(shade(paint, light), a, b, top);
          face([42, 76, 58], b, a, bottom);
        }
      }
      return;
    }
    const fork = apple ? 0.18 : 0.29;
    const tilt = 0.016 + rand() * 0.025;
    const trunk = (h) => point(phase, tilt * (h - 0.07), h);
    stem(root, trunk(0.82), stock, 0.004, 6);
    function crown([u, v, w], radius, lift, tone) {
      const color = shade(apple ? [123, 149, 67] : [95, 134, 66], tone);
      const top = [u, v, Math.min(z + height, w + lift)],
        bottom = [u, v, w - lift * 0.84];
      const rim = Array.from({ length: 6 }, (_, i) => {
        const a = (i * tau) / 6 + phase + tone * 6;
        const r = radius * (0.85 + 0.26 * leaves());
        return [
          [u + r * Math.cos(a), v + r * Math.sin(a), w - lift * (0.12 + 0.23 * leaves())],
          [
            u + 0.8 * r * Math.cos(a + 0.41),
            v + 0.8 * r * Math.sin(a + 0.41),
            w + lift * (0.39 + 0.22 * leaves()),
          ],
        ];
      });
      for (let i = 0; i < 6; i++) {
        const [a, A] = rim[i],
          [b, B] = rim[(i + 1) % 6];
        face(shade(color, 0.69), b, a, bottom);
        face(shade(color, 0.87 + 0.18 * leaves()), a, b, B, A);
        face(shade(color, 1.06 + 0.12 * leaves()), A, B, top);
      }
    }
    for (let i = 0; i < 8; i++) {
      const a = phase + i * 2.4 + rand() * 0.28;
      const h = fork + (i * (0.64 - fork)) / 7;
      const r = spread * (0.53 + 0.12 * rand()) * (1 - 0.32 * (i / 7) ** 2);
      const end = Math.min(0.81, h + 0.26 + 0.07 * rand());
      const knee = point(a - 0.17, r * 0.61, h + (end - h) * 0.43),
        tip = point(a, r, end);
      stem(trunk(h), knee, stock * 0.64, stock * 0.38);
      stem(knee, tip, stock * 0.42, 0.0035);
      for (const sign of [-1, 1]) {
        const twig = point(a + sign * 0.36, r * 1.08, end + 0.058);
        stem(knee, twig, stock * 0.27, 0.0016);
        if (winter) {
          stem(twig, point(a + sign * 0.52, r * 1.22, end + 0.119), 0.002, 0.0007);
          stem(tip, point(a + sign * 0.12, r * 0.94, end + 0.14), 0.0028, 0.0009);
        }
      }
      if (!winter) crown(tip, height * spread * 0.49, height * (apple ? 0.21 : 0.23), 0.87 + 0.2 * leaves());
    }
    if (!winter) crown(trunk(0.8), height * spread * 0.54, height * 0.2, 1.06);
  }

  function fence(ax, ay, az, bx, by, bz, type) {
    const length = Math.hypot(bx - ax, by - ay);
    if (length < 0.09) return;
    const { at, box } = frame(ax, ay, az, Math.atan2(by - ay, bx - ax), (bz - az) / length);
    // Solid screen beside the school. The early photographs show narrow
    // recessed panels. The later photograph shows broad plaster courses.
    if (type === 'screen' || type === 'plaster') {
      const early = type === 'screen';
      const rose = early ? [182, 126, 91] : [220, 163, 145];
      box(0, length, -0.19, 0.19, -0.4, 3.05, rose);
      box(0, length, -0.24, 0.24, -0.3, 0.46, [114, 95, 82]);
      box(0, length, -0.23, 0.23, 2.93, 3.13, [235, 202, 172]);
      box(-0.04, length + 0.04, -0.29, 0.29, 3.13, 3.21, [93, 94, 93, 7]);
      if (early) {
        const n = Math.round(length / 0.49);
        for (let i = 0; i < n; i++) {
          const u = ((i + 0.5) * length) / n;
          box(u - 0.06, u + 0.06, -0.25, 0.25, 0.5, 2.94, rose);
        }
      } else {
        for (let z = 0.84; z < 2.9; z += 0.42) box(0, length, -0.205, 0.205, z, z + 0.025, [163, 115, 105]);
        for (const u of [0.31, length - 0.31])
          box(u - 0.23, u + 0.23, -0.27, 0.27, 0.46, 2.93, [240, 215, 188]);
      }
      return;
    }
    const wall = type === 'wall',
      solid = type === 'wood',
      metal = wall || type === 'iron';
    const h = wall ? 1.93 : solid ? 1.78 : metal ? 1.47 : 1.12;
    const color = metal ? iron : solid ? timber : [174, 145, 108, 6];
    const radius = Math.min(length * 0.19, wall ? 0.203 : 0.068);
    const spans = Math.ceil(length / (wall ? 3.9 : 2.72));
    const step = (length - 2.6 * radius) / spans;
    const stone = [220, 197, 158],
      cap = [137, 126, 107];
    for (let i = 0; i <= spans; i++) {
      const u = 1.3 * radius + i * step;
      const post = (r, lo, hi, paint) => box(u - r, u + r, -r, r, lo, hi, paint);
      post(radius, -0.38, h + 0.09, wall ? stone : color);
      if (wall) {
        post(radius * 1.16, -0.29, 0.41, cap);
        post(radius * 1.25, h + 0.09, h + 0.19, stone);
        post(radius * 1.29, h + 0.19, h + 0.235, cap);
      }
      if (i === spans) break;
      const l = u + radius,
        r = u + step - radius;
      if (wall) box(l, r, -0.105, 0.105, -0.28, 0.29, stone, cap);
      const start = wall ? 0.29 : solid ? 0.01 : 0.093;
      for (const z of [start + 0.12, h - 0.24]) box(l, r, -0.052, 0.019, z, z + 0.073, color);
      const count = Math.max(1, Math.round((r - l) / (solid ? 0.195 : 0.176)));
      const spacing = (r - l) / count;
      for (let j = 0; j < count; j++) {
        const p = l + (j + 0.5) * spacing;
        const w = Math.min(spacing * 0.48, metal ? 0.019 : solid ? 0.098 : 0.057);
        const t = h + (solid ? 0.035 * Math.sin(1.63 * j) : 0);
        const paint = metal ? iron : shade(color, 0.96 + 0.08 * Math.sin(11 * p));
        const d = metal ? -0.02 : 0.017;
        box(p - w, p + w, d, d + 0.038, start, t - 0.076, paint);
        if (!solid) {
          const tip = at(p, d + 0.019, t + 0.042);
          const a = at(p - w, d, t - 0.076),
            b = at(p + w, d, t - 0.076);
          const c = at(p + w, d + 0.038, t - 0.076),
            e = at(p - w, d + 0.038, t - 0.076);
          face(paint, a, b, tip);
          face(paint, b, c, tip);
          face(paint, c, e, tip);
          face(paint, e, a, tip);
        }
      }
    }
  }

  function shed(x, y, z, angle, width, depth) {
    const { at, box } = frame(x, y, z, angle);
    const w = width / 2,
      d = depth / 2,
      eave = 2.53,
      ridge = eave + Math.min(1.85, d * 0.61);
    const plank = [118, 84, 59, 6],
      cut = [187, 144, 96],
      dark = [71, 52, 40];
    box(-w, w, -d, d, -0.55, 0.15, [129, 116, 94]);
    // Stagger the projecting ends of alternate courses at the corners.
    const pitch = (eave - 0.15) / 11;
    const door = Math.min(w * 0.38, 0.83),
      shift = -w * 0.21;
    const left = shift - door,
      right = shift + door;
    const sill = 0.15 + 5 * pitch,
      lintel = 0.15 + 8 * pitch;
    const wl = w * 0.39,
      wr = Math.min(w * 0.81, wl + 0.81);
    for (let i = 0; i < 11; i++) {
      const h = 0.15 + i * pitch,
        H = h + pitch;
      const over = i % 2 ? 0.1 : 0.17;
      const color = shade(timber, 0.93 + 0.12 * Math.sin(16 * i));
      function log(a, b) {
        const rings = [a, b].map((u) =>
          Array.from({ length: 6 }, (_, j) => {
            const t = (j * tau) / 6;
            return at(u, d + 0.14 * Math.cos(t), h + pitch * (0.5 + Math.sin(t) / Math.sqrt(3)));
          })
        );
        const [l, r] = rings;
        for (let j = 0; j < 6; j++) {
          const k = (j + 1) % 6;
          face(color, l[j], r[j], r[k], l[k]);
        }
        for (const ring of rings) {
          face(cut, ring[0], ring[1], ring[2], ring[3]);
          face(cut, ring[0], ring[3], ring[4], ring[5]);
        }
      }
      if (i < 10) {
        log(-w - over, left);
        if (i >= 5 && i < 8) {
          log(right, wl);
          log(wr, w + over);
        } else log(right, w + over);
      } else log(-w - over, w + over);
      const offset = 0.018 * (i % 2);
      box(-w - over, w + over, -d - 0.09 - offset, -d + 0.09, h, H, color);
      for (const side of [-w, w])
        box(side - 0.095 - offset, side + 0.095 + offset, -d - over, d + over, h, H, color);
    }
    for (let i = 0; i < 10; i++) {
      const u = left + (2 * door * i) / 10;
      box(
        u,
        u + door / 5,
        d - 0.105,
        d + 0.011,
        0.15,
        0.15 + 10 * pitch,
        shade(plank, 0.92 + 0.11 * Math.sin(8 * i))
      );
    }
    for (const u of [left - 0.065, right + 0.065])
      box(u - 0.073, u + 0.073, d - 0.13, d + 0.16, 0.15, 2.4, plank);
    for (const s of [-1, 1]) {
      for (const h of [0.45, 1.88]) {
        const edge = shift + s * door * 0.49;
        box(edge - door * 0.46, edge + door * 0.46, d + 0.008, d + 0.066, h, h + 0.102, timber);
      }
      const u = shift + s * door * 0.92,
        U = shift + s * door * 0.08;
      face(
        timber,
        at(u, d + 0.043, 0.55),
        at(U, d + 0.043, 1.88),
        at(U, d + 0.043, 1.73),
        at(u, d + 0.043, 0.4)
      );
    }
    box(left - 0.16, right + 0.16, d - 0.14, d + 0.18, 2.31, 2.46, timber);
    box(wl, wr, d - 0.13, d - 0.065, sill, lintel, [48, 62, 66, 5]);
    for (const u of [wl, (wl + wr) / 2, wr])
      box(u - 0.033, u + 0.033, d - 0.09, d + 0.144, sill, lintel, cut);
    for (const h of [sill, lintel])
      box(wl - 0.09, wr + 0.09, d - 0.14, d + 0.17, h - 0.043, h + 0.043, timber);
    for (const s of [-1, 1]) {
      const X = s * w,
        end = s * (d + 0.32),
        over = w + 0.32;
      face(plank, at(X, -d - 0.32, eave), at(X, d + 0.32, eave), at(X, 0, ridge));
      face(
        [101, 84, 71, 7],
        at(-over, end, eave),
        at(over, end, eave),
        at(over, 0, ridge),
        at(-over, 0, ridge)
      );
      box(-over + 0.02, over - 0.02, end - 0.039, end + 0.039, eave - 0.12, eave, dark);
      for (const edge of [-over, over])
        face(
          timber,
          at(edge, end, eave),
          at(edge, 0, ridge),
          at(edge, 0, ridge - 0.12),
          at(edge, end, eave - 0.12)
        );
    }
    box(-w - 0.35, w + 0.35, -0.069, 0.069, ridge - 0.048, ridge + 0.057, plank);
  }

  function beds(x, y, z, angle, width, depth, winter) {
    const { at } = frame(x, y, z, angle + (depth > width ? Math.PI / 2 : 0));
    const length = Math.max(width, depth),
      span = Math.min(width, depth);
    const rand = random(Math.round(4221 * x + 835 * y) || 1);
    const strips = Math.max(1, Math.round(span / 1.41)),
      pitch = span / strips;
    const soil = winter ? [222, 227, 225] : [125, 91, 62];
    for (let i = 0; i < strips; i++) {
      const v = -span / 2 + pitch * (i + 0.5);
      const end = length * 0.49,
        r = pitch * 0.38;
      const nodes = Math.max(2, Math.ceil(length / 0.75));
      let prev;
      for (let j = 0; j <= nodes; j++) {
        const u = ((2 * j) / nodes - 1) * end,
          h = j === 0 || j === nodes ? -0.02 : 0.13 + rand() * 0.047;
        const row = [
          at(u, v - r, -0.07),
          at(u, v - r * 0.68, h),
          at(u, v + r * 0.68, h),
          at(u, v + r, -0.07),
        ];
        if (prev)
          for (let k = 0; k < 3; k++)
            face(shade(soil, 0.9 + 0.12 * rand()), prev[k], row[k], row[k + 1], prev[k + 1]);
        prev = row;
        if (winter || j === 0 || j === nodes) continue;
        for (const sign of [-1, 1]) {
          const p = u + 0.14 * (rand() - 0.5),
            q = v + sign * r * (0.31 + rand() * 0.2);
          const color = i % 3 === 0 ? [86, 124, 71] : [124, 146, 69];
          for (let k = 0; k < 5; k++) {
            const a = (tau * (k + rand() * 0.3)) / 5,
              size = (0.6 + 0.45 * rand()) * Math.min(0.26, r * 0.6);
            const leaf = (turn, scale, lift) =>
              at(
                p + size * scale * Math.cos(a + turn),
                q + size * scale * Math.sin(a + turn),
                h + size * lift
              );
            face(
              shade(color, 0.83 + 0.29 * rand()),
              at(p, q, h - 0.027),
              leaf(-0.53, 0.65, 0.78),
              leaf(0, 1.1, 0.57 + rand() * 0.54),
              leaf(0.53, 0.65, 0.78)
            );
          }
        }
      }
    }
  }

  // The head of the arch is above the walkable opening. In plan only the
  // two flanking masonry walls stop the pedestrian.
  function arch(x, y, z, angle) {
    const { at, box } = frame(x, y, z, angle);
    const wall = [222, 165, 146],
      band = [245, 221, 192];
    for (const sign of [-1, 1]) {
      const u = sign * 2.35;
      box(u - 0.32, u + 0.32, -0.41, 0.41, -0.35, 4.52, wall);
      box(u - 0.37, u + 0.37, -0.46, 0.46, -0.25, 0.61, [135, 110, 99]);
      box(u - 0.37, u + 0.37, -0.46, 0.46, 2.54, 2.78, band);
    }
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI) / 20,
        b = ((i + 1) * Math.PI) / 20;
      const arc = (t, v, d = 0) => at((2.06 + d) * Math.cos(t), v, 2.76 + (1.42 + d) * Math.sin(t));
      for (const sign of [-1, 1]) {
        const v = sign * 0.33;
        face(wall, arc(a, v), arc(b, v), at(2.06 * Math.cos(b), v, 4.61), at(2.06 * Math.cos(a), v, 4.61));
        const f = sign * 0.36;
        face(band, arc(a, f), arc(b, f), arc(b, f, 0.17), arc(a, f, 0.17));
      }
      face([176, 123, 111], arc(a, -0.34), arc(b, -0.34), arc(b, 0.34), arc(a, 0.34));
    }
    box(-2.74, 2.74, -0.45, 0.45, 4.49, 4.67, band);
    box(-2.83, 2.83, -0.5, 0.5, 4.67, 4.78, [88, 102, 105, 7]);
    box(-0.18, 0.18, -0.43, 0.43, 4.1, 4.53, band);
  }
  return { tree, fence, shed, beds, arch, frame };
}
