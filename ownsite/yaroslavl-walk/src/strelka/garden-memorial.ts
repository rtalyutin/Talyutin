import type { Support } from './alignment.ts';
import { type Vec, shade, surface } from './geometry.ts';
import { gardenAt, gardenAngle } from './parade.ts';
import { paint } from './structures.ts';
import { Site, plankSeat, white } from './scenery.ts';

// The obelisk is west of the centre walk. The black granite stage has a
// measured footprint at w244428543. The earlier memorial occupied its site.
export const memorialCentre = gardenAt(-16.382, 263.615);

export function memorialAt(year: number) {
  if (year < 1919) return 'none';
  return year < 1958 ? 'timber' : 'granite';
}

const bronze: Vec = [0.588, 0.457, 0.237];

function star(site: Site, z: number, r: number, inverted = false) {
  const m = site.mesh,
    sign = inverted ? -1 : 1;
  const tip = (i: number): Vec => {
    const t = (i * Math.PI) / 5,
      length = r * (i % 2 ? 0.414 : 1);
    return [length * Math.sin(t), 0, z + sign * length * Math.cos(t)];
  };
  m.tube([0, 0, z - r - 0.27], [0, 0, z], 0.05, 0.049, paint.iron, surface.iron, 5);
  for (let i = 0; i < 10; i++) {
    for (const side of [-1, 1])
      m.triangle(tip(i), tip(i + 1), [0, side * 0.116, z], shade(bronze, 1.1 - 0.18 * (i % 2)), surface.iron);
  }
}

// The 1919 competition report names seven pilasters, a hollow drum and a
// tapering heptagonal spire. The star turns up in the early 1930s photographs.
function rotunda(site: Site, year: number) {
  const m = site.mesh,
    wood: Vec = [0.664, 0.562, 0.439];
  m.turn(
    0,
    0,
    [
      [-0.4, 2.38, wood],
      [0.234, 2.38, paint.stone],
      [0.314, 2.13, paint.stone],
      [0.926, 2.13, wood],
      [1.121, 1.74, wood],
      [3.641, 1.74, wood],
      [3.866, 2.195, paint.plaster],
      [4.178, 2.195, paint.stone],
      [4.304, 2.349, paint.wood],
      [4.458, 2.121, paint.wood],
      [4.925, 1.387, wood],
      [5.512, 0.872, wood],
      [5.719, 0.767, paint.plaster],
      [5.829, 0.992, paint.stone],
      [6.427, 0.914, wood],
      [6.558, 0.718, paint.plaster],
      [10.419, 0.268, wood],
      [10.569, 0, paint.stone],
    ],
    7
  );
  for (let i = 0; i < 7; i++) {
    const t = (i * Math.PI * 2) / 7;
    const at = (r: number, z: number): Vec => [Math.sin(t) * r, Math.cos(t) * r, z];
    m.tube(at(1.681, 0.31), at(1.681, 3.669), 0.402, 0.286, paint.plaster, surface.wood, 7);
    m.tube(at(1.681, 3.546), at(1.681, 3.767), 0.345, 0.48, white, surface.wood, 7);
    m.tube(at(1.952, 3.023), at(1.952, 3.324), 0.255, 0.255, paint.slate, surface.iron, 4);
    m.tube(at(0.709, 6.53), at(0.268, 10.36), 0.045, 0.04, paint.wood, surface.wood, 4);
  }
  star(site, 11.118, 0.592, year < 1931);
  site.block(0, 0, 4.35, 4.35);
}

function obelisk(site: Site, year: number) {
  const m = site.mesh,
    granite: Vec = [0.236, 0.238, 0.243],
    dark: Vec = [0.163, 0.177, 0.193];
  const metal = year < 2005 ? bronze : paint.iron;
  for (let i = 0; i < 3; i++) {
    const side = 5.43 - i * 0.403;
    m.box([0, 0, i * 0.177 - 0.04], [side, side, 0.37], shade(dark, 1.3 - 0.11 * i));
  }
  m.box([0, 0, 1.873], [3.622, 3.622, 2.772], granite);
  m.box([0, 0, 3.191], [3.868, 3.868, 0.196], shade(granite, 1.22));
  m.box([0, 0, 3.383], [3.311, 3.311, 0.242], dark);
  m.turn(
    0,
    0,
    [
      [3.502, 1.914, granite],
      [8.49, 1.238, shade(granite, 1.166)],
      [8.55, 0, dark],
    ],
    4
  );
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 20; j++) {
      const at = (k: number): Vec => [
        0.618 * Math.cos((k * Math.PI) / 10),
        sign * 1.827,
        1.846 + 0.778 * Math.sin((k * Math.PI) / 10),
      ];
      m.tube(at(j), at(j + 1), 0.093, 0.093, metal, surface.iron, 4);
    }
    for (let i = 0; i < 5; i++)
      m.box([0, sign * 1.823, 2.112 - 0.138 * i], [i === 4 ? 0.36 : 0.731, 0.039, 0.037], paint.stone);
    for (const station of [-3.61, 0, 3.61]) {
      const x = sign * 3.83,
        z = site.height(x, station);
      m.box([x, station, z + 0.341], [0.482, 0.492, 0.895], dark);
      if (station !== 0)
        for (let k = 0; k < 6; k++) {
          const point = (t: number): Vec => [x, station * t, z * t + 0.667 - 1.08 * t * (1 - t)];
          m.tube(point(k / 6), point((k + 1) / 6), 0.046, 0.046, metal, surface.iron, 5);
        }
    }
    plankSeat(site, sign * 6.129, -9.41, 1, 2.807);
  }
  site.block(0, 0, 5.43, 5.43);
  for (let i = 0; i < 16; i++) {
    const wreath = (k: number): Vec => [
      0.521 * Math.cos((k * Math.PI) / 8),
      0,
      9.188 + 0.527 * Math.sin((k * Math.PI) / 8),
    ];
    m.tube(wreath(i), wreath(i + 1), 0.093, 0.093, metal, surface.iron, 4);
  }
  star(site, 9.209, 0.394);
  for (let i = 0; i < 3; i++) {
    const y = -5.016 - 3.065 * i,
      z = site.height(0, y);
    m.box([0, y, z - 0.067], [5.41, 2.787, 0.293], paint.stone);
    m.box([0, y, z + 0.089], [5.196, 2.517, 0.172], year === 2026 ? white : [0.329, 0.431, 0.184]);
    if (year < 2026)
      for (let k = 0; k < 36; k++)
        m.box(
          [0.557 * ((k % 9) - 4), y + 0.552 * (Math.floor(k / 9) - 1.5), z + 0.21],
          [0.288, 0.237, 0.128],
          k % 4 === 0 ? [0.936, 0.772, 0.314] : [0.761, 0.261, 0.142]
        );
  }
}

export function gardenMemorial(level: Support, year: number) {
  const style = memorialAt(year);
  if (style === 'none') return;
  const site = new Site(memorialCentre, gardenAngle + 0.066, level);
  if (style === 'timber') rotunda(site, year);
  else obelisk(site, year);
  return site.finish();
}
