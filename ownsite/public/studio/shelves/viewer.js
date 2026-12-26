import { describeShelf, initialId, rooms } from '../shelves.js';

// Keep the order and the retry controls available if the 3D modules fail to load.
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const byId = (id) => document.getElementById('mp-' + id);
const interior = { yaw: -0.4, pitch: 0.245, zoom: 1 };
const measured = { yaw: -0.55, pitch: 0.45, zoom: 1 };
const fastener = { yaw: -1.07, pitch: 0.33, zoom: 1 };
const timber = { yaw: 0.85, pitch: 0.59, zoom: 1 };
const svg = 'http://www.w3.org/2000/svg';

function dimensions(node, item, project, width, height) {
  node.replaceChildren();
  const half = item.lengthMm / 20;
  const bottom = item.pack === 2 ? -14 : 0;
  const top = -bottom;
  const depth = item.depthMm / 10 + 0.25;
  const point = (pos) => {
    const [x, y] = project(pos);
    return [x * width, y * height];
  };
  function line(a, b, offset, label) {
    const [x1, y1] = point(a),
      [x2, y2] = point(b);
    const [dx, dy] = offset;
    const rw = (label.length === 4 ? 20 : 25) * clamp(width / 354, 0.91, 1.22);
    const rh = clamp(width * 0.031, 10, 14);
    const x = clamp((x1 + x2) / 2 + dx, rw + 4, width - rw - 4),
      y = clamp((y1 + y2) / 2 + dy, 58 + rh, height - 58 - rh);
    const path = document.createElementNS(svg, 'path');
    path.setAttribute('d', `M${x1} ${y1}l${dx} ${dy}L${x} ${y}L${x2 + dx} ${y2 + dy}L${x2} ${y2}`);
    const tag = document.createElementNS(svg, 'rect');
    for (const [key, value] of Object.entries({ x: x - rw, y: y - rh, width: 2 * rw, height: 2 * rh, rx: 6 }))
      tag.setAttribute(key, value);
    const caption = document.createElementNS(svg, 'text');
    caption.setAttribute('x', x);
    caption.setAttribute('y', y);
    caption.textContent = label;
    node.append(path, tag, caption);
  }
  const right = point([half, 0, 7])[0] > point([-half, 0, 7])[0] ? half : -half;
  const lowerZ = point([0, 0, depth])[1] > point([0, 0, 0.25])[1] ? depth : 0.25;
  const offset = clamp(width * 0.135, 30, 67);
  line([-half, bottom, lowerZ], [half, bottom, lowerZ], [0, offset], item.lengthMm / 10 + ' см');
  line([-right, top + 2, 0.25], [-right, top + 2, depth], [-14, -offset], item.depthMm / 10 + ' см');
  line([right, top, lowerZ], [right, top + 2, lowerZ], [14, -offset], item.thicknessMm / 10 + ' см');
}

