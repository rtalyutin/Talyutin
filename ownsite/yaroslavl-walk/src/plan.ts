import { peaceReading, peaceKey } from './strelka/peace.ts';
import { approach, houseRow, houseName, standing } from './house156/site.ts';
import { type Pose, radians } from './camera.ts';
import { featured, isYear, type Manifest, type Scene, type Year } from './contract.ts';
import { marketStops, streetName } from './market-visits.ts';
import { streetStops, streetNames } from './bukharin/visits.ts';
import { bakery, corner, shopFrom, manorFrom, unitedFrom } from './bukharin/parcel.ts';
import { groundLevel, shoreGuard } from './ground.ts';
import { capeReading } from './strelka/cape.ts';
import { caption, chapters } from './history.ts';
import { activeIn, interval } from './strelka/plan.ts';
import { atlasLink, sights, readSight, type Sight } from './strelka/visits.ts';
import { districtIndex } from './strelka/paving.ts';
import type { Viewpoint } from './world.ts';

interface Stop {
  sight?: Sight;
  key: string;
  name: string;
  view: Viewpoint;
}

/** Suggested eye positions only. Presence, dates, names and footprints belong to the atlas. */
export function stopsFor(manifest: Manifest, year: Year): Stop[] {
  const stops: Stop[] = [];
  for (const key of manifest.calendar[year].strelka ?? []) {
    const site = manifest.sites?.[key];
    if (!site) continue;
    const position = key.startsWith('demidov-')
      ? [775, 371, -32, 7]
      : key.startsWith('tikhon-')
        ? [730, 117, -67, 8]
        : key === 'volga-rail'
          ? [809, 309, 14, 0]
          : key === 'firewood-1910'
            ? [880, 477, 45, 0]
            : null;
    if (!position) continue;
    const [x, z, yaw, pitch] = position;
    stops.push({ key, name: site.name, view: { x, z, yaw: yaw * radians, pitch: pitch * radians } });
  }
  for (const [key, spot] of Object.entries(manifest.gardens ?? {})) {
    if (year < spot.start || year >= spot.end) continue;
    const [x, z, yaw, pitch] = spot.view;
    // The historic return of the garden fence passes the old viewpoint.
    const east = activeIn(year) && key === 'green-lyceum' ? x - 0.5 : x;
    stops.push({
      key,
      name: peaceReading(year, key)?.name ?? capeReading(year, key)?.name ?? spot.name,
      view: { x: east, z, yaw: yaw * radians, pitch: pitch * radians },
    });
  }
  return stops;
}

function look(x: number, north: number, heading: number, tilt: number): Viewpoint {
  return { x, z: -north, yaw: heading * radians, pitch: -tilt * radians };
}
export function houseStop(aspect = 1) {
  return { key: String(houseRow), name: houseName, view: look(...approach(aspect)) };
}

