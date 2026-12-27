import { BASE, validate } from './model.js';

export function initial() {
  return { params: { ...BASE }, mode: 'tour', a: 3, z: 4, earthSec: 1, u: 0, focus: BASE.N };
}

export function readNumber(raw) {
  const value = typeof raw === 'string' ? raw.trim().replace(',', '.') : '';
  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(value) || !Number.isFinite(Number(value))) {
    throw new RangeError('Введите число с запятой или точкой.');
  }
  return Number(value);
}

export function changesTour(before, after) {
  return ['N', 'q', 'b', 'k1'].some((key) => before[key] !== after[key]);
}

// The end of the chain always represents Earth, even when its index changes.
export function applyParams(state, params) {
  validate(params);
  const mapNode = (n) => (n === state.params.N ? params.N : n);
  let a = mapNode(state.a),
    z = mapNode(state.z);
  if ((a >= params.N && state.a !== state.params.N) || (z >= params.N && state.z !== state.params.N)) {
    a = 3;
    z = 4;
  }
  const changed = changesTour(state.params, params);
  return { ...state, params, a, z, u: changed ? 0 : state.u, focus: changed ? params.N : state.focus };
}

export function makeLink({ mode, params, a, z, earthSec, u, focus }, panel) {
  const query = new URLSearchParams({ v: 1, mode, ...params, a, z, earthSec, u, focus });
  if (panel?.type === 'creatures' || panel?.type === 'creature') {
    query.set('panel', 'creatures');
    if (params.N === 7 && panel.layers?.length) query.set('layers', panel.layers.join(','));
    if (panel.creature) query.set('creature', panel.creature);
    if (panel.trait) query.set('trait', panel.trait);
  }
  return '#' + query.toString();
}

function readPanel(query, catalog, N) {
  if (query.get('panel') !== 'creatures' && !query.has('creature')) return;
  const panel = { type: 'creatures' };
  if (N === 7 && query.has('layers')) {
    const layers = query.get('layers').split(',');
    if (layers.every((n) => /^[1-7]$/.test(n))) panel.layers = [...new Set(layers.map(Number))];
  }
  const creature = catalog?.creatures.find((row) => row.id === query.get('creature'));
  if (creature) {
    panel.type = 'creature';
    panel.creature = creature.id;
    if (creature.traits.some((t) => t.id === query.get('trait'))) panel.trait = query.get('trait');
  }
  return panel;
}

export function parseLink(hash, catalog) {
  if (!hash || hash === '#') return { state: initial() };
  const query = new URLSearchParams(hash.slice(1));
  const read = (key) => readNumber(query.get(key));
  const mode = query.get('mode');
  try {
    if (
      query.get('v') !== '1' ||
      !['tour', 'clocks', 'lab'].includes(mode) ||
      new Set(query.keys()).size !== query.size
    )
      throw new RangeError();
    const params = { N: read('N'), q: read('q'), b: read('b'), k1: read('k1'), pauseSec: read('pauseSec') };
    validate(params);
    const a = read('a'),
      z = read('z'),
      earthSec = read('earthSec'),
      focus = read('focus');
    if (
      a === z ||
      ![a, z, focus].every((n) => Number.isInteger(n) && n >= 1 && n <= params.N) ||
      earthSec < 0.1 ||
      earthSec > 10 ||
      !Number.isInteger(earthSec * 10)
    )
      throw new RangeError();
    const u = Math.min(60 * (params.N - 1), Math.max(0, read('u')));
    return { state: { params, mode, a, z, earthSec, u, focus }, panel: readPanel(query, catalog, params.N) };
  } catch {
    return {
      state: initial(),
      warning: 'Ссылка повреждена или относится к другой версии. Восстановлены исходные условия.',
    };
  }
}
