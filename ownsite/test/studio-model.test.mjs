import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cleaning,
  draftText,
  fitsTelegram,
  isPublicLink,
  launchPrice,
  limits,
  briefs,
  isDomain,
  letterDestination,
  shopEmail,
  shelfOrder,
  updatePrice,
  rental,
  shelves,
  supportPrice,
  telegram,
  telegramDestination,
  validateBrief,
} from '../public/studio/model.js';
import { renderStudio } from '../studio.mjs';

const services = ['marketplace', 'direct', 'ai-code', 'php2shell', 'support'];
const initial = (service) => (service === 'php2shell' ? 'магазин.рф' : 'Есть задача');

test('cleaning, nights and wood variants calculate the exact unconfirmed request', () => {
  assert.equal(cleaning(false).total, '5 000 ₽');
  assert.equal(cleaning(true).extra, '1 200 ₽');
  assert.equal(cleaning(true).summary, 'Уборка после ремонта, 50 м², 3 окна, ориентир 6 200 ₽');
  assert.equal(cleaning(false).summary, 'Уборка после ремонта, 50 м², ориентир 5 000 ₽');
  assert.match(rental('17'), /15–17 января 2027, 2 ночи, 4 гостя, одно место на парковке\..*\?$/);
  assert.match(rental('18'), /15–18 января 2027, 3 ночи, 4 гостя, одно место на парковке\..*\?$/);
  assert.throws(() => rental('19'), RangeError);
  assert.match(shelves('oak'), /из дуба в нишу 83 × 27 см\..*\?$/);
  assert.match(shelves('ash'), /из ясеня в нишу 83 × 27 см\..*\?$/);
  assert.throws(() => shelves('unknown'), RangeError);
});

test('all 18 shelves update both the estimate and the order without a real sale', () => {
  assert.equal(shelfOrder().summary, 'Полка из дуба, 80 × 20 см. Самовывоз. Итого 2 900 ₽.');
  for (const [length, base] of [
    ['60', 2400],
    ['80', 2900],
    ['100', 3400],
  ]) {
    for (const [wood, material, extra] of [
      ['oak', 'из дуба', 0],
      ['ash', 'из ясеня', 400],
    ]) {
      for (const [method, fee, delivery] of [
        ['pickup', 0, 'Самовывоз'],
        ['city', 500, 'Доставка по Ярославлю'],
        ['region', 900, 'Доставка по Ярославской области'],
      ]) {
        const { total, summary } = shelfOrder(length, wood, method);
        assert.equal(Number(total.replace(/\D/g, '')), base + extra + fee);
        assert.equal(summary, `Полка ${material}, ${length} × 20 см. ${delivery}. Итого ${total}.`);
      }
    }
  }
  assert.equal(shelfOrder('100', 'ash', 'city').total, '4 300 ₽');
  assert.throws(() => shelfOrder('10'), RangeError);
  assert.throws(() => shelfOrder('60', 'fir'), RangeError);
  assert.throws(() => shelfOrder('80', 'ash', 'constructor'), RangeError);
});

test('each service asks for just one answer and omits empty details and demo data', () => {
  assert.equal(telegram, 'https://t.me/evieer');
  assert.equal(launchPrice, '19 900 ₽');
  assert.equal(supportPrice, 'от 9 900 ₽/мес.');
  assert.equal(updatePrice, 'от 5 000 ₽');
  for (const service of services) {
    const { greeting, reply, questions, label, placeholder, error } = briefs[service];
    const html = renderStudio('', service);
    assert.equal(questions.length, service === 'marketplace' ? 3 : 5);
    for (const fragment of [reply, label, placeholder, telegram, ...questions])
      assert.ok(html.includes(fragment), fragment);
    assert.deepEqual(validateBrief({ service, answer: '  \n ' }), { answer: error });
    const answer = '  ' + initial(service) + '  ';
    assert.deepEqual(validateBrief({ service, answer }), {});
    const text = draftText({ service, answer });
    assert.equal(text, greeting + '\n' + answer.trim());
    assert.doesNotMatch(text, /6 200|5 000|окна|ноч[ьи]|83 × 27|января|Ссылка|Город|undefined/);
    const details = [' ', ' второй ответ ', '', '🧶', ' пятый '].slice(0, questions.length);
    assert.equal(
      draftText({ service, answer, details }),
      [
        text,
        ...(service === 'marketplace'
          ? [questions[1] + ' второй ответ']
          : [questions[1] + ' второй ответ', questions[3] + ' 🧶', questions[4] + ' пятый']),
      ].join('\n')
    );
  }
});

test('only marketplace honors launch intent; unknown intent uses the free review', () => {
  const values = { service: 'marketplace', answer: 'Полки', details: ['Размер?', '', 'Telegram'] };
  const expected = 'Полки\nЧто спрашивает покупатель? Размер?\nКак хотите получать заявки? Telegram';
  assert.equal(
    draftText(values),
    'Роман, добрый день! Хочу бесплатный разбор товара. Покажите пример поиска, экран сайта и заявку.\n' +
      expected
  );
  assert.equal(
    draftText({ ...values, intent: 'launch' }),
    'Роман, добрый день! Хочу обсудить запуск за 19 900 ₽. Давайте сверим объём, дополнительные расходы и дату старта.\n' +
      expected
  );
  assert.equal(draftText({ ...values, intent: '__proto__' }), draftText(values));
  for (const service of services.filter((key) => key !== 'marketplace')) {
    const other = { service, answer: initial(service) };
    assert.equal(draftText({ ...other, intent: 'launch' }), draftText(other));
  }
  assert.match(validateBrief({ ...values, answer: 'javascript: void(0)' }).answer, /публичную ссылку/);
});

