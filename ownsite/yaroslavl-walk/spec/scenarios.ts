import assert from 'node:assert/strict';
import test from 'node:test';
import { activeInPlan, assembled, district, manifest, original } from './kit/district.ts';
import { stopsFor } from '../src/plan.ts';
import { openRiver, withdraw } from '../src/strelka/channel.ts';
import review from '../research/register.json' with { type: 'json' };
import size from '../src/strelka/dimensions.json' with { type: 'json' };
import lines from '../src/strelka/lines.json' with { type: 'json' };

const summer = await activeInPlan(1911);
const { scene, ground } = assembled();

test('T04, T06, T21 · no alternate dimensions, shore equipment or unplaced yards reach the models', () => {
  let excluded = 0;
  for (const [id, p] of Object.entries(review.parameters)) {
    if (p.role === 'Сценарий') {
      excluded++;
      assert(!Object.hasOwn(size, id), id);
    }
    if (!/^T(04|06|21)\./.test(id)) continue;
    assert(!Object.hasOwn(lines, p.object));
    assert(!Object.hasOwn(review.contours, p.object));
    assert(!district.members.has(p.object));
  }
  assert.equal(excluded, 28);
  assert(!summer.some(({ key }) => key === 'firewood-1910'));
  assert(!stopsFor(manifest, 1911).some(({ key }) => key === 'firewood-1910'));
});

test('T04 · the wood still has a stop in 1910 but its former stack is walkable sand in 1911', async () => {
  const past = await activeInPlan(1910);
  const wood = past.filter(({ key }) => key === 'firewood-1910');
  assert.equal(wood.length, 1);
  assert(stopsFor(manifest, 1910).some(({ key }) => key === 'firewood-1910'));
  const [{ id, transform }] = wood;
  assert(!scene.barriers.some((b) => b.id === id));
  for (const dx of [-2, 0, 2])
    for (const dy of [-1, 0, 1]) assert(ground.safe(transform[0] + dx, transform[2] + dy));
  assert(ground.safe(961, 640));
  assert.equal(ground.safe(983, 640), null);
});

test('T35 · eleven local vessels leave every drawing pass, including reflections and shadows', () => {
  const boats = summer.filter(({ key }) => key === 'boat' || key === 'sail');
  assert.equal(boats.length, 11);
  const source = original().scene;
  for (const {
    id,
    transform: [x, , south],
  } of boats) {
    assert(openRiver(x, -south));
    const binding = district.retired.find(([number]) => number === id);
    assert(binding);
    const [, from, to] = binding;
    const painted = (s: typeof scene) =>
      s.draws.filter(
        (d) => d.pass === 'masonry' && d.offset === 0 && d.start < to && d.start + d.length > from
      );
    assert.equal(
      painted(source).reduce((n, d) => n + d.length, 0),
      to - from
    );
    assert.deepEqual(painted(scene), []);
    assert(!scene.barriers.some((b) => b.id === id));
  }
  assert.equal(size['T35.01'], 0);
  assert.equal(withdraw('boat', 569, 475, true), false);
  assert.equal(withdraw('sail', 220, -541, true), false);
});
