import { createLabCat } from './cat.js';

const states = {
  calm: 'Покой',
  curious: 'Любопытство',
  hunting: 'Охота',
  bored: 'Скука',
  alert: 'Настороженность',
  surprised: 'Удивление',
};
const clamp = (n) => Math.max(-1, Math.min(1, n));

export function pointerAt(rect, x, y) {
  return {
    x: clamp(((x - rect.left) / rect.width) * 2 - 1),
    y: clamp(((y - rect.top) / rect.height) * 2 - 1),
  };
}

// A separate SVG namespace per portrait prevents the two sets of iris clips and
// gradient references from resolving to whichever cat was mounted first.
export function mountPortrait(stage) {
  const root = stage.querySelector('.portrait').attachShadow({ mode: 'open' });
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(`
    div,svg{display:block;width:100%;height:100%;overflow:visible}
    text{font:bold 30px monospace;fill:#ffd074;filter:drop-shadow(0 0 6px #ffae47)}
  `);
  root.adoptedStyleSheets = [sheet];
  const host = document.createElement('div');
  root.append(host);
  const cat = createLabCat(host);
  const title = stage.querySelector('h2 span');
  const label = stage.querySelector('.state span');
  const target = stage.querySelector('.target');
  const star = target.querySelector('.star');
  const tail = target.querySelector('.tail');

  return (pose, role, frame, hidden, trail) => {
    const identity = hidden ? 'blind' : role;
    if (identity !== stage.dataset.role) {
      stage.dataset.role = identity;
      title.textContent = hidden ? 'Кот' : role === 'a' ? 'Оригинал' : 'Эксперимент';
    }
    const status = hidden
      ? 'Наблюдайте'
      : role === 'b'
        ? states[frame.state]
        : frame.target
          ? 'Слежение'
          : 'Покой';
    if (label.textContent !== status) label.textContent = status;
    cat.render(pose);
    const dot = frame.target;
    target.style.display = dot && !dot.glyph ? '' : 'none';
    if (dot && !dot.glyph) {
      star.setAttribute('transform', 'translate(' + (dot.x + 1) * 240 + ' ' + (dot.y + 1) * 205 + ')');
      tail.setAttribute('d', trail);
    }
  };
}

export function trace(history) {
  const path = [];
  for (let i = history.length - 1; i >= 0; i--) {
    const point = history[i];
    if (!point || point.glyph) break;
    const previous = history[i + 1];
    if (previous && Math.hypot(previous.x - point.x, previous.y - point.y) > 0.4) break;
    path.push((path.length ? 'L' : 'M') + (point.x + 1) * 240 + ' ' + (point.y + 1) * 205);
  }
  return path.join(' ');
}
