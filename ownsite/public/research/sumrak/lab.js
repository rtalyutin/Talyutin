import { CALIBRATION, PRESETS, solve, validate } from './model.js';
import { readNumber } from './session.js';
import { decimal, nameOf, symbol } from './dial.js';

const fields = [
  { key: 'N', title: 'Число узлов N', min: 6, max: 8, step: 1 },
  { key: 'q', title: 'Шаг к памяти q', unit: '%', min: 48, max: 52, step: 1 },
  { key: 'b', title: 'Степень b', min: 1, max: 2, step: 0.1 },
  { key: 'k1', title: 'Темп на узле 1', unit: '×', min: 2, max: 4, step: 0.1 },
  { key: 'pauseSec', title: 'Паузы речи', unit: 'с', min: 0, max: 20, step: 1 },
];
const nodeName = (n, N) => (N === 7 ? symbol(n, N) : nameOf(n, N));
const shown = (params, key) => (key === 'q' ? params.q * 100 : params[key]);

function fieldMarkup({ key, title, unit, min, max, step }) {
  return `<div class="lab-field">
    <label for="lab-${key}">${title}${unit ? `, ${unit}` : ''}</label>
    <div class="lab-inputs">
      <input type="range" min="${min}" max="${max}" step="${step}" name="${key}"
        aria-label="${title}, ползунок${unit ? `, ${unit}` : ''}">
      <input type="text" inputmode="${step === 1 ? 'numeric' : 'decimal'}" autocomplete="off"
        id="lab-${key}" aria-describedby="lab-error-${key}">
    </div>
    <span class="lab-error" id="lab-error-${key}" role="alert"></span>
  </div>`;
}

function sourceButton(id) {
  return `<button class="text-btn" type="button" data-source="${id}">${id.toUpperCase()}</button>`;
}

function labMarkup() {
  const { syllables, syllablesPerSec, sourceIds } = CALIBRATION;
  return `<div class="lab-head">
      <div>
        <div class="eyebrow">Опыт 03 · Лаборатория</div>
        <h1>Можно ли получить другое кольцо?</h1>
      </div>
      <button class="btn primary lab-apply" type="button">Применить к часам</button>
    </div>
    <div class="lab-presets" role="group" aria-label="Альтернативные миры">
      <span>Готовые условия</span>
      ${['six', 'base', 'eight']
        .map((id) => {
          const { N, q } = PRESETS[id];
          return `<button type="button" class="btn" data-preset="${id}">${N} / ${q * 100}%</button>`;
        })
        .join('')}
    </div>
    <div class="lab-fields">${fields.map(fieldMarkup).join('')}</div>
    <section class="lab-chain" aria-label="Развёрнутое кольцо">
      <h2>Вероятность дойти до конца N раньше, чем до 0</h2>
      <div class="lab-ends"><span></span><b>Одна Земля</b><span></span></div>
      <ol class="lab-probabilities"></ol>
      <h2>Среднее число шагов до Земли</h2>
      <ol class="lab-steps"></ol>
    </section>
    <div class="lab-checks">
      <section>
        <h2>Граница цвета</h2>
        <strong class="lab-color" role="status"></strong>
        <p class="lab-pair"></p>
        <p class="lab-crossing"></p>
        <p>Если считать смену цвета границей между волей и памятью, при q = 50% получаем
          <span class="lab-equation">3/N &lt; 0,5 &lt; 4/N</span>. Единственное целое решение — N = 7.</p>
        <div class="lab-sources">Основания ${sourceButton('s02')} ${sourceButton('s06')}</div>
      </section>
      <section>
        <h2>Разговор с Ариной</h2>
        <strong class="lab-speech" role="status"></strong>
        <div class="lab-window" aria-hidden="true"></div>
        <p class="lab-deviation"></p>
        <p>По этой сцене выбрана степень. В нашем разборе ${syllables} слогов.
          Принимаем за ориентир обычную речь, ${decimal(syllablesPerSec, 2)} слога/с.
          Длительность пауз — <span class="lab-pauses"></span> с. Время на Земле рассчитываем по темпу второго узла.</p>
        <div class="lab-sources">Источники ${sourceIds.map(sourceButton).join(' ')}</div>
      </section>
    </div>
    <p class="lab-conclusion">Все три готовых набора проходят обе проверки.
      Без симметрии этих двух признаков недостаточно, чтобы определить число слоёв.</p>
    <details class="lab-method">
      <summary>Как связаны шаги и секунды</summary>
      <p>Представим, что изменение шагает по цепи, пока не достигнет Земли.
        С вероятностью q оно идёт к N, с вероятностью 1 − q к нулю.
        Оба конца ведут в один мир. За p(n) примем шанс первым достичь N,
        за h(n) — среднее число шагов до любого конца.</p>
      <div class="lab-formulas">
        <div>p(0) = 0, p(N) = 1, h(0) = h(N) = 0</div>
        <div>p(n) = (1 − q) p(n − 1) + q p(n + 1)</div>
        <div>h(n) = 1 + (1 − q) h(n − 1) + q h(n + 1)</div>
      </div>
      <p>При равновероятном шаге p(n) = n/N и h(n) = n(N − n).
        По гипотезе, чем дольше изменение добирается до Земли, тем больше действий Иной
        успевает совершить за счёт Силы. Порядок причин и следствий сохраняется.</p>
      <p>K(n) показывает число местных секунд за одну земную. На Земле K = 1.
        Темп первого узла задаёт k₁, а степень b определяет, как логарифм темпа зависит от числа шагов.</p>
      <div class="lab-formulas">
        <div>K(n) = exp(ln(k₁) · (h(n) / h(1))<sup>b</sup>)</div>
        <div>Время круга на Земле = Σ (местные секунды на узле n / K(n))</div>
        <div>Показание часов = земные секунды × K(n)</div>
        <div>Время речи на Земле = (${syllables} / ${decimal(syllablesPerSec, 2)} + паузы) / K(2)</div>
      </div>
    </details>`;
}

