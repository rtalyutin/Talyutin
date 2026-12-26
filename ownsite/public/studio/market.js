import {
  catalogue,
  changeFinish,
  cm,
  compareWidth,
  describeShelf,
  finishes,
  initialShelf,
  longestShelf,
  parseWidth,
  shelfId,
  shelfOrder,
} from './shelves.js';
import { currentAnchor } from './navigation.js';
import { mountViewer } from './shelves/viewer.js';

const byId = (id) => document.getElementById('mp-' + id);
const say = (id, value) => {
  const node = byId(id);
  if (node.textContent !== value) node.textContent = value;
};

function mount() {
  const width = byId('width'),
    options = byId('options'),
    receipt = byId('selected');
  const copy = byId('copy'),
    show = byId('show');
  const viewer = mountViewer();
  const keys = ['length', 'finish', 'bracket', 'hardware', 'pack', 'delivery'];
  const choices = [...options.querySelectorAll('.mp-options button')];
  let choice = initialShelf;
  let delivery = 'pickup';
  let applied = null;
  let order = null;
  let copying = false;

  function updateWidth() {
    const mm = parseWidth(width.value);
    const invalid = Number.isNaN(mm);
    const pending = mm !== null && mm !== applied;
    const tooSmall = applied !== null && !longestShelf(applied);
    width.setAttribute('aria-invalid', String(invalid || tooSmall));
    byId('clear').hidden = width.value === '';
    say(
      'width-status',
      invalid
        ? 'Введите от 0,1 до 999,9 см, не больше одной цифры после запятой или точки.'
        : pending
          ? 'Нажмите «Подобрать длину» или Enter, чтобы применить ширину.'
          : tooSmall
            ? 'Самая короткая полка — 40 см. Измените или сбросьте ширину.'
            : ''
    );
    byId('width-status').classList.toggle('error', invalid || tooSmall);
    const reasons = [];
    for (const button of options.querySelectorAll('[data-length]')) {
      const length = Number(button.dataset.length);
      button.disabled = applied !== null && length * 10 > applied;
      if (button.disabled) {
        const reason = compareWidth(applied, length);
        reasons.push(`${length} см — ${reason.toLowerCase()}`);
        button.setAttribute('aria-describedby', 'mp-shortfalls');
        button.title = reason;
      } else {
        button.removeAttribute('aria-describedby');
        button.removeAttribute('title');
      }
    }
    byId('fit').hidden = applied === null;
    byId('board').closest('.mp-scale').hidden = tooSmall;
    say('shortfalls', reasons.join(' · '));
    if (applied !== null && !tooSmall) {
      byId('board').style.width = (choice.length * 1000) / applied + '%';
      say('opening', cm(applied));
      say('span', choice.length + ' см');
      say('remainder', compareWidth(applied, choice.length));
      byId('stacked').hidden = choice.pack !== 2;
    } else {
      say('remainder', '');
      byId('stacked').hidden = true;
    }
    return !invalid && !pending && !tooSmall;
  }

  function paint() {
    const valid = updateWidth();
    const id = shelfId(choice);
    const item = catalogue[id];
    order = valid ? shelfOrder(id, delivery, applied) : null;
    say('copy-status', '');
    copy.disabled = !order || copying;
    show.disabled = !order;
    byId('cost').hidden = !order;
    byId('error').hidden = Boolean(item && (!valid || order));
    const allowed = finishes[choice.finish]?.hardware;
    for (const button of choices) {
      const key = keys.find((k) => Object.hasOwn(button.dataset, k));
      const value = button.dataset[key];
      if (key === 'hardware') button.disabled = !allowed?.includes(value);
      const selected = key === 'delivery' ? delivery : choice[key];
      button.setAttribute('aria-pressed', String(!button.disabled && value === String(selected)));
    }
    const info = item && describeShelf(item);
    say('name', info?.title ?? 'Комплект не найден');
    say('code', id ?? '');
    viewer.select(item);
    if (!order) {
      for (const field of ['base', 'method', 'fee', 'total', 'order', 'explain']) say(field, '');
      return;
    }
    say('base-label', 'Комплект · ' + info.count);
    say('base', order.price);
    say('method', order.method);
    say('fee', order.fee);
    say('total', order.total);
    // Keep the text selectable, with the same line breaks as in the clipboard.
    byId('order').replaceChildren(
      ...order.lines.map((line, i) => {
        const part = document.createElement('span');
        part.textContent = (i ? '\n' : '') + line;
        return part;
      })
    );
    say(
      'explain',
      `По коду ${id} мастерская найдёт длину и цвет доски, профиль и цвет кронштейнов и количество полок.`
    );
  }

  function change(next) {
    const previous = shelfId(choice);
    const adjusted = choice.hardware !== next.hardware && choice.finish !== next.finish;
    if (choice.finish !== next.finish) {
      const why =
        next.finish === 'white'
          ? 'Для белой доски доступны только белые крепления.'
          : next.finish === 'wenge'
            ? 'Для венге доступны только чёрные крепления.'
            : '';
      say('constraint', (adjusted ? 'Цвет крепежа изменён. ' : '') + why);
    }
    choice = next;
    paint();
    if (previous !== shelfId(choice) && shelfId(choice))
      document.dispatchEvent(new CustomEvent('studio:example', { detail: 'shelves' }));
  }

  options.addEventListener('click', (event) => {
    const button = event.target.closest('.mp-options button');
    if (!button || button.disabled) return;
    const key = keys.find((k) => Object.hasOwn(button.dataset, k));
    const value = button.dataset[key];
    if (key === 'delivery') {
      delivery = value;
      paint();
    } else if (key === 'finish') change(changeFinish(choice, value));
    else change({ ...choice, [key]: key === 'length' || key === 'pack' ? Number(value) : value });
  });

  function apply() {
    const mm = parseWidth(width.value);
    applied = Number.isInteger(mm) ? mm : null;
    const length = longestShelf(applied);
    change(length ? { ...choice, length } : choice);
    if (!order) width.focus();
  }
  width.addEventListener('input', () => {
    applied = null;
    paint();
  });
  width.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      apply();
    }
  });
  byId('apply').addEventListener('click', apply);
  byId('try').addEventListener('click', () => {
    width.value = '73';
    apply();
  });
  byId('clear').addEventListener('click', () => {
    width.value = '';
    applied = null;
    paint();
    width.focus();
  });
  byId('reset').addEventListener('click', () => {
    width.value = '';
    applied = null;
    delivery = 'pickup';
    choice = initialShelf;
    say('constraint', '');
    viewer.reset();
    paint();
    width.focus();
  });

  // Keep the focused control below the sticky mobile scene on Shift+Tab.
  const scene = document.querySelector('.mp-viewer');
  byId('buyer').addEventListener('focusin', (event) => {
    if (
      getComputedStyle(scene).position !== 'sticky' ||
      scene.getBoundingClientRect().right <= byId('buyer').getBoundingClientRect().left
    )
      return;
    const gap = event.target.getBoundingClientRect().top - scene.getBoundingClientRect().bottom;
    if (gap < 8) window.scrollBy({ top: gap - 8, behavior: 'instant' });
  });

  function display(seller, focus) {
    const wasOpen = !receipt.hidden;
    receipt.hidden = !seller;
    byId('buyer').hidden = seller;
    document.getElementById('examples').classList.toggle('mp-seller', seller);
    if (seller && focus) {
      byId('result-title').focus({ preventScroll: true });
      byId('selected').scrollIntoView({ block: 'start' });
    } else if (!seller && wasOpen && focus) {
      show.focus({ preventScroll: true });
      show.scrollIntoView({ block: 'end' });
    }
  }
  function followAnchor() {
    const anchor = currentAnchor();
    if (anchor === 'mp-selected' || anchor === 'mp-order') {
      if (order) display(true, true);
      else {
        display(false, false);
        width.focus();
      }
    } else if (!anchor || ['examples', 'mp-options', 'mp-total'].includes(anchor)) {
      const reopening = !receipt.hidden;
      display(false, anchor === 'examples');
      if (reopening && (anchor === 'mp-options' || anchor === 'mp-total'))
        document.getElementById(anchor).scrollIntoView({ block: 'start' });
    }
  }
  show.addEventListener('click', () => {
    if (!order) return;
    document.dispatchEvent(new Event('studio:seller'));
    if (location.hash === '#mp-selected') followAnchor();
    else location.hash = 'mp-selected';
  });
  byId('back').addEventListener('click', () => {
    location.hash = 'examples';
  });

  copy.addEventListener('click', async () => {
    if (copying || !order || receipt.hidden) return;
    const snapshot = order;
    copying = copy.disabled = true;
    say('copy-status', '');
    try {
      await navigator.clipboard.writeText(snapshot.summary);
      if (snapshot === order && !receipt.hidden) say('copy-status', 'Скопировано');
    } catch {
      if (snapshot !== order || receipt.hidden) return;
      const selection = window.getSelection();
      selection.selectAllChildren(byId('order'));
      say('copy-status', 'Текст выделен. Скопируйте его вручную.');
    } finally {
      copying = false;
      copy.disabled = !order;
    }
  });

  width.value = '';
  options.hidden = show.hidden = receipt.querySelector('.mp-actions').hidden = false;
  display(false, false);
  paint();
  followAnchor();
  window.addEventListener('hashchange', followAnchor);
}
if (document.body.dataset.page === 'marketplace') mount();
