import { type Random, stream } from '../world.ts';
import { type Brush, blend, ellipse, fill, light, line, type Pigment } from './paint.ts';

export interface Seascape {
  w: number;
  h: number;
  floor: number;
  surface: number;
  sun: number;
  unit: number;
}

function fern(c: Brush, random: Random, x: number, y: number, height: number, slant: number, tint: string) {
  c.save();
  c.translate(x, y);
  c.rotate(slant);
  c.scale(height, height);
  const bend = (random() - 0.5) * 0.49;
  const position = (t: number) => bend * (Math.sin(t * 5) * 0.34 + t * t);
  const stem = new Path2D();
  stem.moveTo(0, 0);
  for (let j = 1; j <= 20; j++) stem.lineTo(position(j / 20), -j / 20);
  line(c, stem, tint, 0.009);
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 1; i <= 13; i++) {
      const t = (i + random() * 0.5) / 15;
      const root = position(t);
      const size = (0.085 + 0.077 * random()) * Math.sin(Math.PI * (t + 0.06));
      const leaf = new Path2D();
      leaf.moveTo(root, -t);
      const dx = side * size;
      const end = position(t + size) + dx;
      leaf.bezierCurveTo(
        root + dx * 0.38,
        -t - size * 0.52,
        end - dx * 0.09,
        -t - size * 0.2,
        end,
        -t - size * 1.1
      );
      leaf.quadraticCurveTo(root + dx * 0.18, -t - size * 0.77, root, -t);
      fill(c, leaf, tint);
    }
  }
  c.restore();
}

function kelp(c: Brush, random: Random, x: number, y: number, height: number, slant: number, tint: string) {
  c.save();
  c.translate(x, y);
  c.rotate(slant);
  c.scale(height, height);
  const bend = (random() - 0.5) * 0.25;
  const freq = 4 + random() * 5;
  const center = (t: number) => bend * (Math.sin(t * freq) * 0.53 + t * t);
  const leaf = new Path2D(),
    vein = new Path2D();
  for (let side = -1; side <= 1; side += 2) {
    for (let j = 0; j <= 32; j++) {
      const t = side === 1 ? 1 - j / 32 : j / 32;
      const width = (0.051 + 0.015 * Math.cos(t * 22)) * Math.sin(t * Math.PI);
      leaf.lineTo(center(t) + side * width, -t);
      if (side === -1) vein.lineTo(center(t), -t);
    }
  }
  fill(c, leaf, tint);
  line(c, vein, '#a4f6da14', 0.003);
  c.restore();
}

function coral(c: Brush, random: Random, x: number, y: number, size: number, tint: Pigment, depth = 5) {
  const branch = (px: number, py: number, angle: number, r: number, n: number) => {
    const a = angle + (random() - 0.5) * 0.48;
    const ex = px + r * Math.sin(a),
      ey = py - r * Math.cos(a);
    const p = new Path2D();
    p.moveTo(px, py);
    p.quadraticCurveTo(px + r * 0.35 * Math.sin(angle), py - r * 0.35 * Math.cos(angle), ex, ey);
    line(c, p, tint, r * (0.11 + random() * 0.12));
    if (n === 0) {
      ellipse(c, ex, ey, r * 0.15, r * 0.22, tint, a);
      return;
    }
    branch(ex, ey, a * 0.82 - 0.22 - random() * 0.42, r * (0.63 + random() * 0.29), n - 1);
    branch(ex, ey, a * 0.82 + 0.16 + random() * 0.4, r * (0.65 + random() * 0.26), n - 1);
    if (random() < 0.36) branch(ex, ey, a * 0.75, r * 0.66, n - 1);
  };
  branch(x, y, (random() - 0.5) * 0.6, size * 0.29, depth);
}

