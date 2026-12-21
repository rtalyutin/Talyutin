import { type Brush, blend, ellipse, fill, light, line } from './paint.ts';

const nacre = [
  ['#f3997b', '#b44f63', '#ffeed6'],
  ['#76dad8', '#387899', '#ccfff0'],
  ['#dfabff', '#6952a3', '#ffe2fd'],
  ['#ffcd68', '#c06643', '#fff4c0'],
  ['#80ebb7', '#2c958e', '#edffa7'],
  ['#ff91b5', '#ac4468', '#ffead8'],
  ['#8cb9ff', '#515cbd', '#d2f3ff'],
  ['#ffa674', '#c45b42', '#fff2b7'],
];

function valve(c: Brush, index: number, open: number) {
  const [base, dark, tip] = nacre[index];
  c.save();
  c.scale(1, 0.38 + 0.62 * open);
  c.translate(0, 6);
  const ribs = 9 + (index % 3) * 2;
  for (let i = 0; i < ribs; i++) {
    const v = (i / (ribs - 1) - 0.5) * 2;
    const theta = v * (1.04 + (index % 4) * 0.03);
    const length = 49 + Math.sin(index * 4) * 4 - v * v * 9.5;
    c.save();
    c.rotate(theta);
    const width = 69 / ribs;
    const r = new Path2D();
    r.moveTo(0, 0);
    r.bezierCurveTo(-width * 0.45, -13, -width, -length * 0.68, -width, -length + 4);
    r.bezierCurveTo(-width * 0.76, -length - 3, width * 0.64, -length - 3, width, -length + 4);
    r.quadraticCurveTo(width * 1.04, -length * 0.55, 0, 0);
    const inner = blend(c.createLinearGradient(-width, -24, width, -24), [dark, base, tip, base, dark]);
    fill(c, r, inner);
    const shadow = blend(c.createLinearGradient(0, 0, 0, -length), [
      '#24183ff5',
      `${dark}d9`,
      `${base}83`,
      `${tip}00`,
    ]);
    fill(c, r, shadow);
    line(c, r, `${tip}7e`, 0.6);
    ellipse(c, -0.2, -length + 3.1, 1.08, 1.2, tip);
    c.restore();
  }
  c.restore();
}

export function scallop(
  c: Brush,
  index: number,
  x: number,
  y: number,
  scale: number,
  open: number,
  glow: number,
  food = false
) {
  const [base, dark, tip] = nacre[index];
  c.save();
  c.translate(x, y);
  c.scale(scale, scale);
  if (open > 0) {
    c.save();
    c.globalAlpha = open * (0.8 + glow * 0.2);
    light(c, 0, -18, 84, `${base}65`, 1.24);
    light(c, 0, -8, 57, '#ffe47aa1');
    c.restore();
  }
  ellipse(c, 0, 19, 49, 7, '#001321bb');
  ellipse(c, 1, 18, 37, 2.4, '#5a827b74');
  c.globalAlpha = 0.72 + 0.28 * open;
  c.rotate(((index % 2) - 0.5) * 0.064);
  const cup = new Path2D('M -36 2 Q -31 14 -14 17 Q 1 23 14 17 Q 29 16 36 2 Q 0 -7 -36 2Z');
  fill(c, cup, blend(c.createLinearGradient(0, 0, 0, 21), [tip, dark, base, '#13253c']));
  line(c, cup, base, 1);
  for (let j = 0; j < 12; j++) {
    const t = (j / 11) * 2 - 1;
    const rib = new Path2D();
    rib.moveTo(34 * t, 3);
    rib.quadraticCurveTo(32 * t, 11, 18 * t, 17 - 1.6 * t * t);
    line(c, rib, `${dark}c3`, 1.92);
  }
  valve(c, index, open);
  if (open > 0.01) {
    ellipse(c, 0, 2, 34, open * 6, tip);
    ellipse(c, 0, 2, 31, open * 4.25, dark);
    light(c, 0, 2, 31, `${tip}cf`, 0.26 * open);
  }
  if (open < 1) {
    c.globalAlpha *= 1 - open;
    fill(c, cup, '#06152930');
    ellipse(c, 0, 3, 35, 1.37, `${tip}8b`);
    ellipse(c, 0, 3, 34, 0.5, '#23223e9c');
  }
  if (food) {
    c.globalAlpha = 1;
    light(c, 0, -10, 42, '#ffe787bf');
    light(c, 0, -10, 24, '#ffffffb0');
    ellipse(
      c,
      0,
      -10,
      9,
      9,
      blend(c.createRadialGradient(-3, -14, 1, 0, -8, 10), ['white', '#fff7b2', '#f7ac39'])
    );
    line(c, new Path2D('M 8 -23 L 15 -23 M 12 -27 L 12 -19'), '#fffee8', 1.43);
  }
  c.restore();
}
