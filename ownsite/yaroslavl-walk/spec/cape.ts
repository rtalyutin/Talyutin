import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareCape } from '../src/cape.ts';
import { Ground, groundLevel } from '../src/ground.ts';
import { chapterFor } from '../src/history.ts';
import { datedLayout } from '../src/layers.ts';
import { belfry } from '../src/strelka/alignment.ts';
import { capePhase, capePlan } from '../src/strelka/cape.ts';
import { divided } from '../src/strelka/outdoors.ts';
import { manifest, raw } from './kit/district.ts';

test('the 1925 belfry and 1944 upper park leave the Volga descent open between the rails', async () => {
  for (const year of [1925, 1944]) {
    assert.match(chapterFor(manifest, year).story, year === 1925 ? /Лазарева/ : /сквер/);
    const data = JSON.parse(new TextDecoder().decode(raw(manifest.calendar[year].plan)));
    const { plan, entry } = await datedLayout(data, year, manifest);
    const cape = prepareCape(year, plan)?.cape;
    assert(cape);
    const ground = new Ground(plan.heights, plan.bounds, plan.barriers);
    const gate = ground.safe(805, 399);
    assert(gate);
    assert.equal(ground.move(gate, -2, 0).object, manifest.sites?.['volga-rail'].id);
    let foot = ground.safe(805, 385);
    assert(foot);
    for (let z = 386; z <= 432; z++) {
      const step = ground.move(foot, 0, 1);
      assert.equal(step.limit, null);
      foot = step;
    }
    assert(foot.level < 4);
    if (year === 1925) {
      assert.equal(entry.belfry?.key, 'bell-19');
      assert(plan.active.some((p) => p.id === entry.belfry?.id));
      assert.equal(ground.safe(belfry[0], -belfry[1]), null);
    } else {
      assert.equal(entry.belfry, null);
      const upper = ([x, y]: readonly number[]) => (groundLevel(plan.heights, x, -y) ?? 0) > 18;
      assert(cape.ways.some(([cover]) => cover === 'asphalt'));
      for (const [, , points] of cape.ways) assert(divided(points, 2).every(upper));
      assert(cape.plants.some((p) => p.kind === 'tilia'));
      assert(cape.plants.every((p) => upper(p.root) && p.height < 4));
    }
  }
  assert.equal(
    capePlan(1941)?.ways.some(([cover]) => cover === 'asphalt'),
    false
  );
  assert.equal(capePhase(1945), undefined);
  assert.equal(capePhase(2026), undefined);
});
