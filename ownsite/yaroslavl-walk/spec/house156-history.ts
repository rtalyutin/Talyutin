import assert from 'node:assert/strict';
import test from 'node:test';
import { aftermath, dating, houseHistory } from '../src/house156/history.ts';

test('the earlier building is mentioned without assigning it a construction year or a model', () => {
  for (const year of [1010, 1209]) {
    const history = houseHistory(year);
    assert.equal(history.state, 'before');
    assert.equal(history.standing, false);
    assert.match(history.caption, /не показан/);
  }
  for (const year of [1210, 1215, 1221, 1224]) {
    const history = houseHistory(year);
    assert.equal(history.state, 'predecessor');
    assert.equal(history.standing, false);
    assert.match(history.caption, /ранней постройки № 180.*неизвестно/);
  }
});

test('the first view is provisional and the dates of the logs are explained separately', () => {
  const first = houseHistory(1225);
  assert.equal(first.state, 'first');
  assert.equal(first.standing, true);
  assert.match(first.caption, /1225 год выбран условно\. Точный год постройки неизвестен/);
  assert.match(dating[0], /№ 180.*№ 156.*1223 и 1225.*№ 56.*вероятно/);
  assert.match(dating[1], /четыре дубовых образца.*не удалось датировать.*неизвестно/);
  for (const year of [1230, 1235]) {
    const history = houseHistory(year);
    assert.equal(history.state, 'standing');
    assert.equal(history.standing, true);
    assert.match(history.caption, /мог выглядеть дом.*до разорения Ярославля в 1238 году/);
  }
});

test('burial follows the destruction, with no surviving model in later views', () => {
  const destroyed = houseHistory(1238);
  assert.equal(destroyed.state, 'destroyed');
  assert.equal(destroyed.standing, false);
  assert.match(destroyed.caption, /В 1238 году дом был разрушен.*Позднее.*в его погребе захоронили погибших/);
  assert.match(aftermath, /участок.*неизвестно.*дату захоронения/);
  for (const year of [1240, 1911, 2026]) {
    const history = houseHistory(year);
    assert.equal(history.state, 'later');
    assert.equal(history.standing, false);
    assert.match(history.caption, /Дом погиб в 1238 году.*предполагаемый облик/);
  }
});
