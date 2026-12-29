import assert from 'node:assert/strict';
import { resources, validBarrier } from '../yaroslavl-walk/src/contract.ts';
import { bareBank, withdraw } from '../yaroslavl-walk/src/strelka/channel.ts';
import { MeshoptSimplifier as simplifier } from 'meshoptimizer';
import { geometry } from '../yaroslavl-walk/src/strelka/yar.ts';
import { calibrated } from '../yaroslavl-walk/src/strelka/anchors.ts';
import { skyline } from '../yaroslavl-walk/src/strelka/skyline.ts';
import { gunzipSync } from 'node:zlib';
import { area, elevation } from '../yaroslavl-walk/src/strelka/relief.ts';

const round = (x) => Math.round(x * 1000) / 1000;
const cross = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]);

// The baked and modular exports often split the same walls into different
// numbers of groups. Check the complete triangle budget AND six extrema
// after applying the calibration. A changed order must fail at import.
function verify({ key, transform }, template, groups) {
  const [x, y, z, angle, sx, sy, sz] = transform;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const local = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity];
  const {
    mesh: { xyz, indices },
    parts,
  } = template;
  for (const d of parts) {
    for (let i = d.start; i < d.start + d.length; i++) {
      const k = 3 * indices[i],
        a = xyz[k] * sx,
        b = xyz[k + 2] * sz;
      const east = x + a * c + b * s,
        up = y + xyz[k + 1] * sy + transform[11] * a,
        south = z + b * c - a * s;
      local[0] = Math.min(local[0], east);
      local[1] = Math.min(local[1], up);
      local[2] = Math.min(local[2], south);
      local[3] = Math.max(local[3], east);
      local[4] = Math.max(local[4], up);
      local[5] = Math.max(local[5], south);
    }
  }
  for (const [i, target] of local.entries()) {
    const bound = (i < 3 ? Math.min : Math.max)(...groups.map((d) => d.box[i]));
    assert(Math.abs(target - bound) < 0.002, 'Unmatched baked extent ' + key);
  }
}

// Survey walls start with a closed chain of full-storey vertical quads.
// Preserve setbacks and recessed yards. Only use a convex base for the
// smaller solid props and compact landmarks with no exterior courtyard.
function footprint(mesh, groups, { id, key, transform }) {
  const { xyz, indices } = mesh;
  const vertex = (k) => [round(xyz[3 * indices[k]]), round(xyz[3 * indices[k] + 2])];
  if (key.startsWith('house-')) {
    const { start, length } = groups[0];
    const points = [];
    for (let i = start; i < start + length; i += 6) {
      const a = vertex(i),
        b = vertex(i + 1);
      const h = xyz[indices[i + 2] * 3 + 1] - xyz[indices[i] * 3 + 1];
      assert(h > 1.8 && (i === start || String(vertex(i - 5)) === String(a)), key);
      points.push(a);
      if (String(points[0]) === String(b)) {
        const wall = { id, points };
        if (!validBarrier(wall)) points.reverse();
        assert(validBarrier(wall), key);
        return wall;
      }
    }
    assert.fail('Open walls ' + key);
  }
  const pts = [];
  for (const g of groups) {
    for (let i = g.start; i < g.start + g.length; i++) {
      if (xyz[indices[i] * 3 + 1] - transform[1] < 1.86) pts.push(vertex(i));
    }
  }
  return hull(id, pts, key);
}
function hull(id, pts, key) {
  pts.sort(([a, b], [x, y]) => a - x || b - y);
  function side(list) {
    const chain = [];
    for (const p of list) {
      while (chain.length > 1 && cross(chain.at(-2), chain.at(-1), p) <= 0) chain.pop();
      chain.push(p);
    }
    return chain.slice(0, -1);
  }
  const wall = { id, points: [...side(pts), ...side(pts.reverse())] };
  assert(validBarrier(wall), key);
  return wall;
}