function fan(c: Brush, random: Random, x: number, y: number, size: number, color: string) {
  c.save();
  c.translate(x, y);
  const angle = (random() - 0.5) * 1.3;
  c.rotate(angle);
  for (let j = 0; j < 20; j++) {
    c.save();
    c.rotate((j - 10) * 0.13);
    const r = (0.45 + random() * 0.7) * size;
    const l = new Path2D();
    l.moveTo(0, 0);
    l.quadraticCurveTo(r * 0.13, -r * 0.55, r * 0.08, -r);
    line(c, l, color, 0.32 + r * 0.014);
    ellipse(c, r * 0.08, -r, 0.53 + r * 0.022, 1 + r * 0.035, color);
    if (j % 3 === 0) light(c, r * 0.08, -r, r * 0.38, `${color}3a`);
    c.restore();
  }
  c.restore();
}

// Several planes share a vanishing point. Leave the centre free for the hunt.
function landscape(c: Brush, random: Random, { w, h, unit: u, floor }: Seascape) {
  const bottom = (x: number) => Math.abs((2 * x) / w - 1) ** 3.7;
  const height = floor * 0.94;
  for (let level = 0; level < 4; level++) {
    const color = ['#0a3846', '#082c3d', '#062434', '#051a2a'][level];
    const off = level * 34 * u;
    const ridge = (x: number) =>
      height +
      off -
      (0.5 - level * 0.08) * height * bottom(x) +
      u * (Math.sin(x * 0.022 + level * 3) * 11 + Math.sin(x * 0.047 - level) * 4);
    const mask = new Path2D();
    mask.moveTo(0, h);
    for (let x = 0; x < w + 10; x += 5) mask.lineTo(x, ridge(x) + random() * 6 * u);
    mask.lineTo(w, h);
    fill(c, mask, blend(c.createLinearGradient(0, ridge(0), 0, floor + 65 * u), [color, '#041826']));
    for (let i = 0; i < 135; i++) {
      const x = random() * w;
      const y = ridge(x);
      const s = (8 + random() * 41) * u;
      ellipse(c, x, y + s * 0.43, s, s * 0.71, color, (random() - 0.5) * 0.6);
      if (random() < 0.32) ellipse(c, x, y - s * 0.21, s * 0.6, s * 0.082, '#4bb7aa18');
    }
    for (let j = 0; j < 62; j++) {
      const x = random() * w;
      const y = ridge(x) + 10 * u;
      const size = (13 + random() * 122) * u * (0.24 + bottom(x) * 1.9);
      if (j % 6) kelp(c, random, x, y, size, (random() - 0.5) * 0.8, color);
      else fern(c, random, x, y, size, random() - 0.5, color);
    }
    for (const side of [0, 1]) {
      for (let j = 0; j < 6; j++) {
        const x = Math.abs(side * w - random() ** 1.8 * w * 0.22);
        const size = u * (40 + random() * 115);
        coral(c, random, x, ridge(x) + size * 0.15, size, color, 4);
      }
    }
  }
}

