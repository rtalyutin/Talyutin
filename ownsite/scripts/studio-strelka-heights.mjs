// The only source for *existing* heights is the paired Y3D1 terrain.
// D01 contributes horizontal boundaries, never absolute levels or depths.
import assert from 'node:assert/strict';
import { gzipSync, gunzipSync } from 'node:zlib';
import { geometry } from '../yaroslavl-walk/src/strelka/yar.ts';
import { unpackLandmark } from '../yaroslavl-walk/src/strelka/skyline.ts';
import { valleyHeight } from '../yaroslavl-walk/src/strelka/medveditsa.ts';
import { lowBankGrade } from '../yaroslavl-walk/src/strelka/channel.ts';
import { distance } from '../yaroslavl-walk/src/strelka/field.ts';
import {
  region,
  readRelief,
  elevation,
  reliefCount,
  shoreSections,
  shoreDatum,
  station,
  slopeSections,
} from '../yaroslavl-walk/src/strelka/relief.ts';
import { gate, ledge, ravine as ravineRoute } from '../yaroslavl-walk/src/strelka/trails.ts';
import { byTikhon } from '../yaroslavl-walk/src/strelka/tikhon.ts';
import { parcel } from '../yaroslavl-walk/src/strelka/rectory.ts';
import { byNicholas, lodging } from '../yaroslavl-walk/src/strelka/kotorosl.ts';
import { paving, bankDrive } from '../yaroslavl-walk/src/strelka/paving.ts';
import { districtDetails, planar } from './studio-strelka-motion.mjs';
import { bindDistrict, upperChurches } from './studio-strelka-bindings.mjs';
import {
  archOffset,
  arsenal,
  bridgeCoordinates,
  crossingCoordinates,
  invert,
  span,
  towerMargin,
} from '../yaroslavl-walk/src/strelka/crossing.ts';
import size from '../yaroslavl-walk/src/strelka/dimensions.json' with { type: 'json' };

const mix = (a, b, t) => a + (b - a) * t;
const fraction = (a, b, t) => Math.max(0, Math.min(1, (t - a) / (b - a)));
function smooth(a, b, t) {
  const k = fraction(a, b, t);
  return k * k * (3 - 2 * k);
}

function section(line, q) {
  for (let i = 1; i < line.length; i++) {
    const [a, u] = line[i - 1],
      [b, v] = line[i];
    if ((a <= q && q <= b) || (a >= q && q >= b)) return mix(u, v, (q - a) / (b - a));
  }
  return null;
}

function roadProfile(line) {
  const road = line.map((p) => crossingCoordinates(...p));
  const levels = road.map(([u], i) => [
    u,
    [17.71, 16.04, 13.55, 11.86, 10.97, invert(u), invert(u), invert(u), 4.49, 3.04, 1.81, 1.12][i],
  ]);
  return (u, v, previous) => {
    const axis = section(road, u);
    if (axis === null) return previous;
    const floor = Math.abs(u) < 16 ? invert(u) : section(levels, u);
    // Beyond the arch use the distance to the turning road.
    const d = u > 20 ? distance(road, u, v) : Math.abs(v - axis);
    const narrow = smooth(23, 43, u);
    const outer = mix(11 + smooth(6, 23, Math.abs(u)) * 10, 6.2, narrow);
    const cut = 1 - smooth(mix(5.6, 4.5, narrow), outer, d);
    return mix(
      previous,
      floor,
      cut * smooth(road[0][0], road[0][0] + 11, u) * smooth(road.at(-1)[0], road.at(-1)[0] - 12, u)
    );
  };
}

// The abutments retain the triangular cut. Under the barrel the road
// plane is linear over the *whole* triangle footprint, also at both portals.
function ravine(line) {
  const approach = roadProfile(line);
  return (x, y, old) => {
    if (x < 528 || x > 790 || y < -115 || y > 85) return old;
    const [u, v] = crossingCoordinates(x, y);
    let z = old;
    const d = Math.abs(u);
    // Tie the southern approach to the surveyed crest before the shifted arch.
    const platform =
      smooth(span.start - 21, span.start - 6, v + archOffset) * smooth(span.end + 22, span.end + 8, v);
    z = mix(z, span.top, platform * smooth(20, 8, d));
    z = mix(z, arsenal.base, smooth(2, 0, towerMargin(...bridgeCoordinates(x, y))));
    if (d <= 8 && Math.abs(v) < 8.05) return invert(u);
    const base = approach(u, v, z);
    const seam = Math.min(v - span.start, span.end - v);
    if (d < 9 && seam < 4.2 && seam > -4.8) return mix(base, span.top, smooth(9, 7.8, d));
    // Keep the ground just below the paving between the abutments.
    return mix(base, Math.min(base, span.top - 0.42), smooth(7, 3.8, d) * smooth(4.2, 6, seam));
  };
}