export function bindDistrict({ summer, mesh, draws, entry, tiles }, research, values) {
  const models = new Map();
  for (const name of resources(entry)) {
    const tile = tiles.get(name);
    if (!tile) continue;
    for (const [key, parts] of tile.prototypes) {
      assert(!models.has(key), key);
      models.set(key, { mesh: tile.mesh, parts });
    }
  }
  const walls = draws.filter((d) => d.pass === 'masonry' && d.offset === 0);
  const known = new Set(summer.barriers.map((b) => b.id));
  const members = {};
  const retired = [];
  const barriers = [];
  const roots = new Set();
  for (const d of draws) {
    if (!d.offset || d.pass === 'meadow') continue;
    for (let i = d.offset; i < d.offset + d.count; i++) roots.add(i);
  }
  const instances = new Map(
    [...roots].map((i) => [[mesh.instances[i * 8], mesh.instances[i * 8 + 2]].join(), i])
  );
  let linden, distantLime;
  let cursor = 0,
    navigation = 0;
  for (const placement of summer.active) {
    const {
      id,
      key,
      transform: [x, , z, , scale],
    } = placement;
    const y = -z;
    const inBounds =
      x >= area.west - 12 && x <= area.east + 12 && y >= area.south - 12 && y <= area.north + 12;
    if (/-(near|far)$/.test(key)) {
      const offset = instances.get([x, z].join());
      assert(instances.delete([x, z].join()), 'Unmatched plant ' + key);
      if (key === 'tilia-near' || key === 'tilia-far') {
        const runs = draws.filter((d) => d.offset > 0 && d.offset <= offset && offset < d.offset + d.count);
        assert.deepEqual(
          runs.map((d) => [d.pass, d.length]),
          models.get(key).parts.map((d) => [d.pass, d.length])
        );
        const starts = runs.map((d) => d.start);
        if (key === 'tilia-far') {
          assert.equal(starts.length, 1);
          if (distantLime !== undefined) assert.equal(distantLime, starts[0]);
          distantLime = starts[0];
        } else {
          if (linden) assert.deepEqual(linden, starts);
          linden = starts;
        }
      }
      if (!inBounds || key.startsWith('reed-') || known.has(id)) continue;
      if (!bareBank(x, y, elevation(values, x, y)))
        barriers.push({ id, circle: [round(x), round(z), round(0.23 * scale)] });
      continue;
    }
    const model = models.get(key);
    const first = cursor;
    let left = model.parts.reduce((n, g) => n + g.length, 0);
    while (left > 0 && cursor < walls.length) left -= walls[cursor++].length;
    assert.equal(left, 0, 'Split baked geometry ' + key);
    const parts = walls.slice(first, cursor);
    verify(placement, model, parts);
    const from = parts[0].start,
      to = parts.at(-1).start + parts.at(-1).length;
    assert.equal(
      to - from,
      parts.reduce((n, g) => n + g.length, 0)
    );
    const vessel = key === 'boat' || key === 'sail';
    if (withdraw(key, x, y, vessel)) {
      if (vessel) navigation++;
      retired.push([id, from, to]);
      continue;
    }
    if (Object.hasOwn(research.anchors, key) || key.startsWith('house-') || key === 'garden-basin') {
      assert(!Object.hasOwn(members, key), 'Duplicate calibrated key ' + key);
      if (research.anchors[key]) {
        const [u, v] = research.anchors[key];
        assert(Math.hypot(x - u, y - v) < 0.02, key);
      }
      members[key] = [id, from, to];
    }
    if (inBounds && !vessel && !known.has(id) && !['volga', 'volga-stone'].includes(key))
      barriers.push(footprint(mesh, parts, placement));
  }
  assert.equal(instances.size, 0);
  assert.equal(cursor, walls.length);
  assert.equal(navigation, 11, 'Changed moorings near the spit');
  assert.equal(linden?.length, 2);
  // Carry the baked pedestrian outlines, including individual column bases.
  // The atlas's coarse facades also contain cornices above the walker.
  const foundations = calibrated.flatMap((key) => {
    const [id] = members[key];
    const parts = summer.barriers.filter((b) => b.id === id && b.points);
    assert(parts.length, 'Missing outline ' + key);
    return parts.map(({ points }) => ({ id, points }));
  });
  assert(Number.isSafeInteger(distantLime));
  return { version: 10, members, retired, barriers, foundations, linden, distantLime };
}

// The reduced 1911 shell lost whole drums and domes. Collapse edges of
// each material separately, in metres. Keep tiny gilded crosses and the
// full box. Empty and one-sided disconnected parts must not be pruned.
// Isolate the seventeen steps, their two parapets and four capped
// newels. The triangular pediment and the column plinths belong to the
// church. Retain every other face, including the open northern belfry.
function withoutFlight(source, { origin, size, parts }) {
  const header = Buffer.from(source.subarray(0, 32));
  const result = [header];
  const counts = [0, 0];
  const at = (p, axis) => origin[axis] + (p * size[axis]) / 65535;
  for (const { points, rgbm } of parts) {
    const index = [0x00dae8eb, 0x00c7dde6].indexOf(rgbm);
    const raw = Buffer.alloc(8 + points.byteLength);
    let used = 0;
    for (let i = 0; i < points.length; i += 9) {
      let flight = index >= 0;
      for (let j = i; flight && j < i + 9; j += 3) {
        const y = at(points[j + 1], 1);
        flight = at(points[j], 0) < -16.17 && y > -4.122 && y < 3.622 && at(points[j + 2], 2) < 4.219;
      }
      if (flight) {
        counts[index]++;
        continue;
      }
      for (let j = 0; j < 9; j++) raw.writeUInt16LE(points[i + j], 8 + 2 * used++);
    }
    if (!used) continue;
    raw.writeUInt32LE(used / 3);
    raw.writeUInt32LE(rgbm, 4);
    result.push(raw.subarray(0, 8 + used * 2));
  }
  assert.deepEqual(counts, [(17 * 2 + 4) * 12, (17 + 4) * 12], 'Changed west portico');
  header.writeUInt32LE(result.length - 1, 4);
  return Buffer.concat(result);
}

