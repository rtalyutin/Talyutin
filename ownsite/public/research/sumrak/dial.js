const numerals = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
export const decimal = (n, places = 2) => n.toFixed(places).replace('.', ',');
export const compact = (n) =>
  decimal(n)
    .replace(/,00$/, '')
    .replace(/(,\d)0$/, '$1');
export const symbol = (n, N) => (N === 7 ? numerals[n] : n === N ? 'Земля' : String(n));
export const nameOf = (n, N) => (n === N ? 'Земля' : N === 7 ? numerals[n] + ' слой' : 'Узел ' + n);

export function time(seconds) {
  const ticks = Math.round(seconds * 100);
  const two = (n) => String(n).padStart(2, '0');
  const hours = Math.floor(ticks / 360000);
  return (
    (hours ? two(hours) + ':' : '') +
    two(Math.floor(ticks / 6000) % 60) +
    ':' +
    two(Math.floor(ticks / 100) % 60) +
    ',' +
    two(ticks % 100)
  );
}

const tau = Math.PI * 2;
function point(fraction, radius) {
  const angle = tau * fraction;
  return [300 + Math.sin(angle) * radius, 300 - Math.cos(angle) * radius];
}
function ticks(count, radius, length) {
  let d = '';
  for (let i = 0; i < count; i++) {
    const len = i % 5 ? length : length * 2.7;
    d += 'M' + point(i / count, radius - len) + 'L' + point(i / count, radius);
  }
  return d;
}

function astrolabe(N) {
  let routes = '';
  const r = 220;
  for (let i = 0; i < N; i++) {
    const mid = (i + 0.5) / N;
    const c = mid === 0.5 ? '#b9c9d4' : mid < 0.5 ? '#91efd3' : '#ffb888';
    routes +=
      '<g stroke="' +
      c +
      '"><path stroke-width="2.3" d="M' +
      point(i / N, r) +
      'A220 220 0 0 1 ' +
      point((i + 1) / N, r) +
      '"/>' +
      '<path transform="rotate(' +
      360 * mid +
      ' 300 300)" d="M295 91L301 96 295 101M301 91L307 96 301 101" stroke-width="2"/></g>';
  }
  return (
    '<svg class="orbit" viewBox="0 0 600 600" aria-hidden="true" fill="none">' +
    '<g stroke="#6b8ea8"><circle cx="300" cy="300" r="285" opacity=".35"/>' +
    '<circle cx="300" cy="300" r="264" opacity=".25"/><circle cx="300" cy="300" r="177" opacity=".4"/>' +
    '<circle cx="300" cy="300" r="154" opacity=".6"/><path opacity=".6" stroke-width="1.5" d="' +
    ticks(180, 281, 5) +
    '"/>' +
    '<path opacity=".5" stroke-width="1.4" d="' +
    ticks(120, 172, 3) +
    '"/></g>' +
    routes +
    '<circle id="progress" cx="300" cy="300" r="188" pathLength="1" stroke="#fff9d6" stroke-width="3" stroke-dasharray="0 1" transform="rotate(-90 300 300)"/></svg>'
  );
}

export function mountDial(root, select) {
  let buttons, caption, detail, progress, lastKey;
  function build(N) {
    root.innerHTML = astrolabe(N) + '<div class="landscape"><strong></strong><span></span></div>';
    caption = root.querySelector('strong');
    detail = root.querySelector('span');
    progress = root.querySelector('#progress');
    buttons = Array.from({ length: N }, (_, i) => {
      const node = i || N;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'node ' + (!i ? 'home' : i < N / 2 ? 'will' : 'memory');
      button.dataset.node = node;
      const [x, y] = point(i / N, 220);
      button.style.left = x / 6 + '%';
      button.style.top = y / 6 + '%';
      button.innerHTML = '<span>' + symbol(node, N) + '</span><small></small>';
      button.addEventListener('click', () => select(node));
      root.append(button);
      return button;
    });
  }
  return function update(state, model, position, playing, target) {
    const { N, K } = model;
    if (buttons?.length !== N) build(N);
    const clocks = state.mode === 'clocks';
    const end = 60 * (N - 1);
    const active = playing && !state.u ? 1 : position.node;
    const focus = state.focus;
    const captionText = clocks
      ? 'Часы ' + (target === 'a' ? 'A' : 'B')
      : active === N
        ? 'Мир людей'
        : nameOf(active, N);

    const detailText = clocks
      ? 'Выберите слой'
      : state.u === end
        ? 'Вы вернулись'
        : playing
          ? 'Вы здесь'
          : state.u
            ? state.u % 60 === 0
              ? 'Дальше'
              : 'Пауза'
            : 'Вы здесь';
    if (caption.textContent !== captionText) caption.textContent = captionText;
    if (detail.textContent !== detailText) detail.textContent = detailText;
    progress.setAttribute('stroke-dasharray', (clocks ? 0 : state.u / end) + ' 1');
    const key = [N, K.join(), active, focus, clocks, state.a, state.z, target].join('|');
    if (lastKey === key) return;
    lastKey = key;
    root.dataset.scene = clocks || N !== 7 ? '' : active;
    for (const button of buttons) {
      const n = Number(button.dataset.node);
      const badge = clocks ? (state.a === n ? 'A' : state.z === n ? 'B' : '') : '';
      button.dataset.badge = badge;
      const selected = clocks ? Boolean(badge) : n === active;
      button.classList.toggle('active', selected);
      button.classList.toggle('inspect', !clocks && focus !== active && n === focus);
      const rate = compact(K[n]);
      button.classList.toggle('long-rate', rate.length >= 6 || (n === N && N !== 7));
      button.querySelector('small').textContent = '×' + rate;
      button.setAttribute(
        'aria-label',
        symbol(n, N) +
          ' ×' +
          rate +
          (clocks ? ' · Выбрать для часов ' + (target === 'a' ? 'A' : 'B') : ' · Открыть описание')
      );
      button.setAttribute(
        'aria-description',
        nameOf(n, N) +
          ', секунд за одну секунду в мире людей — ' +
          rate +
          (badge ? ', часы ' + badge : selected ? ', вы здесь' : n === focus && !clocks ? ', просмотр' : '')
      );
      button.setAttribute('aria-pressed', String(clocks ? selected : n === focus));
    }
  };
}
