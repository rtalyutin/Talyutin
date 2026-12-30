import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { geometry, binary } from '../yaroslavl-walk/src/strelka/yar.ts';
import { gardenLayout } from '../yaroslavl-city/uprava-garden.js';
import { wallHistory } from '../yaroslavl-city/wall-history.js';
import { alignBank, fitWall, wallLibrary } from '../yaroslavl-city/wall-layout.js';
import { approaches, passageModels } from '../yaroslavl-city/wall-passages.js';

const asset = (key) => gunzipSync(readFileSync(new URL(`../public/yaroslavl/${key}.bin`, import.meta.url)));
const edition = JSON.parse(readFileSync(new URL('../yaroslavl-city/edition.json', import.meta.url)));
const profiles = JSON.parse(asset('profiles'));
const layout = asset('city3d-layout');
const fields = new Float32Array(layout.buffer, layout.byteOffset + 4 + layout.readUInt32LE(0));
const forms = JSON.parse(asset('city3d-forms')).base;
const history = wallHistory(profiles, edition);

// Check the exported meshes independently of the browser's spatial index.
// Sample a 34 cm walking radius every 10 cm with an extra half-step margin.
function sample(path) {
  const result = [];
  for (let i = 1; i < path.length; i++) {
    const [x, y] = path[i - 1],
      [u, v] = path[i];
    const n = Math.ceil(Math.hypot(u - x, v - y) * 10);
    assert.ok(n > 0);
    for (let k = 0; k <= n; k++) result.push([x + ((u - x) * k) / n, y + ((v - y) * k) / n]);
  }
  return result;
}

function checkPassage(key, path, [x, y, yaw, sx = 1, sy = 1, sz = 1], triangles) {
  const c = Math.cos(yaw),
    s = Math.sin(yaw);
  const local = path.map(([u, v]) => [(u - x) * c + (v - y) * s, (v - y) * c - (u - x) * s]);
  // The simplified Semyon bridge includes a 45 cm bevel on the deck itself.
  const floor = key === 'semyon-bridge' ? 0.46 : 0.21;
  for (const t of triangles) {
    if (Math.min(t[2], t[5], t[8]) * sz > 2.1 || Math.max(t[2], t[5], t[8]) * sz < floor) continue;
    for (let i = 0; i < 9; i += 3) {
      const a = t[i] * sx,
        b = t[i + 1] * sy,
        dx = t[(i + 3) % 9] * sx - a,
        dy = t[(i + 4) % 9] * sy - b;
      const square = dx * dx + dy * dy;
      for (const [u, v] of local) {
        const f = Math.max(0, Math.min(1, ((u - a) * dx + (v - b) * dy) / (square || 1)));
        if ((u - a - f * dx) ** 2 + (v - b - f * dy) ** 2 < 0.39 ** 2)
          assert.fail(`${key} blocks local point ${u}, ${v}`);
      }
    }
  }
}

function site(key, year) {
  const id = edition.sites[key].row;
  const [, start, end] = profiles.objects[id];
  assert.ok(year >= start && year < end);
  const get = (column) => fields[column * edition.city.count + id - 1];
  const positions = new Float32Array((id + 1) * 16);
  const offset = id * 16;
  positions.set([get(0), get(1), 0, get(2), get(3), get(4), get(5)], offset);
  positions[offset + 11] = start;
  positions[offset + 15] = end;
  const ground = { level: () => 0 };
  alignBank(positions, (i) => profiles.objects[i], year, { ...ground, bankBase: ground });
  const { origin, size, parts } = geometry(binary(forms[key]));
  const triangles = [];
  for (const { points } of parts) {
    for (let i = 0; i < points.length; i += 9)
      triangles.push(
        Array.from(points.subarray(i, i + 9), (v, j) => origin[j % 3] + (size[j % 3] * v) / 65535)
      );
  }
  return {
    pose: [positions[offset], positions[offset + 1], positions[offset + 3], get(3), get(4), get(5)],
    triangles,
  };
}

