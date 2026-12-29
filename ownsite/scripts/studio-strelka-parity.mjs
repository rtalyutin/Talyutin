import assert from 'node:assert/strict';
import { attachments } from '../yaroslavl-walk/src/strelka/anchors.ts';
import { belfry, belfryHeight } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { camera, frame } from '../yaroslavl-walk/src/camera.ts';
import { district } from '../yaroslavl-walk/spec/kit/district.ts';

// Compare all geometry that actually went through the two binary adapters.
// One float32 coordinate near the edge of the survey is about 0.12 mm.
// Reconstructing the local rotation can incur an additional rounding.
const epsilon = 0.00025;
function checkPoints(key, bytes, draws, mesh) {
  const packed = Buffer.from(bytes, 'base64');
  const points = new Float32Array(packed.buffer, packed.byteOffset, packed.length / 4);
  function error(draw, i) {
    const j = mesh.indices[draw.start + i] * 3;
    return Math.max(
      Math.abs(points[3 * i] - mesh.xyz[j]),
      Math.abs(points[3 * i + 1] + mesh.xyz[j + 2]),
      Math.abs(points[3 * i + 2] - mesh.xyz[j + 1])
    );
  }
  const candidates = draws.filter(
    (d) => d.pass === 'masonry' && d.offset === 0 && d.length === points.length / 3 && error(d, 0) < epsilon
  );
  assert.equal(candidates.length, 1, key + ' at ' + points.slice(0, 3));
  const [draw] = candidates;
  let max = 0;
  for (let i = 0; i < draw.length; i++) max = Math.max(max, error(draw, i));
  assert(max < epsilon, key + ' coordinate delta ' + max);
  return { count: draw.length, max, draw };
}
function ringsMatch(a, b) {
  if (a.length !== b.length) return false;
  return a.every(([x, y], i) => Math.hypot(x - b[i][0], y + b[i][1]) < epsilon);
}

function checkVessels(visitors, catalogue) {
  const wood = visitors.filter((v) => v.key === 'firewood-1910');
  assert.equal(wood.length, 1);
  assert(!wood[0].before && !wood[0].shown);
  const vessels = visitors.filter((v) => v.before);
  assert.equal(vessels.length, 19);
  assert.equal(vessels.filter((v) => !v.shown).length, 13);
  for (const { id, x, y, shown } of vessels)
    assert.equal(shown, x < 380 || x > 1650 || y < -1120 || y > 275, 'Unexpected mooring ' + id);
  assert.deepEqual(
    catalogue,
    visitors.map(({ id, shown }) => ({ id, shown })),
    'T04/T35: selection must follow the actual 1911 scene'
  );
}

export function parity(snapshot, { scene, mesh, square, ground }, rails, catalogue) {
  checkVessels(snapshot.visitors, catalogue);
  const fence = scene.draws.find((d) => d.distant?.key === 'volga-rail');
  assert.equal(rails.length, 4);
  for (const { x, y, heading, runs } of rails) {
    const foot = ground.safe(x, -y);
    assert(foot);
    const view = camera({ x, z: -y, y: foot.level + 1.7, yaw: (heading * Math.PI) / 180, pitch: 0 }, 16 / 9);
    const list = frame([fence], view, [], true).masonry.map((d) => {
      const far = d.start >= fence.distant.start;
      return { far, start: d.start - (far ? fence.distant.start : fence.start), length: d.length };
    });
    assert(list.length > 0);
    assert.deepEqual(runs, list, 'Visible rail spans differ at ' + x + ',' + y);
  }
  const { rows, survey, missing, kept } = snapshot;
  assert(missing.includes('usp-19') && missing.includes('bell-19'));
  assert(!kept.includes('bell-19'));
  assert(kept.includes('tikhon-house') && kept.includes('volga-stone'));
  assert.deepEqual(rows.map((r) => r.key).sort(), [...attachments].sort());
  assert(!scene.issues);
  assert(square);
  const records = [];
  const walls = scene.barriers.filter((b) => 'points' in b && !square.barriers.includes(b));
  for (const { key, row, pose, segments, height, walls: outlines } of rows) {
    const id = district.members.get(key)?.[0] ?? district.skyline.find((c) => c.key === key)?.id;
    assert(id, key);
    assert.equal(row, id + (id > survey.after ? survey.count : 0), key);
    if (key === 'bell-19') {
      assert(Math.abs(height - belfryHeight) < epsilon);
      assert(Math.hypot(pose[0] - belfry[0], pose[1] - belfry[1]) < epsilon);
    }
    const actual = walls.filter((b) => b.id === id).map((b) => b.points.toReversed());
    assert.equal(actual.length, outlines.length, key + ' wall count');
    for (const ring of outlines) {
      const n = actual.findIndex((candidate) => ringsMatch(ring, candidate));
      assert(n >= 0, key + ' wall ' + ring[0]);
      actual.splice(n, 1);
    }
    let vertices = 0,
      reduced = 0,
      delta = 0;
    for (const [segment, alt] of segments) {
      const { count, max, draw } = checkPoints(key, segment, scene.draws, mesh);
      assert(draw.distant?.key?.split('/')[0] === key, key);
      const moving = checkPoints(key, alt, [{ ...draw, ...draw.distant }], mesh);
      delta = Math.max(delta, max, moving.max);
      vertices += count;
      reduced += moving.count;
    }
    records.push({ key, id, row, vertices, reduced, delta, rings: outlines.length });
  }
  return records;
}
