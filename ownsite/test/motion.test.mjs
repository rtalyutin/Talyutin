import test from 'node:test';
import assert from 'node:assert/strict';
import { projectRelief } from '../public/portfolio/relief.js';

function contains(outline, x, y) {
  let inside = false;
  for (let i = 0; i < outline.length; i += 2) {
    const next = (i + 2) % outline.length;
    const ax = outline[i],
      ay = outline[i + 1];
    const bx = outline[next],
      by = outline[next + 1];
    if (ay > y !== by > y && x < ax + ((bx - ax) * (y - ay)) / (by - ay)) inside = !inside;
  }
  return inside;
}

test('the 56 sheets stay centred and inside the canvas throughout the entrance and pointer travel', () => {
  for (const x of [-1, 0, 1]) {
    for (const y of [-1, 0, 1]) {
      for (const entrance of [-0.12, 0, 0.5, 1]) {
        for (let letter = 0; letter <= 6; letter++) {
          const { sheets, dx, dy, centerX, centerY, span } = projectRelief({ letter, entrance, x, y });
          assert.equal(sheets.length, 56);
          assert.ok(span > 0);
          let extent = 0;
          for (const [outline, hole] of sheets) {
            assert.equal(outline.length, 24);
            assert.equal(!!hole, letter === 1 || letter === 3);
            for (let i = 0; i < outline.length; i += 2) {
              extent = Math.max(extent, Math.abs(outline[i] - centerX), Math.abs(outline[i + 1] - centerY));
            }
          }
          assert.ok(Math.abs(extent - span / 2) < 1e-8);
          assert.ok(((extent + Math.hypot(dx, dy)) * 0.91) / span < 0.5);
        }
      }
    }
  }
});

test('the counters of А and Ю stay inside the paper while the sheets fold to and from neighbouring letters', () => {
  for (let step = 0; step <= 400; step++) {
    const letter = step / 100;
    for (const [outline, hole] of projectRelief({ letter }).sheets) {
      if (!hole) continue;
      for (let i = 0; i < hole.length; i += 2) {
        const next = (i + 2) % hole.length;
        assert.ok(contains(outline, hole[i], hole[i + 1]), 'counter crosses the outline at ' + letter);
        assert.ok(
          contains(outline, (hole[i] + hole[next]) / 2, (hole[i + 1] + hole[next + 1]) / 2),
          'counter edge crosses the outline at ' + letter
        );
      }
    }
  }
});

test('the poster pose is deterministic and all seven positions have different silhouettes', () => {
  const front = (pose) => projectRelief(pose).sheets.at(-1);
  const letters = Array.from({ length: 7 }, (_, letter) => front({ letter }));
  assert.equal(new Set(letters.map((loops) => JSON.stringify(loops))).size, 7);
  assert.deepEqual(front(), letters[0]);
  assert.notDeepEqual(front({ entrance: 1 }), letters[0]);
});