// The last measured point on the terrace precedes the transition up
// towards the square. A small outward fall directs runoff to the southern rut.
function kotorosl(x, y, h) {
  if (x < 437 || x > 609 || y < -360 || y > -255) return h;
  if (x < 502 && y > -310) {
    const [u, v] = byNicholas(x, y);
    const edge = Math.max(
      Math.abs(u - lodging.x) - lodging.width / 2,
      Math.abs(v - lodging.y) - lodging.depth / 2
    );
    h = mix(h, lodging.grade, smooth(6.7, 0.3, edge));
  }
  let d = Infinity,
    lateral = 0;
  for (let j = 1; j <= 6; j++) {
    const [a, b] = bankDrive[j - 1],
      [u, v] = bankDrive[j],
      dx = u - a,
      dy = v - b;
    const t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)));
    const dist = Math.hypot(x - a - t * dx, y - b - t * dy);
    if (dist < d) {
      d = dist;
      lateral = ((y - b) * dx - (x - a) * dy) / Math.hypot(dx, dy);
    }
  }
  const crossfall = size['T11.05'] * 0.01;
  const road = size['T10.08'] + crossfall * lateral;
  return mix(h, road, smooth(8.27, 5.79, d) * smooth(440, 454, x) * smooth(614, 597, x));
}
function bankProfiles(contours) {
  const upper = contours['Z03-B1'];
  // V1 is the last measured cross-section. South of it round the toe
  // towards the garden. An extrapolation of the final straight tangent
  // would reverse the order of the stair edges in both P05 and M23.
  const foot = [
    ...contours['Z03-B2'].slice(0, -1),
    [869.8, -363.8],
    [874.71, -381.04],
    [870.55, -394.15],
    ledge,
    [865.23, -418.23],
    [846.18, -440.17],
    [826.9, -449.67],
  ];
  const other = contours['Z04-B1'];
  const ridge = [...other, ...upper.toReversed()];
  const shelfRing = [...foot, [842, -491], [1110, -492], [1110, 174]];
  const polygon = [...ridge, [390, 555], [-420, 550], [-420, -320]];
  const shore = size['T07.08'];
  const crest = size['T07.07'];
  const terrace = size['T10.08'];
  const halfShelf = size['T07.09'] / 2;
  for (const s of slopeSections) {
    const [a, b] = station(s, s.crest);
    const [x, y] = station(s, s.crest + s.slope);
    const [u, v] = station(s, s.crest + s.slope + s.apron);
    assert(
      Math.abs(distance(upper, a, b)) < 0.035 &&
        Math.abs(distance(foot, x, y)) < 0.035 &&
        Math.abs(distance(contours['Z01-V1'], u, v)) < 0.035,
      s.id
    );
  }
  return (x, y, margin, old) => {
    const toCrest = distance(polygon, x, y, true);
    const d = Math.abs(toCrest);
    const volga = Math.max(smooth(676, 827, x) * smooth(-500, -411, y), smooth(-409, -342, y));
    const level = mix(terrace, crest, volga);
    if (toCrest >= 0) {
      const current = mix(level, old, smooth(3, 22, d));
      if (x < 659 || x > 766 || y < -171 || y > -25 || d > 45) return current;
      // The pavement belongs to the parish terrace, not the bank.
      // Grade a single continuous verge to the promenade. Applying the
      // foundation last here used to press a rectangular ledge into it.
      const [u, v] = byTikhon(x, y);
      const weight = smooth(-70, -42, v) * smooth(30, 16, v) * smooth(1, 12, u);
      if (!weight) return current;
      const run = Math.max(0, u - 20.3);
      const remaining = Math.max(0, d - 3.55);
      const t = run / Math.max(0.01, run + remaining);
      const grade = mix(parcel.grade, crest, mix(t, t * t * (3 - 2 * t), 0.44));
      return mix(current, grade, weight);
    }
    const toe = distance(foot, x, y);
    const shelf = distance(shelfRing, x, y, true) > 0;
    const near = level + (shore - level) * fraction(0, Math.max(1, d + toe - halfShelf), d);
    const far = shore * (1 - fraction(halfShelf, Math.max(halfShelf + 1, margin + toe), toe));
    const slope = shelf ? far : near;
    const floor = Math.min(2.4, margin * 0.15);
    const south = mix(level, floor, smooth(0, Math.min(46, (d + margin) * 0.76), d)) * smooth(0, 6, margin);
    const base = mix(south, slope, volga);
    const garden = smooth(7, 1.35, Math.hypot(x - gate[0], y - gate[1]));
    const landing = smooth(6, 1.95, Math.hypot(x - ledge[0], y - ledge[1]));
    return Math.min(mix(mix(base, crest, garden), shore, landing), margin * 0.55);
  };
}

