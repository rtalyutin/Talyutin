import { CALIBRATION, PRESETS, solve, validate } from './model.js';
import { readNumber } from './session.js';
import { compact, decimal, nameOf, symbol } from './dial.js';

const fields = [
  { key: 'N', title: 'Точек вместе с Землёй, N', min: 6, max: 8, step: 1 },
  { key: 'q', title: 'Шанс шага к памяти, q', unit: '%', min: 48, max: 52, step: 1 },
  { key: 'b', title: 'Степень в формуле, b', min: 1, max: 2, step: 0.1 },
  { key: 'k1', title: 'Скорость первых часов', unit: '×', min: 2, max: 4, step: 0.1 },
  { key: 'pauseSec', title: 'Паузы в разговоре', unit: 'с', min: 0, max: 20, step: 1 },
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
  const title = {
    s02: 'Арина о Сумраке',
    s06: 'Тренировка у Гесера',
    s08: 'Начало разговора',
    s09: 'Оценка Антона',
    s10: 'Скорость речи',
  };
  return `<button class="text-btn" type="button" data-source="${id}">${title[id]} · ${id.toUpperCase()}</button>`;
}

function labMarkup() {
  const { syllables, syllablesPerSec, sourceIds } = CALIBRATION;
  return `<div class="lab-head">
      <div class="eyebrow">По «Дозорам» · Проверяем наш расчёт</div>
      <h1>Сколько длился разговор с Ариной?</h1>
      <p>В «Сумеречном Дозоре» Антон Городецкий и ведьма Арина успевают поговорить на втором слое.
        По прикидке Антона, в мире людей прошло всего <strong>3–4 секунды</strong>. Могли они уложиться?</p>
    </div>
    <div class="lab-checks">
      <section>
        <h2>В Сумраке</h2>
        <strong class="lab-voice"></strong>
        <p>Столько заняли бы реплики при обычной скорости речи с учётом пауз.</p>
        <button type="button" class="btn primary" id="try-pause"></button>
        ${fieldMarkup(fields.find(({ key }) => key === 'pauseSec'))}
      </section>
      <section>
        <h2>В мире людей</h2>
        <strong class="lab-speech" role="status"></strong>
        <p class="lab-deviation"></p>
        <div class="lab-window" aria-hidden="true"></div>
        <p class="lab-window-key">Светлая точка — наш расчёт. Зелёная полоса — оценка Антона.</p>
        <p class="lab-translation"></p>
      </section>
    </div>
    <details class="lab-method">
      <summary>Как мы засекли время по тексту?</summary>
      <p>Мы насчитали в репликах ${syllables} слогов. По исследованию обычной русской речи
        взяли среднюю скорость ${decimal(syllablesPerSec, 2)} слога в секунду. Прибавили паузы
        и разделили на скорость часов во второй точке круга.</p>
      <p>Именно по этой сцене мы выбрали степень в формуле. Совпадение с ней само по себе не доказывает, что формула верна.</p>
      <div class="lab-sources">${sourceIds.map(sourceButton).join(' ')}</div>
    </details>
    <section class="lab-colour-story">
      <div class="eyebrow">Ещё одна подсказка · «Последний Дозор»</div>
      <h2>Почему именно семь слоёв?</h2>
      <p>На тренировке у Гесера Антон видит на третьем слое бесцветные плиты.
        На четвёртом уже можно разглядеть цвет песчинок.
        Арина связывает волю Сумрака с живыми, а память — с умершими.</p>
      <p>Предположим, что цвет возвращается там, где память берёт верх над волей.
        Представьте, что след заклинания шагает по кругу. Каждый раз он идёт либо в сторону воли,
        либо в сторону памяти.</p>
      <p>Выберите, сколько точек будет на круге вместе с Землёй. Процент показывает, как часто
        след будет двигаться к памяти. Во всех трёх примерах Иные говорят без пауз.</p>
      <div class="lab-presets" role="group" aria-label="Готовые примеры с разным числом точек и шансом шага к памяти">
        ${['six', 'base', 'eight']
          .map((id) => {
            const { N, q } = PRESETS[id];
            return `<button type="button" class="btn" data-preset="${id}">${N} точек · ${Math.round(q * 100)}%</button>`;
          })
          .join('')}
      </div>
      <p class="lab-world"></p>
      <div class="lab-verdict">
        <h3 class="lab-color" aria-live="polite"></h3>
        <p class="lab-crossing"></p>
        <p class="lab-result"></p>
      </div>
      <p>Без пауз все три примера сходятся с обеими сценами.
        Из этих двух сцен можно вывести число семь, только если считать шаги в обе стороны равновероятными.</p>
      <div class="lab-sources">${sourceButton('s02')} ${sourceButton('s06')}</div>
    </section>
    <details class="lab-method" id="model-controls">
      <summary>Изменить правила и посмотреть графики</summary>
      <p>Представьте след заклинания. На каждом шаге он переходит к соседней точке.
        В одну сторону круг ведёт к воле, в другую — к памяти. С обоих концов попадаем на Землю.
        Чем дольше след идёт до Земли, тем быстрее, по нашей гипотезе, идут часы Иного.</p>
      <div class="lab-fields">${fields
        .filter(({ key }) => key !== 'pauseSec')
        .map(fieldMarkup)
        .join('')}</div>
      <section class="lab-chain" aria-label="Круг в виде прямой">
        <h2>Шанс дойти до правого конца раньше левого</h2>
        <div class="lab-ends"><span></span><b>Одна Земля</b><span></span></div>
        <ol class="lab-probabilities"></ol>
        <h2>Среднее число шагов до Земли</h2>
        <ol class="lab-steps"></ol>
      </section>
      <p class="lab-pair"></p>
      <p>Граница цвета по нашему правилу проходит строго между третьей и четвёртой точками,
        если для первой шанс меньше половины, для второй — больше. При равных шансах шага
        <span class="lab-equation">3/N &lt; 0,5 &lt; 4/N</span>. Единственное целое решение — N = 7.</p>
    </details>
    <details class="lab-method">
      <summary>Посмотреть формулы</summary>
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
    </details>
    <button class="btn primary lab-apply" type="button">К сравнению часов →</button>`;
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
    cross: 'Цвет возвращается в нужном месте',
    neutral: 'Воля и память сравнялись',
    miss: 'Граница цвета сместилась',
  }[color];
  root.querySelector('.lab-pair').textContent =
    `p(${third}) = ${decimal(p[3], 3)} · p(${fourth}) = ${decimal(p[4], 3)}`;
  root.querySelector('.lab-crossing').textContent = {
    cross: 'В третьей точке сильнее воля, в четвёртой — память. Получилось как в сцене с песчинками.',
    neutral:
      'В ' +
      (Math.abs(p[3] - 0.5) <= 1e-9 ? 'третьей' : 'четвёртой') +
      ' точке шансы равны. Граница попала на саму точку.',
    miss:
      'В обеих точках сильнее ' +
      (p[3] > 0.5 ? 'память' : 'воля') +
      '. Цвет должен был бы вернуться в другом месте.',
  }[color];
}

