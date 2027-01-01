import {
  bakery,
  corner,
  house,
  along,
  isParcel,
  bodyAt,
  manorFrom,
  shopFrom,
  unitedFrom,
} from '../yaroslavl-walk/src/bukharin/parcel.ts';
import { accounts, accountAt, tileDetail } from '../yaroslavl-walk/src/bukharin/history.ts';
import { architecture, perimeter } from '../yaroslavl-walk/src/bukharin/architecture.ts';
import { facade } from './strelka.js';
import { surveyPortrait } from './sobinova.js';

export const parcelRows = [bakery, corner];
export const otherBody = (row) => (row === bakery ? corner : bakery);
export const parcelSteps = (row) => plots.get(row);
export const parcelPhase = (row, year) => models.get(accountAt(row, year));
export const parcelSearch = (row) => {
  if (isParcel(row))
    return (
      'Андропова 25/9 Максимова Екатерининская Всехсвятская Крестьянская Комитетская ' +
      (row === bakery
        ? 'булочная Бухарина кондитерская Кирпичи Артуръ Перксъ Бристоль'
        : 'угловой особняк дом Бухарина')
    );
};

// The paired catalogue has one merchant placeholder immediately preceding
// the survey at precisely the same location. Split that transition, not the
// survey mesh or public ids. Reject a changed import before mutating it.
export function registerParcel({ objects, gaps, redirects }, { calendar }) {
  const shop = objects[bakery],
    manor = objects[corner];
  const start = calendar.indexOf(shopFrom),
    end = calendar.indexOf(unitedFrom);
  if (
    shop?.[0] !== house ||
    shop[8] !== 'w45016403' ||
    shop[2] !== 2027 ||
    manor?.[0] !== 'merchant' ||
    manor[1] !== 1807 ||
    !((shop[1] === 1907 && manor[2] === 1907) || (shop[1] === shopFrom && manor[2] === unitedFrom)) ||
    parcelRows.some(
      (id) =>
        redirects[id] || gaps[id] || objects[id][7] || objects[id][9] !== -66.7 || objects[id][10] !== 178.4
    ) ||
    start < 0 ||
    end <= start
  )
    throw Error('Изменилась привязка Андропова, 25/9');
  shop[1] = shopFrom;
  shop[3] = shop[5] = start;
  manor[2] = unitedFrom;
  manor[4] = end - 1;
}

// Survey batches have an extra fifth lane for selection and depth tests.
// Copy packed colour as bytes to keep the pigment and material together.
export function surveyBatch(row, geometry) {
  const mesh = facade(geometry);
  const data = new Float32Array((mesh.data.length / 4) * 5);
  const target = new Uint32Array(data.buffer),
    source = new Uint32Array(mesh.data.buffer);
  for (let i = 0, k = 0; i < source.length; i += 4, k += 5) {
    target[k] = source[i];
    target[k + 1] = source[i + 1];
    target[k + 2] = source[i + 2];
    target[k + 3] = source[i + 3];
    data[k + 4] = row;
  }
  return { data, top: mesh.top, radius: mesh.radius + 0.5 };
}
function model(row, body, far, streetside = true) {
  return surveyBatch(row, { data: architecture(body, far, streetside) });
}
const models = new Map(),
  plots = new Map();
for (const item of accounts) {
  const { row, start } = item;
  const phase = { ...item, heading: -119 };
  const body = bodyAt(row, start);
  if (body) {
    const cache = [];
    phase.model = (far = false) => (cache[+far] ??= model(row, body, far));
    phase.portrait = () => surveyPortrait(model(row, body, false, false).data, 235);
    phase.walls = [perimeter(body)];
    phase.anchor = along(row === bakery ? 13 : 38, 6);
  }
  models.set(item, phase);
  if (!plots.has(row)) plots.set(row, []);
  plots.get(row).push(phase);
}

export function placeParcel(forms, year, positions) {
  for (const id of parcelRows) {
    const phase = parcelPhase(id, year);
    if (!phase?.model) continue;
    const { radius, top } = phase.model(true);
    positions[id * 16 + 3] = 0;
    forms.set(id, { phase, radius, top, walls: phase.walls });
  }
}

export function parcelNote(root, id, year) {
  if (!isParcel(id) || year < manorFrom) return;
  root.hidden = false;
  const walk = document.createElement('a');
  walk.className = 'summer-return';
  walk.href = '/yaroslavl-walk?district=andropova#year=' + year + '&object=' + id;
  walk.textContent = 'Пройти по Андропова · ' + year + ' год';
  root.append(walk);
  if (year >= 2008) tileDetail(root);
}
