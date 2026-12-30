import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { gunzipSync } from 'node:zlib';
import { surveyAt, height } from '../scripts/yaroslavl-walls-relief.mjs';
import { phaseAt, wallHistory } from '../yaroslavl-city/wall-history.js';
import { placeWalls, wallLibrary } from '../yaroslavl-city/wall-layout.js';

const read = (file) => readFileSync(new URL('../' + file, import.meta.url));
const edition = JSON.parse(read('yaroslavl-city/edition.json'));
const history = wallHistory(JSON.parse(gunzipSync(read('public/yaroslavl/profiles.bin'))), edition);
const library = wallLibrary();

for (const [id, name, kind, start, x, y, depth] of [
  [14347, 'Богоявленской', 'museum-arch', 1959, -67.875, -297.375, 2],
  [14371, 'Водяные', 'water-arch', 1623, -103.125, -487.5, 11],
]) {
  const record = history.records.get(id);
  test('Spassky passage ' + id + ' replaces a dated bay without moving either neighbour', () => {
    assert.ok(record.name.includes(name));
    assert.equal(phaseAt(record, start - 1).kind, 'masonry');
    assert.equal(phaseAt(record, start).kind, kind);
    assert.equal(phaseAt(record, 2026).kind, kind);
    assert.equal(
      phaseAt(record, start).first,
      edition.calendar.find((year) => year >= start)
    );
    for (const year of [start - 1, start, 1810, 1911, 2026]) {
      const p = new Float32Array(history.index.objects.length * 16);
      const frame = placeWalls(history, library, p, year, { level: () => 1 });
      assert.equal(frame.gates.has(id), year >= start);
      assert.equal(frame.gates.has(id - 1), false);
      assert.equal(frame.gates.has(id + 1), false);
      assert.equal(p[16 * id], x);
      assert.equal(p[16 * id + 1], y);
    }
  });

  test('Spassky passage ' + id + ' keeps the arch open on the surveyed slope at both distances', () => {
    const { values } = surveyAt(2026);
    const level = (u, v) => height(values, u, v);
    const p = new Float32Array(history.index.objects.length * 16);
    const frame = placeWalls(history, library, p, 2026, { level });
    const [, , z, yaw, sx, , , slope] = p.subarray(16 * id);
    assert.equal(frame.models.get(id), library.get(kind).form);
    for (const { data } of [library.get(kind).form, library.get(kind).coarse]) {
      assert.ok(data.every(Number.isFinite));
      // Like the walking index, reject a triangle by its lowest vertex. The
      // four-metre rise inside the Water Gate needs separate vault segments.
      for (let t = -2; t <= depth; t += 0.1) {
        const floor = level(x - t * Math.sin(yaw), y + t * Math.cos(yaw)) - z;
        for (let i = 0; i < data.length; i += 12) {
          const points = [0, 4, 8].map((j) => [data[i + j] * sx, data[i + j + 1], data[i + j + 2]]);
          if (points.every(([u]) => u > 0.8) || points.every(([u]) => u < -0.8)) continue;
          if (points.every(([, v]) => v < t - 0.4) || points.every(([, v]) => v > t + 0.4)) continue;
          assert.ok(
            points.every(([, , h]) => h > floor + 1.86 + Math.abs(slope) * 0.8),
            'Blocked at ' + t
          );
        }
      }
    }
  });
}
