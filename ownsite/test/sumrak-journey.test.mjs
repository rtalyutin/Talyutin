import { test } from 'node:test';
import assert from 'node:assert/strict';
import { solve, tour, PRESETS } from '../public/research/sumrak/model.js';
import { describe, seconds, explain } from '../public/research/sumrak/journey.js';

test('Иной читает результат пройденной минуты, даже когда часы готовы к следующей', () => {
  const model = solve(PRESETS.base);
  const position = tour(model, 60);
  assert.equal(position.node, 2);
  const pause = describe(model, position, false);
  assert.match(pause.chapter, /^I слой позади/);
  assert.deepEqual(pause.title, ['У вас 1 минута.', 'У друга 20 секунд.']);
  assert.match(pause.hint, /II слой/);
  assert.match(describe(model, position, true).title[0], /^II слой/);
  assert.match(describe(model, tour(model, 60.1), false).chapter, /Пауза/);
  const final = describe(model, tour(model, 360), false);
  assert.deepEqual(final.title, ['У вас 6 минут.', 'У друга 47,15 секунды.']);
  assert.match(explain(model), /20 секунд[\s\S]*81[\s\S]*0,74 секунды/);
});

test('Время и подсказки следуют за условиями, сюжеты принадлежат только семи слоям', () => {
  for (const params of Object.values(PRESETS)) {
    const model = solve(params);
    for (let i = 0; i < model.N; i++) {
      const cursor = tour(model, i * 60);
      const card = describe(model, cursor, false);
      const text = JSON.stringify(card);
      assert.doesNotMatch(text, /undefined|NaN|Infinity/);
      if (i === 0) assert.doesNotMatch(text, /47,15/);
      else assert.ok(card.title[1].includes(seconds(cursor.earth)));
      if (model.N !== 7) {
        assert.doesNotMatch(text, /кот |песк|плиты|мох|слое|слой/);
        if (i < model.N - 1) assert.match(describe(model, cursor, true).title[0], /^Узел/);
      }
    }
  }
  const extreme = solve(PRESETS.extreme);
  assert.match(describe(extreme, tour(extreme, 60), false).subtitle, /в 4 раза/);
  assert.doesNotMatch(describe(extreme, tour(extreme, 60), false).subtitle, /втрое/);
});

test('Секунды согласуются с видимым числом после округления', () => {
  assert.deepEqual([1, 2, 5, 11, 12, 14, 21, 22, 111, 121, 21.001, 22.84].map(seconds), [
    '1 секунда',
    '2 секунды',
    '5 секунд',
    '11 секунд',
    '12 секунд',
    '14 секунд',
    '21 секунда',
    '22 секунды',
    '111 секунд',
    '121 секунда',
    '21 секунда',
    '22,84 секунды',
  ]);
});