function shallows(c: Brush, random: Random, { w, h, floor, unit: u }: Seascape) {
  const width = Math.min(w * 0.18, 230 * u);
  const ground = (x: number) =>
    floor + u * (8 * Math.cos(x * 0.023) + 4 * Math.cos(x * 0.06) + 19) - 46 * u * ((2 * x) / w - 1) ** 4;
  const seabed = new Path2D();
  seabed.moveTo(0, h);
  for (let x = 0; x <= w + 10; x += 5) seabed.lineTo(x, ground(x) + random() * 6 * u);
  seabed.lineTo(w, h);
  fill(
    c,
    seabed,
    blend(c.createLinearGradient(0, floor - 22 * u, 0, floor + 90 * u), ['#0c3941', '#082734', '#031723'])
  );
  for (let i = 0; i < 2100; i++) {
    const x = random() * w,
      y = ground(x) + random() ** 1.4 * 100 * u;
    const r = u * (0.4 + random() ** 5 * 8);
    const rock = random() < 0.14;
    ellipse(c, x, y, r * 1.6, r * 0.67, rock ? '#081e2f' : '#40859344', (random() - 0.5) * 0.65);
    if (rock) ellipse(c, x, y - r * 0.63, r * 0.66, r * 0.13, '#95e4d243');
  }
  for (const side of [0, 1]) {
    const sign = side === 0 ? 1 : -1;
    const offset = (v: number) => w * side + v * width * sign;
    for (let i = 0; i < 19; i++) {
      const x = offset(random() * 0.54);
      const s = (80 + random() * 245) * u;
      const start = ground(x) + random() * s * 0.24 - 45 * u;
      const tint = blend(c.createLinearGradient(0, start, 0, start - s), [
        '#042333',
        '#074453',
        i % 2 ? '#19646a' : '#0b4a57',
      ]);
      const tilt = (random() - 0.38) * sign * 0.81;
      if (i % 4) kelp(c, random, x, start, s, tilt, i % 2 ? '#0b4150' : '#0a3544');
      else coral(c, random, x, start, s * 0.74, tint, 4);
    }
    for (let i = 0; i < 9; i++) {
      const x = offset(random() * 0.57);
      fern(
        c,
        random,
        x,
        ground(x) - 10 * u,
        (85 + random() * 165) * u,
        sign * (random() - 0.34) * 0.8,
        i % 2 ? '#16636b' : '#0f4e59'
      );
    }
    const branches = blend(c.createLinearGradient(0, floor, 0, floor - 210 * u), [
      '#0a2737',
      '#485066',
      '#bd7479',
      '#ea9e89',
    ]);
    coral(c, random, offset(0.32), floor - 42 * u, 156 * u, branches);
    coral(c, random, offset(0.56), floor - 40 * u, 75 * u, branches, 4);
    for (let i = 0; i < 125; i++) {
      const n = random() ** 1.7,
        x = offset(n * 1.45);
      const y = ground(x) + u * (random() * 74 - 61 * (1 - n));
      const r = u * (10 + random() * 34) * (1 - n * 0.8);
      const g = blend(c.createLinearGradient(0, y - r, 0, y + r), ['#1c5760', '#092839', '#041626']);
      ellipse(c, x, y, r * 1.48, r, g, (random() - 0.5) * 0.46);
      if (i % 3 === 0)
        fan(c, random, x, y - r * 0.7, r * (0.45 + random()), ['#2ab6ab', '#2c808e', '#d58974'][(i % 7) % 3]);
    }
    for (let i = 0; i < 26; i++) {
      const x = offset(random());
      const size = u * (42 + random() * 154) * (1 - (Math.abs(x - w * side) / width) * 0.81);
      const y = floor + 72 * u + random() * 50 * u;
      if (i % 3) kelp(c, random, x, y, size, sign * (random() - 0.45) * 1.4, i % 2 ? '#052337' : '#051c2d');
      else fern(c, random, x, y, size * 1.33, sign * (random() - 0.45), i % 2 ? '#063440' : '#062734');
    }
    for (let i = 0; i < 150; i++) {
      const x = offset(random() * 1.28);
      const y = ground(x) + u * (random() * 100 - 85);
      const r = (0.25 + random() ** 3 * 1.82) * u;
      ellipse(c, x, y, r, r, i % 6 === 0 ? '#ffd692a9' : '#7efde2a8');
      if (i % 4 === 0) light(c, x, y, 8 * r, i % 6 === 0 ? '#fcaa563c' : '#21ebdf45');
    }
  }
}

function sunbeams(c: Brush, random: Random, { w, h, sun, unit: u }: Seascape) {
  const reach = w * 0.72;
  for (let j = 0; j < 76; j++) {
    const n = random() - 0.5;
    const x = sun + n * reach;
    const width = (3 + random() ** 3 * 92) * u;
    const p = new Path2D();
    p.moveTo(x, 0);
    p.lineTo(x + width, 0);
    p.lineTo(x + width * 2.7 + n * w * 0.59, h);
    p.lineTo(x + n * w * 0.59, h);
    const g = c.createLinearGradient(0, 0, 0, h * (0.45 + random() * 0.44));
    g.addColorStop(0, `rgba(119,240,234,${0.008 + random() * 0.048})`);
    g.addColorStop(1, '#41dfe500');
    fill(c, p, g);
  }
  for (let i = 0; i < 420; i++) {
    const x = sun + (random() - 0.5) * w * 1.4;
    const y = random() ** 1.7 * 62 * u;
    const width = u * (2 + random() ** 2 * 53);
    ellipse(c, x, y, width, u * (0.35 + random() * 2), '#acf4f21c', 0.06 * Math.sin(x * 0.04));
  }
}

