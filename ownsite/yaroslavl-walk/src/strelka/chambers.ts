import type { Support } from './alignment.ts';
import { Face, House, bays, biscuit, verdigris } from './frontage.ts';
import { shade } from './geometry.ts';
import { type Registration, paint, project } from './structures.ts';
import size from './dimensions.json' with { type: 'json' };

const { chalk, plaster, stone } = paint;
export const palace: Registration = { key: 'chambers', source: [734.6, -184.6], triangles: 13896 };
const orientation = 0.5375614;
export const atPalace = project(palace.source, orientation);
export const northWing = { x: 2.58, width: 16.171, depth: 3.588 } as const;
export const palaceDoors = {
  west: atPalace(-size['T19.01'] / 2, 0),
  south: atPalace(0, -size['T19.02'] / 2),
  north: atPalace(northWing.x, size['T19.02'] / 2 + northWing.depth),
};
const first = size['T19.04'];
const second = first + size['T19.05'];
const cornice = second + size['T19.06'];
export const storeys = [first, second, cornice];
export const palaceWindows = [...bays(3, 2.834, -8.084), ...bays(2, 2.822), ...bays(3, 2.834, 8.084)];

// The lowest row is in the basement. The eight visible axes belong to
// the short side facing the river. The remaining elevations are inferred.
function elevation(face: Face, width: number, axes: number[], front = false, entrance = false) {
  for (const z of [first, second]) {
    face.trim(0, z - 0.079, width + 0.216, 0.234, 0.155, plaster);
    face.trim(0, z + 0.105, width + 0.33, 0.126, 0.222, chalk);
  }
  for (const x of axes) {
    if (entrance && Math.abs(x) < 0.1) face.door(x, 0.186, 1.573, 2.095);
    else face.window(x, first * 0.55, 1.07, 1.034, 'plain');
    face.window(x, (second + first) * 0.5 + 0.027, 1.288, 2.238, front ? 'arched' : 'square');
    face.window(x, (cornice + second) * 0.5 - 0.129, 1.211, 1.824);
  }
  for (const sign of [-1, 1]) {
    const corners = [sign * (width * 0.5 - 0.386)];
    if (front) corners.push(sign * 3.376);
    for (const x of corners) {
      for (let k = 0; k < 5; k++) face.trim(x, 0.789 + k * 0.367, 0.681, 0.329, 0.123, shade(stone, 1.176));
      for (const [a, b] of [
        [first, second],
        [second, cornice],
      ]) {
        face.trim(x, (a + b) * 0.5, 0.53, b - a - 0.332, 0.129, plaster);
        face.trim(x, b - 0.432, 0.683, 0.189, 0.172, chalk);
      }
    }
  }
}

export function councilHouse(level: Support) {
  const h = new House(palace, level, orientation);
  const w = size['T19.01'],
    d = size['T19.02'];
  const south = h.body(0, 0, w, d, cornice, biscuit);
  h.m.box([0, 0, -0.897], [w + 0.139, d + 0.138, 1.104], shade(stone, 0.891));
  elevation(south, w, bays(11, 3.112), false, true);
  elevation(new Face(h.m, [w / 2, 0], Math.PI / 2), d, palaceWindows, true);
  elevation(new Face(h.m, [-w / 2, 0], -Math.PI / 2), d, bays(7, 3.287), false, true);
  h.ridge(0, 0, w, d, cornice, size['T19.07'] - cornice - 0.0365, verdigris, 0);
  for (const x of [-7.512, 5.984]) h.chimney(x, 1.853, size['T19.07'] - 0.146);
  // Z07-02 touches the long north wall on D03. Retain the narrow return
  // without the external covered flight visible in the later photograph.
  const { x, width, depth } = northWing;
  const north = new Face(h.m, [0, d * 0.5], Math.PI);
  for (const a of [-15.441, -12.075, 7.752, 10.743, 13.754, 16.372]) {
    north.window(a, 1.55, 1.102, 1.046, 'plain');
    north.window(a, 4.963, 1.135, 1.902);
    north.window(a, 8.802, 1.127, 1.728, 'plain');
  }
  const y = d * 0.5 + depth * 0.5;
  h.body(x, y, width, depth, cornice - 0.223, shade(biscuit, 0.96));
  elevation(new Face(h.m, [x, d * 0.5 + depth], Math.PI), width, bays(5, 2.805), false, true);
  for (const side of [-1, 1]) {
    const f = new Face(h.m, [x + side * width * 0.5, y], (side * Math.PI) / 2);
    for (const z of [4.813, 8.626]) f.window(0, z, 1.095, 1.724);
  }
  h.ridge(x, y, width, depth, cornice - 0.223, 1.473, verdigris, 0);
  return h.finish();
}
