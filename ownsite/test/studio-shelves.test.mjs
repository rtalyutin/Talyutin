import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import {
  catalogue,
  changeFinish,
  compareWidth,
  initialId,
  initialShelf,
  longestShelf,
  parseWidth,
  rooms,
  shelfId,
  shelfOrder,
} from '../public/studio/shelves.js';
import { bracketMesh, kitMesh } from '../public/studio/shelves/model.js';
import { cross, dot, stride, sub } from '../public/studio/shelves/mesh.js';
import { decorMesh, roomMesh } from '../public/studio/shelves/rooms.js';
import { renderStudio } from '../studio.mjs';

const directory = new URL('../public/studio/shelves/', import.meta.url);

test('A01 · every valid combination has its own kit, dimensions and two complete estimates', () => {
  const codes = new Set();
  let refused = 0;
  for (const [length, one, two] of [
    [40, 1200, 2200],
    [50, 1400, 2600],
    [60, 1600, 3000],
    [80, 1900, 3600],
  ]) {
    for (const finish of ['white', 'oak', 'wenge']) {
      for (const bracket of ['straight', 'curved']) {
        for (const hardware of ['white', 'black']) {
          for (const pack of [1, 2]) {
            const id = shelfId({ length, finish, bracket, hardware, pack });
            if (
              (finish === 'white' && hardware === 'black') ||
              (finish === 'wenge' && hardware === 'white')
            ) {
              assert.equal(id, null);
              refused++;
              continue;
            }
            const color = { white: 'W', oak: 'O', wenge: 'V' }[finish];
            assert.equal(
              id,
              `S${length}-${color}-${bracket === 'straight' ? 'S' : 'F'}-${hardware === 'black' ? 'B' : 'W'}-${pack}`
            );
            codes.add(id);
            const item = catalogue[id];
            assert.equal(item.media.cover, '/studio/shelves/' + id + '.webp');
            assert.deepEqual(item.media.scenes, [
              'living',
              'bedroom',
              'kitchen',
              'nursery',
              'office',
              'hall',
            ]);
            assert.deepEqual([item.lengthMm, item.depthMm, item.thicknessMm], [length * 10, 140, 20]);
            assert.deepEqual(
              [item.finish, item.bracket, item.hardware, item.pack],
              [finish, bracket, hardware, pack]
            );
            const price = (pack === 1 ? one : two) * 100;
            assert.equal(item.priceKop, price);
            for (const [method, fee] of [
              ['pickup', 0],
              ['city', 50000],
            ]) {
              const order = shelfOrder(id, method);
              assert.equal(order.totalKop, price + fee);
              assert.equal(order.feeKop, fee);
              assert.equal(order.item, item);
              assert.ok(order.summary.includes(id));
              assert.ok(order.summary.endsWith(order.total));
              assert.doesNotMatch(order.summary, /ширина|19 900|9 900/);
            }
          }
        }
      }
    }
  }
  assert.equal(codes.size, 64);
  assert.equal(refused, 32);
  assert.deepEqual(new Set(Object.keys(catalogue)), codes);
});

test('A02 · millimetres, half-millimetres, limits, decimal separators, manual and invalid states', () => {
  for (const [raw, mm, length] of [
    ['', null, undefined],
    ['0,1', 1, undefined],
    ['39', 390, undefined],
    ['40', 400, 40],
    ['49.9', 499, 40],
    ['50', 500, 50],
    ['73', 730, 60],
    ['73,1', 731, 60],
    ['73.1', 731, 60],
    ['80', 800, 80],
    ['999,9', 9999, 80],
  ]) {
    assert.equal(parseWidth(raw), mm, raw);
    assert.equal(longestShelf(mm), length, raw);
  }
  for (const bad of [
    '0',
    '0,0',
    '1.00',
    '-1',
    '1e2',
    '40.',
    '73 мм',
    'текст',
    '73,05',
    '1000',
    '0x40',
    '+3',
    '7 3',
  ]) {
    assert.ok(Number.isNaN(parseWidth(bad)), bad);
    assert.equal(shelfOrder(initialId, 'pickup', parseWidth(bad)), null);
  }
  assert.match(compareWidth(730, 60), /13 см, по 6,5 см/);
  assert.match(compareWidth(731, 60), /13,1 см, по 6,55 см/);
  assert.match(compareWidth(731, 80), /Не хватает 6,9 см/);
  assert.equal(compareWidth(800, 80), 'По длине впритык. Уточните место под крепления');
  assert.match(compareWidth(401, 40), /по 0,05 см/);
});

