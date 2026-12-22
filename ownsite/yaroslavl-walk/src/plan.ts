import type { Pose } from './camera.ts';
import { featured, type Scene } from './contract.ts';
import { groundLevel, shoreGuard } from './ground.ts';
import { caption, chapters } from './history.ts';

/** A north-up plan drawn from the actual ground, collision outlines and confirmed pose. */
export function drawPlan(canvas: HTMLCanvasElement, scene: Scene, cover: ImageBitmap, pose: Pose) {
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
    if (main) label(caption(features), main.x + 31, main.z + 4);
    else if (features.chambers)
      label(featured(scene.year) ? chapters[scene.year].landmark : caption(features), 719, 282, 'center');
    if (features.belfry) label('Колокольня', features.belfry.x - 12, features.belfry.z - 8, 'right');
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
  label('С', 640, 235, 'center');
  g.fillRect(x(637), y(372), size * 50, 4);
  label('50 м', 662, 369, 'center');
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
