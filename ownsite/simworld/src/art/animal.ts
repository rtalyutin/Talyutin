import { type Brush, blend, ellipse, fill, light, line } from './paint.ts';

const moon = {
  ink: '#106478',
  body: '#57dedb',
  trim: '#a4fff7',
  light: '#f5ffdf',
  spots: '#ffe79e',
  deep: '#1583aa',
  glow: '#26ffe1',
};
const sun = {
  ink: '#ab4453',
  body: '#ffab67',
  trim: '#ffda90',
  light: '#fff6cd',
  spots: '#fffbd0',
  deep: '#c04e55',
  glow: '#ff9938',
};
type Palette = typeof moon;

function fin(c: Brush, p: Palette, length: number, width: number, curve: number, t: number, alpha: number) {
  c.save();
  c.globalAlpha *= alpha;
  const edge = (u: number, v: number) => {
    const a = curve * u * u + Math.sin(4 * u - t) * u * 0.27;
    const feather = (Math.sin(v * Math.PI * 4) + 0.44 * Math.cos(v * Math.PI * 7)) * 0.054;
    const k = length * u * (1 + feather * u * u);
    const y = width * v * Math.sin(u * 1.94) ** 1.2 * 0.5;
    return { x: -k * Math.cos(a) - y * Math.sin(a), y: k * Math.sin(a) + y * Math.cos(a) };
  };
  const path = new Path2D();
  for (let i = 0; i <= 22; i++) {
    const pt = edge(i / 22, 1);
    path.lineTo(pt.x, pt.y);
  }
  for (let i = 0; i <= 50; i++) {
    const pt = edge(1, 1 - i / 25);
    path.lineTo(pt.x, pt.y);
  }
  for (let i = 22; i >= 0; i--) {
    const pt = edge(i / 22, -1);
    path.lineTo(pt.x, pt.y);
  }
  fill(
    c,
    path,
    blend(c.createLinearGradient(0, 0, -length, 0), [
      `${p.deep}d6`,
      `${p.body}c2`,
      `${p.trim}35`,
      `${p.trim}b8`,
    ])
  );
  line(c, path, `${p.trim}b6`, 0.95);
  for (let j = 0; j <= 12; j++) {
    const v = j / 6 - 1;
    const ray = new Path2D();
    for (let i = 0; i <= 16; i++) {
      const pt = edge(i / 16, v);
      ray.lineTo(pt.x, pt.y);
    }
    line(c, ray, j % 2 ? `${p.trim}8c` : `${p.light}60`, j % 3 ? 0.53 : 1.04);
    if (j % 2 === 0) {
      const point = edge(0.88 - 0.081 * Math.cos(v * 10), v);
      ellipse(c, point.x, point.y, 0.83, 1, p.light);
    }
  }
  c.restore();
}

function antenna(c: Brush, p: Palette, x: number, y: number, offset: number, t: number) {
  const endx = x + offset + Math.sin(t) * 3.1,
    endy = y - 36 + Math.cos(t) * 3;
  const path = new Path2D();
  path.moveTo(x, y);
  path.quadraticCurveTo(x, y - 23, endx, endy);
  line(c, path, p.body, 3.8);
  line(c, path, p.trim, 1.8);
  light(c, endx, endy, 24, `${p.glow}9e`);
  ellipse(c, endx, endy, 4.2, 5.1, p.body, offset / 38);
  ellipse(c, endx, endy - 1.6, 3.3, 3.6, p.light);
}

function eye(c: Brush, x: number, y: number, width: number, blink: number, shade: string) {
  c.save();
  c.translate(x, y);
  c.scale(width, 1);
  c.rotate(-0.07);
  ellipse(c, 0, 1.8, 7.8, 9 * blink, `${shade}68`);
  ellipse(c, 0, 0.4, 7.9, 8.85 * blink, '#fffde8cb');
  ellipse(c, 0.64, -0.25, 7.23, 8.35 * blink, '#061524');
  if (blink > 0.5) {
    ellipse(c, -1.7, -3.3, 2.24, 2.21, 'white');
    ellipse(c, 4.1, 1.3, 1.04, 0.96, '#eaffff');
    ellipse(c, 0.6, 5.42, 3.26, 1.18, '#35809bac', -0.26);
  }
  c.restore();
}

function tail(c: Brush, p: Palette, t: number) {
  for (let j = 0; j < 7; j++) {
    const path = new Path2D();
    const l = 65 + Math.cos(j * 2.7) * 31 + j * 4;
    for (let i = 0; i <= 30; i++) {
      const k = i / 30;
      const y = (j - 3) * k * 9 + (9 + j) * k * Math.sin(5.6 * k - t + j * 0.54);
      path.lineTo(-l * k, y);
      if (i === 30 && j % 2) {
        light(c, -l * k, y, 8, `${p.trim}71`);
        ellipse(c, -l * k, y, 1.85, 1.21, `${p.light}c0`);
      }
    }
    line(c, path, `${p.trim}9c`, j % 2 ? 0.84 : 0.54);
  }
  for (const side of [-1, 1]) {
    c.save();
    c.rotate(side * 0.26);
    fin(c, p, 72, 29, -side * 0.1, t, 0.78);
    c.restore();
  }
}

