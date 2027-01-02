import { test } from 'node:test';
import assert from 'node:assert/strict';
import { riverFacade, upperCanopy } from '../yaroslavl-city/volga-facade.js';

function points(year) {
  const { data } = riverFacade(year);
  const vertices = [];
  for (let i = 0; i < data.length; i += 4) vertices.push([data[i], data[i + 1], data[i + 2]]);
  return vertices;
}
test('the small roof platform retires but the hipped roof keeps its surveyed elevation', () => {
  for (const year of [1955, 1972, 1978, 1982, 2012, 2026]) {
    const v = points(year);
    assert.ok(
      v.some(([x, y, z]) => Math.abs(x) < 0.1 && Math.abs(y) < 0.1 && Math.abs(z - 17.76734) < 0.001)
    );
    assert.equal(
      v.some(([, , z]) => z > 20),
      year < 1982
    );
    assert.ok(
      v.some(([x, y, z]) => x < -7.5 && Math.abs(Math.abs(y) - 0.85) < 0.001 && Math.abs(z - 5.8) < 0.001)
    );
  }
});
test('the bridge canopy remains while the lower cafe entrance appears in 2012', () => {
  for (const year of [1955, 1982, 2002, 2003, 2007, 2011, 2012, 2026]) {
    const v = points(year);
    assert.equal(
      v.some(([x, , z]) => x > 9 && z > 2 && z < 4.2),
      year >= 2012
    );
    for (const sign of [-1, 1]) {
      assert.equal(
        v.some(([x, y, z]) => x > 10 && y * sign > 6 && Math.abs(z) < 0.05),
        year >= 2012
      );
    }
    assert.equal(
      v.some(([x, , z]) => x < -8.7 && z > 8 && z < 10),
      true
    );
  }
});
test('render colours change on the dated views', () => {
  const colours = (year) => {
    const data = new Uint32Array(riverFacade(year).data.buffer);
    const fields = new Set();
    for (let i = 3; i < data.length; i += 4) fields.add(data[i]);
    return fields;
  };
  for (const year of [1972, 1982, 2007]) assert.notDeepEqual(colours(year), colours(year - 1));
});

test('the earlier canopy is a separate component over the bridge entrance', () => {
  const { data, bottom, top } = upperCanopy();
  assert.ok(bottom > 7 && top < 9);
  for (let i = 0; i < data.length; i += 4) assert.ok(data[i] < -7 && Math.abs(data[i + 1]) < 1.6);
});
