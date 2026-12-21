export type Brush = CanvasRenderingContext2D;
export type Pigment = string | CanvasGradient;
export const TAU = Math.PI * 2;

export function ellipse(c: Brush, x: number, y: number, rx: number, ry: number, fill: Pigment, angle = 0) {
  c.fillStyle = fill;
  c.beginPath();
  c.ellipse(x, y, rx, ry, angle, 0, TAU);
  c.fill();
}

export function line(c: Brush, path: Path2D, color: Pigment, width: number) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke(path);
}

export function fill(c: Brush, path: Path2D, color: Pigment) {
  c.fillStyle = color;
  c.fill(path);
}

export function blend(gradient: CanvasGradient, colors: string[]) {
  for (let i = 0; i < colors.length; i++) gradient.addColorStop(i / (colors.length - 1), colors[i]);
  return gradient;
}

export function light(c: Brush, x: number, y: number, r: number, color: string, stretch = 1) {
  c.save();
  c.translate(x, y);
  c.scale(1, stretch);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  c.fillStyle = g;
  c.fillRect(-r, -r, r * 2, r * 2);
  c.restore();
}

export function layer(w: number, h: number, ratio: number) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  const c = canvas.getContext('2d');
  if (!c) throw new Error('Canvas 2D недоступен');
  c.scale(ratio, ratio);
  c.lineCap = c.lineJoin = 'round';
  return c;
}