function body(c: Brush, p: Palette, t: number, expression: number) {
  const coat = new Path2D(
    'M -72 -1 C -50 -9 -41 -35 -10 -40 C 19 -46 46 -30 51 -6 C 56 19 39 36 11 37 C -29 39 -45 15 -72 7 Q -83 3 -72 -1Z'
  );
  const skin = c.createRadialGradient(23, -22, 4, 3, 7, 67);
  skin.addColorStop(0, p.light);
  skin.addColorStop(0.38, p.trim);
  skin.addColorStop(0.63, p.body);
  skin.addColorStop(0.87, p.deep);
  skin.addColorStop(1, p.ink);
  fill(c, coat, skin);
  c.save();
  c.clip(coat);
  const belly = new Path2D('M -61 11 C -9 36 -7 0 29 1 Q 49 1 57 -13 L 60 41 L -61 41Z');
  fill(c, belly, blend(c.createLinearGradient(0, 1, -1, 42), [`${p.light}69`, `${p.light}ee`, p.trim]));
  ellipse(c, 16, -32, 19, 4, '#ffffff54', 0.25);
  ellipse(c, -8, -32, 2.9, 1.6, '#ffffffa6', -0.25);
  for (let j = 0; j < 22; j++) {
    const x = -55 + ((j * 21.31) % 54),
      y = Math.sin(j * 73.9) * 14 + Math.cos(x * 0.054) * -12;
    const r = 1 + (j % 4) * 0.37;
    ellipse(c, x, y, r, r * 0.75, j % 3 ? `${p.light}b4` : p.spots);
  }
  c.restore();
  line(c, coat, `${p.light}bd`, 1.3);
  const blink = Math.min(1, 0.08 + Math.abs(Math.sin(t * 0.76)) * 20);
  eye(c, 11, -0.8, 1, blink, p.ink);
  eye(c, 44, -4, 0.71, blink, p.ink);
  light(c, 6, 12, 10, '#ff8065a6', 0.52);
  light(c, 46, 7, 7, '#ff846b9c', 0.52);
  for (let i = 0; i < 3; i++) ellipse(c, -1 + 4 * i, 9 + Math.sin(i) * 2, 0.9, 1, p.light);
  const lips = new Path2D();
  lips.moveTo(25, 7);
  lips.quadraticCurveTo(31, 12 + expression * 4, 36, 5.3);
  if (expression > 0.15) {
    lips.quadraticCurveTo(31, 9, 25, 7);
    fill(c, lips, '#382337cc');
  }
  line(c, lips, '#073440', 1.5);
}

export interface Swimmer {
  x: number;
  y: number;
  scale: number;
  direction: number;
  angle: number;
  time: number;
  amber: boolean;
  singing: number;
}

export function swim(c: Brush, s: Swimmer) {
  const p = s.amber ? sun : moon;
  const t = s.time * 2.1;
  c.save();
  c.translate(s.x, s.y);
  c.scale(s.direction * s.scale, s.scale);
  c.rotate(s.angle);
  light(c, 0, 0, 142, `${p.glow}4a`, 0.86);
  light(c, 0, 2, 84, `${p.glow}5a`);
  c.save();
  c.translate(-59, 4);
  c.rotate(0.05 + 0.18 * Math.sin(t));
  tail(c, p, t);
  c.restore();
  c.save();
  c.translate(-20, 18);
  c.rotate(-0.81 + Math.sin(t + 0.62) * 0.21);
  fin(c, p, 51, 21, 0.11, t, 0.72);
  c.restore();
  antenna(c, p, 22, -31, 10, t + 0.23);
  c.save();
  c.translate(-18, -16);
  c.rotate(0.74 + Math.sin(t) * 0.12);
  fin(c, p, 51, 26, -0.12, t + 1, 0.89);
  c.restore();
  body(c, p, t, s.singing);
  antenna(c, p, -10, -35, -16, t);
  c.save();
  c.translate(-15, 8);
  c.rotate(-0.34 + 0.3 * Math.sin(t + 0.3));
  fin(c, p, 54, 30, 0.19, t + 1, 0.95);
  c.restore();
  for (let j = 0; j < 3; j++) ellipse(c, -17 - j * 6, 5 + Math.sin(t) * 2 + j * 1.84, 1.69, 1.29, p.spots);
  c.restore();
}
