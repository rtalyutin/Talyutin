import assert from 'node:assert/strict';
import { gzipSync, gunzipSync } from 'node:zlib';
import { registerMarket } from '../yaroslavl-city/kazanskaya.js';
import { registerParcel } from '../yaroslavl-city/bukharin.js';
import { bakery, bristol, centre, corner, crossing } from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { geometry } from '../yaroslavl-walk/src/strelka/yar.ts';

// Extract a window of the existing Y3D1 atlas. Do not fetch an entire city
// or a second set of Strelka layers for a walk at the two street fronts.
export async function streetDistrict(edition, read, district = 'andropova') {
  const market = district === 'kazanskaya';
  const { city } = edition;
  const {
    grid: [columns, rows],
    cell,
    origin,
    eras,
    count,
  } = city;
  const unpack = async (file) => gunzipSync(await read(file));
  const json = async (file) => JSON.parse(await unpack(file));
  const raw = await unpack('city3d-layout.bin');
  const offset = 4 + raw.readUInt32LE(0);
  const plan = JSON.parse(raw.subarray(4, offset));
  const field = (id, index) => raw.readFloatLE(offset + (index * count + id - 1) * 4);
  const profiles = await json('profiles.bin');
  if (market) registerMarket(profiles, edition);
  else registerParcel(profiles, edition);
  const { areas, paths } = await json('centre.json.gz');
  const { base } = await json('city3d-forms.bin');
  const objects = [],
    models = {},
    tiles = new Set();
  if (!market) {
    for (const id of [bakery, corner]) {
      assert(Math.hypot(field(id, 0) - centre[0], field(id, 1) - centre[1]) < 0.001);
      assert.deepEqual([field(id, 3), field(id, 4), field(id, 5)], [1, 1, 1]);
    }
    assert.deepEqual(areas.w45016403[1].slice(0, 2), [crossing, bristol]);
  }
  // Enough frontage for the cross streets as well as both ends of the vista.
  // Keep the dated tower and church silhouettes beyond the walkable rectangle.
  const near = market
    ? (x, y) =>
        (x > -330 && x < 74 && y > -355 && y < 58) ||
        Math.hypot(x - 154.4, y + 325.9) < 1 ||
        Math.hypot(x - 92.9, y + 356.2) < 1
    : (x, y) => Math.hypot(x + 53, y - 181) < 145;
  for (let id = 1; id <= count; id++) {
    const x = field(id, 0),
      y = field(id, 1);
    if (!near(x, y)) continue;
    const [key, from, to, first, , , kind, , osm] = profiles.objects[id];
    if (market && (profiles.redirects[id] || first < 0)) continue;
    assert(!profiles.redirects[id] && !profiles.gaps[id]);
    assert(eras.every((era, j) => (market && era === 1536) || field(id, 13 + j) === field(id, 13)));
    const rampartFloor = market ? field(id, 13 + eras.indexOf(1536)) : field(id, 13);
    const shape = areas[osm]?.[1];
    if (kind === 'survey') {
      assert(shape);
      const tile = Object.keys(plan.quarters).find((tile) => plan.quarters[tile].includes(id));
      if (tile) tiles.add(tile);
      else assert(market && base[key]); // The rotunda and the northern wing have permanent models.
    }
    const tree = ['tree', 'grove', 'garden'].includes(kind) || (market && kind === 'avenue');
    objects.push({
      id,
      key,
      from,
      to,
      centre: [x, y],
      angle: field(id, 2),
      floor: field(id, 13),
      rampartFloor: rampartFloor !== field(id, 13) ? rampartFloor : undefined,
      scale: [field(id, 3), field(id, 4), field(id, 5)],
      tree,
      shape,
    });
  }
  const ids = new Set(objects.map((item) => item.id));
  assert(
    !plan.growth.some(([id]) => ids.has(id)) && !plan.dates.some((d) => d[4].some(([id]) => ids.has(id)))
  );
  if (market) {
    for (const id of [16381, 16396, 42586, 19077, 41773, 41780, 18933, 15845, 15605]) assert(ids.has(id));
    // The local rampart relief is shared by exactly these dated scenes.
    for (const [j, year] of edition.calendar.entries())
      assert.equal(plan.dates[j][0] === 1536, year >= 1536 && year < 1785);
  }
  for (const tile of tiles) Object.assign(base, await json('city3d-tile-' + tile + '.bin'));
  const paints = {};
  for (const { key } of objects) {
    if (models[key]) continue;
    const data = Buffer.from(base[key], 'base64');
    const { parts } = geometry(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength));
    for (const { rgbm } of parts) {
      const bytes = Buffer.alloc(4);
      bytes.writeUInt32LE(rgbm);
      const kind = plan.palette[bytes.toString('hex')];
      assert(kind);
      paints[rgbm] = { glass: 6, roof: 5, slate: 5, metal: 5, timber: 7, bark: 7, leaves: 3 }[kind] ?? 1;
    }
    models[key] = base[key];
  }
  // Delta coding runs eastwards, rows in the walk run southwards. The
  // market window includes the earthen defences under the later street.
  const [west, north, width, depth] = market ? [-336, 63, 145, 125] : [-224, 350, 97, 97];
  const rampart = market ? [] : undefined;
  const x0 = (west - origin[0]) / cell,
    y0 = (north - origin[1]) / cell;
  assert(Number.isInteger(x0) && x0 >= 0 && x0 + width <= columns);
  assert(Number.isInteger(y0) && y0 >= depth && y0 < rows);
  const samples = [];
  for (const era of eras) {
    const input = await unpack('city3d-land-' + era + '.bin');
    assert.equal(input.length, 2 * columns * rows);
    for (let j = 0; j < depth; j++) {
      let cm = 0;
      for (let i = 0; i < x0 + width; i++) {
        cm += input.readInt16LE(2 * ((y0 - j) * columns + i));
        if (i < x0) continue;
        if (era === eras.at(-1)) samples.push(cm / 100);
        else if (era === 1536 && market) rampart.push(cm);
        else assert.equal(cm, 0, 'Recheck relief for ' + district);
      }
    }
  }
  const heights = { x: west, z: -north, pitch: cell, width, depth, samples };
  const roads = [];
  for (const [id, [tags, points]] of Object.entries(paths)) {
    if (!tags.highway || !points.some(([x, y]) => near(x, y))) continue;
    const width =
      market && (id === 'w588459423' || id === 'w23559852')
        ? 16
        : market && tags.highway === 'primary'
          ? 12
          : id === 'w23560109'
            ? 13
            : id === 'w156985496'
              ? 6
              : {
                  pedestrian: 9,
                  secondary: 12,
                  tertiary: 9,
                  residential: 7,
                  unclassified: 6,
                  service: 4,
                  footway: 1.75,
                }[tags.highway];
    if (width) roads.push({ width, points });
  }
  const rawScene = JSON.stringify({ objects, models, paints, heights, roads, rampart });
  assert(
    Buffer.byteLength(rawScene) < (market ? 3 : 2) * 1024 * 1024,
    'Street district larger than decoder limit'
  );
  const result = gzipSync(rawScene, { level: 9 });
  assert(result.length < (market ? 768 : 320) * 1024, 'Street district too large');
  return result;
}