function crossBank(line) {
  const s = Math.sin((75 * Math.PI) / 180),
    c = Math.cos((75 * Math.PI) / 180);
  function axes([x, y]) {
    return [x * c - y * s, x * s + y * c];
  }
  const a = line['Z01-K1'].map(axes),
    b = line['Z01-V1'].map(axes);
  const grade = size['T03.04'] * 0.01;
  for (const cut of shoreSections) {
    const [q] = axes(cut.origin);
    const width = section(b, q) - section(a, q);
    assert(Math.abs(width - cut.width) < 0.03, cut.id);
    assert(Math.abs((grade * cut.width) / 2 - cut.rise) < 0.00001);
  }
  return (x, y, edge) => {
    const q = x * c - y * s,
      t = x * s + y * c;
    const west = section(a, q),
      east = section(b, q);
    if (west === null || east === null) return grade * edge;
    if (edge < 0) return grade * Math.min(t - west, east - t);
    const offset = Math.min(t - west, east - t);
    // The short dog-leg at the tip is behind the last complete section.
    // Restore the two intersecting edges before dropping to local zero.
    return grade * Math.max(0, Math.min(offset, mix(4 * edge, edge, smooth(1085, 1120, q))));
  };
}

export function coastline({ contours }) {
  const spit = crossBank(contours),
    banks = bankProfiles(contours),
    road = ravine(ravineRoute);
  const a = contours['Z01-V1'],
    b = contours['Z01-K1'];
  const tip = a.at(-1);
  assert.deepEqual(tip, b[0]);
  assert.deepEqual(tip, [size['T01.02'], size['T01.03']]);
  const town = [...a, ...b.slice(1), [-490, -499], [-490, 684]];
  const opposite = [...contours['Z04-K1'], [1210, -1460], [-400, -1460], [-400, -585]];
  const east = [...contours['Z12-V1'], [1900, -1320], [1900, 835]];
  const island = contours['Z12-I1'];
  const greenery = contours['Z12-I2'];
  return (x, y, old) => {
    // Feather the new banks into the existing city beyond the district.
    const blend = smooth(92, 242, x) * smooth(1736, 1680, x) * smooth(-1274, -1120, y) * smooth(467, 233, y);
    if (blend === 0) return old;
    const land = distance(town, x, y, true);
    let h;
    const t = smooth(-456, -537, y) * smooth(632, 735, x);
    if (land > 0) {
      const sand = t > 0 ? spit(x, y, land) : 0;
      const plate = t === 1 ? 0 : banks(x, y, land, old);
      // Match the slopes on the two sides of zero in the last triangle.
      // An unmatched clipping skirt moves the apparent coast by a metre.
      const toe = mix(land * 0.147, plate, smooth(3.54, 8.5, land));
      h = kotorosl(x, y, road(x, y, valleyHeight('hollow', x, y, mix(toe, sand, t))));
      if (x > 663 && x < 753 && y > -145 && y < -68) {
        // Fit the surveyed plinth before the terrace falls to the east.
        const [u, v] = byTikhon(x, y);
        const outside = Math.max(
          Math.abs(u - parcel.u) - parcel.d / 2,
          Math.abs(v - parcel.v) - parcel.w / 2
        );
        h = mix(h, parcel.grade, smooth(5.5, 1.65, outside));
      }
      if (x > 749 && y > -37 && y < 18) {
        // Narrow last approach. Do not equate the east end of R06 to the
        // waterline. The last walkable metre still has a dry support ring.
        const band = smooth(749, 775, x) * smooth(18, 8, y) * smooth(-37, -24, y);
        h = mix(h, Math.min(0.248 * land, 0.74 + 0.028 * land), band);
      }
    } else {
      const k = distance(opposite, x, y, true);
      const e = distance(east, x, y, true);
      const i = distance(island, x, y, true);
      if (k > 0 || e > 0) {
        const edge = Math.max(k, e);
        h = mix(Math.min(2.2, edge * lowBankGrade), Math.max(1.42, old), smooth(12, 56, edge));
      } else if (i > 0) {
        const wood = smooth(-12, 10, distance(greenery, x, y, true));
        h = Math.min(0.025 * i, 1.14) + wood * 0.63 * smooth(0, 10, i);
      } else {
        // A negative clipping skirt only. Values below zero are not soundings.
        const clip = land * mix(0.147, 0.248, smooth(749, 775, x) * smooth(18, 8, y) * smooth(-37, -24, y));
        const bed = t > 0 ? mix(clip, spit(x, y, land), t) : clip;
        h = Math.max(-5.5, bed, k * lowBankGrade, i * 0.025, e * lowBankGrade);
      }
    }
    return mix(old, h + shoreDatum, blend);
  };
}

