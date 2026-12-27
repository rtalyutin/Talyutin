import { sample, variations, skeleton, species, treeMesh, random } from './tree-model.js';
import { orbitMesh } from './orbit-mesh.js';

// This viewer has opaque triangles only, including on Canvas 2D. Use the same
// forks and spray origins as in the city, with folded leaflets on each shoot
// rather than displaying the untextured rectangles of the city's cutouts.
export function treePortrait(key, id) {
  const [name, , red, green, blue] = species.get(key);
  const plant = skeleton(name, Math.floor(sample(id) * variations));
  const { data, indices } = treeMesh(plant, 0);
  const bytes = new Uint8Array(data.buffer);
  const body = [],
    rand = random(id + 4127);
  const timber = plant.narrow ? [0.77, 0.74, 0.69] : [0.362, 0.299, 0.238];
  for (const i of indices) {
    if (bytes[28 * i + 24] >= 2) continue;
    const k = 7 * i;
    const z = Math.max(-0.025, data[k + 2]);
    const light = bytes[28 * i + 25] / 192;
    body.push(data[k], data[k + 1], z, timber[0] * light, timber[1] * light, timber[2] * light, 0.02);
  }
  const cone = plant.pine || plant.spruce;
  const pairs = cone ? 6 : 5;
  for (const { p, sprays } of plant.shoots) {
    for (const { forward, across, bend, gain } of sprays) {
      const point = (t, u, lift = 0) => {
        const v = p.map((x, j) => x + forward[j] * t + across[j] * u);
        v[2] = Math.max(0.05, v[2] + lift - bend * t * t);
        return v;
      };
      const vertex = (v, t) => body.push(...v, red * t, green * t, blue * t, 0.015);
      const light = gain * (0.63 + (0.49 * p[2]) / plant.h + (0.17 * Math.hypot(p[0], p[1])) / plant.r);
      // Thin, opaque central vein and simple alternating leaf clusters.
      vertex(point(0, -0.021), 0.52);
      vertex(point(0, 0.021), 0.52);
      vertex(point(1, 0), 0.81);
      for (let j = 0; j < 2 * pairs; j++) {
        const t = 0.08 + (j * 0.74) / (2 * pairs),
          side = j % 2 === 0 ? 1 : -1;
        const w = side * (cone ? 0.56 : 0.78) * (0.67 + 0.46 * rand()) * Math.sin(0.66 + 2.42 * t);
        const spread = cone ? 0.071 : plant.droop ? 0.09 : 0.123;
        const mid = t + (cone ? 0.074 : 0.116);
        const rise = (rand() - 0.53) * 0.23;
        const a = point(t, 0),
          b = point(mid - spread, w * 0.52, rise),
          c = point(mid + spread, w * 0.52, rise + 0.062);
        const d = point(mid + 0.126, w, rise + 0.025);
        const value = light * (0.68 + 0.43 * rand());
        vertex(a, value * 0.8);
        vertex(b, value);
        vertex(c, value * 0.96);
        vertex(b, value);
        vertex(c, value * 0.96);
        vertex(d, value * 1.24);
      }
    }
  }
  return orbitMesh(body, 24);
}