test('the Bitrix answer accepts a domain, not credentials, paths, query strings or addresses', () => {
  for (const domain of [
    'shop.example.ru',
    'поддомен.Магазин.рф',
    'xn--80aairftm.xn--p1ai',
    'мой-магазин.рф',
  ]) {
    assert.ok(isDomain(domain), domain);
    assert.deepEqual(validateBrief({ service: 'php2shell', answer: ' ' + domain + ' ' }), {});
  }
  for (const answer of [
    'http://shop.ru',
    '//shop.ru',
    'shop.ru/',
    'a:b@shop.ru',
    'name@shop.ru',
    'shop.ru:443',
    'shop.ru:',
    'shop.ru?ref=12',
    'shop.ru#x',
    'shop.ru\\x',
    'shop.ru/?',
    'localhost',
    'shop..ru',
    'shop.ru.',
    'a_b.com',
    'shop.42',
    '-shop.ru',
    'shop-.ru',
    'два слова.рф',
    '123.0.0.1',
    '[::1]',
    'a'.repeat(64) + '.test',
    'x%2eexample.ru',
  ]) {
    assert.equal(isDomain(answer), false, answer);
    assert.equal(
      validateBrief({ service: 'php2shell', answer }).answer,
      'Укажите только домен, например shop.example.ru.',
      answer
    );
  }
  const text = 'Здравствуйте! & # вопрос? + % " <b>текст</b>\nмагазин.рф';
  const email = new URL(letterDestination(text));
  assert.equal(email.protocol, 'mailto:');
  assert.equal(email.pathname, shopEmail);
  assert.deepEqual(
    [...email.searchParams],
    [
      ['subject', 'Обновление PHP для 1С-Битрикс'],
      ['body', text],
    ]
  );
});

test('validation accepts description or public HTTP(S), never userinfo or repaired malformed URLs', () => {
  for (const service of ['marketplace', 'direct', 'support']) {
    assert.deepEqual(validateBrief({ service, answer: 'Уборка' }), {});
    for (const link of [
      'http://example.test',
      'HTTPS://пример.рф/заказ?окна=1&этаж=2#дом',
      'https://example.test/товар?foo=1@2&bar=3',
    ]) {
      assert.equal(isPublicLink(link), true, link);
      assert.deepEqual(validateBrief({ service, answer: link }), {});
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
      'https://localhost',
      'https://127.0.0.1/x',
      'https://example.local',
      'https://.',
      'https://..',
      'http://a..b/',
      'https://bad\u0000.example/',
      'https://example.test/\u007f',
    ]) {
      assert.equal(isPublicLink(link), false, link);
      assert.match(validateBrief({ service, answer: link }).answer, /публичную ссылку/);
    }
  }
});

test('trim before counting Unicode code points and keep the unabridged input', () => {
  assert.deepEqual(limits, { answer: 700, detail: 250 });
  for (const service of services) {
    const value = 'я'.repeat(699) + '🏡';
    if (service !== 'php2shell') {
      const data = { service, answer: ' ' + value + ' ' };
      assert.deepEqual(validateBrief(data), {});
      assert.ok(draftText(data).endsWith(value));
      assert.deepEqual(validateBrief({ service, answer: value + 'а' }), {
        answer: 'Укажите не больше 700 символов.',
      });
    }
    const details = Array(briefs[service].questions.length).fill(' ' + 'я'.repeat(249) + '🏡 ');
    const data = { service, answer: initial(service), details };
    assert.deepEqual(validateBrief(data), {});
    assert.equal(draftText(data).split('\n').length, 2 + details.length);
    for (let i = 0; i < details.length; i++) {
      const changed = details.with(i, details[i].trim() + 'ю');
      assert.deepEqual(validateBrief({ ...data, details: changed }), {
        ['detail-' + i]: 'Укажите не больше 250 символов.',
      });
    }
  }
});

test('one exact URL parameter or a clean chat when the encoded URL exceeds 1,800 characters', () => {
  const special = 'Привет! & # вопрос? + % " <b>текст</b>\nhttps://пример.рф/путь?я=3&б=7#контакт';
  const fit = 'a'.repeat(1800 - (telegram + '?text=').length);
  for (const text of [special, fit]) {
    assert.equal(fitsTelegram(text), true);
    const { href, mode } = telegramDestination(text);
    const url = new URL(href);
    assert.equal(mode, 'draft');
    assert.equal(url.origin + url.pathname, telegram);
    assert.equal(url.hash, '');
    assert.deepEqual([...url.searchParams], [['text', text]]);
  }
  for (const text of [fit + 'a', 'я'.repeat(300)]) {
    assert.equal(fitsTelegram(text), false);
    assert.deepEqual(telegramDestination(text), { mode: 'direct', href: telegram });
  }
});
