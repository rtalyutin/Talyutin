import { capePhase, extension, yardAt, yardBoundary } from './cape.ts';
import { councilHouse } from './chambers.ts';
import { lodge, lodgeAngle as yardAngle, paint } from './structures.ts';
import type { Support } from './alignment.ts';
import { damage } from './damage.ts';
import { divided, Groundwork, railing, strip } from './outdoors.ts';
import { shade, surface } from './geometry.ts';
import { outdoors, Site, type Scenery } from './scenery.ts';
import { sheds } from './square-life.ts';

// The imported town tile contains a tiny modern shed and the later restored
// palace. Reuse the two measured 1911 buildings up to the 1925–26 inventory.
export function capeHouses(year: number, level: Support) {
  return year > 1911 && year < 1929 ? [lodge(level), councilHouse(level)] : [];
}

// Р-208/4/35, л.9. Register the yellow footprints to the long wall of
// the house, not to the pixel spacing between the three detached drawings.
// The low pickets are an inference from Н5-864, with an open approach.
function yard(level: Support) {
  const centre = yardAt(0, 0);
  const work = new Groundwork(centre, level);
  const [a, b, c, d, e] = yardBoundary;
  const wood = shade(paint.wood, 0.64);
  for (const trace of [
    [a, yardAt(-10.22, 5.51)],
    [yardAt(-7.3, 5.51), yardAt(-5.91, 5.51)],
    [yardAt(5.91, 5.51), e],
    [e, d, c, b, a],
  ]) {
    for (let i = 1; i < trace.length; i++) {
      const row = [trace[i - 1], trace[i]];
      for (const p of divided(row, 2.52)) {
        const [x, y, z] = work.at(p);
        work.mesh.box([x, y, z + 0.45], [0.13, 0.13, 1.14], wood, surface.wood);
      }
      for (const h of [0.22, 0.77])
        work.rod(work.at(row[0], h), work.at(row[1], h), 0.053, wood, surface.wood);
      for (const [j, p] of divided(row, 0.185).slice(1, -1).entries()) {
        const [x, y, z] = work.at(p);
        const h = 0.94 + 0.024 * Math.sin(j * 4);
        work.mesh.box(
          [x, y, z + 0.5 * h],
          [0.078, 0.078, h],
          shade(wood, 1 + 0.12 * Math.sin(j * 7)),
          surface.wood
        );
      }
      work.walls.push(strip(row[0], row[1], 0.13));
    }
  }
  const site = new Site(centre, yardAngle, level);
  for (const [x, y, w, d] of [
    [-7, 0, 2.35, 4.76],
    [7, 0, 2.35, 5.21],
    [0, -6.61, 5.3, 2.61],
  ]) {
    const z = site.height(x, y);
    site.mesh.box([x, y, z + 1.08], [w, d, 2.83], shade(paint.wood, 0.79), surface.wood);
    site.mesh.box([x, y, z + 2.55], [w + 0.28, d + 0.28, 0.14], paint.slate, surface.sheet);
    site.block(x, y, w, d);
  }
  return [
    outdoors(work),
    site.finish(),
    sheds(level, yardAt(-13, 1), yardAngle + Math.PI / 2, 7.29, 3.54, 2, paint.slate),
    sheds(level, yardAt(-12.4, -8.25), yardAngle + Math.PI / 2, 5.45, 3.92, 2, paint.tin),
    sheds(level, yardAt(12.05, -6.8), yardAngle - Math.PI / 2, 5.11, 3.1, 1, paint.slate),
  ];
}

function parkRail(level: Support) {
  const work = new Groundwork(extension[2], level);
  const metal = shade(paint.iron, 1.18);
  railing(work, extension, 1.014, 2.56, metal, 9, 0.124);
  for (const p of divided(extension, 2.56).slice(0, -1)) {
    const [x, y, z] = work.at(p);
    for (const [h, w] of [
      [0.096, 0.21],
      [1.046, 0.205],
      [1.107, 0.145],
    ])
      work.mesh.box([x, y, z + h], [w, w, 0.073], metal, surface.iron);
  }
  return outdoors(work);
}

export function capeScenery(year: number, level: Support): Scenery[] {
  const phase = capePhase(year);
  if (!phase || year === 1911) return [];
  const pieces = damage(year, level);
  if (year < 1929) pieces.push(...yard(level));
  if (phase === 'park') pieces.push(parkRail(level));
  return pieces;
}