export function houseVisit(manifest: Manifest, hash: string, aspect = 1) {
  const query = new URLSearchParams(hash.replace(/^#/, ''));
  const date = query.get('year');
  if (query.size !== 2 || query.get('object') !== String(houseRow) || !date || !/^\d{4}$/.test(date)) return;
  const year = Number(date);
  if (isYear(year, manifest) && standing(year)) return { year, ...houseStop(aspect) };
}

export function strelkaVisit(hash: string) {
  const query = new URLSearchParams(hash.replace(/^#/, ''));
  if ([...query.keys()].some((k) => !['strelka', 'year', 'look'].includes(k))) return;
  const point = readSight(query);
  if (!point) return;
  return {
    year: interval.from,
    key: point.sight.key,
    name: point.sight.name,
    view: look(point.x, point.y, point.heading, point.tilt),
  };
}

// Match the three pre-existing sites by key. Unidentified land and water get
// viewpoints, never an invented historical building or a selectable parcel.
// The registered stop remains valid on the unextended calendar grid.
// The live scene also admits the close view from the Pochtovaya side.
export function peaceApproach<T extends Stop>(stop: T): T {
  return stop.key === peaceKey ? { ...stop, view: look(542, -123, 135, -2) } : stop;
}
export function mapStops(manifest: Manifest, scene: Scene, aspect = 1): Stop[] {
  if (scene.street === 'kazanskaya') return marketStops(scene.year);
  if (scene.street) return streetStops(scene.year);
  const stops = stopsFor(manifest, scene.year).map(peaceApproach);
  if (standing(scene.year)) stops.unshift(houseStop(aspect));
  if (!scene.heights.district || !activeIn(scene.year)) return stops;
  const points = sights
    .filter(({ model }) => !model || !scene.issues?.missing.has(model))
    .map((sight): Stop => {
      const {
        key,
        name,
        view: [x, y, h, t],
      } = sight;
      return { key, name, view: look(x, y, h, t), sight };
    });
  return [
    ...points,
    ...stops.filter(
      (stop) => !scene.issues?.missing.has(stop.key) && !points.some((s) => s.key === stop.key)
    ),
  ];
}

/** A shared link can select an existing stop, never an arbitrary position or file. */
export function gardenVisit(manifest: Manifest, hash: string) {
  const query = new URLSearchParams(hash.replace(/^#/, ''));
  const key = query.get('garden');
  const date = query.get('year');
  if (
    !key ||
    !date ||
    !/^\d{4}$/.test(date) ||
    !key.startsWith('green-') ||
    query.getAll('garden').length !== 1 ||
    query.getAll('year').length !== 1
  )
    return;
  const year = Number(date);
  if (!isYear(year, manifest)) return;
  const stop = stopsFor(manifest, year).find((s) => s.key === key);
  if (stop) return { year, ...stop };
}

export function showStops(
  root: HTMLElement,
  stops: Stop[],
  year: Year,
  pose: Pose,
  visit: (view: Viewpoint) => void
) {
  root.replaceChildren();
  root.hidden = !stops.length;
  if (!stops.length) return;
  const title = document.createElement('h3');
  title.textContent = stops[0].sight ? 'Стрелка летом 1911 года' : 'Перейти к объекту';
  root.append(title);
  for (const [index, { key, name, view, sight }] of stops.entries()) {
    if (!sight && stops[index - 1]?.sight) {
      const heading = document.createElement('h3');
      heading.textContent = 'Сады и бульвар';
      root.append(heading);
    }
    const item = document.createElement('div');
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.place = key;
    const marker = document.createElement('b');
    marker.textContent = String(index + 1);
    marker.setAttribute('aria-hidden', 'true');
    button.append(marker, name);
    button.addEventListener('click', () => visit(view));
    const source = document.createElement('a');
    source.textContent = sight ? 'В атлас' : 'Источники';
    source.setAttribute('aria-label', source.textContent + ' · ' + name + ', ' + year + ' год');
    const topic = key.startsWith('green-') ? 'garden' : 'object';
    source.href = sight
      ? atlasLink(sight, { x: pose.x, y: -pose.z, heading: pose.yaw / radians, tilt: -pose.pitch / radians })
      : `/yaroslavl#${topic}=${key}&year=${year}`;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    item.append(button, source);
    root.append(item);
  }
}

// Labels for the enlarged district need leader lines. Nearest available
// screen position is a display choice and never changes the arrival point.
export function spreadPins(seeds: number[][], player: number[], width: number, height: number) {
  const taken = [player];
  return seeds.map(([x, y]) => {
    for (let d = 0; d < Math.max(width, height); d += 14) {
      const samples = 1 + Math.ceil(d / 4);
      for (let j = 0; j < samples; j++) {
        const angle = (Math.PI * 2 * j) / samples;
        const u = x + d * Math.cos(angle),
          v = y + d * Math.sin(angle);
        if (u < 29 || u > width - 29 || v < 29 || v > height - 29) continue;
        if (taken.some(([a, b]) => (a - u) ** 2 + (b - v) ** 2 < 63 ** 2)) continue;
        taken.push([u, v]);
        return [u, v];
      }
    }
    return [x, y];
  });
}

/** A north-up plan drawn from the actual ground, collision outlines and confirmed pose. */
export function drawPlan(
  canvas: HTMLCanvasElement,
  scene: Scene,
  cover: ImageBitmap,
  pose: Pose,
  stops: Stop[]
) {
  const g = canvas.getContext('2d');
  if (!g) throw new Error('Браузер не поддерживает карту.');
  const [a, b, c, d] = scene.bounds;
  const [x0, z0, scale] = scene.cover;
  const w = canvas.width,
    h = canvas.height;
  const size = Math.min((w - 46) / (c - a), (h - 46) / (d - b));
  const padX = (w - size * (c - a)) / 2,
    padZ = (h - size * (d - b)) / 2;
  const x = (u: number) => (u - a) * size + padX;
  const y = (v: number) => (v - b) * size + padZ;
  g.clearRect(0, 0, w, h);
  const district = scene.heights.district;
  if (!district)
    g.drawImage(
      cover,
      (a - x0) / scale + 0.5,
      (b - z0) / scale + 0.5,
      (c - a) / scale,
      (d - b) / scale,
      padX,
      padZ,
      x(c) - padX,
      y(d) - padZ
    );
  const surface = g.getImageData(0, 0, w, h);
  const pixels = surface.data;
  for (let j = 0; j < h; j++) {
    for (let i = 0; i < w; i++) {
      const n = (j * w + i) * 4;
      const outside = i < padX || w - i < padX || j < padZ || h - j < padZ;
      const east = a + (i - padX) / size,
        south = b + (j - padZ) / size;
      const altitude = groundLevel(scene.heights, east, south);
      let green = Math.max(0, Math.min(1, (pixels[n + 1] - pixels[n] + 5) / 33));
      if (district && scene.paving) {
        const k = 4 * districtIndex(east, -south);
        const base = altitude !== null && altitude > 0.85 ? 0.68 : 0;
        const alpha = k < 0 ? 0 : Math.min(1, scene.paving[k + 3] / 128);
        green = alpha ? base * (1 - alpha) + (alpha * scene.paving[k]) / 240 : base;
      }
      const contour = altitude !== null && altitude > 3.1 && altitude < 19.7 && altitude % 3 < 0.135;
      const tint = contour ? 21 : 0;
      const water = altitude !== null && altitude <= shoreGuard;
      pixels[n] = outside ? 239 : water ? 143 : 241 - 44 * green - tint;
      pixels[n + 1] = outside ? 231 : water ? 182 : 221 - 17 * green - tint;
      pixels[n + 2] = outside ? 208 : water ? 192 : 179 - 25 * green - tint;
      pixels[n + 3] = 255;
    }
  }
  g.putImageData(surface, 0, 0);
  g.save();
  g.beginPath();
  g.rect(padX, padZ, w - 2 * padX, h - 2 * padZ);
  g.clip();
  for (const barrier of scene.barriers) {
    g.beginPath();
    if ('circle' in barrier) {
      const [u, v, r] = barrier.circle;
      g.arc(x(u), y(v), district ? Math.min(5, 2 + 3 * r) : 7 + 9 * r, 0, 2 * Math.PI);
      g.fillStyle = '#74895c87';
    } else {
      for (const [u, v] of barrier.points) g.lineTo(x(u), y(v));
      g.closePath();
      g.fillStyle =
        scene.street === 'andropova'
          ? barrier.id === bakery
            ? '#ad5226'
            : barrier.id === corner
              ? '#176861'
              : '#977e67'
          : '#775034';
    }
    g.fill();
  }
  g.restore();
  g.save();
  g.setLineDash([14, 9]);
  g.lineWidth = 3;
  g.strokeStyle = '#846537';
  g.strokeRect(padX, padZ, w - 2 * padX, h - 2 * padZ);
  g.restore();
  const label = (title: string, u: number, v: number, align: CanvasTextAlign = 'left') => {
    g.font = '520 26px Golos, sans-serif';
    g.textAlign = align;
    g.lineWidth = 8;
    g.strokeStyle = '#eee6ce';
    g.lineJoin = 'round';
    g.strokeText(title, x(u), y(v));
    g.fillStyle = '#2a362c';
    g.fillText(title, x(u), y(v));
  };
  if (scene.street) {
    const names = streetNames(scene.year);
    const caption = (
      name: string,
      east: number,
      north: number,
      angle: number,
      width: number,
      onHouse = false
    ) => {
      g.save();
      g.translate(x(east), y(-north));
      g.rotate(angle * radians);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = '600 32px Golos, sans-serif';
      if (!onHouse) {
        g.lineWidth = 6;
        g.strokeStyle = '#f1ddb3';
        g.strokeText(name, 0, 0, width * size);
      }
      g.fillStyle = onHouse ? '#fffaf0' : '#523e29';
      g.fillText(name, 0, 0, width * size);
      g.restore();
    };
    if (scene.street === 'kazanskaya') {
      if (scene.year >= 1778) caption(streetName(scene.year), -172.4, -84, 51, 60);
      if (scene.year >= 1818) caption('Ротонда', -172.4, -118.2, -39, 28, true);
      if (scene.year >= 1929) caption(scene.year < 1937 ? 'Стройка' : 'Госбанк', -148, -186, 51, 36, true);
    } else {
      if (names) {
        caption(names[0], -53.7, 195, 55, 30);
        caption(names[1], -82.6, 201.6, -23, 24);
      }
      if (scene.year >= unitedFrom) caption('Дом 25/9', -65, 179, 55, 36, true);
      else {
        if (scene.year >= shopFrom) caption('Булочная', -57.2, 168.1, 55, 24, true);
        if (scene.year >= manorFrom) caption('Особняк', -71.7, 187.4, 55, 18, true);
      }
    }
  }
  const features = scene.place;
  if (district) {
    label('Которосль', 512, 404, 'center');
    label('Волга', 953, 212, 'center');
  } else if (features) {
    const main = features.landmark;
    if (main) label(caption(features), main.x + 30, main.z - 13);
    else if (features.chambers)
      label(featured(scene.year) ? chapters[scene.year].landmark : caption(features), 719, 282, 'center');
    if (features.belfry) label('Колокольня', features.belfry.x - 9, features.belfry.z + 16, 'right');
    if (features.chambers) label('Палаты', 740, 220, 'center');
  }
  if (!district && !scene.street) label('Волга', 940, 219, 'right');
  g.fillStyle = '#453d2f';
  g.beginPath();
  g.moveTo(65, 49);
  g.lineTo(52, 97);
  g.lineTo(65, 88);
  g.lineTo(78, 97);
  g.closePath();
  g.fill();
  label('С', a + (65 - padX) / size, b + (128 - padZ) / size, 'center');
  g.fillRect(x(a + 12), y(d - 12), size * 50, 4);
  label('50 м', a + 37, d - 16, 'center');
  const origin = stops.map(({ view }) => [x(view.x), y(view.z)]);
  const pins =
    district || scene.street === 'kazanskaya' ? spreadPins(origin, [x(pose.x), y(pose.z)], w, h) : undefined;
  if (pins)
    for (const [i, [u, v]] of pins.entries()) {
      const [a, b] = origin[i];
      if (a === u && b === v) continue;
      g.beginPath();
      g.moveTo(a, b);
      g.lineTo(u, v);
      g.strokeStyle = '#fff6e2';
      g.lineWidth = 7;
      g.stroke();
      g.strokeStyle = '#215650';
      g.lineWidth = 3.5;
      g.stroke();
      g.beginPath();
      g.arc(a, b, 5, 0, Math.PI * 2);
      g.fillStyle = '#215650';
      g.fill();
    }
  for (const [index, { view }] of stops.entries()) {
    let [marker, row] = pins?.[index] ?? [x(view.x), y(view.z)];
    // Keep the number readable when the visitor is on the viewpoint.
    if (!pins && Math.hypot(marker - x(pose.x), row - y(pose.z)) < 60) {
      const shift = marker > x(pose.x) ? 63 : -63;
      g.beginPath();
      g.moveTo(marker, row);
      marker += shift;
      g.lineTo(marker, row);
      g.strokeStyle = '#215650';
      g.lineWidth = 5;
      g.stroke();
    }
    g.beginPath();
    g.arc(marker, row, pins ? 27 : 23, 0, Math.PI * 2);
    g.lineWidth = 5;
    g.strokeStyle = '#fff6e2';
    g.fillStyle = '#215650';
    g.fill();
    g.stroke();
    g.fillStyle = '#fff6e2';
    g.font = '650 29px Golos, sans-serif';
    g.textAlign = 'center';
    g.fillText(String(index + 1), marker, row + 10);
  }
  g.save();
  g.translate(x(pose.x), y(pose.z));
  g.rotate(pose.yaw);
  g.beginPath();
  g.moveTo(0, -29);
  g.lineTo(19, 18);
  g.lineTo(0, 11);
  g.lineTo(-19, 18);
  g.closePath();
  g.lineJoin = 'round';
  g.lineWidth = 8;
  g.strokeStyle = '#fff6e2';
  g.stroke();
  g.fillStyle = '#a03e2a';
  g.fill();
  g.restore();
}
