import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import {
  sobinovaKey,
  sobinovaRow,
  sobinovaMatch,
  sobinovaMesh,
  sobinovaPortrait,
} from '../yaroslavl-city/sobinova.js';

const unpack = (f) => gunzipSync(readFileSync(new URL('../public/yaroslavl/' + f + '.bin', import.meta.url)));
const { objects, houses } = JSON.parse(unpack('profiles'));

test('Sobinova 33 targets precisely the existing two-storey OSM way and its public row', () => {
  const entry = objects[sobinovaRow];
  assert.equal(sobinovaRow, 15389);
  assert.equal(entry[0], sobinovaKey);
  assert.equal(entry[8], 'w115478389');
  assert.deepEqual(entry.slice(9), [-482.1, 113.8]);
  assert.ok(entry[1] <= 2026 && entry[2] > 2026);
  assert.equal(houses[sobinovaKey][2], 2);
  assert.equal(objects.filter((row) => row?.[0] === sobinovaKey).length, 1);
  for (const key of ['w115478399', 'w151074982', 'w115478390']) {
    const row = objects.findIndex((p) => p?.[8] === key);
    assert.ok(row > 0 && row !== sobinovaRow);
  }
  for (const q of ['улица собинова 33', 'собинова д 33', 'дудки', 'бюро 33']) assert.ok(sobinovaMatch(q));
  for (const q of ['собинова', 'собинова 33а', 'собинова 31 6', 'собинова 35', 'собинова 333'])
    assert.equal(sobinovaMatch(q), false);
});

test('survey corners, six upper openings, five lower windows and one southern doorway', () => {
  const raw = sobinovaMesh(sobinovaRow),
    words = new Uint32Array(raw.buffer);
  assert.ok(raw.length % 15 === 0 && raw.length / 15 < 6000);
  const profile = Buffer.from(JSON.parse(unpack('city3d-forms')).base[sobinovaKey], 'base64');
  const corners = new Set(),
    matches = new Set();
  const key = (x, y) => x.toFixed(3) + ' ' + y.toFixed(3);
  const coord = (i, c) =>
    profile.readFloatLE(8 + 4 * c) +
    (profile.readFloatLE(20 + 4 * c) * profile.readUInt16LE(i + 2 * c)) / 65535;
  let offset = 32;
  for (let i = 0; i < profile.readUInt32LE(4); i++) {
    const n = profile.readUInt32LE(offset);
    offset += 8;
    for (let j = 0; j < n; j++, offset += 6) {
      if (coord(offset, 2) < -0.86) corners.add(key(coord(offset, 0), coord(offset, 1)));
    }
  }
  assert.equal(corners.size, 4);
  const upper = [],
    lower = [],
    door = [];
  let top = -Infinity;
  for (let i = 0; i < raw.length; i += 5) {
    const x = raw[i],
      y = raw[i + 1],
      z = raw[i + 2],
      kind = words[i + 3] >>> 24;
    assert.equal(raw[i + 4], sobinovaRow);
    const u = -0.145 * (x + 4.42771) - 0.98943 * (y - 10.39903);
    const v = 0.98943 * (x + 4.42771) - 0.145 * (y - 10.39903);
    if (z < -0.86) matches.add(key(x, y));
    if (!(u > -0.4 && u < 19.71 && v > -1.36 && v < 12.2 && z >= -0.88 && z < 10))
      assert.fail('outside envelope');
    top = Math.max(top, z);
    if (v < 0.25 && kind === 5) (z > 4 ? upper : lower).push(u);
    if (kind === 15) door.push(u);
  }
  const openings = (axes) => axes.sort((a, b) => a - b).filter((v, i) => i === 0 || v - axes[i - 1] > 0.42);
  // Reveals subdivide the base into more vertices, all on a survey edge.
  for (const vertex of corners) assert.ok(matches.has(vertex));
  const wall = [...corners].map((k) => k.split(' ').map(Number));
  for (const vertex of matches) {
    const [x, y] = vertex.split(' ').map(Number);
    assert.ok(
      wall.some(([a, b], i) => {
        const [c, d] = wall[(i + 1) % wall.length];
        const u = c - a,
          v = d - b;
        const t = Math.min(1, Math.max(0, ((x - a) * u + (y - b) * v) / (u * u + v * v)));
        return Math.hypot(x - a - t * u, y - b - t * v) < 0.002;
      }),
      vertex
    );
  }
  assert.equal(openings(upper).length, 6);
  assert.equal(openings(lower).length, 5);
  assert.ok(Math.min(...door) > Math.max(...lower) && Math.max(...door) < 19.31);
  assert.ok(top > 9 && top < 10);
  const study = sobinovaPortrait();
  assert.equal(study.count, raw.length / 5);
  assert.equal(study.vertices.length, (study.count + 6) * 7);
  assert.ok(study.vertices.every(Number.isFinite));
});
