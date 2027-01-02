import assert from 'node:assert/strict';
import { length, tip } from './studio-strelka-paths.mjs';
import { sights } from '../yaroslavl-walk/src/strelka/visits.ts';
import { byLyceum } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { crossingCoordinates, span } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { elevation } from '../yaroslavl-walk/src/strelka/relief.ts';
import { district } from '../yaroslavl-walk/spec/kit/district.ts';

function near(a, b, epsilon, scope) {
  assert(Math.abs(a - b) < epsilon, scope + ' — ' + a + ' / ' + b);
}
export function approach({ walk, city }) {
  const ends = [walk, city].map((c) => c.blocked.find((t) => t.kind === 'door').end);
  const [a, b] = ends;
  // Same upper stair and the column plinths, different integration steps.
  assert(Math.hypot(a.x - b.x, a.y - b.y) < 0.22, 'Lyceum outline differs by more than an atlas substep');
  for (const { x, y } of ends) {
    const [u, v] = byLyceum([x, y]);
    assert(Math.abs(u) < 0.2 && v > 12.82 && v < 13.2);
  }
}
export function verifyTrials({ routes, city, walk }) {
  assert.deepEqual(Object.keys(routes), ['R01', 'R02', 'R03', 'R04', 'R05', 'R06', 'R07', 'R08']);
  assert.deepEqual(city.issues, []);
  assert.equal(city.forms.length, new Set(city.forms).size);
  for (const client of [walk, city]) {
    const isCity = client === city;
    assert.equal(client.trials.length, 32);
    assert.equal(client.controls.length, 32);
    assert.equal(client.links.length, 16);
    assert.deepEqual(
      client.stops,
      sights.map((s) => [s.key, true])
    );
    for (const [kind, items] of Object.entries({
      trials: client.trials,
      links: client.links,
      controls: client.controls,
    })) {
      const unique = new Set(items.map((t) => [t.route, t.mode, t.reverse].join('/')));
      assert.equal(unique.size, items.length);
      for (const t of items) {
        const scope = (isCity ? 'atlas' : 'walk') + ' ' + [t.route, t.mode, t.reverse].join('/');
        if (kind === 'controls') continue;
        const keys = t.route.split('+');
        const expected = t.route === 'spit' ? tip : keys.flatMap((id, i) => routes[id].slice(i ? 1 : 0));
        const [a, b] = expected.at(t.reverse ? 0 : -1);
        assert.deepEqual(t.stops, [], scope);
        assert.equal(t.radius, isCity ? 0.34 : 0.32);
        assert.equal(t.speed, t.mode === 'run' ? 5 : isCity ? 2.9 : 2.16);
        near(t.distance, length(expected), 1e-5, scope);
        near(t.end.x, a, 1e-5, scope);
        near(t.end.y, b, 1e-5, scope);
        assert(t.drift < 1e-5 && t.rise < 0.25 && t.steps > 0, scope);
        const tiers =
          t.route === 'R04'
            ? ['ground', 'deck']
            : t.route === 'R05'
              ? ['deck', 'ground']
              : keys.includes('R05')
                ? ['ground', 'deck', 'ground']
                : ['ground'];
        assert.deepEqual(t.tiers, t.reverse ? tiers.toReversed() : tiers, scope);
        const floor = t.end.tier === 'deck' ? span.top : elevation(district.values, a, b);
        assert(Number.isFinite(floor));
        near(t.end.h, floor, 1e-5, scope);
        const margin = t.route === 'spit' ? 0.3 : 0.6;
        assert(Number.isFinite(t.gap) && t.gap > margin, scope + ' margin ' + t.gap);
        assert(t.object && t.point.every(Number.isFinite));
        if (keys.includes('R06')) assert(Number.isFinite(t.head) && t.head > 2.9, scope);
        else assert.equal(t.head, null);
        const [x, y] = expected.at(t.reverse ? -1 : 0);
        const initial = t.start.tier === 'deck' ? span.top : elevation(district.values, x, y);
        near(t.start.h, initial, 1e-5, scope);
      }
    }
    const limits = { door: 'wall', water: 'shore', post: 'wall', fence: 'wall', rail: 'rail', pier: 'pier' };
    assert.deepEqual(
      client.blocked.map((t) => t.kind),
      Object.keys(limits)
    );
    for (const { kind, reason, obstacle, end, progress, distance } of client.blocked) {
      assert(reason && obstacle, kind);
      assert.equal(obstacle.object, limits[kind], kind);
      assert(progress > 0 && progress < distance - 0.2, kind);
      assert(obstacle.gap >= -1e-6 && obstacle.gap < (kind === 'water' ? 0.56 : 0.22), kind);
      assert.equal(end.tier, kind === 'rail' ? 'deck' : 'ground');
      if (kind === 'rail')
        assert(Math.abs(crossingCoordinates(end.x, end.y)[0]) + client.trials[0].radius <= span.clear);
      if (kind === 'pier')
        assert(Math.abs(crossingCoordinates(end.x, end.y)[1]) + client.trials[0].radius <= span.opening);
    }
  }
  approach({ walk, city });
  for (const a of walk.trials) {
    const b = city.trials.find((t) => t.route === a.route && t.mode === a.mode && t.reverse === a.reverse);
    near(a.end.h, b.end.h, 1e-4, a.route);
    assert.equal(a.end.tier, b.end.tier);
  }
}
