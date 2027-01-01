// Rounded fieldstone, based on the distance to the two nearest jittered
// centres. All four channels wrap, including the derivatives at tile seams.
// One 2.56 m tile per renderer, shared between dates. No asset download.
export function cobbles(size: number) {
  const n = size * size;
  const pixels = new Uint8ClampedArray(n * 4);
  const height = new Float32Array(n);
  let seed = 7721;
  const noise = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const cols = 14,
    rows = 16;
  const cells = Array.from({ length: cols * rows }, () => [
    0.14 + 0.72 * noise(),
    0.14 + 0.72 * noise(),
    noise(),
  ]);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const u = ((x + 0.5) / size) * cols,
        v = ((y + 0.5) / size) * rows;
      const cx = Math.floor(u),
        cy = Math.floor(v);
      let first = Infinity,
        second = Infinity,
        stone = 0;
      for (let j = cy - 1; j <= cy + 1; j++)
        for (let i = cx - 1; i <= cx + 1; i++) {
          const [a, b, tone] = cells[((i + cols) % cols) + ((j + rows) % rows) * cols];
          const d = (u - i - a) ** 2 + (v - j - b) ** 2;
          if (d < first) {
            second = first;
            first = d;
            stone = tone;
          } else if (d < second) second = d;
        }
      // Compacted joints and rounded shoulders. Heights are in metres.
      const d = Math.sqrt(first);
      const rim = Math.sqrt(second) - d;
      // Round the tips of long Voronoi cells and leave small wedges of soil.
      const radius = 0.49 + 0.19 * stone;
      const edge = Math.min(1, Math.max(0, Math.min(rim * 0.61 - 0.012, radius - d) * 5.15));
      const crown = edge * (2 - edge);
      const grit = noise() - 0.5;
      const k = y * size + x;
      height[k] = 0.0017 * grit + (0.012 + 0.012 * stone) * crown * (1 - 0.77 * first);
      pixels[k * 4] = 128 * (0.69 + crown * (0.205 + 0.405 * stone - 0.113 * first) + 0.18 * grit);
      pixels[k * 4 + 3] = 255 * (0.96 - crown * (0.12 + 0.21 * stone) + 0.054 * grit);
    }
  const slope = (127 * size) / (2 * 2.56);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const k = y * size + x;
      pixels[k * 4 + 1] =
        128 + (height[y * size + ((x + 1) % size)] - height[y * size + ((x + size - 1) % size)]) * slope;
      pixels[k * 4 + 2] =
        128 + (height[((y + 1) % size) * size + x] - height[((y + size - 1) % size) * size + x]) * slope;
    }
  return new Uint8Array(pixels.buffer);
}
