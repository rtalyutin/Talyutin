// Orthographic projection, in drawing units. The same corner of each glyph occupies
// the same slot. Repeated corners let strokes fold away without opening the outline.
// prettier-ignore
const tee = [
  -100,-100, -32,-100, -32,-100, 32,-100, 32,-100, 100,-100,
   100, -38,  32, -38,  32, 100,-32, 100,-32, -38,-100, -38,
];
// prettier-ignore
const outlines = [
  tee,
  [-37,-100, -37,-100, -37,-100, 37,-100, 37,-100, 37,-100,
   100, 100,  38, 100,  28,  64,-28,  64,-38, 100,-100,100], // А
  [-48,-100, -48,-100, -48,-100, 90,-100, 90,-100, 90,-100,
    90, 100,  29, 100,  29, -44, -3, -44,-37, 100,-100,100], // Л
  [-100,-100, -54,-100, -54,-26,-28,-26,-28,-100, 100,-100,
    100, 100, -28, 100, -28, 26,-54, 26,-54, 100,-100, 100], // Ю
  tee,
  [-100,-100, -40,-100, -40, 6, 40,-100, 40,-100, 100,-100,
    100, 100,  40, 100,  40,-6,-40, 100,-40, 100,-100, 100], // И
  [-100,-100, -40,-100, -40,-29, 40,-29, 40,-100, 100,-100,
    100, 100,  40, 100,  40, 29,-40, 29,-40, 100,-100, 100], // Н
];
// The counters run in the opposite direction. Their joint lies inside the top bar
// shared by Т and Л so that neither hole breaks the outline during interpolation.
const counters = {
  1: [0, -43, -17, 19, 17, 19, 0, -43],
  3: [18, -49, 18, 49, 54, 49, 54, -49],
};
const closed = [56, -68, 56, -68, 56, -68, 56, -68];

const layers = 56;
const vermilionLayers = 24;
const depth = 155;
const { sin, cos, min, max } = Math;

/**
 * Project a stack from back to front. x/y range from -1 to 1, letter from 0 to 6
 * (fractional while folding), entrance decays from 1 to 0 with a small overshoot.
 * The bounds keep the sculpture centred even during changes of silhouette.
 */
export function projectRelief({ x = 0, y = 0, letter = 0, entrance = 0 } = {}) {
  const pitch = -0.65 + y * 0.21 + entrance * 0.9 + 0.32 * sin(letter * 0.76);
  const yaw = -0.6 + x * 0.26 - entrance * 0.38 - 0.27 * sin(letter * 0.98);
  const roll = 0.05 - 0.11 * x + 0.12 * sin(letter);
  const sx = sin(pitch),
    cx = cos(pitch),
    sy = sin(yaw),
    cy = cos(yaw);
  const c = cos(roll),
    s = sin(roll);
  const dx = c * sy + s * sx * cy,
    dy = s * sy - c * sx * cy;
  const twist = -1.7 + x * 0.63 - y * 0.31 + entrance * 2.7 + 0.35 * sin(letter * 1.35);
  const offset = 0.15 + 0.07 * sin(letter * 2);
  const delay = 0.21 * sin(letter * Math.PI) ** 2;
  const sheets = [];
  let left = Infinity,
    top = Infinity,
    right = -Infinity,
    bottom = -Infinity;

  for (let n = 0; n < layers; n++) {
    const t = n / (layers - 1);
    const angle = offset + twist * (1 - t) + 0.3 * entrance * sin(t * 2 * Math.PI);
    const a = cos(angle),
      b = sin(angle);
    const z = depth * (t - 0.5) * (1 + 0.23 * entrance);
    const phase = max(0, min(outlines.length - 1, letter + delay * (0.5 - t)));
    const i = Math.floor(phase),
      j = Math.ceil(phase);
    const part = phase - i;
    const blend = part * part * (3 - 2 * part);

    function contour(from, to) {
      const points = [];
      for (let k = 0; k < from.length; k += 2) {
        const u = from[k] + (to[k] - from[k]) * blend;
        const v = from[k + 1] + (to[k + 1] - from[k + 1]) * blend;
        const axis = a * u - b * v;
        const px = cy * axis,
          py = cx * (a * v + b * u) + sx * sy * axis;
        const screenX = c * px - s * py + z * dx,
          screenY = s * px + c * py + z * dy;
        left = min(left, screenX);
        right = max(right, screenX);
        top = min(top, screenY);
        bottom = max(bottom, screenY);
        points.push(screenX, screenY);
      }
      return points;
    }
    const loops = [contour(outlines[i], outlines[j])];
    if (counters[i] || counters[j]) {
      loops.push(contour(counters[i] ?? closed, counters[j] ?? closed));
    }
    sheets.push(loops);
  }
  const thickness = (depth / layers) * 0.48;
  return {
    sheets,
    dx: dx * thickness,
    dy: dy * thickness,
    centerX: (left + right) * 0.5,
    centerY: (top + bottom) * 0.5,
    span: max(right - left, bottom - top),
  };
}

