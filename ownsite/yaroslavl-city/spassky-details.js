import { Mesh, paint } from './wall-models.js';
import { island, stops, tracks } from './spassky-plan.js';

const iron = paint(0x364442, 9);
const stone = paint(0xc8bca7, 3);
const brass = paint(0xb28949, 9);
const timber = paint(0x895032, 6);
const glass = paint(0x7293a0, 5);
const white = paint(0xece7cf, 14);
const rail = paint(0x524f4c, 9);

// These are street fixtures, drawn as parts of the landscape (public id 0).
// Only solid objects reserve space for the walker. Sample both sides of each
// ribbon independently, in particular on the slope towards the bridge.
export function spasskyDetails(year, level, parts, barriers) {
  if (year < 1820) return;
  const m = new Mesh();
  function frame(x, y, angle = 0) {
    const z = level(x, y),
      c = Math.cos(angle),
      s = Math.sin(angle);
    const point = (u, v, h) => [x + c * u - s * v, y + s * u + c * v, z + h];
    function block(material, a, b, d, e, h, H, cap) {
      const row = (t) => [point(a, d, t), point(b, d, t), point(b, e, t), point(a, e, t)];
      m.solid(material, row(h), row(H), cap);
    }
    function reserve(a, b, d, r) {
      barriers.push([...point(a, d, 0).slice(0, 2), ...point(b, d, 0).slice(0, 2), r]);
    }
    return { block, reserve };
  }
  function strip(a, b, width, height, color) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1];
    const half = width / (2 * Math.hypot(dx, dy));
    const at = (t, k) => {
      const x = a[0] + t * dx - k * dy * half,
        y = a[1] + t * dy + k * dx * half;
      return [x, y, level(x, y) + height];
    };
    const n = Math.ceil(Math.hypot(dx, dy) / 1.8);
    for (let i = 0; i < n; i++)
      m.face(color, [at(i / n, -1), at((i + 1) / n, -1), at((i + 1) / n, 1), at(i / n, 1)]);
  }
  if (year < 1930) {
    // Three sides of the parish fence. The west side opens opposite the porch.
    for (const [x, y, angle, length] of [
      [-196, -298, 0, 40],
      [-196, -275, 0, 40],
      [-196, -298, Math.PI / 2, 9],
      [-196, -284, Math.PI / 2, 9],
    ]) {
      const { block, reserve } = frame(x, y, angle);
      block(stone, 0, length, -0.23, 0.23, -0.42, 0.46);
      for (let i = 0; i <= length; i += length / Math.round(length / 4)) {
        block(stone, i - 0.24, i + 0.24, -0.24, 0.24, 0.4, 1.94);
        block(white, i - 0.32, i + 0.32, -0.32, 0.32, 1.91, 2.1);
      }
      for (let i = 0.46; i < length - 0.25; i += 0.24) block(iron, i, i + 0.045, -0.035, 0.035, 0.46, 1.61);
      block(iron, 0, length, -0.05, 0.05, 1.48, 1.56);
      reserve(0, length, 0, 0.24);
    }
  }
  if (year >= 1900 && year < 1976) {
    for (const line of tracks) {
      for (let i = 1; i < line.length; i++) {
        const [x, y] = line[i - 1],
          [u, v] = line[i];
        const angle = Math.atan2(v - y, u - x);
        for (const offset of [-0.76, 0.76]) {
          const a = -offset * Math.sin(angle),
            b = offset * Math.cos(angle);
          strip([x + a, y + b], [u + a, v + b], 0.13, 0.09, rail);
        }
        const { block, reserve } = frame(x, y, angle);
        block(iron, -0.09, 0.09, 2.89, 3.11, -0.45, 6);
        block(iron, -0.05, 0.05, -0.23, 3.09, 5.64, 5.75);
        reserve(0, 0, 3, 0.11);
        const wire = (X, Y) => [
          [X - 0.026, Y, level(X, Y) + 5.58],
          [X + 0.026, Y, level(X, Y) + 5.58],
          [X, Y + 0.04, level(X, Y) + 5.63],
        ];
        m.sides(iron, wire(x, y), wire(u, v));
      }
    }
  }
  if (year >= 1959) {
    // Short benches and lanterns follow the public paths of the museum.
    for (const [x, y, angle] of [
      [-65, -369, Math.PI / 2],
      [-65, -380, Math.PI / 2],
      [-103, -393, -0.29],
      [-84, -399, -0.29],
      [-46, -445, 1.78],
      [-86, -460, 0],
    ]) {
      const { block, reserve } = frame(x, y, angle);
      for (const k of [-1, 1]) block(iron, 0.9 * k - 0.07, 0.9 * k + 0.07, -0.32, 0.3, -0.15, 0.5);
      block(timber, -1.23, 1.23, -0.32, 0.32, 0.45, 0.55);
      block(timber, -1.23, 1.23, 0.26, 0.34, 0.51, 0.96);
      reserve(-1.23, 1.23, 0, 0.33);
    }
    for (const [x, y] of [
      [-57, -319],
      [-57, -344],
      [-57, -363],
      [-56, -399],
      [-47, -419],
      [-42, -443],
      [-19, -443],
      [-39, -456],
      [-71, -461],
      [-110, -460],
      [-115, -389],
      [-76, -400],
    ]) {
      const { block, reserve } = frame(x, y);
      block(iron, -0.17, 0.17, -0.17, 0.17, -0.15, 0.6);
      block(iron, -0.059, 0.059, -0.059, 0.059, 0.6, 3.36);
      block(iron, -0.21, 0.21, -0.21, 0.21, 3.3, 3.42);
      block(white, -0.17, 0.17, -0.17, 0.17, 3.42, 3.92);
      block(iron, -0.24, 0.24, -0.24, 0.24, 3.92, 4.04);
      block(brass, -0.055, 0.055, -0.055, 0.055, 4, 4.22);
      reserve(0, 0, 0, 0.17);
    }
  }
  if (year >= 1993) {
    const flowers = [0xc54038, 0xedc45b, 0xf2e5d7, 0xb63b48].map((c) => paint(c, 14));
    const [x, y] = island;
    const polar = (a, r, h) => {
      const u = x + r * Math.cos(a),
        v = y + r * Math.sin(a);
      return [u, v, level(u, v) + h];
    };
    for (let i = 0; i < 96; i++) {
      const a = (i * Math.PI) / 48,
        b = ((i + 1) * Math.PI) / 48;
      const arc = (r, R, h) => [polar(a, r, h), polar(a, R, h), polar(b, R, h), polar(b, r, h)];
      m.solid(stone, arc(13.45, 13.7, -0.1), arc(13.45, 13.7, 0.18));
      // Leave the approach from Moskovsky Prospekt free of flower beds.
      if (year < 2026 && i % 12 < 11 && (i < 69 || i > 73)) {
        const k = Math.floor(i / 12) % 4;
        m.solid(paint(0x536b32, 14), arc(10.3, 12.5, -0.08), arc(10.4, 12.4, 0.35), flowers[k]);
        m.face(white, arc(11.9, 12.24, 0.38));
      }
      if (i % 4 < 2) for (const r of [17.36, 21.08]) m.face(white, arc(r - 0.09, r + 0.09, 0.09));
    }
    // Mark lanes only along the mapped straight approaches, clear of the junctions.
    function dashes([a, b], [u, v], offsets) {
      const length = Math.hypot(u - a, v - b),
        c = (u - a) / length,
        s = (v - b) / length;
      for (const offset of offsets) {
        const at = (t) => [a + c * t - s * offset, b + s * t + c * offset];
        for (let t = 0; t + 3 <= length; t += 8) strip(at(t), at(t + 3), 0.17, 0.085, white);
      }
    }
    dashes([-151, -295], [-111.5, -275], [-5.1, -1.7, 1.7, 5.1]);
    dashes([-111.5, -275], [-85, -260], [-5.1, -1.7, 1.7, 5.1]);
    dashes([-179, -381], [-180, -346], [0]);
    dashes([-180, -346], [-183, -326], [0]);
    dashes([-170, -373], [-173, -328], [0]);
    dashes([-146, -265], [-167, -267], [0]);
    dashes([-125, -259], [-146, -265], [0]);
    for (const [u, v, heading] of stops) {
      const { block, reserve } = frame(u, v, heading);
      block(stone, -4, 4, -1.35, 1.35, -0.23, 0.12);
      for (const k of [-3.6, 0, 3.6]) block(iron, k - 0.08, k + 0.08, 0.96, 1.09, 0.12, 2.78);
      block(glass, -3.6, 3.6, 0.99, 1.05, 0.33, 2.62);
      block(iron, -3.9, 3.9, -1.23, 1.22, 2.67, 2.88, paint(0x70858a, 9));
      block(timber, -2.5, 2.5, 0.23, 0.8, 0.52, 0.61);
      for (const k of [-2, 2]) block(iron, k - 0.065, k + 0.065, 0.29, 0.73, 0.1, 0.53);
      block(iron, 4.5, 4.62, -0.08, 0.08, -0.1, 3.2);
      block(paint(0x205692, 14), 4.15, 4.98, -0.18, 0.01, 2.32, 3.46);
      block(white, 4.27, 4.86, -0.2, 0.03, 2.68, 3.34);
      reserve(-3.7, 3.7, 0.66, 0.47);
      reserve(4.55, 4.55, 0, 0.09);
    }
    for (const [u, v, heading, n] of [
      [-166, -232.8, 0, 12],
      [-239.8, -372, 0, 7],
      [-239, -313, 0, 7],
      [-246, -285, Math.PI / 2, 10],
    ]) {
      for (let j = 0; j < n; j++) {
        const t = j - (n - 1) / 2;
        strip(
          [
            u + Math.cos(heading) * t + Math.sin(heading) * 2,
            v + Math.sin(heading) * t - Math.cos(heading) * 2,
          ],
          [
            u + Math.cos(heading) * t - Math.sin(heading) * 2,
            v + Math.sin(heading) * t + Math.cos(heading) * 2,
          ],
          0.54,
          0.08,
          white
        );
      }
    }
  }
  if (!m.vertices.length) return;
  // Mesh.finish computes a local radius. This batch is already in city space.
  const { data } = m.finish();
  parts.push({ x: -143, y: -350, z: level(-143, -350), radius: 160, data });
}