function shoal(c: Brush, random: Random, x: number, y: number, size: number, sign: number) {
  c.save();
  c.translate(x, y);
  c.scale(size * sign, size);
  for (let i = 0; i < 18; i++) {
    c.save();
    const t = random();
    c.translate(-t * 145, (random() - 0.5) * t * 88 + Math.sin(t * 5) * 10);
    const r = random() * 0.88 + 0.48;
    c.scale(r, r);
    c.rotate(random() * 0.42 - 0.36);
    fill(c, new Path2D('M 8 0 Q 3 -5 -5 0 L -9 -3 L -9 3 L -5 0 Q 1 4 8 0Z'), '#04182788');
    c.restore();
  }
  c.restore();
}

function grain(c: Brush, random: Random) {
  // A small repeatable texture keeps the light shafts soft at high pixel densities.
  const tile = document.createElement('canvas');
  tile.width = tile.height = 192;
  const g = tile.getContext('2d');
  if (!g) return;
  const data = g.createImageData(192, 192);
  for (let i = 0; i < data.data.length; i += 4) {
    const white = random() < 0.44;
    data.data.fill(white ? 250 : 0, i, i + 3);
    data.data[i + 3] = random() * (white ? 6 : 14);
  }
  g.putImageData(data, 0, 0);
  const pattern = c.createPattern(tile, 'repeat');
  if (!pattern) return;
  c.save();
  c.resetTransform();
  c.fillStyle = pattern;
  c.fillRect(0, 0, c.canvas.width, c.canvas.height);
  c.restore();
}

export function seabed(c: Brush, view: Seascape) {
  const { w, h, unit: u, sun, floor, surface } = view;
  const random = stream(613);
  c.fillStyle = blend(c.createLinearGradient(0, 0, 0, h), [
    '#072437',
    '#0b4150',
    '#07505c',
    '#061e2e',
    '#021520',
  ]);
  c.fillRect(0, 0, w, h);
  light(c, sun, 0, w * 0.53, '#2699986b', (h / w) * 1.2);
  sunbeams(c, random, view);
  landscape(c, random, view);
  light(c, w * 0.48, floor - 120 * u, w * 0.43, '#1bbeba2e', 0.38);
  if (w > 650) {
    shoal(c, random, w * 0.19, surface + u * 30, u * 0.86, 1);
    shoal(c, random, w * 0.81, surface + u * 6, u * 0.75, -1);
  }
  shallows(c, random, view);
  for (let i = 0; i < Math.round(w * 0.65); i++) {
    const x = random() * w,
      y = random() * floor;
    const r = 0.18 + random() ** 3 * 1.38;
    ellipse(c, x, y, r, r, random() < 0.63 ? '#bcfffc66' : '#93e4eb44');
    if (i % 8 === 0) light(c, x, y, r * 7, '#42dce344');
  }
  const shade = c.createLinearGradient(0, 0, w, 0);
  shade.addColorStop(0, '#0112217a');
  shade.addColorStop(0.24, '#02152200');
  shade.addColorStop(0.76, '#02152200');
  shade.addColorStop(1, '#0112217a');
  c.fillStyle = shade;
  c.fillRect(0, 0, w, h);
  c.fillStyle = blend(c.createLinearGradient(0, 0, 0, surface + 95 * u), [
    '#0114208a',
    '#011420d4',
    '#01142070',
    '#03192900',
  ]);
  c.fillRect(0, 0, w, h);
  c.fillStyle = blend(c.createLinearGradient(0, floor - 10 * u, 0, Math.min(h, floor + 144 * u)), [
    '#04152100',
    '#041521ce',
    '#041521',
  ]);
  c.fillRect(0, 0, w, h);
  grain(c, random);
}
