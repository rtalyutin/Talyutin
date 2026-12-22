import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleaning,
  draftText,
  isPublicLink,
  launchPrice,
  limits,
  niches,
  rental,
  shelves,
  supportPrice,
  telegram,
  telegramDestination,
  validateBrief,
} from '../public/studio/model.js';
import { renderStudio } from '../studio.mjs';

const empty = { topic: 'launch', niche: '', city: '', link: '', task: '' };

test('cleaning, nights and wood variants calculate the exact unconfirmed request', () => {
  assert.equal(cleaning(false).total, '5 000 ₽');
  assert.equal(cleaning(true).extra, '1 200 ₽');
  assert.equal(cleaning(true).summary, 'Уборка после ремонта, 50 м², 3 окна, ориентир 6 200 ₽');
  assert.match(cleaning(false).summary, /без мойки окон, ориентир 5 000 ₽/);
  assert.match(rental('17').summary, /15–17 января 2027, 2 ночи, 4 гостя, одно место на парковке\..*\?$/);
  assert.match(rental('18').summary, /15–18 января 2027, 3 ночи, 4 гостя, одно место на парковке\..*\?$/);
  assert.throws(() => rental('19'), RangeError);
  assert.match(shelves('oak').summary, /из дуба в нишу 83 × 27 см\..*\?$/);
  assert.match(shelves('ash').summary, /из ясеня в нишу 83 × 27 см\..*\?$/);
  assert.throws(() => shelves('unknown'), RangeError);
});

test('one shared offer and contact, no demo conditions or empty labels in drafts', () => {
  assert.equal(telegram, 'https://t.me/evieer');
  assert.equal(launchPrice, '19 900 ₽');
  assert.equal(supportPrice, 'от 9 900 ₽/мес.');
  const html = renderStudio('', 'direct');
  for (const fragment of [telegram, launchPrice, supportPrice, ...Object.values(niches)]) {
    assert.ok(html.includes(fragment), fragment);
  }
  for (const [topic, firstLine] of [
    ['launch', 'Здравствуйте! Хочу обсудить запуск сайта за 19 900 ₽.'],
    ['support', 'Здравствуйте! Хочу уточнить условия сопровождения сайта от 9 900 ₽/мес.'],
  ]) {
    for (const niche of ['', ...Object.keys(niches)]) {
      const text = draftText({ ...empty, topic, niche, task: 'Доставка' });
      assert.equal(text.split('\n')[0], firstLine);
      assert.equal(text.includes('Сфера'), !!niche);
      assert.match(text, /Доставка/);
      assert.doesNotMatch(text, /6 200|5 000|окна|ноч[ьи]|83 × 27|января|Ссылка|Город|undefined/);
    }
  }
});

test('validation accepts description or public HTTP(S), never userinfo or repaired malformed URLs', () => {
  assert.deepEqual(validateBrief({ ...empty, task: '  \n ' }), {
    link: 'Добавьте ссылку или коротко опишите задачу',
  });
  assert.deepEqual(validateBrief({ ...empty, task: 'Уборка' }), {});
  for (const link of [
    'http://example.test',
    'HTTPS://пример.рф/заказ?окна=1&этаж=2#дом',
    'https://example.test/товар?foo=1@2&bar=3',
  ]) {
    assert.equal(isPublicLink(link), true, link);
    assert.deepEqual(validateBrief({ ...empty, link }), {});
  }
  for (const link of [
    'javascript:1',
    'data:text/html,test',
    'file:///path',
    'tel:1',
    '//example.test',
    'https://',
    'https://user@example.test',
    'https://@example.test',
    'https://u:p@example.test',
    'http:example.test',
    'https:///example.test',
    'https://a\\b',
    'https://example.test:123456',
    'https://a. b',
    'https://example.test\n/second',
    'https://.',
    'https://..',
    'http://a..b/',
    'https://bad\u0000.example/',
    'https://example.test/\u007f',
  ]) {
    assert.equal(isPublicLink(link), false, link);
    assert.deepEqual(validateBrief({ ...empty, link, task: 'Есть описание' }), {
      link: 'Нужна открытая ссылка с https:// или http://',
    });
  }
});

test('length limits apply to the unabridged input and count astral characters once', () => {
  assert.deepEqual(limits, { city: 80, link: 500, task: 300 });
  for (const [key, count] of Object.entries(limits)) {
    const prefix = key === 'link' ? 'https://example.test/' : '';
    const value = prefix + 'я'.repeat(count - prefix.length - 1) + '🏡';
    const answers = { ...empty, task: 'Описание', [key]: value };
    assert.deepEqual(validateBrief(answers), {});
    assert.ok(draftText(answers).includes(value));
    assert.deepEqual(Object.keys(validateBrief({ ...answers, [key]: value + 'а' })), [key]);
  }
});

test('one exact URL parameter or a clean chat when the encoded URL exceeds 1,800 characters', () => {
  const special = 'Привет! & # вопрос? + % " <b>текст</b>\nhttps://пример.рф/путь?я=3&б=7#контакт';
  const fit = 'a'.repeat(1800 - (telegram + '?text=').length);
  for (const text of [special, fit]) {
    const { href, mode } = telegramDestination(text);
    const url = new URL(href);
    assert.equal(mode, 'draft');
    assert.equal(url.origin + url.pathname, telegram);
    assert.equal(url.hash, '');
    assert.deepEqual([...url.searchParams], [['text', text]]);
  }
  for (const text of [fit + 'a', 'я'.repeat(300)]) {
    assert.deepEqual(telegramDestination(text), { mode: 'direct', href: telegram });
  }
});
