import { descentPlan } from './volga-descent.js';
import { approaches, frolWays } from './wall-passages.js';
import portico from '../yaroslavl-walk/src/strelka/portico.json' with { type: 'json' };
import { northLamp } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { activeIn } from '../yaroslavl-walk/src/strelka/plan.ts';
import { yardLanterns } from '../yaroslavl-walk/src/strelka/kotorosl-yard.ts';

// Local east/north metres, with the same half-open dates as Y3D1.
// Source keys and the limits of each reconstruction are in docs/yaroslavl-streets.md.
export const surfaces = {
  trail: 1,
  earth: 2,
  sand: 3,
  works: 4,
  street: 5,
  square: 6,
  promenade: 7,
  verge: 8,
  asphalt: 9,
  marked: 10,
};

// Stops are keyed to the same segments as the surface field, so the menu
// cannot offer a lantern on the post-1918 clearance site.
export const streetViews = [
  ['green-precinct', 'Тропа в Рубленом городе', 717, -272, 120, 21],
  ['green-metropolitan', 'Митрополичий двор', 694, -241, 24, 17],
  ['vlas', 'У церкви Власия', -481, 42, 94, 13],
  ['portico', 'Перед Демидовским лицеем', 723, -311, 112, 0],
  ['volga', 'Настил на Волжской набережной', 374, 488, -22, 14],
  ['ilya', 'Южный проезд у Ильи Пророка', 210, 112, 51, 9],
  ['green-boulevard', 'Казанский бульвар', -270, 356, 23, 7],
  ['green-ruins', 'Лицей после обстрела', 777, -358, -3, 17],
];

const precincts = new Set([
  'green-precinct',
  'green-princely',
  'green-bishops',
  'green-metropolitan',
  'green-boulevard',
  'green-lyceum',
  'green-courtyard',
  'green-ruins',
  'green-ilyinsky',
]);

export function streetPlan(year, gardens, plan) {
  const routes = [],
    posts = [];
  const result = { routes, posts };
  const descent = year < 2026 && descentPlan(year);
  if (descent) {
    for (const [kind, width, points] of descent.ways) route('volga-descent', kind, width, points);
    posts.push(...descent.posts);
  }
  if (year >= 1930) return result;
  function route(key, surface, width, points, taper = 0) {
    routes.push({ key, material: surfaces[surface], width, points, taper });
  }
  for (const [kind, width, points, key] of frolWays(year)) route(key, kind, width, points);
  for (const [from, to, key, width, points] of approaches) {
    if (key !== 'frol-entry' && year >= from && year < to) route(key, 'earth', width, points, 3);
  }
  for (const key of gardens) {
    if (
      !precincts.has(key) ||
      (activeIn(year) && ['green-garden', 'green-fountain', 'green-lyceum'].includes(key))
    )
      continue;
    for (const [type, width, points] of plan.gardens[key].ways) {
      // Only the link from the square, not every street to the south.
      if (key === 'green-ilyinsky' && points !== plan.gardens[key].ways[0][2]) continue;
      route(key, key === 'green-ruins' ? 'works' : type, width, points);
    }
  }

  // [Е, Ж, З] Stone carriageway, drainage edges and two footways.
  if (year >= 1900) {
    route(
      'vlas',
      'street',
      12.8,
      [
        [-552, 48],
        [-515, 44.9],
        [-480, 43],
        [-440, 40],
        [-406, 38.2],
        [-365, 37],
      ],
      9
    );
    // [21, 24, Г] Only the southern crossing. Keep the interior unpaved.
    if (year >= 1902)
      route(
        'ilya',
        'square',
        9.8,
        [
          [195, 110],
          [222, 111],
          [262, 113],
          [296, 114],
          [330, 137],
        ],
        7
      );
  }
  if (year >= 1905 && year < 1918) {
    // [18] River side to the right going north. Stop before the steep descent.
    route(
      'volga',
      'promenade',
      6.8,
      [
        [374.7, 480],
        [354, 531],
      ],
      3
    );
  }
  if (year >= 1902 && gardens.includes('green-lyceum')) {
    // [19, Д] The portrait shows a grassy margin at the colonnade,
    // a gap to the entrance, and a post between the right-hand columns.
    // Fit to the existing front, without inventing a detailed facade.
    for (const { id, cover, width, points, taper } of portico.ways) route(id, cover, width, points, taper);
    posts.push([...portico.lamp, 'lantern']);
    if (activeIn(year)) posts.push([...northLamp, 'lantern']);
  }
  if (activeIn(year)) for (const [x, y] of yardLanterns) posts.push([x, y, 'lantern']);
  if (year >= 1909 && year < 1918) {
    // Typological placements. A post in a photograph need not be a streetlight.
    posts.push(
      [-504, 49.5, 'lantern'],
      [-470, 47.5, 'lantern'],
      [-438, 34.8, 'lantern'],
      [-407, 43.4, 'lantern'],
      [-378, 32.3, 'lantern']
    );
    if (year >= 1910) posts.push([220, 116.9, 'arc'], [257, 118.8, 'arc'], [292, 120, 'arc']);
  }
  return result;
}