function routes(name, year) {
  return approaches
    .filter(([start, end, key]) => key === name && year >= start && year < end)
    .map((row) => sample(row[4]));
}

for (const [name, year, ...keys] of [
  ['vlas-entry', 1536, 'vlas-timber'],
  ['vlas-entry', 1659, 'vlas-1659', 'vlas-turn'],
  ['vlas-entry', 1711, 'vlas-1711', 'vlas-turn'],
  ['vlas-entry', 1790, 'vlas-1790', 'vlas-bridge'],
  ['vlas-entry', 1823, 'vlas-1823'],
  ['uglich-entry', 1635, 'uglich-gate', 'uglich-bridge'],
  ['semyon-entry', 1659, 'semyon-1659', 'semyon-bridge'],
  ['semyon-entry', 1711, 'semyon-1711'],
  ['frol-entry', 1536, 'frol-wood'],
  ['frol-entry', 1715, 'frol-later'],
  ['frol-entry', 1817, 'frol-stone'],
]) {
  test(`${name} in ${year} crosses the active openings and avoids the parapets`, () => {
    const active = routes(name, year);
    assert.equal(active.length, 1);
    for (const key of keys) {
      const { pose, triangles } = site(key, year);
      assert.ok(
        active[0].some(([x, y]) => Math.hypot(x - pose[0], y - pose[1]) < 0.5),
        key
      );
      checkPassage(key, active[0], pose, triangles);
    }
  });
}

test('Holy Gate approaches stop outside both grilles, and the Frol route respects the fire gap', () => {
  const ends = routes('holy-entry', 1735);
  assert.equal(ends.length, 2);
  const { pose, triangles } = site('holy-gate', 1735);
  for (const path of ends) checkPassage('holy-gate', path, pose, triangles);
  assert.deepEqual(ends.map((path) => Math.sign(path[0][1] - pose[1])).sort(), [-1, 1]);
  assert.equal(routes('frol-entry', 1711).length, 0);
  assert.equal(routes('frol-entry', 1830).length, 0);
});

test('no active wall or tower seals an approach, including at the cape bend', () => {
  const library = wallLibrary();
  for (const [start, end, key, , path] of approaches) {
    const points = sample(path);
    for (const record of history.records.values()) {
      for (const phase of record.phases) {
        if (phase.start >= end || phase.end <= start) continue;
        const [x, y, , yaw, sx, sy, sz] = fitWall(record, phase, () => 0);
        const group = library.get(phase.kind).form;
        const radius = group.radius * Math.max(sx, sy) + 0.4;
        const near = points.filter(([u, v]) => (x - u) ** 2 + (y - v) ** 2 <= radius ** 2);
        if (!near.length) continue;
        const triangles = [];
        for (let i = 0; i < group.data.length; i += 12)
          triangles.push([...group.data.subarray(i, i + 12)].filter((_, j) => j % 4 !== 3));
        checkPassage(`${key} #${record.id}`, near, [x, y, yaw, sx, sy, sz], triangles);
      }
    }
  }
});

test('the canopy at the exit from the Vlas gate clears a walker in every dated version', () => {
  const models = Object.keys(edition.sites).filter((key) => key === 'sign' || key.startsWith('sign-'));
  assert.equal(models.length, 6);
  for (const key of models) {
    const year = profiles.objects[edition.sites[key].row][1];
    const { pose, triangles } = site(key, year);
    const path = sample([
      [-300.3, 40],
      [-286.15, 44.98],
    ]);
    assert.ok(passageModels.has(key), key);
    checkPassage(key, path, pose, triangles);
  }
});

test('the Semion gate joins the new street until dismantling', () => {
  const exit = routes('semyon-entry', 1778)[0].at(-1);
  const joinsStreet = (year) =>
    gardenLayout(year).ways.some(([, , [[x, y]]]) => x === exit[0] && y === exit[1]);
  assert.equal(joinsStreet(1775), false);
  assert.equal(joinsStreet(1778), true);
  assert.equal(joinsStreet(1820), true);
  assert.equal(joinsStreet(1821), false);
});
