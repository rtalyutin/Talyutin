import { compare, solve } from './model.js';
import { decimal, nameOf, time } from './dial.js';

function duration(seconds) {
  return seconds >= 3600 ? time(seconds) + ' ч' : decimal(seconds) + ' с';
}

function speechTime(model) {
  const hidden = !model.speechFits && ['3,00', '4,00'].includes(decimal(model.speech));
  return decimal(model.speech, hidden ? 5 : 2) + ' с';
}

export function readings(root, state, model, previous) {
  const { a, z, earthSec, params } = state;
  const { N, h } = model;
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
  const mirrored = Math.abs(h[a] - h[z]) < 1e-9;
  const same = duration(A) === duration(B) && diff > 0;
  let why = mirrored
    ? (N === 7
        ? 'От каждого из этих слоёв до Земли в среднем '
        : 'От каждого из этих узлов до Земли в среднем ') +
      decimal(h[a], Number.isInteger(h[a]) ? 0 : 2) +
      ' шагов. Симметрия даёт одинаковый темп.'
    : 'Среднее число шагов до Земли от A — ' + decimal(h[a]) + ', от B — ' + decimal(h[z]) + '.';
  if (mirrored && params.b === 1) why += ' Без квадрата часы по-прежнему совпадают, меняется только темп.';
  if (N === 7 && a + z === 4 && params.q === 0.5 && params.b === 2)
    why +=
      ' Проверка квадрата даёт h(III) = 2h(I), поэтому K(III) = K(I)⁴ = ' +
      decimal(params.k1, 1) +
      '⁴ = ' +
      decimal(model.K[3]) +
      '.';
  root.innerHTML =
    scale('A', a, A, old?.A, '#a1f2d6') +
    scale('B', z, B, old?.B, '#ffb888') +
    '<strong class="difference">Разница ' +
    duration(diff) +
    '</strong>' +
    (same
      ? '<details><summary>Числа совпали при округлении</summary>Разница до округления — ' +
        String(diff).replace('.', ',') +
        ' с.</details>'
      : '') +
    (old
      ? '<p>Пунктир — предыдущий опыт. A · ' + duration(old.A) + ', B · ' + duration(old.B) + '.</p>'
      : '') +
    '<p>' +
    why +
    '</p><p>Речь Арины займёт ' +
    speechTime(model) +
    ' на Земле. ' +
    (model.speechFits ? 'В пределах 3–4 с.' : 'За пределами 3–4 с.') +
    '</p>';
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
  document.getElementById('comparison').textContent =
    diff === 0 ? 'Почему часы совпали?' : 'Насколько разойдутся часы?';
  document.getElementById('shift').disabled = q === 0.51;
  document.getElementById('conditions').textContent =
    'Сейчас ' +
    N +
    ' узлов, q = ' +
    Math.round(q * 100) +
    '%, b = ' +
    decimal(b, 1) +
    ', темп ×' +
    decimal(k1, 1) +
    ', паузы ' +
    pauseSec +
    ' с. Сдвиг задаёт q = 51%. Без квадрата сравним III и IV за 1 с при 7 узлах, q = 50%, b = 1, темпе ×3 и без пауз.';
}