// Shade the short extruded edges by their normal. Keep both ramps outside the frame loop.
const darkEdges = Array.from({ length: 16 }, (_, i) => {
  const value = 20 + 6 * i;
  return `rgb(${value},${value},${value + 2})`;
});
const redEdges = Array.from({ length: 16 }, (_, i) => `rgb(${206 + i * 4},${34 + i * 3},${10 + i})`);

function traceSheet(ctx, loops, dx, dy, edges) {
  const surface = new Path2D();
  for (const points of loops) {
    surface.moveTo(points[0], points[1]);
    for (let k = 0; k < points.length; k += 2) {
      const x1 = points[k],
        y1 = points[k + 1];
      const next = (k + 2) % points.length;
      const x2 = points[next],
        y2 = points[next + 1];
      surface.lineTo(x2, y2);
      const u = x2 - x1,
        v = y2 - y1;
      if (u * dy - v * dx <= 0) continue; // Hidden edge or collapsed stroke.
      const light = 0.5 + (0.485 * (0.85 * u - 0.52 * v)) / Math.hypot(u, v);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 - dx, y1 - dy);
      ctx.lineTo(x2 - dx, y2 - dy);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fillStyle = edges[Math.floor(light * light * 16)];
      ctx.fill();
      ctx.strokeStyle = ctx.fillStyle;
      ctx.stroke();
    }
    surface.closePath();
  }
  return surface;
}

function cover(ctx, top, mid, base) {
  const gradient = ctx.createLinearGradient(-135, -158, 96, 173);
  gradient.addColorStop(0, top);
  gradient.addColorStop(0.48, mid);
  gradient.addColorStop(1, base);
  return gradient;
}

// One seeded tile for all frames and the WebP. Re-seeding per frame causes shimmer.
let grain;
function paperGrain(ctx) {
  if (grain) return grain;
  const tile = document.createElement('canvas');
  tile.width = tile.height = 128;
  const brush = tile.getContext('2d');
  if (!brush) return null;
  const pixels = brush.createImageData(tile.width, tile.height);
  let seed = 9;
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = seed > 0 ? 255 : 0;
    pixels.data[i + 3] = Math.abs(seed) >>> 27;
  }
  brush.putImageData(pixels, 0, 0);
  grain = ctx.createPattern(tile, 'repeat');
  return grain;
}

// The sheet planes never cross and the camera stays on the front side. Draw the
// nearest face of each colour in full, then light each stack in one composite pass.
export function drawRelief(ctx, pose) {
  const { width, height } = ctx.canvas;
  const { sheets, dx, dy, centerX, centerY, span } = projectRelief(pose);
  const scale = (min(width, height) * 0.91) / span;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width / 2, height / 2);
  ctx.scale(scale, scale);
  ctx.translate(-centerX, -centerY);
  ctx.lineJoin = 'round';
  for (const [index, loops] of sheets.entries()) {
    const red = index < vermilionLayers;
    ctx.lineWidth = 0.14;
    const surface = traceSheet(ctx, loops, dx, dy, red ? redEdges : darkEdges);
    ctx.fillStyle = red ? '#ae1603' : '#0d0e0f';
    if (index === layers - 1) ctx.fillStyle = cover(ctx, '#2e2e31', '#1e1e20', '#17161a');
    if (index === vermilionLayers - 1) ctx.fillStyle = cover(ctx, '#ff421c', '#e52709', '#8e0e02');
    ctx.fill(surface, 'evenodd');
    ctx.lineWidth = 0.225;
    ctx.strokeStyle = red ? 'rgba(255,106,60,.55)' : 'rgba(220,218,206,.23)';
    ctx.stroke(surface);
    if (index === vermilionLayers - 1) {
      ctx.globalCompositeOperation = 'source-atop';
      const tint = ctx.createLinearGradient(-20, -145, 30, 125);
      tint.addColorStop(0, 'rgba(255,60,24,.76)');
      tint.addColorStop(0.44, 'rgba(255,60,15,0)');
      ctx.fillStyle = tint;
      ctx.fillRect(centerX - span / 2, centerY - span / 2, span, span);
      ctx.globalCompositeOperation = 'source-over';
    }
  }
  ctx.globalCompositeOperation = 'source-atop';
  const shade = ctx.createLinearGradient(-115, -154, 80, 150);
  shade.addColorStop(0, 'rgba(250,248,241,.15)');
  shade.addColorStop(0.43, 'rgba(250,248,241,0)');
  shade.addColorStop(0.43, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(0,0,0,.17)');
  ctx.fillStyle = shade;
  ctx.fillRect(centerX - span / 2, centerY - span / 2, span, span);
  ctx.resetTransform();
  const texture = paperGrain(ctx);
  if (texture) {
    ctx.globalAlpha = 0.78;
    ctx.fillStyle = texture;
    ctx.fillRect(0, 0, width, height);
  }
  ctx.restore();
}
