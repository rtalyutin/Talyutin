import { forms, random, skeleton } from './tree-model.js';

// Original procedural textures. All coordinates are local to the branch;
// neither screen noise nor external photographs are sampled.
const rgb = (v) => 'rgb(' + v.map(Math.round).join(',') + ')';

function bark(g, birch) {
  const rand = random(birch ? 1729 : 914);
  const size = g.canvas.width,
    im = g.createImageData(size, size);
  // Periodic ridged noise elongated along the grain. Blue is the across-
  // grain derivative used to turn the lighting on ridges, not a gloss map.
  const field = Float32Array.from({ length: 256 * 256 }, () => rand());
  function noise(x, y, n, m) {
    x *= n;
    y *= m;
    const a = Math.floor(x),
      b = Math.floor(y);
    const sample = (i, j) => field[(i & (n - 1)) + ((j & (m - 1)) << 8)];
    return (
      ((1 - x + a) * sample(a, b) + (x - a) * sample(a + 1, b)) * (1 - y + b) +
      ((1 - x + a) * sample(a, b + 1) + (x - a) * sample(a + 1, b + 1)) * (y - b)
    );
  }
  const z = new Float32Array(size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size,
        v = y / size;
      const p = u + 0.044 * noise(u, v, 8, 4) + 0.013 * noise(u, v, 32, 16) + 0.003 * noise(u, v, 128, 32);
      const q = v + 0.013 * noise(u, v, 8, 16);
      const ridge = Math.abs(noise(p, q, 32, 8) - 0.48);
      const plate = noise(p, q, 64, 16);
      const flake = 0.5 + 0.5 * Math.tanh((plate - 0.43) * 11);
      const fine = noise(p, q, 128, 32);
      const pore = noise(u, q, 16, 128);
      z[x] = birch
        ? 0.81 +
          0.16 * pore -
          0.52 * Math.max(0, 1 - ridge * 5) * Math.pow(fine, 2) -
          0.51 * Math.max(0, pore - 0.74) * 3.6
        : 0.22 +
          0.185 * noise(p, q, 8, 4) +
          0.315 * Math.min(1, ridge * 7) +
          0.167 * flake +
          0.18 * fine +
          0.129 * (rand() - 0.5);
    }
    for (let x = 0; x < size; x++) {
      const k = 4 * (x + y * size);
      im.data[k] = z[x] * 255;
      im.data[k + 1] = noise(x / size, y / size, 16, 32) * 255;
      im.data[k + 2] = 128 + 260 * (z[(x + 1) % size] - z[(x + size - 1) % size]);
      im.data[k + 3] = 255;
    }
  }
  g.putImageData(im, 0, 0);
}

// A spray is a coloured cutout, with midribs, branching twigs and overlapping
// blades. The low mip levels carry silhouette coverage, not translucent layers.
function foliage(g, kind) {
  const rand = random(751 * kind + 331);
  const needle = kind === 5,
    lance = kind === 4;
  const tau = Math.PI * 2;
  const line = (x, y, u, v, w, c) => {
    g.lineWidth = w;
    g.strokeStyle = c;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(u, v);
    g.stroke();
  };
  const stem = 'rgb(87,76,48)';
  function leaf(x, y, a, d, light) {
    const dx = d * Math.cos(a),
      dy = d * Math.sin(a);
    const width = needle ? 0.081 : lance ? 0.125 : 0.24 + rand() * 0.16;
    const u = dx * width,
      v = dy * width;
    const tone = light * (0.59 + rand() * 0.64);
    g.fillStyle = rgb([tone * (0.86 + rand() * 0.259), tone, tone * (0.73 + rand() * 0.53)]);
    g.beginPath();
    g.moveTo(x, y);
    g.quadraticCurveTo(x + dx * 0.17 - v * 1.69, y + dy * 0.17 + u * 1.69, x + dx, y + dy);
    g.quadraticCurveTo(x + dx * 0.4 + v * 1.39, y + dy * 0.4 - u * 1.39, x, y);
    g.fill();
    if (!needle && d > 9) {
      line(x, y, x + dx * 0.78, y + dy * 0.78, 0.61, 'rgba(248,251,147,.44)');
      g.fillStyle = 'rgba(18,30,19,.21)';
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + dx, y + dy);
      g.quadraticCurveTo(x + dx * 0.4 + v * 1.39, y + dy * 0.4 - u * 1.39, x, y);
      g.fill();
    }
  }
  for (let i = 0; i < 16; i++) {
    const f = i / 16;
    const x = 128 + Math.sin(f * 6) * 5,
      y = f * 226;
    const u = 128 + Math.sin(((i + 1) / 16) * 6) * 5,
      v = ((i + 1) / 16) * 226;
    line(x, y, u, v, 3.3 - 2.8 * f, stem);
    const sign = i % 2 === 0 ? 1 : -1;
    const spread =
      sign *
      (needle ? 0.87 : 1) *
      Math.min(103, (i === 15 ? 13 : 59 + 45 * rand()) * Math.sin(0.4 + f * 2.37));
    const lift = Math.min(220 - y, needle ? 49 : 32 + 35 * rand());
    const n = needle ? 17 : 10;
    for (let j = 0; j < n; j++) {
      const t = j / n;
      const a = x + spread * t,
        b = y + lift * t * t * 0.34 + lift * 0.66 * t;
      const c = x + spread * (t + 1 / n),
        d = y + lift * (t + 1 / n) * (0.66 + 0.34 * (t + 1 / n));
      line(a, b, c, d, 1.6 - t, stem);
      const flank = j % 2 === 0 ? 1 : -1;
      const angle = Math.atan2(d - b, c - a) + flank * (0.39 + 0.74 * rand());
      const length = needle ? 16 + 10 * rand() : 9 + 11 * rand();
      const ex = c + Math.cos(angle) * length * 0.7,
        ey = d + Math.sin(angle) * length * 0.7;
      if (!needle) line(c, d, ex, ey, 0.93, stem);
      const light = 165 + rand() * 38 + 15 * t;
      for (let k = 0; k < (needle ? 3 : 6); k++) {
        const w = k * 0.16;
        const s = k % 2 === 0 ? 1 : -1;
        leaf(
          c + (ex - c) * w,
          d + (ey - d) * w,
          angle + s * rand() * (needle ? 0.55 : 1.26),
          length * (0.57 + 0.46 * rand()),
          light
        );
      }
    }
  }
  for (let i = 0; i < 21; i++) leaf(125 + rand() * 10, 220 + rand() * 8, tau * rand(), 9 + rand() * 9, 201);
}

