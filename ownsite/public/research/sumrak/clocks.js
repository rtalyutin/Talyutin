import { compare, solve } from './model.js';
import { compact, decimal, nameOf, symbol, time } from './dial.js';
import { seconds } from './journey.js';

export const pairs = (N) => ({ first: [N, 1], deep: [1, 3], middle: [3, 4] });

function shortTime(value) {
  const ticks = Math.round(value * 100);
  if (ticks >= 360000) return time(value) + ' ч';
  const minutes = Math.floor(ticks / 6000);
  const rest = ticks % 6000;
  if (!minutes) return seconds(value);
  return minutes + ' мин' + (rest ? ' ' + compact(rest / 100) + ' с' : '');
}

function takeaway({ A, B, diff }, { a, z, earthSec }, { N }) {
  const outside = 'В мире людей — ' + seconds(earthSec) + '. ';
  if (!diff) return outside + 'У каждого Иного — ' + shortTime(A) + '.';
  const faster = A > B ? a : z;
  const place = N === 7 ? 'На ' + symbol(faster, N) + ' слое' : 'В узле ' + faster;
  if (a === N || z === N) return outside + place + ' — ' + shortTime(Math.max(A, B)) + '.';
  return outside + place + ' вы успеете больше.';
}

function whyTogether(state, model) {
  const { N } = model;
  if (state.params.q !== 0.5) return '';
  const mirrored = state.a + state.z === N;
  if (!mirrored) return '';
  return 'Одна точка справа от Земли, другая слева. До Земли одинаковое число шагов. В нашей модели при равных шансах шага часы идут вровень.';
}

function duration(seconds) {
  if (seconds > 0 && seconds < 0.005) return 'меньше 0,01 с';
  return seconds >= 3600 ? time(seconds) + ' ч' : decimal(seconds) + ' с';
}

function speechTime(model) {
  const hidden = !model.speechFits && ['3,00', '4,00'].includes(decimal(model.speech));
  return decimal(model.speech, hidden ? 5 : 2) + ' с';
}

export function readings(root, state, model, previous) {
  const { a, z, earthSec, params } = state;
  const { N } = model;
  const { A, B, diff } = compare(model, a, z, earthSec);
  const old = previous && compare(solve(previous.params), previous.a, previous.z, previous.earthSec);
  const max = Math.max(A, B, old?.A ?? 0, old?.B ?? 0);
  function scale(label, node, value, before, color) {
    const row = label === 'A' ? '' : ' second';
    const width = (n) => (n / max) * 100;
    return (
      '<div class="readout' +
      row +
      '"><span>' +
      label +
      ' · ' +
      nameOf(node, N) +
      '</span><strong>' +
      duration(value) +
      '</strong></div>' +
      '<svg class="track" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">' +
      '<rect y="1" width="' +
      width(value) +
      '" height="10" fill="' +
      color +
      '"/>' +
      (before
        ? '<rect y="1" width="' +
          width(before) +
          '" height="10" fill="none" stroke="#fff" vector-effect="non-scaling-stroke" stroke-dasharray="4 2"/>'
        : '') +
      '</svg>'
    );
  }
  const same = duration(A) === duration(B) && diff > 0;
  const symmetry = whyTogether(state, model);
  root.innerHTML =
    scale('A', a, A, old?.A, '#a1f2d6') +
    scale('B', z, B, old?.B, '#ffb888') +
    '<div class="comparison-answer" role="status"><strong class="difference">' +
    (diff ? 'Разница ' + duration(diff) : 'Часы совпали · разница 0,00 с') +
    '</strong><p>' +
    takeaway({ A, B, diff }, state, model) +
    '</p></div>' +
    (same
      ? '<details><summary>Числа совпали при округлении</summary>Разница до округления — ' +
        String(diff).replace('.', ',') +
        ' с.</details>'
      : '') +
    (old
      ? '<p>Пунктир показывает прошлый результат. На часах A было ' +
        duration(old.A) +
        ', на B — ' +
        duration(old.B) +
        '.</p>'
      : '') +
    (symmetry ? '<p>' + symmetry + '</p>' : '') +
    (params.b === 1 && symmetry
      ? '<p>Даже без квадрата в формуле часы совпали. Изменилось только число секунд.</p>'
      : '');
  return diff;
}

