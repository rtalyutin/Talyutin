import type { Mesh, Vec } from '../strelka/geometry.ts';

type PointOnWall = (u: number, height: number, out: number) => Vec;

// Shallow plaster arches visible on both sides of the change in height
// in PastVu 2025687. No claim to a measured profile or an open arcade.
export function relievingArch(mesh: Mesh, at: PointOnWall, mid: number, tint: Vec) {
  function edge(part: number, radius: number) {
    const theta = (part * Math.PI) / 10;
    return at(mid + radius * Math.cos(theta), 2.92 + 0.79 * radius * Math.sin(theta), 0.059);
  }
  for (let i = 0; i < 10; i++) {
    mesh.quad(edge(i, 0.91), edge(i, 1.01), edge(i + 1, 1.01), edge(i + 1, 0.91), tint);
  }
}

// A neutral, hand-lettered transcription of the legible word at the
// *corner* entrance. Only used at the date attributed to the photograph.
export function breadSign(mesh: Mesh, at: PointOnWall, end: number, span: number) {
  const centre = end - span - 0.24;
  const half = span - 0.035;
  const cream: Vec = [0.96, 0.917, 0.802];
  const board: Vec = [0.235, 0.204, 0.176];
  function band(lo: number, hi: number, tone: Vec) {
    const l = centre - half,
      r = centre + half;
    mesh.quad(at(l, lo, 0.176), at(r, lo, 0.176), at(r, hi, 0.176), at(l, hi, 0.176), tone);
  }
  band(3.29, 3.32, cream);
  band(3.32, 3.78, board);
  band(3.78, 3.81, cream);
  const words = [
    [
      [0, 0, 1, 1],
      [0, 1, 1, 0],
    ],
    [
      [0, 0, 0.32, 1],
      [0.32, 1, 0.86, 1],
      [0.86, 1, 0.86, 0],
    ],
    [
      [0, 0, 0, 1],
      [0, 1, 0.91, 1],
      [0, 0.5, 0.67, 0.5],
      [0, 0, 0.91, 0],
    ],
    [
      [0, 0, 0, 1],
      [0, 1, 0.91, 1],
      [0, 0.56, 0.86, 0.56],
      [0.86, 0.56, 0.86, 0],
      [0.86, 0, 0, 0],
    ],
  ];
  words.forEach((lines, index) => {
    const origin = centre + (index - 1.5) * 0.84 - 0.29;
    for (const [x, y, u, v] of lines) {
      const dx = (u - x) * 0.51 + (v - y) * 0.08,
        dy = (v - y) * 0.307;
      const scale = 0.041 / Math.hypot(dx, dy);
      const stroke = (t: number, edge: number) =>
        at(
          origin + x * 0.51 + y * 0.08 + t * dx - edge * dy * scale,
          3.397 + y * 0.307 + t * dy + edge * dx * scale,
          0.191
        );
      mesh.quad(stroke(0, -1), stroke(1, -1), stroke(1, 1), stroke(0, 1), cream);
    }
  });
}
