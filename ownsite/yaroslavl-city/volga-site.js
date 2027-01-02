import {
  arsenal,
  atBridge,
  bearing,
  span,
  serviceLanding,
  crossingCoordinates,
} from '../yaroslavl-walk/src/strelka/crossing.ts';
import { powderTower, towerWalkway } from '../yaroslavl-walk/src/strelka/arsenal.ts';
import { project, rectangle } from '../yaroslavl-walk/src/strelka/structures.ts';
import { facade } from './strelka.js';
import { facadeYear, gateFloor, gateHalf, gateRadius, innFloor, volgaPhase } from './volga-calendar.js';
import { foreWalls, volgaAnnex, volgaTower } from './volga-tower.js';

import { riverFacade, upperCanopy } from './volga-facade.js';

const centre = atBridge(arsenal.u, arsenal.v);
const local = project(centre, bearing);

function obstacles(phase, year) {
  if (phase === 'tent' || phase === 'gate') {
    // At head height there are two masonry cheeks, not a closed rectangle.
    // The projected vault and roof would both seal the road.
    const edge = gateHalf + 0.18;
    const rings = [-1, 1].map((sign) =>
      rectangle(local(0, (sign * (edge + gateRadius)) / 2), bearing, 2 * edge, edge - gateRadius)
    );
    if (phase === 'tent') for (const ring of foreWalls()) rings.push(ring.map(([x, y]) => local(x, y)));
    return rings;
  }
  const rings = [rectangle(centre, bearing, arsenal.width + 0.52, arsenal.depth + 0.52)];
  if (year >= 2012)
    for (const side of [-1, 1])
      rings.push(rectangle(local(arsenal.width / 2 + 2.225, side * 2.29), bearing, 0.13, 0.116));
  if (phase !== 'late') {
    const { x, X, y, Y } = volgaAnnex;
    rings.push(rectangle(local((x + X) / 2, (y + Y) / 2), bearing, X - x, Y - y));
  }
  return rings;
}

// Both sources use packed RGBA in the fourth float. Concatenate their
// bytes unchanged, including any bit patterns which are not float values.
function attach(main, wing) {
  if (!wing) return main;
  const data = new Float32Array(main.data.length + wing.data.length);
  const bytes = new Uint8Array(data.buffer);
  bytes.set(new Uint8Array(main.data.buffer, main.data.byteOffset, main.data.byteLength));
  bytes.set(
    new Uint8Array(wing.data.buffer, wing.data.byteOffset, wing.data.byteLength),
    main.data.byteLength
  );
  return {
    data,
    top: Math.max(main.top, wing.top),
    bottom: Math.min(main.bottom, wing.bottom),
    radius: Math.max(main.radius, wing.radius),
  };
}

export function placeTower(models, positions, i, name, year) {
  // Keep the catalogue id for selection. All phases use the surveyed
  // position and axis used in the detailed 1911 walk.
  if (Math.hypot(positions[i] - 698, positions[i + 1] - 2.8) > 0.02)
    throw Error('Изменилась привязка Волжских ворот');
  const phase = volgaPhase(year);
  const floor = phase === 'gate' || phase === 'tent' ? gateFloor : phase === 'inn' ? innFloor : arsenal.base;
  const photo = facadeYear(year);
  let mesh;
  if (photo) mesh = attach(riverFacade(photo), facade({ data: towerWalkway() }));
  else if (name === 'volga') {
    const body = facade(powderTower(false, phase !== 'arsenal'));
    mesh = attach(body, year >= 1910 ? upperCanopy() : volgaTower(year));
  } else mesh = volgaTower(year);
  if (!mesh) throw Error('Нет действующего облика Волжской башни');
  positions.set([...centre, floor, bearing, 1, 1, 1, 0, 1, 1, 1], i);
  positions.set([1, 1, 1], i + 12);
  models.set(name, {
    ...mesh,
    walls: obstacles(phase, year),
    complete: true,
    variant: 'volga/' + (photo ?? (year >= 1910 ? 'canopy' : phase)),
  });
}

// The upper landing is not reachable by stepping sideways from the slope.
// In the dedicated 1911 scene the sentry closes this private access.
export function towerLanding(year, x, y, radius, from) {
  if (
    year < 1857 ||
    year === 1911 ||
    from === 'ground' ||
    Math.abs(x - centre[0]) > 19 ||
    Math.abs(y - centre[1]) > 19
  )
    return;
  const [u, v] = crossingCoordinates(x, y);
  if (u + radius <= span.clear || u > span.edge + serviceLanding.length + radius) return;
  const lateral = Math.abs(v - serviceLanding.v);
  if (lateral > serviceLanding.half + radius) return;
  return lateral + radius <= serviceLanding.half - 0.08 ? 'deck' : 'wall';
}

export function guardedTower(form) {
  const mesh = attach(form, upperCanopy());
  return { ...form, ...mesh, variant: 'volga/sentry' };
}