function distant(g, tree) {
  const rand = random(193885);
  function tuft(x, y, r, k) {
    for (let i = 0; i < 48; i++) {
      const a = rand() * 6.283,
        d = rand() ** 0.64 * r;
      const value = k * (0.61 + rand() * 0.643) - Math.sin(a) * d * 0.86;
      g.fillStyle = rgb([value * 0.99, value, value * 0.98]);
      g.beginPath();
      g.ellipse(
        x + Math.cos(a) * d,
        y + Math.sin(a) * d,
        r * (0.09 + rand() * 0.21),
        r * (0.102 + rand() * 0.206),
        a,
        0,
        6.2832
      );
      g.fill();
    }
  }
  if (!tree) {
    for (let j = 0; j < 46; j++) {
      const a = j * 2.39996,
        d = 82 * Math.sqrt(j / 46) * (0.8 + 0.24 * rand());
      tuft(128 + Math.cos(a) * d, 128 + Math.sin(a) * d, 21 + rand() * 12, 169 + rand() * 38);
    }
    return;
  }
  const { branch, shoots, r, h } = tree;
  const x = (p) => 128 + (p[0] * 96) / r,
    y = (p) => (p[2] / h + 0.03) * 220;
  g.strokeStyle = 'rgb(129,88,81)';
  for (const { points, radii, order } of branch) {
    if (order === 1 || order > 2) continue;
    g.beginPath();
    for (const p of points) g.lineTo(x(p), y(p));
    g.lineWidth = Math.max(1.6, (radii[0] * 99) / r);
    g.stroke();
  }
  for (const { p, sprays } of shoots) {
    const reach = sprays[0].forward;
    const size = (Math.hypot(...reach) * 92) / r;
    tuft(
      x(p) + (reach[0] * 38) / r,
      y(p) + (reach[2] * 90) / h,
      size * 0.73,
      139 + (58 * p[2]) / h + rand() * 26
    );
  }
}

export function treeAtlas(gl, compact) {
  const size = compact ? 128 : 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  const texture = gl.createTexture(),
    target = gl.TEXTURE_2D_ARRAY;
  gl.bindTexture(target, texture);
  const keys = Object.keys(forms);
  gl.texStorage3D(target, 1 + Math.log2(size), gl.RGBA8, size, size, keys.length + 7);
  for (let i = 0; i < keys.length + 7; i++) {
    g.setTransform(size / 256, 0, 0, size / 256, 0, 0);
    g.clearRect(0, 0, 256, 256);
    if (i < 2) bark(g, i === 1);
    else if (i < 6) foliage(g, i);
    else distant(g, i === 6 ? null : skeleton(keys[i - 7], 0));
    // Premultiply before filtering. No dark fringe through the negative space.
    const data = g.getImageData(0, 0, size, size).data;
    for (let j = 0; j < data.length; j += 4) {
      const a = data[j + 3] / 255;
      data[j] *= a;
      data[j + 1] *= a;
      data[j + 2] *= a;
    }
    gl.texSubImage3D(target, 0, 0, 0, i, size, size, 1, gl.RGBA, gl.UNSIGNED_BYTE, data);
  }
  gl.generateMipmap(target);
  gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.bindTexture(target, null);
  return texture;
}
