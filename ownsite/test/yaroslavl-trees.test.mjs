import { treePortrait } from '../yaroslavl-city/tree-portrait.js';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { forms, species, skeleton, treeMesh } from '../yaroslavl-city/tree-model.js';
import { treeLevel, treeStand } from '../yaroslavl-city/trees.js';

const unpack = (f) => gunzipSync(readFileSync(new URL('../public/yaroslavl/' + f + '.bin', import.meta.url)));
const models = JSON.parse(unpack('city3d-forms')).base;

test('historical timber and cutouts share a deterministic, tapered scaffold across mesh levels', () => {
  let bytes = 0;
  for (const [key, [name]] of species) {
    assert.ok(Object.hasOwn(models, key) && Object.hasOwn(forms, name), key);
  }
  assert.equal(species.has('reed'), false);
  for (const name of Object.keys(forms)) {
    const one = skeleton(name, 0);
    assert.deepEqual(one, skeleton(name, 0));
    assert.notDeepEqual(one.branch[0], skeleton(name, 1).branch[0]);
    for (let i = 0; i < 3; i++) {
      const tree = skeleton(name, i);
      const leader = tree.branch[0];
      assert.ok(leader.points[0][2] < 0);
      assert.ok(leader.radii[1] > leader.radii.at(-1));
      assert.ok(tree.branch.some((b) => b.order === 2));
      assert.ok(tree.shoots.length > 30);
      let previous = 6001;
      for (let level = 0; level < 5; level++) {
        const { data, indices } = treeMesh(tree, level);
        if (level < 4 || !i) bytes += data.byteLength + indices.byteLength;
        const vertices = data.byteLength / 28,
          materials = new Uint8Array(data.buffer);
        assert.ok(Number.isInteger(vertices) && vertices > 0 && vertices <= 65535);
        assert.ok(indices instanceof Uint16Array && indices.length % 3 === 0);
        assert.ok(indices.length / 3 < previous, name);
        previous = indices.length / 3;
        let wood = 0,
          flex = 0;
        for (let j = 0; j < vertices; j++) {
          const a = j * 7,
            k = j * 28;
          if (![data[a], data[a + 1], data[a + 2], data[a + 4], data[a + 5]].every(Number.isFinite))
            assert.fail(name);
          if (materials[k + 24] >= Object.keys(forms).length + 7) assert.fail('texture layer');
          if (materials[k + 24] < 2) {
            wood++;
            if (materials[k + 15] !== 0) assert.fail('wind must not displace the trunk');
          } else {
            if (level < 4 && data[a + 2] <= 0) assert.fail('foliage under the root plane');
            if (materials[k + 15]) flex++;
          }
        }
        if (level === 0) assert.ok(wood > 100 && flex > 100);
        for (let j = 0; j < indices.length; j += 3) {
          const a = indices[j],
            b = indices[j + 1],
            c = indices[j + 2];
          if (Math.max(a, b, c) >= vertices || a === b || b === c || c === a) assert.fail('bad indices');
        }
      }
    }
  }
  assert.ok(bytes < 6 * 1024 * 1024, bytes + ' bytes');
});

test('distance bands overlap continuously, compact view advances the same levels', () => {
  for (const compact of [true, false]) {
    let last = 0;
    for (let i = 0; i < 2500; i++) {
      const t = treeLevel(i / 10, 1, compact);
      assert.ok(t >= last && t - last < 0.08 && t <= 4);
      last = t;
    }
    assert.equal(last, 4);
  }
  assert.ok(treeLevel(19, 1, true) > treeLevel(19, 1, false));
});

test('half-open calendar, water, active paths, footprints, scale and the winter bypass', () => {
  const plan = {
    gardens: {
      orchard: {
        ways: [
          [
            'path',
            2,
            [
              [0, 0],
              [0, 12],
            ],
          ],
        ],
      },
    },
  };
  const group = { key: 'apple', rows: [1, 2, 3, 4, 5, 6, 7, 8], form: { top: 7 } };
  const world = { groups: [group], plan };
  const pos = new Float32Array(9 * 16);
  for (const id of group.rows) {
    const x = [0, 13, 0, 11, 22, 30, -480, 90, 37][id],
      y = id === 6 ? 43 : 6;
    pos.set(
      [x, y, 16, 0, 1, 1, 0.8, 0, 1, 1, 1, id === 5 ? 1912 : 1300, 1, 1, 1, id === 7 ? 1911 : 2027],
      16 * id
    );
  }
  const level = (x) => (x === 11 ? 0 : 16),
    sites = { free: (x) => x !== 22 };
  const saved = pos.slice();
  const build = (y) =>
    treeStand(world, y, ['orchard'], pos, { level }, () => ['apple', 0, 0, 0, 0, 0, 'grove'], sites);
  const trees = build(1911);
  const rows = (t) => t.blocks.flatMap((b) => b.rows);
  assert.deepEqual([...trees.omitted], [2, 3, 4, 6]);
  assert.deepEqual(
    rows(trees).map((t) => t.data[3]),
    [1, 8]
  );
  assert.deepEqual(
    rows(trees),
    rows(build(1910)).filter((t) => t.data[3] !== 7)
  );
  assert.ok(Math.abs(rows(trees)[0].data[7] * forms.fruit[0] - 5.6) < 0.0001);
  assert.deepEqual(pos, saved);
  assert.equal(treeStand(null, 2026), undefined);
});

test('the historical object card builds an opaque study from the same stable skeleton', () => {
  const { vertices, count } = treePortrait('garden-lime', 44963);
  assert.ok(count % 3 === 0 && count > 3000 && count < 3 * 24000);
  assert.equal(vertices.length, (count + 6) * 7);
  assert.ok(vertices.every(Number.isFinite));
  assert.deepEqual(vertices, treePortrait('garden-lime', 44963).vertices);
  assert.notDeepEqual(vertices, treePortrait('garden-lime', 44962).vertices);
  assert.equal(vertices.at(-1), -1);
});
