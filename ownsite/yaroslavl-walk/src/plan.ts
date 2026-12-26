import { type Pose, radians } from './camera.ts';
import { featured, isYear, type Manifest, type Scene, type Year } from './contract.ts';
import { groundLevel, shoreGuard } from './ground.ts';
import { caption, chapters } from './history.ts';
import type { Viewpoint } from './world.ts';

interface Stop {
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
    stops.push({ key, name: spot.name, view: { x, z, yaw: yaw * radians, pitch: pitch * radians } });
  }
  return stops;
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

export function showStops(root: HTMLElement, stops: Stop[], year: Year, visit: (view: Viewpoint) => void) {
  root.replaceChildren();
  root.hidden = !stops.length;
  if (!stops.length) return;
  const title = document.createElement('h3');
  title.textContent = 'Перейти к объекту';
  root.append(title);
  for (const [index, { key, name, view }] of stops.entries()) {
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
    source.textContent = 'Источники';
    source.setAttribute('aria-label', `Источники · ${name}, ${year} год`);
    const topic = key.startsWith('green-') ? 'garden' : 'object';
    source.href = `/yaroslavl#${topic}=${key}&year=${year}`;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    item.append(button, source);
    root.append(item);
  }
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
      const altitude = groundLevel(scene.heights, a + (i - padX) / size, b + (j - padZ) / size);
      const green = Math.max(0, Math.min(1, (pixels[n + 1] - pixels[n] + 5) / 33));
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
      g.arc(x(u), y(v), 7 + 9 * r, 0, 2 * Math.PI);
      g.fillStyle = '#74895c87';
    } else {
      for (const [u, v] of barrier.points) g.lineTo(x(u), y(v));
      g.closePath();
      g.fillStyle = '#775034';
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
  const features = scene.place;
  if (features) {
    const main = features.landmark;
    if (main) label(caption(features), main.x + 30, main.z - 13);
    else if (features.chambers)
      label(featured(scene.year) ? chapters[scene.year].landmark : caption(features), 719, 282, 'center');
    if (features.belfry) label('Колокольня', features.belfry.x - 9, features.belfry.z + 16, 'right');
    if (features.chambers) label('Палаты', 740, 220, 'center');
  }
  label('Волга', 940, 219, 'right');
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
  for (const [index, { view }] of stops.entries()) {
    let marker = x(view.x);
    const row = y(view.z);
    // Keep the number readable when the visitor is on the viewpoint.
    if (Math.hypot(marker - x(pose.x), row - y(pose.z)) < 60) {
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
    g.arc(marker, row, 23, 0, Math.PI * 2);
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