export function mountViewer() {
  const stage = byId('stage'),
    canvas = byId('model'),
    poster = byId('poster'),
    labels = byId('dimensions');
  const dialog = byId('dialog'),
    status = byId('render-status'),
    tools = stage.querySelector('.mp-tools');
  const decor = byId('decor'),
    detail = byId('detail'),
    roomsBar = byId('rooms');
  const views = byId('views'),
    part = byId('part');
  const parts = { measured: byId('measured'), closeup: byId('closeup'), grain: byId('grain') };
  const roomButtons = [...roomsBar.querySelectorAll('button')];
  let item,
    painter,
    frame,
    loading = false,
    visible = false;
  const view = { ...interior, room: 'living', decor: true, detail: false, closeup: false, grain: false };
  let saved = interior;
  let savedDimensions = measured;
  let fallback;
  let timer;
  const points = new Map();

  function label() {
    if (!item) return 'Комплект не найден';
    const { title, color, fittings } = describeShelf(item);
    const scene = view.grain
      ? 'Доска крупно'
      : view.closeup
        ? 'Кронштейн крупно'
        : view.detail
          ? 'Размеры и крепёж'
          : rooms[view.room];
    return `${scene}. ${title}, цвет «${color}». ${fittings}.`;
  }
  function hideOld() {
    fallback?.remove();
    fallback = null;
    poster.hidden = true;
    canvas.hidden = true;
    delete canvas.dataset.kit;
    labels.replaceChildren();
    byId('reconnect').hidden = true;
    byId('visual-error').hidden = true;
  }
  function waiting() {
    if (canvas.hidden && poster.hidden) stage.setAttribute('aria-busy', 'true');
  }
  function unavailable() {
    hideOld();
    tools.hidden = true;
    roomsBar.hidden = true;
    status.textContent = '';
    stage.removeAttribute('aria-busy');
    if (dialog.open) dialog.close();
    if (!item) return;
    const { title, color, fittings } = describeShelf(item);
    const summary = `${title}, цвет «${color}». ${fittings}.`;
    byId('fallback').textContent = summary;
    const card = new Image();
    fallback = card;
    card.alt = summary;
    waiting();
    card.onload = () => {
      if (fallback !== card) return;
      stage.append(card);
      stage.removeAttribute('aria-busy');
      byId('reconnect').hidden = false;
      status.textContent = '3D недоступно. Показаны размеры выбранного комплекта.';
    };
    card.onerror = () => {
      if (fallback !== card) return;
      stage.removeAttribute('aria-busy');
      byId('visual-error').hidden = false;
      status.textContent = 'Не удалось показать модель.';
    };
    card.src = item.media.cover;
  }

  function paint(fast) {
    if (!item || !painter || !visible) return;
    const w = stage.clientWidth,
      h = stage.clientHeight;
    if (!w || !h) return;
    const density = Math.min(
      Math.max(window.devicePixelRatio, 1.35),
      Math.sqrt((fast ? (view.detail ? 290000 : 154000) : 1450000) / (w * h))
    );
    const width = Math.round(w * density),
      height = Math.round(h * density);
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;
    try {
      const project = painter(item, view, fast);
      poster.hidden = true;
      stage.removeAttribute('aria-busy');
      canvas.hidden = tools.hidden = roomsBar.hidden = false;
      canvas.setAttribute('aria-label', label());
      canvas.dataset.kit = item.id;
      canvas.dataset.scene = view.room;
      canvas.dataset.view = view.grain
        ? 'grain'
        : view.closeup
          ? 'hardware'
          : view.detail
            ? 'details'
            : 'interior';
      stage.dataset.metal = item.hardware;
      stage.classList.toggle('mp-detached', view.detail);
      if (view.detail && !view.closeup && !view.grain && !fast && view.zoom <= 1.05)
        dimensions(labels, item, project, w, h);
      else labels.replaceChildren();
      status.textContent = '';
    } catch {
      painter = null;
      unavailable();
    }
  }

  function schedule(fast = false) {
    if (!painter || !visible) return;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    frame = requestAnimationFrame(() => paint(fast));
    if (fast) timer = setTimeout(() => schedule(), 160);
  }

  async function start() {
    if (loading || !item) return;
    loading = true;
    try {
      const { createRenderer } = await import('./renderer.js');
      painter = createRenderer(canvas);
    } catch {
      painter = null;
    } finally {
      loading = false;
    }
    if (!painter) unavailable();
    else {
      hideOld();
      paint(false);
    }
  }
  function select(next) {
    if (next === item) return;
    const staticMode = Boolean(fallback);
    item = next;
    if (!item || item.id !== initialId || poster.hidden) hideOld();
    if (!item) return unavailable();
    byId('compact').textContent = item.lengthMm / 10 + ' см · ' + item.pack + ' шт.';
    caption();
    waiting();
    if (painter) schedule();
    else if (staticMode) unavailable();
    else if (visible) start();
  }

  function pose(settings, fast = false) {
    Object.assign(view, settings);
    view.pitch = clamp(view.pitch, view.detail ? -1.35 : -0.44, view.detail ? 1.35 : 0.86);
    if (!view.detail) view.yaw = clamp(view.yaw, -1.06, 1.06);
    view.zoom = clamp(view.zoom, 0.8, 2.6);
    byId('zoom-in').disabled = view.zoom === 2.6;
    byId('zoom-out').disabled = view.zoom === 0.8;
    byId('gesture').classList.add('reader');
    schedule(fast);
  }
  const angles = () => ({ yaw: view.yaw, pitch: view.pitch, zoom: view.zoom });
  function caption() {
    part.hidden = !view.grain && !view.closeup;
    if (!item || part.hidden) return;
    part.textContent = view.grain
      ? 'Цвет «' + describeShelf(item).color + '» · ' + item.lengthMm / 10 + ' см'
      : (item.bracket === 'straight' ? 'Прямой' : 'Фигурный') +
        ' · ' +
        (item.hardware === 'white' ? 'белый' : 'чёрный');
  }
  function showPart(name) {
    view.closeup = name === 'closeup';
    view.grain = name === 'grain';
    for (const [key, button] of Object.entries(parts))
      button.setAttribute('aria-pressed', String(key === name));
    caption();
  }
  function toggleDetails() {
    if (!view.detail) saved = angles();
    view.detail = !view.detail;
    showPart('measured');
    views.hidden = !view.detail;
    stage.querySelector('.mp-badge').hidden = view.detail;
    decor.hidden = view.detail;
    detail.setAttribute('aria-pressed', String(view.detail));
    detail.querySelector('span').textContent = view.detail ? 'В интерьер' : 'Размеры и крепёж';
    pose(view.detail ? measured : saved);
  }
  function chooseRoom(room) {
    if (view.detail) toggleDetails();
    view.room = room;
    byId('scene').textContent = rooms[room];
    if (!painter && !fallback && room !== 'living') {
      poster.hidden = true;
      waiting();
    }
    for (const button of roomButtons)
      button.setAttribute('aria-pressed', String(button.dataset.room === room));
    schedule();
  }
  function setDecor(on) {
    view.decor = on;
    decor.title = on ? 'Убрать декор' : 'Показать декор';
    decor.setAttribute('aria-pressed', String(on));
    schedule();
  }
  function reset() {
    chooseRoom('living');
    setDecor(true);
    pose(interior);
  }
  function center() {
    pose(view.grain ? timber : view.closeup ? fastener : view.detail ? measured : interior);
  }
  const zoom = (factor) => pose({ zoom: view.zoom * factor });
  for (const button of roomButtons) button.addEventListener('click', () => chooseRoom(button.dataset.room));
  detail.addEventListener('click', toggleDetails);
  for (const [name, button] of Object.entries(parts))
    button.addEventListener('click', () => {
      if (!view.closeup && !view.grain) savedDimensions = angles();
      showPart(name);
      pose(view.grain ? timber : view.closeup ? fastener : savedDimensions);
    });
  decor.addEventListener('click', () => setDecor(!view.decor));
  byId('zoom-in').addEventListener('click', () => zoom(1.25));
  byId('zoom-out').addEventListener('click', () => zoom(1 / 1.25));
  byId('center').addEventListener('click', center);
  byId('retry').addEventListener('click', start);
  byId('reconnect').addEventListener('click', start);

  byId('expand').addEventListener('click', () => {
    dialog.append(stage);
    byId('expand').hidden = true;
    byId('close').hidden = false;
    dialog.showModal();
    byId('close').focus();
    schedule();
  });
  byId('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    byId('dock').append(stage);
    byId('close').hidden = true;
    byId('expand').hidden = false;
    byId('expand').focus({ preventScroll: true });
    schedule();
  });

  canvas.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const actions = {
      ArrowLeft: () => pose({ yaw: view.yaw - 0.16 }),
      ArrowRight: () => pose({ yaw: view.yaw + 0.16 }),
      ArrowUp: () => pose({ pitch: view.pitch + 0.12 }),
      ArrowDown: () => pose({ pitch: view.pitch - 0.12 }),
      '+': () => zoom(1.25),
      '=': () => zoom(1.25),
      '-': () => zoom(0.8),
      Home: center,
    };
    if (Object.hasOwn(actions, event.key)) {
      event.preventDefault();
      actions[event.key]();
    }
  });
  canvas.addEventListener('dblclick', center);
  canvas.addEventListener(
    'wheel',
    (event) => {
      if (!dialog.open || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 0 ? 1 : 16);
      pose({ zoom: view.zoom * Math.exp(-clamp(delta, -200, 200) * 0.0016) }, true);
    },
    { passive: false }
  );
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    points.set(event.pointerId, event);
  });
  canvas.addEventListener('pointermove', (event) => {
    const old = points.get(event.pointerId);
    if (!old) return;
    points.set(event.pointerId, event);
    const other = [...points.values()].find((p) => p !== event);
    if (other) {
      const distance = (p) => Math.hypot(p.clientX - other.clientX, p.clientY - other.clientY);
      if (distance(old) > 1) pose({ zoom: (view.zoom * distance(event)) / distance(old) }, true);
    } else {
      const speed = 3 / canvas.clientWidth;
      pose(
        {
          yaw: view.yaw + (old.clientX - event.clientX) * speed,
          pitch: view.pitch + (event.clientY - old.clientY) * speed,
        },
        true
      );
    }
  });
  canvas.addEventListener('lostpointercapture', (event) => {
    points.delete(event.pointerId);
    schedule();
  });
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    painter = null;
    unavailable();
  });
  canvas.addEventListener('webglcontextrestored', start);
  roomsBar.hidden = false;
  new ResizeObserver(() => schedule()).observe(stage);
  new IntersectionObserver((entries) => {
    // A fragment jump may batch both the initial off-screen state and the visible one.
    visible = entries.at(-1).isIntersecting;
    if (visible) {
      if (painter) schedule();
      else if (!fallback) start();
    }
  }).observe(stage);
  return { select, reset };
}
