import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const { city } = JSON.parse(readFileSync(new URL('../yaroslavl-city/edition.json', import.meta.url)));
// Crop the surveyed Y3D1 grids to the old town, retaining the original cell alignment.
const meta = { grid: [400, 440], cell: city.cell, origin: [-420, -560] };

function eraGrid(era, base) {
  const file = new URL(`../public/yaroslavl/city3d-land-${era}.bin`, import.meta.url);
  const bytes = gunzipSync(readFileSync(file));
  const delta = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.byteLength / 2);
  const [width, height] = meta.grid;
  const [x0, y0] = meta.origin.map((o, axis) => (o - city.origin[axis]) / city.cell);
  const values = new Float32Array(width * height);
  for (let j = 0; j < height; j++) {
    let z = 0;
    for (let i = 0; i < width + x0; i++) {
      z += delta[(j + y0) * city.grid[0] + i];
      const index = j * width + i - x0;
      if (i >= x0) values[index] = (base?.values[index] ?? 0) + z / 100;
    }
  }
  return { values, era };
}

const base = eraGrid(2010);
const natural = eraGrid(1010, base);
const earthworks = eraGrid(1536, base);
const quays = eraGrid(1785, base);

function height(values, x, y) {
  const u = (x - meta.origin[0]) / meta.cell;
  const v = (y - meta.origin[1]) / meta.cell;
  const [width] = meta.grid;
  const i = Math.floor(u) + width * Math.floor(v);
  const along = (n) => values[n] * (1 - (u % 1)) + values[n + 1] * (u % 1);
  return along(i) * (1 - (v % 1)) + along(i + width) * (v % 1);
}

export { meta, base, natural, earthworks, quays, height };
