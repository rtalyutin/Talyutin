// Two-axle Herbrand with open end platforms, Yaroslavl car No. 13.
// pastvu.com/p/211724, transphoto.org/vehicle/341769/ and /photo/325276/.
// Dimensions and paint are estimates. X follows the track. Z starts at street
// level, with the rail heads at 0.057 m and trolley wire at 5.60 m.
export function tram(kit, x, y, z, yaw) {
  const { face } = kit;
  const { at, box } = kit.frame(x, y, z, yaw);
  const iron = [43, 47, 45],
    wheel = [80, 85, 84, 7],
    wood = [100, 58, 40],
    crimson = [137, 41, 31],
    trim = [203, 153, 84],
    ivory = [247, 225, 182],
    glass = [53, 76, 85, 5],
    canvas = [185, 173, 149, 7];
  const tau = Math.PI * 2;

  // Low arched roof with a glazed clerestory above the saloon.
  function roof(end, width, base, rise) {
    const rim = (u, i) => at(u, width * (i / 4 - 1), base + 0.05 + rise * (1 - (i / 4 - 1) ** 2));
    for (let i = 0; i < 8; i++) {
      face(canvas, rim(-end, i), rim(end, i), rim(end, i + 1), rim(-end, i + 1));
      for (const u of [-end, end]) face(ivory, at(u, 0, base), rim(u, i), rim(u, i + 1));
    }
    for (const v of [-width, width])
      face(wood, at(-end, v, base), at(end, v, base), at(end, v, base + 0.05), at(-end, v, base + 0.05));
    face(wood, at(-end, -width, base), at(-end, width, base), at(end, width, base), at(end, -width, base));
  }
  box(-2.61, 2.61, -0.69, 0.69, 0.36, 0.78, iron);
  box(-3.76, 3.76, -0.93, 0.93, 0.73, 0.92, iron, wood);
  box(-2.7, 2.7, -1.03, 1.03, 0.86, 1.87, crimson);
  box(-2.69, 2.69, -1, 1, 1.87, 2.98, glass);
  box(-2.72, 2.72, -1.07, 1.07, 2.97, 3.12, wood);
  roof(4.09, 1.145, 3.11, 0.22);
  box(-2.71, 2.71, -0.54, 0.54, 3.28, 3.55, glass);
  roof(2.84, 0.63, 3.53, 0.125);

  for (const turn of [0, Math.PI]) {
    // The car is reversible, with a controller, steps and lamp at both ends.
    const { at, box } = kit.frame(x, y, z, yaw + turn);
    for (const u of [-1.46, 1.46]) {
      const rim = (i, r, v) => at(u + r * Math.cos((i * tau) / 16), v, 0.447 + r * Math.sin((i * tau) / 16));
      for (let i = 0; i < 16; i++) {
        face(iron, rim(i, 0.39, 0.69), rim(i + 1, 0.39, 0.69), rim(i + 1, 0.39, 0.83), rim(i, 0.39, 0.83));
        face(wheel, rim(i, 0.39, 0.83), rim(i + 1, 0.39, 0.83), rim(i + 1, 0.31, 0.83), rim(i, 0.31, 0.83));
        face(iron, at(u, 0.83, 0.447), rim(i, 0.31, 0.83), rim(i + 1, 0.31, 0.83));
      }
      box(u - 0.135, u + 0.135, 0.83, 0.93, 0.33, 0.56, wheel);
    }
    box(-1.88, 1.88, 0.84, 0.9, 0.57, 0.71, iron);
    const panel = (l, r, b, t, v, color) => face(color, at(r, v, b), at(l, v, b), at(l, v, t), at(r, v, t));
    for (const h of [0.97, 1.68, 1.83]) panel(-2.68, 2.68, h, h + 0.038, 1.042, trim);
    for (let i = 0; i <= 6; i++) {
      const u = (i - 3) * 0.88;
      box(u - 0.055, u + 0.055, 0.996, 1.064, 1.87, 2.98, wood);
      panel(u - 0.032, u + 0.032, 1.01, 1.68, 1.045, trim);
      panel(u - 0.026, u + 0.026, 3.31, 3.54, 0.55, ivory);
    }
    panel(-2.68, 2.68, 2.73, 2.78, 1.016, trim);
    panel(-2.69, 2.69, 3.015, 3.08, 1.083, ivory);
    box(-2.74, 2.74, 1.01, 1.09, 1.8, 1.88, wood, trim);

    box(2.7, 3.72, -0.99, 0.99, 0.82, 0.94, iron, wood);
    box(2.79, 3.62, -1.18, 1.18, 0.43, 0.5, iron, wood);
    box(2.73, 3.69, -1.08, 1.08, 0.64, 0.71, iron, wood);
    box(3.49, 3.81, -0.22, 0.22, 0.93, 1.89, iron, trim);
    box(3.55, 3.65, -0.04, 0.04, 1.88, 2.02, iron);
    box(3.52, 3.68, -0.06, 0.22, 2.02, 2.06, trim);
    box(3.63, 4.4, -0.085, 0.085, 0.51, 0.68, iron);
    box(4.27, 4.39, -0.2, 0.2, 0.48, 0.71, wheel);
    for (const s of [-1, 1]) {
      const post = (u, v, r, b, t, c) => box(u - r, u + r, v - r, v + r, b, t, c);
      post(2.67, s * 0.97, 0.047, 0.92, 3.12, wood);
      post(3.69, s * 0.98, 0.032, 0.5, 3.12, iron);
      post(3.993, s * 0.56, 0.031, 1.85, 3.12, wood);
      post(2.83, s * 1.03, 0.026, 0.55, 1.95, trim);
      box(2.65, 2.86, s * 1.03 - 0.026, s * 1.03 + 0.026, 1.92, 1.97, trim);
      box(2.687, 2.72, s * 0.4 - 0.045, s * 0.4 + 0.045, 1.87, 2.98, wood);
    }

    // Faceted apron around the open driving platform and the rim above it.
    const edge = [
      [3.69, -0.99],
      [4, -0.58],
      [4, 0.58],
      [3.69, 0.99],
    ];
    for (let i = 1; i < edge.length; i++) {
      const p = (h) => at(...edge[i - 1], h),
        q = (h) => at(...edge[i], h);
      face(wood, at(3.6, 0, 0.94), p(0.94), q(0.94));
      for (const [b, t, color] of [
        [0.74, 0.94, iron],
        [0.94, 1.82, ivory],
        [1.82, 1.89, wood],
        [2.98, 3.11, trim],
      ])
        face(color, p(b), q(b), q(t), p(t));
    }
    for (let i = 0; i < 12; i++) {
      const ring = (j, u, r) => at(u, r * Math.cos((j * tau) / 12), 1.21 + r * Math.sin((j * tau) / 12));
      face(iron, ring(i, 4, 0.155), ring(i + 1, 4, 0.155), ring(i + 1, 4.14, 0.122), ring(i, 4.14, 0.122));
      face(ivory, at(4.14, 0, 1.21), ring(i, 4.14, 0.122), ring(i + 1, 4.14, 0.122));
    }
    const stripe = (l, r, b, t) =>
      face(crimson, at(4.01, l, b), at(4.01, r, b), at(4.01, r, t), at(4.01, l, t));
    stripe(-0.13, -0.09, 1.46, 1.7);
    stripe(-0.17, -0.09, 1.66, 1.7);
    stripe(0.11, 0.15, 1.46, 1.7);
    for (const h of [1.46, 1.56, 1.66]) stripe(-0.005, 0.11, h, h + 0.04);
  }

  // Single trailing trolley pole, with the contact centred on the overhead wire.
  box(-0.23, 0.23, -0.27, 0.27, 3.68, 3.82, iron);
  const pole = (u, i) =>
    at(-2.62 * u, 0.029 * Math.cos((i * tau) / 6), 3.79 + 1.754 * u + 0.04 * Math.sin((i * tau) / 6));
  for (let i = 0; i < 6; i++) face(iron, pole(0, i), pole(1, i), pole(1, i + 1), pole(0, i + 1));
  box(-2.69, -2.55, -0.055, 0.055, 5.51, 5.6, trim);
}
