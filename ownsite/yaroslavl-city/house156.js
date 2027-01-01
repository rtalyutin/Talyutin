import {
  angle,
  apron,
  centre,
  destruction,
  firstView,
  houseKey,
  houseName,
  houseRow,
  overview,
  overviewFor,
  standing,
  walkLink,
} from '../yaroslavl-walk/src/house156/site.ts';
import { dwelling } from '../yaroslavl-walk/src/house156/architecture.ts';
import { bearing, walls } from '../yaroslavl-walk/src/house156/placement.ts';
import { facade } from './strelka.js';
import { portrait } from './strelka-places.js';

// Append after the monastery register. No imported profile, temporary
// predecessor, survey column or neighbouring izba is reassigned.
export function registerHouse(history, { calendar }) {
  const { objects, gaps, redirects } = history.index;
  const start = calendar.indexOf(firstView),
    end = calendar.indexOf(destruction);
  if (
    objects.length !== houseRow ||
    gaps[houseRow] ||
    redirects[houseRow] ||
    start < 0 ||
    end <= start ||
    objects.some((p) => p?.[0] === houseKey)
  )
    throw Error('Изменилась привязка дома на Волжской набережной, 1');
  objects.push([houseKey, firstView, destruction, start, end - 1, start, 'fort', '', '', ...centre]);
  history.derivedCount++;
  history.titles.set(houseKey, houseName);
  return history;
}

const cache = [];
function model(far = false) {
  if (cache[+far]) return cache[+far];
  const mesh = far ? facade({ data: dwelling(true) }) : exterior();
  const data = new Float32Array((mesh.data.length / 4) * 5);
  const packed = new Uint32Array(data.buffer),
    source = new Uint32Array(mesh.data.buffer);
  for (let i = 0, j = 0; i < source.length; i += 4, j += 5) {
    for (let k = 0; k < 4; k++) packed[j + k] = source[i + k];
    data[j + 4] = houseRow;
  }
  return (cache[+far] = { data, top: mesh.top, radius: mesh.radius });
}

// The close view on the map and the rotating model share their source.
let full, outside, cut;
const exterior = () => (full ??= facade({ data: dwelling() }));
export const sectionView = () =>
  (cut ??= { ...portrait(facade({ data: dwelling(false, true) }), -16), pitch: 0.61 });

const house = {
  key: houseKey,
  row: houseRow,
  start: firstView,
  title: houseName,
  area: 'Рубленый город · условная реконструкция',
  duration: 'Волжская набережная, 1 · начало XIII века',
  fact: 'На этом участке археологи нашли остатки жилого дома 10 × 12 м. Там, где проседал грунт, под нижний венец положили доски, под углы — камни. В центре устроили погреб со срубом 6 × 6 м и глиняной изоляцией. Дом погиб в 1238 году.',
  note: 'Дуб определили по четырём образцам нижних венцов сооружения № 156. Породу остальных брёвен, высоту, кровлю и вид проёмов мы не знаем. Положение дома приблизительное, с неопределённостью около 10 м. На плане раскопа отмечено место находки фрагментов амфоры у стены погреба.',
  sources: [
    [
      'А. В. Энговатова · дом и погреб, 2020',
      'https://archaeolog.ru/press/articles/grecheskaya-amfora-steklyannaya-posuda-derevyannyy-kovsh-v-yaroslavle-issledovana-postroyka-nachala-xiii-v',
    ],
    [
      'А. В. Сазанов, А. В. Энговатова · гибель дома, с. 249',
      'https://archaeolog.ru/media/series/msai/msai_34.pdf#page=250',
    ],
    ['Раскоп и амфора · с. 251, рис. 1', 'https://archaeolog.ru/media/series/msai/msai_34.pdf#page=252'],
    [
      'Власов и др. · погреб № 156, с. 39',
      'https://archaeolog.ru/media/series/arch-yaroslavl/Archaeol_10_Yaroslavl.pdf#page=40',
    ],
    [
      'Карпухин и др. · образцы дуба, с. 92',
      'https://archaeolog.ru/media/series/analitich/Аналитические_2.pdf#page=92',
    ],
    ['Энговатова и др. · спорная датировка, с. 621, рис. 8', 'https://doi.org/10.1017/S0033822200047299'],
    [
      'ИА РАН · раскопки 2020 года, отчёт 2021 года, дела 71221–71227',
      'https://archaeolog.ru/archive/?authorId=4520&year=2021',
    ],
  ],
  heading: overview[3],
  model,
  portrait: () => (outside ??= portrait(exterior(), -28)),
};
export const houseSteps = [house];
export const housePhase = (year) => (standing(year) ? house : undefined);

export function placeHouse(quarter, year, positions, level) {
  if (!standing(year)) return;
  const { radius, top } = model(true);
  positions.set(
    [...centre, bearing(level), angle, 1, 1, 1, 0, 1, 1, 1, firstView, 1, 1, 1, destruction],
    houseRow * 16
  );
  quarter.set(houseRow, { phase: house, radius, top, walls });
}

export function houseGround(year, district) {
  if (!standing(year)) return district;
  const { plan, plots } = district;
  const soil = { plots: [['yard', apron]], ways: [] };
  return {
    plan: { ...plan, gardens: { ...plan.gardens, [houseKey]: soil } },
    plots: [...plots, houseKey],
  };
}

export function houseNote(root, year) {
  root.hidden = false;
  const when = standing(year) ? year : year >= destruction ? 1235 : firstView;
  const walk = document.createElement('a');
  walk.className = 'summer-return';
  walk.href = walkLink(when);
  walk.textContent = 'Подойти к дому · ' + when + ' год';
  const compare = document.createElement('a');
  compare.className = 'summer-return';
  compare.href =
    '#compare=1235,1238&view=side&labels=0&camera=' + overviewFor(innerWidth / (2 * innerHeight)).join(',');
  compare.textContent = 'Сравнить 1235 и 1238 годы';
  const dating = document.createElement('small');
  dating.textContent =
    'Год постройки неизвестен. Первый срез, 1225 год, выбран условно. В таблице для № 156 указаны 1223 и 1225 годы, а в тексте статьи стоит № 56. В более раннем исследовании образцы дуба исключили из датировки.';
  root.append(walk, document.createElement('br'), compare, dating);
}