function renderChain(chain, { p, h, N }) {
  const probabilities = chain.querySelector('.lab-probabilities');
  const steps = chain.querySelector('.lab-steps');
  if (probabilities.childElementCount !== N + 1) {
    chain.style.setProperty('--lab-nodes', N + 1);
    const ends = chain.querySelectorAll('.lab-ends span');
    ends[0].textContent = N === 7 ? 'Воля живых' : 'Начало';
    ends[1].textContent = N === 7 ? 'Память умерших' : 'Конец';
    probabilities.innerHTML = p
      .map((_, n) => `<li><b>${n === 0 ? 0 : n === N ? 'N' : symbol(n, N)}</b><span></span></li>`)
      .join('');
    steps.innerHTML = h.map(() => '<li><span></span></li>').join('');
  }

  // The maximum over the supported chains occurs at N = 8, q = 0.5.
  // Keep the bar scale fixed when switching between worlds.
  const height = 16;
  p.forEach((value, i) => {
    const probability = probabilities.children[i];
    const step = steps.children[i];
    const label = i === N || i === 0 ? `Земля, ${i}` : nodeName(i, N);
    const side = Math.abs(value - 0.5) <= 1e-9 ? 'neutral' : value < 0.5 ? 'left' : 'right';
    probability.dataset.side = step.dataset.side = side;
    probability.lastElementChild.textContent = decimal(value, 3);
    probability.setAttribute('aria-label', `${label}, вероятность ${decimal(value, 3)}`);
    step.firstElementChild.textContent = decimal(h[i], 2);
    step.setAttribute('aria-label', `${label}, шагов в среднем ${decimal(h[i], 2)}`);
    step.style.setProperty('--lab-height', `${(h[i] / height) * 100}%`);
  });
}