function reduceMesh(key, source) {
  const buffer = source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength);
  const { origin, size, parts } = geometry(buffer);
  const height = skyline[key] ?? size[2];
  assert(Math.abs(size[2] - height) < 0.01 && Math.abs(origin[2]) < 0.001, key);
  if (key === 'tikhon-19') return withoutFlight(source, { origin, size, parts });
  const blocks = [source.subarray(0, 32)];
  const tolerance = { elijah: 0.14, spas: 0.14, rubleny: 0.075 }[key] ?? 0.097;
  let top = 0;
  for (const { points, rgbm } of parts) {
    const coords = Float32Array.from(points, (v, i) => (v * size[i % 3]) / 65535);
    const input = simplifier.generatePositionRemap(coords, 3);
    const gold = rgbm >>> 24 > 160;
    const [indices] = simplifier.simplify(
      input,
      coords,
      3,
      Math.max(3, Math.floor((points.length / 9) * (gold ? 0.45 : 0.14)) * 3),
      gold ? 0.018 : tolerance,
      ['Sparse', 'ErrorAbsolute', 'RegularizeLight']
    );
    assert(indices.length > 0 && indices.length % 3 === 0, key);
    const raw = Buffer.alloc(8 + 6 * indices.length);
    raw.writeUInt32LE(indices.length);
    raw.writeUInt32LE(rgbm, 4);
    for (let i = 0; i < indices.length; i++) {
      for (let j = 0; j < 3; j++) {
        const v = points[indices[i] * 3 + j];
        raw.writeUInt16LE(v, 8 + 6 * i + j * 2);
        if (j === 2) top = Math.max(top, v);
      }
    }
    blocks.push(raw);
  }
  assert.equal(top, 65535, key + ' lost its finial');
  return Buffer.concat(blocks);
}

// Look up both names and dates. Bind to the verified edition with its own
// row translation rather than importing another catalogue or calendar.
export async function upperChurches(read, edition, layout, district, anchors) {
  const json = async (name) =>
    JSON.parse(gunzipSync(await read(name), { maxOutputLength: 32 * 1024 * 1024 }));
  await simplifier.ready;
  const { objects, redirects } = await json('profiles.bin');
  const offset = 4 + layout.readUInt32LE(0);
  const field = (i, j) => layout.readFloatLE(offset + 4 * (edition.city.count * j + i - 1));
  district.skyline = [];
  const selected = [];
  for (const key of Object.keys(skyline)) {
    const { row } = edition.sites[key],
      [name, start, end] = objects[row];
    assert.equal(name, key);
    assert(start <= 1911 && end > 1911 && !redirects[row]);
    const { after, count } = edition.survey;
    assert(row <= after || row > after + count);
    const id = row > after ? row - count : row;
    const centre = [field(row, 0), field(row, 1)],
      angle = field(row, 2);
    assert(Math.hypot(...centre.map((v, i) => v - anchors[key][i])) < 0.01);
    for (const j of [3, 4, 5]) assert.equal(field(row, j), 1);
    const source = gunzipSync(await read('mesh-' + key + '.bin'), { maxOutputLength: 3 * 1024 * 1024 });
    const body = reduceMesh(key, source);
    const { origin, size, parts } = geometry(
      body.buffer.slice(body.byteOffset, body.byteOffset + body.byteLength)
    );
    if (key === 'elijah') {
      assert(!district.members[key] && !district.barriers.some((b) => b.id === id));
      const pts = [];
      for (const { points } of parts)
        for (let i = 0; i < points.length; i += 3) {
          if ((points[i + 2] * size[2]) / 65535 > 1.86) continue;
          const a = origin[0] + (size[0] * points[i]) / 65535,
            b = origin[1] + (size[1] * points[i + 1]) / 65535;
          pts.push([
            round(centre[0] + a * Math.cos(angle) - b * Math.sin(angle)),
            round(-centre[1] - a * Math.sin(angle) - b * Math.cos(angle)),
          ]);
        }
      district.barriers.push(hull(id, pts, key));
    } else assert.equal(district.members[key]?.[0], id);
    const floor = field(row, 13 + edition.city.eras.indexOf(1873));
    district.skyline.push({ key, id, centre, angle, floor, length: body.length });
    selected.push(body);
  }
  return selected;
}