// One 64 m page per touched cell. The one-sample apron on all four sides
// allows linear filtering across page edges without blending unrelated streets.
// Layer zero stores the page directory and angular visibility for local lights.
const cell = 64,
  scale = 2,
  side = cell * scale + 2,
  stride = side * side * 4;
const keyAt = (u, v) => u + 16 + (v + 16) * 32;
const clamp = (v) => Math.min(1, Math.max(0, v));
const pixel = (x, y) => 4 * (1 + x + side * (1 + y));

function pagesFor(routes, lights) {
  const directory = new Uint8Array(32 * 32);
  let count = 1;
  function allocate(x, y) {
    const u = Math.floor(x / cell),
      v = Math.floor(y / cell);
    if (Math.abs(u + 0.5) >= 16 || Math.abs(v + 0.5) >= 16) throw new RangeError('street atlas bounds');
    const key = keyAt(u, v);
    // Written as a padded image below, the directory here is a packed 32x32.
    if (!directory[key]) directory[key] = count++;
  }
  const segments = [];
  for (const route of routes) {
    const { points, width } = route;
    let start = 0;
    for (let i = 1; i < points.length; i++) {
      const [x, y] = points[i - 1],
        [endX, endY] = points[i];
      const dx = endX - x,
        dy = endY - y,
        length = Math.hypot(dx, dy);
      if (!length) continue;
      segments.push({ route, x, y, dx: dx / length, dy: dy / length, start, length });
      const r = width / 2 + 2;
      const steps = Math.ceil(length / 8);
      for (let j = 0; j <= steps; j++) {
        const px = x + (dx * j) / steps,
          py = y + (dy * j) / steps;
        for (const a of [-r - 4, r + 4]) for (const b of [-r - 4, r + 4]) allocate(px + a, py + b);
      }
      start += length;
    }
    route.length = start;
  }
  for (const { x, y } of lights) for (const a of [-18, 18]) for (const b of [-18, 18]) allocate(x + a, y + b);
  if (count > 255) throw new RangeError('street atlas capacity');
  const data = new Uint8Array(count * stride);
  const pages = [];
  for (let i = 0; i < 1024; i++) {
    const layer = directory[i];
    if (!layer) continue;
    const u = i % 32,
      v = Math.floor(i / 32);
    data[4 * (u + v * side)] = layer;
    pages.push({
      x: (u - 16) * cell,
      y: (v - 16) * cell,
      offset: layer * stride,
      blocks: new Uint8Array(side * side),
    });
  }
  function locate(x, y) {
    const u = Math.floor(x / cell),
      v = Math.floor(y / cell);
    if (u < -16 || u >= 16 || v < -16 || v >= 16) return 0;
    const layer = directory[keyAt(u, v)];
    return layer
      ? layer * stride + pixel(Math.floor(scale * (x - u * cell)), Math.floor(scale * (y - v * cell)))
      : 0;
  }
  return { data, pages, segments, locate, count };
}

