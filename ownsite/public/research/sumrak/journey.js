import { tour } from './model.js';
import { compact, nameOf } from './dial.js';

const minutes = ['', '1 минута', '2 минуты', '3 минуты', '4 минуты', '5 минут', '6 минут', '7 минут'];
const locative = ['', 'первом', 'втором', 'третьем', 'четвёртом', 'пятом', 'шестом'];
const glimpses = [
  '',
  'Синий мох',
  'Кот у двери',
  'Бесцветные плиты',
  'Цветные песчинки',
  'Дышится легче',
  'Знакомая Луна',
];

// Short, spoiler-free details for each completed minute. No book events belong to alternate routes.
const details = [
  '',
  null,
  'На втором слое у двери мелькнул кот.',
  'На третьем слое под ногами бесцветные плиты.',
  'На четвёртом слое в песке проступают цвета.',
  'На пятом слое дышится легче.',
];

const place = (node, N) => (N === 7 ? 'На ' + locative[node] + ' слое' : 'В узле ' + node);
const speed = (rate) => (rate === 3 ? 'втрое' : 'в ' + compact(rate) + ' раза');

export function seconds(value) {
  const number = compact(value);
  // Grammar follows the value actually visible, including rounded fractions.
  const n = Number(number.replace(',', '.'));
  if (!Number.isInteger(n)) return number + ' секунды';
  if (n % 100 >= 11 && n % 100 <= 14) return number + ' секунд';
  const unit = n % 10;
  return number + (unit === 1 ? ' секунда' : unit >= 2 && unit <= 4 ? ' секунды' : ' секунд');
}

export function minuteAt(model, node) {
  const elapsed = 60 / model.K[node];
  return elapsed < 0.01 ? 'меньше сотой доли секунды' : seconds(elapsed);
}

export function rateHint(model, node) {
  const rate = compact(model.K[node]);
  return `×${rate} — за секунду в мире людей ваши часы отсчитают ${rate} с.`;
}

// A stop at an exact minute looks back at the layer left behind. The dial points forward.
export function describe(model, { local, earth, node }, playing) {
  const { N, K } = model;
  const count = N - 1;
  const scene = N === 7;
  const here = playing && !local ? 1 : node;
  const taken = Math.floor(local / 60);
  const done = taken === count;
  if (!local && !playing) {
    return {
      chapter: scene ? 'По «Дозорам»' : 'Другие условия',
      title: scene
        ? ['Минута в Сумраке.', 'А сколько в мире людей?']
        : ['Минута у вас.', 'А сколько у друга?'],
      subtitle: scene
        ? 'Вы — Иной из Ночного Дозора. Шагните в свою тень. На первом слое Сумрака ваши часы пойдут ' +
          speed(K[1]) +
          ' быстрее, чем у друга во дворе.'
        : 'На этом круге ' +
          N +
          ' точек вместе с Землёй. Проведите по минуте в каждой из остальных. У них нет названий из книг.',
      hint: place(1, N) + ' ' + rateHint(model, 1),
    };
  }
  if (!playing && local % 60 === 0) {
    const title = ['У вас ' + minutes[taken] + '.', 'У друга ' + seconds(earth) + '.'];
    let subtitle;
    if (done) {
      subtitle =
        'Вы снова во дворе. Друг ждал вас ' +
        (compact(earth) === '60' ? 'ровно минуту' : earth < 60 ? 'меньше минуты' : 'больше минуты') +
        '. Это наш расчёт по мотивам «Дозоров». В книгах такого замера нет.';
    } else if (taken === 1) {
      subtitle =
        place(1, N) +
        ' ваши часы идут ' +
        speed(K[1]) +
        ' быстрее. ' +
        (K[1] === 3
          ? 'Пока друг скажет «раз», вы успеете сказать «раз, два, три».'
          : 'Разделите свои 60 секунд на ' + compact(K[1]) + ', чтобы узнать время друга.');
    } else {
      subtitle =
        (scene ? details[taken] + ' За' : place(taken, N) + ' за') +
        ' эту минуту часы друга отсчитали ещё ' +
        minuteAt(model, taken) +
        '.';
    }
    return {
      chapter: done ? 'Вы вернулись' : nameOf(taken, N) + ' позади',
      title,
      subtitle,
      hint: done
        ? 'В мире людей ваши часы снова идут вровень с часами друга.'
        : 'Дальше — ' + nameOf(here, N) + '. ' + rateHint(model, here),
    };
  }
  return {
    chapter: (playing ? 'В пути' : 'Пауза') + ' · ' + here + ' из ' + count,
    title: [nameOf(here, N), scene ? glimpses[here] : 'Часы Иного'],
    subtitle: 'Пока у вас проходит минута, у друга — ' + minuteAt(model, here) + '.',
    hint: rateHint(model, here),
  };
}

export function renderStops(table, model, selectNode) {
  const { N } = model;
  table.replaceChildren();
  for (let n = 1; n < N; n++) {
    const row = table.insertRow();
    const label = document.createElement('th');
    label.scope = 'row';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'text-btn';
    button.textContent = nameOf(n, N);
    button.addEventListener('click', () => selectNode(n));
    label.append(button);
    row.append(label);
    row.insertCell().textContent = n + ' мин';
    row.insertCell().textContent = compact(tour(model, n * 60).earth) + ' с';
  }
}

export function explain(model) {
  return (
    'Вы прожили каждую из них. ' +
    place(1, model.N) +
    ' ваши часы идут ' +
    speed(model.K[1]) +
    ' быстрее. Делим минуту на ' +
    compact(model.K[1]) +
    ' и получаем ' +
    minuteAt(model, 1) +
    ' на часах друга. ' +
    place(3, model.N) +
    ' делим уже на ' +
    compact(model.K[3]) +
    '. Выходит ' +
    minuteAt(model, 3) +
    '.'
  );
}