test('A03 · finish only replaces incompatible hardware', () => {
  let item = { ...initialShelf, bracket: 'straight' };
  for (const [finish, hardware] of [
    ['oak', 'white'],
    ['wenge', 'black'],
    ['oak', 'black'],
    ['white', 'white'],
  ]) {
    item = changeFinish(item, finish);
    assert.equal(item.hardware, hardware);
    assert.equal(item.bracket, 'straight');
    assert.ok(catalogue[shelfId(item)]);
  }
});

test('A04 · working example and initial server HTML agree with the quote', () => {
  assert.equal(initialId, 'S60-O-F-W-1');
  assert.equal(shelfOrder().total, '1 600 ₽');
  const id = 'S60-O-F-B-2';
  assert.equal(shelfOrder(id).total, '3 000 ₽');
  const expected = [
    'ДЕМО · Пример заявки без отправки',
    'Настенные полки · S60-O-F-B-2 · 1 комплект из 2 полок',
    'Каждая 60 × 14 × 2 см · лиственница · цвет «дуб»',
    'Фигурные кронштейны, чёрные · саморезы в цвет',
    'Свободная ширина 73 см · возможность монтажа нужно уточнить',
    'Комплект 3 000 ₽ + доставка по Ярославлю 500 ₽',
    'Итого по примеру 3 500 ₽',
  ];
  assert.equal(shelfOrder(id, 'city', 730).summary, expected.join('\n'));
  const html = renderStudio('', 'marketplace');
  assert.ok(html.includes(shelfOrder().summary));
  assert.doesNotMatch(html, /4 300 ₽|метровую полку|100 × 20|schema.org\/Product/);
  assert.match(html, /canonical" href="https:\/\/talyutin.ru\/marketplace"/);
  assert.doesNotMatch(renderStudio('', 'home'), /studio\/shelves|mp-selected|mp-width/);
});

test('A09 · missing or corrupt prices and unknown IDs never become free kits', () => {
  for (const id of ['', 'constructor', 'S80-O-F-X-2', 'S40-W-F-B-2', null])
    assert.equal(shelfOrder(id), null);
  for (const priceKop of [0, null, undefined, -55, NaN, 1.3, '150000']) {
    assert.equal(
      shelfOrder(initialId, 'pickup', null, { [initialId]: { ...catalogue[initialId], priceKop } }),
      null
    );
  }
  assert.equal(shelfOrder(initialId, 'region'), null);
  assert.equal(shelfOrder(initialId, 'pickup', 599), null);
  assert.equal(shelfId({ ...initialShelf, bracket: 'constructor' }), null);
  assert.ok(shelfOrder());
});

function checkMesh({ vertices, indices, motion, footprints }) {
  assert.ok(footprints.every(Number.isFinite));
  assert.equal(footprints.length % 6, 0);
  assert.ok(footprints.length <= 16 * 6);
  assert.ok(vertices.length > 0);
  assert.equal(vertices.length % stride, 0);
  assert.ok(vertices.every(Number.isFinite));
  for (const list of [indices, motion]) {
    assert.ok(list.length > 0);
    assert.equal(list.length % 3, 0);
    assert.ok(list.every((i) => i < vertices.length / stride));
  }
  assert.ok(motion.length < indices.length);
}

test('A05 · full and moving shelf meshes close at the edge fillets, steel bends and screw recesses', () => {
  for (const id of ['S60-O-F-B-1', 'S40-W-S-W-2']) {
    const { vertices, indices, motion } = kitMesh(catalogue[id]);
    // Merge seam vertices for the edge check only. Cap and side normals are distinct.
    const xyz = (index, offset = 0) =>
      vertices.subarray(index * stride + offset, index * stride + offset + 3);
    const keys = Array.from({ length: vertices.length / stride }, (_, i) =>
      Array.from(xyz(i), (x) => Math.round(x * 10000)).join(',')
    );
    for (const triangles of [indices, motion]) {
      const edges = new Map();
      for (let i = 0; i < triangles.length; i += 3) {
        const [a, b, c] = triangles.subarray(i, i + 3);
        const n = cross(sub(xyz(b), xyz(a)), sub(xyz(c), xyz(a)));
        assert.ok(dot(n, n) > 1e-14 && dot(n, xyz(a, 3)) > 0, 'Non-degenerate outward face');
        for (const [u, v] of [
          [a, b],
          [b, c],
          [c, a],
        ]) {
          const key = keys[u] + '>' + keys[v];
          edges.set(key, (edges.get(key) ?? 0) + 1);
        }
      }
      for (const [key, count] of edges) {
        assert.equal(count, 1);
        assert.equal(edges.get(key.split('>').reverse().join('>')), 1);
      }
    }
  }
});

test('A01 · generated board bounds match the entire catalogue in every interior and detail view', () => {
  assert.equal(Object.keys(rooms).length, 6);
  for (const room of Object.keys(rooms)) checkMesh(roomMesh(room));
  const checkedDecor = new Set();
  for (const item of Object.values(catalogue)) {
    const mesh = kitMesh(item);
    checkMesh(mesh);
    checkMesh(kitMesh(item, 3));
    checkMesh(bracketMesh(item));
    const limits = [
      [Infinity, -Infinity],
      [Infinity, -Infinity],
      [Infinity, -Infinity],
    ];
    for (let i = 0; i < mesh.vertices.length; i += stride) {
      if (![1, 8].includes(mesh.vertices[i + 9])) continue;
      for (let j = 0; j < 3; j++) {
        limits[j][0] = Math.min(limits[j][0], mesh.vertices[i + j]);
        limits[j][1] = Math.max(limits[j][1], mesh.vertices[i + j]);
      }
    }
    assert.deepEqual(
      limits.map(([a, b]) => Math.round((b - a) * 10)),
      [item.lengthMm, item.pack === 1 ? 20 : 300, 140]
    );
    for (const room of Object.keys(rooms)) {
      const key = [room, item.lengthMm, item.pack].join('/');
      if (!checkedDecor.has(key)) checkMesh(decorMesh(room, item));
      checkedDecor.add(key);
    }
  }
  assert.equal(checkedDecor.size, 48);
});

test('A05 · exact local fallbacks for all kits and a bounded initial poster and room thumbnails', async () => {
  const files = await readdir(directory);
  const variants = files.filter((name) => name.startsWith('S') && name.endsWith('.webp'));
  assert.deepEqual(new Set(variants), new Set(Object.keys(catalogue).map((id) => id + '.webp')));
  let thumbnails = 0;
  for (const name of [...variants, ...Object.keys(rooms).map((room) => room + '.webp')]) {
    const image = await readFile(new URL(name, directory));
    assert.equal(image.toString('ascii', 8, 12), 'WEBP');
    if (!name.startsWith('S')) thumbnails += image.length;
  }
  for (const width of [480, 800, 1200])
    for (const ext of ['webp', 'jpg']) {
      const { size } = await stat(new URL(`start-${width}.${ext}`, directory));
      assert.ok(size + thumbnails < 500000);
    }
});