// Rasterise only the intersection with each page. R: signed distance to
// the outer edge; G: coverage at ends/obstacles; B: lateral metres; A: class.
function rasterRoutes({ data, pages, segments }) {
  for (const { x, y, dx, dy, length, start, route } of segments) {
    const { width, taper, material } = route;
    const r = width * 0.5 + 1;
    for (const page of pages) {
      const x0 = x - page.x,
        y0 = y - page.y;
      const l = Math.max(-1, Math.floor((x0 + Math.min(0, dx * length) - r) * scale));
      const b = Math.max(-1, Math.floor((y0 + Math.min(0, dy * length) - r) * scale));
      const right = Math.min(side - 2, Math.ceil((x0 + Math.max(0, dx * length) + r) * scale));
      const top = Math.min(side - 2, Math.ceil((y0 + Math.max(0, dy * length) + r) * scale));
      if (right < l || top < b) continue;
      for (let j = b; j <= top; j++)
        for (let i = l; i <= right; i++) {
          const px = (i + 0.5) / scale - x0,
            py = (j + 0.5) / scale - y0;
          const along = Math.min(length, Math.max(0, px * dx + py * dy));
          const distance = Math.hypot(px - along * dx, py - along * dy);
          if (distance >= r) continue;
          const f = taper ? clamp(Math.min(start + along, route.length - start - along) / taper) : 1;
          const k = page.offset + pixel(i, j);
          if (f * (r - distance) <= (data[k] * data[k + 1]) / (30 * 255)) continue;
          data[k] = Math.round((r - distance) * 30);
          data[k + 1] = Math.round(f * 255);
          data[k + 2] = Math.max(
            0,
            Math.round((material === surfaces.promenade || material === surfaces.marked ? 4 + dy * px - dx * py : distance) * 28)
          );
          data[k + 3] = material;
        }
    }
  }
}

// Reserve the low footprint, not the roof overhang. Long enclosing fences
// need individual spans or the entire garden would disappear from the mask.
export function footprint({ data, bottom }) {
  let left = Infinity,
    right = -Infinity,
    south = Infinity,
    north = -Infinity;
  const cut = Math.max(1, bottom + 0.65);
  for (let j = 0; j < data.length; j += 4) {
    if (data[j + 2] > cut) continue;
    left = Math.min(left, data[j]);
    right = Math.max(right, data[j]);
    south = Math.min(south, data[j + 1]);
    north = Math.max(north, data[j + 1]);
  }
  if (left > right) return [];
  if (Math.max(right - left, north - south) < 55 || Math.min(right - left, north - south) < 3)
    return [[left, south, right, north]];
  const spans = [];
  for (let j = 0; j < data.length; j += 12) {
    if (Math.min(data[j + 2], data[j + 6], data[j + 10]) > cut) continue;
    spans.push([
      Math.min(data[j], data[j + 4], data[j + 8]),
      Math.min(data[j + 1], data[j + 5], data[j + 9]),
      Math.max(data[j], data[j + 4], data[j + 8]),
      Math.max(data[j + 1], data[j + 5], data[j + 9]),
    ]);
  }
  return spans;
}

function reserve(page, x, y, c, s, sx, sy, bounds, block) {
  for (const [l, b, r, t] of bounds) {
    const u = (l + r) * 0.5 * sx,
      v = (b + t) * 0.5 * sy;
    const px = x - page.x + c * u - s * v,
      py = y - page.y + s * u + c * v;
    const w = (r - l) * 0.5 * sx + 0.21,
      h = (t - b) * 0.5 * sy + 0.21;
    const rx = Math.abs(c) * w + Math.abs(s) * h,
      ry = Math.abs(s) * w + Math.abs(c) * h;
    const i0 = Math.max(-1, Math.floor((px - rx) * scale)),
      i1 = Math.min(side - 2, Math.ceil((px + rx) * scale));
    const j0 = Math.max(-1, Math.floor((py - ry) * scale)),
      j1 = Math.min(side - 2, Math.ceil((py + ry) * scale));
    if (i1 < i0 || j1 < j0) continue;
    for (let j = j0; j <= j1; j++)
      for (let i = i0; i <= i1; i++) {
        const dx = (i + 0.5) / scale - px,
          dy = (j + 0.5) / scale - py;
        if (Math.abs(dx * c + dy * s) > w || Math.abs(dy * c - dx * s) > h) continue;
        const k = pixel(i, j) / 4;
        page.blocks[k] = Math.max(page.blocks[k], block);
      }
  }
}