function renderSpeech(root, { speech, speechFits, speechDeviation, K }, pauseSec) {
  const {
    earthSecRange: [min, max],
    syllables,
    syllablesPerSec,
  } = CALIBRATION;
  const status = root.querySelector('.lab-speech');
  const nearEdge = !speechFits && speechDeviation < 0.005;
  const digits = nearEdge ? 5 : 2;
  status.dataset.fits = speechFits;
  status.textContent = `${decimal(speech, digits)} с`;
  root.querySelector('.lab-voice').textContent = compact(syllables / syllablesPerSec + pauseSec) + ' с';
  root.querySelector('.lab-deviation').textContent = speechFits
    ? 'Уложились в ' + min + '–' + max + ' секунды, как и считал Антон.'
    : nearEdge
      ? 'Чуть ' +
        (speech < min ? 'меньше трёх' : 'больше четырёх') +
        ' секунд. Разница всего ' +
        decimal(speechDeviation * 1000, 2) +
        ' миллисекунды. Антон оценивал время на глаз.'
      : 'Вышло на ' +
        decimal(speechDeviation, digits) +
        ' с ' +
        (speech < min ? 'меньше' : 'больше') +
        ', чем предполагал Антон.';
  root.querySelector('.lab-translation').textContent =
    'Чтобы узнать, сколько прошло снаружи, делим время разговора на ' +
    compact(K[2]) +
    '. Во столько раз наши часы быстрее обычных.';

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
  const tryPause = root.querySelector('#try-pause');
  tryPause.addEventListener('click', () =>
    change({ ...current, pauseSec: current.pauseSec === 12 ? 0 : 12 })
  );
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
    tryPause.textContent = next.pauseSec === 12 ? 'Убрать паузу' : 'Что, если помолчать 12 секунд?';
    root.querySelector('.lab-world').textContent =
      'Сейчас на круге ' +
      next.N +
      ' точек вместе с Землёй. Шанс шага к памяти — ' +
      Math.round(next.q * 100) +
      '%.';
    root.querySelector('.lab-result').textContent =
      model.speechFits && model.color === 'cross'
        ? 'Обе сцены согласуются с нашими правилами.'
        : model.speechFits
          ? 'Сходится только время разговора.'
          : model.color === 'cross'
            ? 'Совпала только граница цвета.'
            : 'Ни одна из двух проверок не прошла.';
    renderSpeech(root, model, next.pauseSec);
  }

  update(params);
  return update;
}