function renderColor(root, { N, color, p }) {
  const status = root.querySelector('.lab-color');
  const third = nodeName(3, N);
  const fourth = nodeName(4, N);
  status.dataset.fits = color === 'cross';
  status.textContent = {
    cross: 'Граница соблюдена',
    neutral: 'Нейтральный узел',
    miss: 'Граница сместилась',
  }[color];
  root.querySelector('.lab-pair').textContent =
    `p(${third}) = ${decimal(p[3], 3)} · p(${fourth}) = ${decimal(p[4], 3)}`;
  root.querySelector('.lab-crossing').textContent = {
    cross: 'Вероятность строго пересекает 0,5 между третьим и четвёртым узлами.',
    neutral: 'Вероятность ровно 0,5 на одном из узлов. Строгого пересечения нет.',
    miss: 'Обе вероятности по одну сторону от 0,5.',
  }[color];
}

function renderSpeech(root, { speech, speechFits, speechDeviation }, pauseSec) {
  const [min, max] = CALIBRATION.earthSecRange;
  const status = root.querySelector('.lab-speech');
  const digits = !speechFits && speechDeviation < 0.005 ? 5 : 2;
  status.dataset.fits = speechFits;
  status.textContent = `${decimal(speech, digits)} с на Земле`;
  root.querySelector('.lab-deviation').textContent = speechFits
    ? `Попадает в окно ${min}–${max} с`
    : `Окно ${min}–${max} с · На ${decimal(speechDeviation, digits)} с ${speech < min ? 'короче' : 'дольше'}`;
  root.querySelector('.lab-pauses').textContent = pauseSec;

  // Keep the entire prediction and the reference window on the same linear scale.
  const start = Math.min(speech, min) - 0.5;
  const span = Math.max(speech, max) + 0.5 - start;
  const scale = (value) => `${((value - start) / span) * 100}%`;
  const track = root.querySelector('.lab-window');
  track.style.setProperty('--lab-min', scale(min));
  track.style.setProperty('--lab-max', scale(max));
  track.style.setProperty('--lab-point', scale(speech));
}

export function mountLab(root, { params, change, go, source }) {
  root.innerHTML = labMarkup();
  const apply = root.querySelector('.lab-apply');
  const presets = root.querySelectorAll('[data-preset]');
  let current;
  let editing;

  apply.addEventListener('click', () => go('clocks'));
  for (const button of root.querySelectorAll('[data-source]')) {
    button.addEventListener('click', () => source(button.dataset.source));
  }
  for (const button of presets) {
    button.addEventListener('click', () => change({ ...PRESETS[button.dataset.preset] }));
  }

  const controls = fields.map(({ key }) => {
    const input = root.querySelector(`#lab-${key}`);
    const slider = root.querySelector(`[name="${key}"]`);
    const error = root.querySelector(`#lab-error-${key}`);
    function onInput(event) {
      let next;
      try {
        const value = readNumber(event.target.value);
        next = { ...current, [key]: key === 'q' ? value / 100 : value };
        validate(next);
      } catch (reason) {
        input.setAttribute('aria-invalid', 'true');
        error.textContent = reason.message;
        apply.disabled = true;
        return;
      }

      // change() synchronously sends the accepted preview back through update().
      // Do not replace the text being typed or disturb its caret.
      editing = event.target;
      try {
        change(next);
      } finally {
        editing = undefined;
      }
    }
    input.addEventListener('input', onInput);
    slider.addEventListener('input', onInput);
    return { key, slider, input, error };
  });

  function update(next) {
    const model = solve(next);
    if (!current || current.N !== next.N || current.q !== next.q) {
      renderChain(root.querySelector('.lab-chain'), model);
      renderColor(root, model);
    }
    current = next;
    for (const { key, input, slider, error } of controls) {
      const value = shown(next, key);
      slider.value = value;
      if (editing !== input) input.value = String(value).replace('.', ',');
      input.removeAttribute('aria-invalid');
      error.textContent = '';
    }
    apply.disabled = false;
    for (const button of presets) {
      const selected = fields.every(({ key }) => next[key] === PRESETS[button.dataset.preset][key]);
      button.setAttribute('aria-pressed', selected);
    }
    renderSpeech(root, model, next.pauseSec);
  }

  update(params);
  return update;
}