// The district supplies absolute EN polygons. Rasterise each one,
// including the page apron. Treating a long thin grille as a single
// rectangle would remove the road and lamp light on the other side.
function reserveRing(page, ring, height) {
  const cuts = [];
  const rows = ring.map((p) => (p[1] - page.y) * scale);
  const low = Math.max(-1, Math.floor(Math.min(...rows)));
  const high = Math.min(side - 2, Math.ceil(Math.max(...rows)));
  for (let j = low; j <= high; j++) {
    const y = page.y + (j + 0.5) / scale;
    cuts.length = 0;
    let [a, b] = ring.at(-1);
    for (const [x, v] of ring) {
      if (b > y !== v > y) cuts.push((a + ((x - a) * (y - b)) / (v - b) - page.x) * scale);
      a = x;
      b = v;
    }
    cuts.sort((a, b) => a - b);
    for (let k = 0; k + 1 < cuts.length; k += 2) {
      const x0 = Math.max(-1, Math.ceil(cuts[k] - 0.92));
      const x1 = Math.min(side - 2, Math.floor(cuts[k + 1] - 0.08));
      for (let i = x0; i <= x1; i++) {
        const index = pixel(i, j) / 4;
        page.blocks[index] = Math.max(page.blocks[index], height);
      }
    }
  }
}

function maskBuildings({ meta, forms, count = meta.count }, epoch, year, place, atlas, lights) {
  const p = epoch.positions,
    cache = new Map();
  if (!atlas.pages.length) return;
  for (let id = 1; id <= count; id++) {
    const i = id * 16;
    if (year < p[i + 11] || year >= p[i + 15] || (epoch.summer && epoch.forest?.omitted.has(id))) continue;
    const x = p[i],
      y = p[i + 1];
    const row = place(id),
      key = row[0],
      form = epoch.fortifications?.models.get(id) ?? epoch.quarter?.get(id) ?? (epoch.models ?? epoch.summer)?.get(key) ?? forms.get(key);
    if (!form || row[6] === 'navigation' || key === 'reed') continue;
    // [К] Reuse the dated boulevard objects, including their own Z and scale.
    if (key === 'park-light' && x >= -300 && x <= -210 && y >= 280 && y <= 510) {
      if ((year >= 1909 && year < 1918) || (year >= 1924 && year < 1930))
        lights.push({ x, y, z: p[i + 2] + 3.85 * p[i + 6], type: 'existing', id });
      continue;
    }
    const sx = p[i + 4],
      sy = p[i + 5],
      r = form.radius * Math.max(sx, sy) + 1;
    if (x + r < -1024 || x - r > 1024 || y + r < -1024 || y - r > 1024) continue;
    for (const page of atlas.pages) {
      if (x + r < page.x || y + r < page.y || x - r > page.x + cell || y - r > page.y + cell) continue;
      if (form.walls) {
        const height = form.top * p[i + 6] > 1.8 ? 2 : 1;
        for (const ring of form.walls) reserveRing(page, ring, height);
        for (const ring of form.addition?.walls ?? []) reserveRing(page, ring, height);
        continue;
      }
      if (!cache.has(form)) {
        const tree =
          ['tree', 'garden', 'grove', 'avenue'].includes(row[6]) ||
          ['garden-lime', 'orchard-apple', 'garden-spruce'].includes(key);
        cache.set(form, tree ? [[-0.24, -0.24, 0.24, 0.24]] : footprint(form));
      }
      reserve(
        page,
        x,
        y,
        Math.cos(p[i + 3]),
        Math.sin(p[i + 3]),
        sx,
        sy,
        cache.get(form),
        form.top * p[i + 6] > 1.8 ? 2 : 1
      );
    }
  }
  for (const { offset, blocks } of atlas.pages)
    for (let i = 0; i < blocks.length; i++) if (blocks[i]) atlas.data[offset + 4 * i + 1] = 0;
}

