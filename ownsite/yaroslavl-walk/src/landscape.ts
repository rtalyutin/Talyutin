import { palette, type Cape } from './strelka/cape.ts';
import type { Point } from './strelka/plan.ts';
import { requireData } from './contract.ts';
import { groundLevel } from './ground.ts';
import { type Layout, lightRect } from './layers.ts';

function canvas(width: number, height: number) {
  const sheet = document.createElement('canvas');
  sheet.width = width;
  sheet.height = height;
  const g = sheet.getContext('2d', { alpha: false, willReadFrequently: true });
  if (!g) throw new Error('Браузер не поддерживает построение плана квартала.');
  return g;
}

/** Blend only the two source rasters named by the atlas, in its original colour space. */
export function surface(site: Layout, maps: ImageBitmap[], weight: number, cape?: Cape) {
  const [, , , w, h] = site.cover;
  const ctx = canvas(w, h);
  for (const image of maps) requireData(image.width === w && image.height === h, 'размер покрытия');
  ctx.drawImage(maps[0], 0, 0);
  const surface = ctx.getImageData(0, 0, w, h);
  const bytes = surface.data;
  if (maps.length === 2) {
    ctx.drawImage(maps[1], 0, 0);
    const after = ctx.getImageData(0, 0, w, h).data;
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.round(bytes[i] + (after[i] - bytes[i]) * weight);
  }
  if (cape) {
    // Stamp the upper terrace in the same coordinates used by the grass
    // scatter and the shader. The old riverbed and lower spit stay intact.
    ctx.putImageData(surface, 0, 0);
    const [west, north, pitch] = site.cover;
    ctx.setTransform(1 / pitch, 0, 0, -1 / pitch, 0.5 - west / pitch, 0.5 - north / pitch);
    ctx.lineJoin = ctx.lineCap = 'round';
    function trace(points: Point[]) {
      ctx.beginPath();
      for (const [x, y] of points) ctx.lineTo(x, y);
    }
    for (const [material, points] of cape.plots) {
      trace(points);
      ctx.fillStyle = 'rgb(' + palette[material].join(',') + ')';
      ctx.fill();
    }
    for (const [material, width, points] of cape.ways) {
      trace(points);
      ctx.lineWidth = width;
      ctx.strokeStyle = 'rgb(' + palette[material].join(',') + ')';
      ctx.stroke();
    }
    return ctx.getImageData(0, 0, w, h);
  }
  return surface;
}

/** The random sequence is independent of the year. Nearby changes to paths do not reshuffle the garden. */
export function meadow(site: Layout, cover: Uint8ClampedArray) {
  const [a, b, c, d] = site.bounds;
  const [x0, z0, pitch, width] = site.cover;
  let seed = 83667;
  function sample() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const plants = [];
  const count = Math.floor((c - a + 40) * (d - b + 40) * 1.24);
  for (let i = 0; i < count; i++) {
    const x = a - 20 + sample() * (c - a + 40),
      z = b - 20 + sample() * (d - b + 40);
    const chance = sample(),
      size = sample() + sample() + sample() - 1.5;
    const yaw = sample() * Math.PI * 2,
      gain = sample(),
      flower = sample();
    const j = 4 * (Math.round((z - z0) / pitch) * width + Math.round((x - x0) / pitch));
    const density = Math.min(1, (cover[j + 1] - cover[j] - 6) / 19);
    if (!(density > 0)) continue;
    const patch =
      Math.sin(x * 0.71 + z * 0.48) +
      Math.cos(z * 1.35 + 0.6 * Math.sin(x * 0.53)) +
      Math.sin(z * 0.29 + x * 0.37);
    if (density * (0.52 + 0.22 * patch) <= chance) continue;
    const h = groundLevel(site.heights, x, z);
    if (h === null || h <= 0.19) continue;
    const r = Math.max(0.39, Math.min(1.73, 0.88 + 0.13 * patch + 0.54 * size));
    plants.push({
      id: 0,
      key: flower < 0.043 ? 'flower' : 'blade',
      transform: [x, h - 0.017, z, yaw, r, r, r, 0.7 + 0.38 * gain + 0.023 * patch, 1, 1, 1, 0, 1, 1, 1, 0],
    });
  }
  return plants;
}

/** Local sky occlusion near contact surfaces. Direct sun is computed separately in the depth pass. */
export function irradiance(site: Pick<Layout, 'heights' | 'barriers'>, rect = lightRect) {
  const [u, v, width, height] = rect;
  const scale = site.heights.district ? 1 : 2;
  const w = scale * width,
    h = scale * height;
  const ctx = canvas(w, h);
  ctx.fillStyle = '#e9e9e9';
  ctx.fillRect(0, 0, w, h);
  const x = (a: number) => (a - u) * scale,
    z = (b: number) => (b - v) * scale;
  for (const shape of site.barriers) {
    if (!('circle' in shape)) continue;
    const [a, b, r] = shape.circle;
    const radius = (2 + 6.5 * r) * scale;
    const halo = ctx.createRadialGradient(x(a), z(b), 0, x(a), z(b), radius);
    halo.addColorStop(0, '#0000008c');
    halo.addColorStop(1, '#00000000');
    ctx.fillStyle = halo;
    ctx.fillRect(x(a) - radius, z(b) - radius, radius * 2, radius * 2);
  }
  ctx.fillStyle = '#5c5c5c';
  ctx.shadowColor = '#000000cb';
  ctx.shadowBlur = 3 * scale;
  for (const shape of site.barriers) {
    if (!('points' in shape)) continue;
    ctx.beginPath();
    for (const [a, b] of shape.points) ctx.lineTo(x(a), z(b));
    ctx.closePath();
    ctx.fill();
  }
  const image = ctx.getImageData(0, 0, w, h);
  const pixels = image.data;
  const grid = site.heights;
  // Evaluate the slope on the same pair of triangles as the collision surface.
  for (let j = 0; j < h; j++) {
    const t = (v + (j + 0.5) / scale - grid.z) / grid.pitch,
      b = Math.floor(t);
    for (let i = 0; i < w; i++) {
      const s = (u + (i + 0.5) / scale - grid.x) / grid.pitch,
        a = Math.floor(s);
      const n = (j * w + i) * 4;
      pixels[n] = 255;
      pixels[n + 2] = 0;
      if (a < 0 || b < 0 || a >= grid.width - 1 || b >= grid.depth - 1) continue;
      const k = b * grid.width + a,
        values = grid.samples;
      const mid = grid.district
        ? values[k + (s - a + t - b > 1 ? grid.width + 1 : 0)]
        : values[k + (s - a > t - b ? 1 : grid.width)];
      const gradient =
        Math.hypot(
          mid - values[k + (grid.district ? grid.width : 0)],
          values[k + (grid.district ? 1 : grid.width + 1)] - mid
        ) / grid.pitch;
      pixels[n + 2] = 230 * gradient;
      pixels[n + 1] *= 1 - 0.14 * Math.min(gradient, 1);
    }
  }
  return image;
}