export function showClocks(state, model, previous, target) {
  const { N, q, b, k1, pauseSec } = state.params;
  for (const key of ['a', 'z']) {
    const select = document.getElementById(key);
    if (select.length !== N)
      select.replaceChildren(...Array.from({ length: N }, (_, i) => new Option(nameOf(i + 1, N), i + 1)));
    select.value = state[key];
    for (const option of select.options)
      option.disabled = Number(option.value) === state[key === 'a' ? 'z' : 'a'];
    document
      .querySelector('[data-target="' + key + '"]')
      .setAttribute('aria-pressed', String(key === target));
  }
  const interval = document.getElementById('interval');
  if (document.activeElement !== interval) {
    interval.value = decimal(state.earthSec, 1);
    interval.removeAttribute('aria-invalid');
    document.getElementById('interval-error').hidden = true;
  }
  document.getElementById('signal').value = state.earthSec;
  document.getElementById('pair-list').textContent = N === 7 ? 'Существа слоёв' : 'Все существа';
  const diff = readings(document.getElementById('readings'), state, model, previous);
  document.getElementById('impact').textContent =
    diff === 0
      ? 'Часы A и B показывают одно и то же время.'
      : 'Теперь часы расходятся на ' + duration(diff) + '.';
  const examples = pairs(N);
  for (const button of document.querySelectorAll('[data-pair]')) {
    const [a, z] = examples[button.dataset.pair];
    button.textContent = (a === N ? 'Земля' : symbol(a, N)) + ' и ' + symbol(z, N);
    button.setAttribute('aria-pressed', String(state.a === a && state.z === z && state.earthSec === 1));
  }
  document.getElementById('shift').disabled = q === 0.51;
  document.getElementById('shift').textContent = q > 0.51 ? 'Уменьшить до 51%' : 'Усилить до 51%';
  document.getElementById('balance').disabled = q === 0.5;
  const memory = Math.round(q * 100);
  document.getElementById('bias').textContent =
    'В среднем из 100 шагов ' +
    memory +
    ' ведут к памяти, ' +
    (100 - memory) +
    ' — к воле. ' +
    (q === 0.5
      ? 'Попробуйте отдать памяти ещё один шаг.'
      : 'Разговор с Ариной в мире людей занял бы ' +
        speechTime(model) +
        '. ' +
        (model.speechFits
          ? 'Это укладывается в оценку Антона от 3 до 4 секунд.'
          : 'Это за пределами оценки Антона от 3 до 4 секунд.'));
  let reasoning =
    'За один шаг след заклинания переходит к соседней точке. Среднее число шагов до Земли от A — ' +
    compact(model.h[state.a]) +
    ', от B — ' +
    compact(model.h[state.z]) +
    '.';
  if (N === 7 && state.a + state.z === 4 && q === 0.5 && b === 2) {
    reasoning +=
      ' Проверка квадрата для I и III. h(III) = 2h(I), поэтому K(III) = K(I)⁴ = ' +
      compact(k1) +
      '⁴ = ' +
      compact(model.K[3]) +
      '.';
  }
  document.getElementById('steps-clock').textContent = reasoning;
  document.getElementById('conditions').textContent =
    'Условия расчёта — ' +
    N +
    ' точек, шанс шага к памяти q = ' +
    Math.round(q * 100) +
    '%, степень b = ' +
    decimal(b, 1) +
    ', начальный темп ×' +
    compact(k1) +
    ', паузы ' +
    pauseSec +
    ' с. Для опыта без квадрата вернём семь слоёв, q = 50%, темп ×3 и нулевые паузы. Сравним III и IV за 1 с при b = 1.';
}