// One depth per azimuth. Bake once from the current epoch's footprints,
// including trees and houses. Low decks mask roads but do not cast tall shadows.
function visibility(atlas, lights) {
  const byLayer = [];
  for (const page of atlas.pages) byLayer[page.offset / stride] = page.blocks;
  function obstructed(x, y) {
    const k = atlas.locate(x, y);
    return k && byLayer[Math.floor(k / stride)][(k % stride) / 4] === 2;
  }
  for (let i = 0; i < lights.length; i++) {
    const lamp = lights[i],
      row = 32 + i;
    lamp.row = row;
    for (let a = -1; a <= 128; a++) {
      const angle = ((a + 0.5) * Math.PI) / 64;
      const dx = Math.cos(angle),
        dy = Math.sin(angle);
      let d = 0.25;
      while (d < 16 && !obstructed(lamp.x + d * dx, lamp.y + d * dy)) d += 0.25;
      atlas.data[4 * (a + 1 + row * side)] = Math.round((d * 255) / 16);
    }
  }
}

export function streetField(world, epoch, year, place, pendant) {
  const gardens = epoch.surface.issues?.missing.has('demidov-law')
    ? epoch.gardens.filter((key) => key !== 'green-lyceum')
    : epoch.gardens;
  const { routes, posts } = streetPlan(year, gardens, epoch.plan ?? world.plan);
  // Blend the dirt and gravel approaches into the same local street field
  // as the boulevard. Later asphalt and paving come from the ground plan.
  for (const [type, width, points] of epoch.court?.earthWays ?? []) {
    const material = type === 'gravel' ? surfaces.sand : surfaces[type];
    if (material) routes.push({key:'uprava-yard', material, width, points, taper: Math.min(width, 2)});
  }
  if (epoch.square?.streets.length) {
    // Blend the tram approach through the wide, kerb-free cobbled apron.
    for (const x of [-346, -333, -320, -307, -294])
      routes.push({
        key: 'volkov', material: surfaces.square, width: 15,
        points: [[x, 112], [x - 3, 146], [x, 186]], taper: 13,
      });
    const [main, apron] = epoch.square.streets;
    routes.push({ key: 'volkov', material: surfaces.street, width: 11.6, points: main, taper: 9 });
    routes.push({ key: 'volkov', material: surfaces.square, width: 11.6, points: apron, taper: 6 });
    if (year >= 1909 && year < 1918)
      posts.push([-349, 68, 'arc'], [-351, 128, 'arc'], [-353, 176, 'arc'], [-310, 182, 'arc']);
  }
  if (epoch.park && year < 1935)
    for (const [type, width, points] of epoch.plan.gardens['green-vlas'].ways)
      routes.push({ key: 'green-vlas', material: surfaces[type], width, points, taper: 0.6 });
  const lights = posts.map(([x, y, type]) => ({
    x,
    y,
    z: epoch.surface.level(x, y) + (type === 'arc' ? 5.15 : 3.45),
    type,
  }));
  if (pendant) lights.push(pendant);
  const atlas = pagesFor(routes, lights);
  rasterRoutes(atlas);
  maskBuildings(world, epoch, year, place, atlas, lights);
  visibility(atlas, lights);
  const { data, count, locate } = atlas;
  // The grass layer reads the same coverage as the ground shader. A
  // collar around each new post is kept clear, including on the verge.
  function habitat(x, y) {
    const k = locate(x, y);
    if (!k || data[k] <= 17 || data[k + 1] <= 35) return;
    if (data[k + 3] !== surfaces.verge) return 'sealed';
    if (posts.some(([u, v]) => (u - x) ** 2 + (v - y) ** 2 < 0.32 ** 2)) return 'sealed';
    if (data[k] > 32 && data[k + 1] > 94) return 'yard';
  }
  const visits = streetViews.filter(([key]) => routes.some((r) => r.key === key));
  return { data, count, side, lights, habitat, locate, visits, routes };
}