// The same ordered YAR1 triangles are used by both clients and by
// the moving-detail indices. A per-material dictionary only changes the
// transport. Delta-coded ordinals compress across successive triangles.
export function packLandmark(source) {
  const { parts } = geometry(source.buffer.slice(source.byteOffset, source.byteOffset + source.byteLength));
  const result = [source.subarray(0, 32)];
  for (const { points, rgbm } of parts) {
    const n = points.length / 3;
    const table = new Map();
    const raw = Buffer.from(points.buffer, points.byteOffset, points.byteLength);
    const header = Buffer.alloc(12),
      dictionary = Buffer.alloc(raw.byteLength),
      indices = Buffer.alloc(2 * n);
    let previous = 0;
    for (let i = 0; i < n; i++) {
      // Three 16-bit integers fit exactly in a JS number.
      const key = raw.readUIntLE(i * 6, 6);
      if (!table.has(key)) {
        dictionary.writeUIntLE(key, 6 * table.size, 6);
        table.set(key, table.size);
      }
      const index = table.get(key);
      indices.writeUInt16LE((index - previous) & 0xffff, 2 * i);
      previous = index;
    }
    assert(table.size <= 65536);
    header.writeUInt32LE(n);
    header.writeUInt32LE(rgbm, 4);
    header.writeUInt32LE(table.size, 8);
    result.push(header, dictionary.subarray(0, 6 * table.size), indices);
  }
  const bytes = Buffer.concat(result);
  const decoded = unpackLandmark(
    bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length),
    0,
    source.length
  );
  assert.equal(decoded.next, bytes.length);
  assert.deepEqual(Buffer.from(decoded.data), source);
  return bytes;
}

// Decode only the rows of the exact paired edition required for the walk.
export async function districtRelief(edition, read, research, binding) {
  const {
    grid: [cols, rows],
    cell,
    origin,
    eras,
  } = edition.city;
  const { width, height, pitch, west, south } = region;
  const x0 = (west - origin[0]) / cell,
    y0 = (south - origin[1]) / cell;
  const archive = await read('city3d-layout.bin');
  const bytes = gunzipSync(archive, { maxOutputLength: 16 * 1024 * 1024 });
  const { dates } = JSON.parse(bytes.subarray(4, 4 + bytes.readUInt32LE(0)));
  const era = dates[edition.calendar.indexOf(1911)][0];
  assert.equal(era, 1873);
  assert.equal(eras.at(-1), 2010);
  assert.equal(pitch, cell);
  assert(Number.isInteger(x0) && x0 >= 0 && x0 + width <= cols);
  assert(Number.isInteger(y0) && y0 >= 0 && y0 + height <= rows);
  const decode = async (year) => {
    const out = gunzipSync(await read('city3d-land-' + year + '.bin'), { maxOutputLength: 2 * cols * rows });
    assert.equal(out.length, 2 * cols * rows);
    return out;
  };
  const [base, diff] = await Promise.all([decode(eras.at(-1)), decode(era)]);
  const sample = coastline(research);
  const raw = Buffer.alloc(reliefCount * 2);
  let cursor = 0;
  for (let j = 0; j < height; j++) {
    let cm = 0,
      previous = 0;
    for (let i = 0; i < x0 + width; i++) {
      const index = 2 * ((j + y0) * cols + i);
      cm += base.readInt16LE(index) + diff.readInt16LE(index);
      if (i < x0) continue;
      const x = west + (i - x0) * pitch,
        y = south + j * pitch;
      const mm = Math.round(sample(x, y, cm * 0.01) * 1000);
      assert(Number.isInteger(mm) && Math.abs(mm) < 32768, 'Invalid district height');
      raw.writeUInt16LE((mm - previous) & 0xffff, cursor);
      previous = mm;
      cursor += 2;
    }
  }
  assert.equal(cursor, raw.length);
  const values = readRelief(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength));
  const district = bindDistrict(binding, research, values);
  const churches = await upperChurches(read, edition, bytes, district, research.anchors);
  const level = (x, y) => elevation(values, x, y);
  const levels = await districtDetails(district, churches, level);
  const header = Buffer.from(JSON.stringify(district));
  assert(header.byteLength <= 1024 * 1024);
  const cover = planar(paving(level));
  const prefix = Buffer.alloc(4);
  prefix.writeUInt32LE(header.length);
  const result = gzipSync(
    Buffer.concat([raw, cover, prefix, header, ...levels, ...churches.map(packLandmark)]),
    { level: 9 }
  );
  assert(result.length < 1024 * 1024, '1911 district over 1 MiB');
  return result;
}
