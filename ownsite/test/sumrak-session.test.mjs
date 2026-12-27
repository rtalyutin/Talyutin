import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { solve, tour, compare } from '../public/research/sumrak/model.js';
import assert from 'node:assert/strict';
import { initial, parseLink, makeLink, applyParams, readNumber } from '../public/research/sumrak/session.js';

const catalog = { creatures: [{ id: 'cats', traits: [{ id: 'worlds' }] }] };
const link = '#v=1&mode=clocks&N=7&q=0.51&b=2&k1=3&a=3&z=4&earthSec=1&pauseSec=0&u=180&focus=3';

test('Sumrak v1 links restore the complete experiment and filter without playback', () => {
  const panel = { type: 'creature', creature: 'cats', trait: 'worlds', layers: [1, 2] };
  const { state } = parseLink(link, catalog);
  assert.deepEqual(state, {
    ...initial(),
    mode: 'clocks',
    params: { ...initial().params, q: 0.51 },
    u: 180,
    focus: 3,
  });
  assert.deepEqual(parseLink(makeLink(state, panel), catalog), { state, panel });
  assert.deepEqual(parseLink(link + '&panel=creatures&layers=2,2&creature=old', catalog), {
    state,
    panel: { type: 'creatures', layers: [2] },
  });
  assert.deepEqual(parseLink(link + '&creature=cats&trait=old', catalog), {
    state,
    panel: { type: 'creature', creature: 'cats' },
  });
  assert.equal(
    parseLink(link.replace('N=7', 'N=6') + '&panel=creatures&layers=2', catalog).panel.layers,
    undefined
  );
});

test('Sumrak rejects invalid sets as a whole and clamps a finite cursor', () => {
  for (const [from, to] of [
    ['v=1', 'v=3'],
    ['q=0.51', 'q=0.511'],
    ['b=2', 'b='],
    ['u=180', 'u=NaN'],
    ['z=4', 'z=3'],
    ['focus=3', 'focus=8'],
    ['clocks', 'test'],
    ['earthSec=1', 'earthSec=1.03'],
    ['a=3', 'a=2&a=3'],
    ['&k1=3', ''],
  ]) {
    const restored = parseLink(link.replace(from, to), catalog);
    assert.ok(restored.warning, from);
    assert.deepEqual(restored.state, initial());
  }
  assert.equal(parseLink(link.replace('u=180', 'u=470'), catalog).state.u, 360);
  assert.equal(readNumber(' 0,5 '), 0.5);
  for (const invalid of ['', '1,2.3', 'Infinity', '0x10', '1e100', 'a', null])
    assert.throws(() => readNumber(invalid));
});

test('Sumrak holds progress for speech pauses and maps Earth when N changes', () => {
  const state = { ...initial(), u: 180, a: 7, z: 6, focus: 7 };
  const paused = applyParams(state, { ...state.params, pauseSec: 12 });
  assert.equal(paused.u, 180);
  const six = applyParams(paused, { ...paused.params, N: 6 });
  assert.equal(six.u, 0);
  assert.equal(six.focus, 6);
  assert.notEqual(six.a, six.z);
  assert.equal(state.u, 180);
  assert.equal(state.params.N, 7);
});

test('Sumrak documentation links replay the three published experiments', async () => {
  const text = await readFile(new URL('../docs/sumrak.md', import.meta.url), 'utf8');
  const links = [...text.matchAll(/https:\/\/talyutin\.ru\/research\/sumrak\/(#v=1[^)]+)/g)];
  const states = links.map(([, hash]) => {
    const { state, warning } = parseLink(hash, catalog);
    assert.equal(warning, undefined);
    return state;
  });
  const [route, clocks, lab] = states;
  assert.deepEqual(
    states.map((s) => s.mode),
    ['tour', 'clocks', 'lab']
  );
  assert.equal(tour(solve(route.params), route.u).earth.toFixed(2), '23.58');
  assert.equal(compare(solve(clocks.params), clocks.a, clocks.z, clocks.earthSec).diff.toFixed(2), '6.67');
  assert.equal(solve(lab.params).speech.toFixed(5), '4.00415');
});
