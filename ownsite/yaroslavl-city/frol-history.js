import { atFrol, frolAt, frolChurch } from './frol-calendar.js';

const books = 'https://www.yararchive.ru/elib/книги/Из%20истории%20городского%20управления%20Ярославля/';
const rutman =
  'https://web.archive.org/web/20220107235604id_/http://rutman.info/documents/AR_Svyatini-2.pdf#page=';
const sources = {
  frolDitch: [
    'А. В. Энговатова. Рубленый город Ярославля в домонгольский период, с. 92–95',
    'https://www.drevnyaya.ru/vyp/2019_4/part_8.pdf#page=2',
  ],
  frolPlan: [
    'Д. Н. Чекмасов. Волжская набережная и план рва · ГАЯО',
    'https://www.yararchive.ru/publications/details/506/',
  ],
  frolDecree: ['Указ 26 мая 1766 года · ГАЯО', 'https://www.yararchive.ru/publications/details/437/'],
  frolPaving: ['Ведомость 1802 года и журнал 1803 года · ГАЯО, вып. VI', books + '06-protasovai.pdf#page=6'],
  frolStone: ['Ф. Шмидт о каменном мосте в 1806 году · Т. А. Рутман, с. 77', rutman + '77'],
  frolTemple: ['Т. А. Рутман. Храмы и святыни Ярославля, с. 154–158', rutman + '154'],
  frolSquare: ['Засыпка места моста · ГАЯО, вып. XIII, с. 36, прим. 186', books + '13-sobolev.pdf#page=36'],
};
const early =
  'Два оврага спускались к Которосли и Волге. Укрепление малого мыса имело собственный ров. Найденный археологами участок глубиной до 5–6 м относится к этому раннему рубежу.';
const linked =
  'Для защиты Рубленого города два оврага соединили рвом. Дата прокопа неизвестна. С 1218 года в реконструкции стена проходит по бровке со стороны Стрелки.';
const timber =
  'С торга на посаде деревянный мост вёл к въезду в Рубленый город. Первый показ в 1536 году условно связан с работами у Земляного города. Вид въезда и опор восстановлен предположительно.';
const later =
  'Фроловский мост сгорел 3 мая 1711 года. В указе от 26 мая 1766 года он снова упомянут. Показываем восстановленный настил с 1715 года условно.';
const double =
  'На плане конца 1780-х — начала 1790-х годов видны вода и два деревянных настила. Сколько времени они служили вместе, неизвестно. Вторая переправа показана только в 1788 и 1790 годах.';
const stone =
  'Ведомость 1802 года учитывает каменный мост через Медведицу. В 1803 году записаны работы по мощению Фроловского моста. В 1806 году Фридрих Шмидт прямо называет его каменным.';
const works =
  'Около 1830 года каменный мост разобрали. К апрелю 1831 года ров осушили. Воду отвели к Которосли по подземной трубе длиной 88 саженей.';
const square =
  'В мае и июне 1832 года место моста засыпали. Через площадь теперь можно пройти по земле. По сторонам сохранились два понижения.';
const woodenTemple =
  'Деревянная церковь у торга упоминается в переписи 1646 года. В 1695 году митрополит распорядился разобрать две деревянные церкви. Облик обоих храмов и их расположение предположительны.';
const temple =
  'Каменную церковь построили в 1712 году на средства посадских и торговых людей. По описи 1800 года у неё была одна глава с зелёной черепицей и колокольня на углу паперти. После обрушений в 1820 году здание разобрали. Пропорции условны.';

// Enrich only the web edition. Preserve contemporary events elsewhere in
// town and keep one timeline entry per date for chapter navigation.
export function describeFrol(edition) {
  for (const [key, entry] of Object.entries(sources)) {
    if (Object.hasOwn(edition.sources, key)) throw Error('Повтор источника ' + key);
    edition.sources[key] = entry;
  }
  edition.stories['frol-wood'] = [
    timber,
    'Перепись 1668 года называет две проездные башни до пожара 1658 года. Точное положение ворот у моста неизвестно.',
    ['frolPlan', 'plan18', 'fire1711'],
  ];
  edition.stories['frol-later'] = [later, double, ['fire1711', 'frolDecree', 'frolPlan']];
  edition.stories['frol-stone'] = [
    stone,
    'Первый доступный год после ведомости — 1803. Точная дата постройки и размеры трёх показанных сводов неизвестны. ' +
      works,
    ['frolPaving', 'frolStone', 'frol', 'ravine'],
  ];
  const events = [
    [1218, 'Ров между двумя оврагами', linked, ['frolDitch']],
    [1655, 'Мост у деревянной стены', timber, ['frolPlan', 'plan18']],
    [1715, 'После пожара', later, ['fire1711', 'frolDecree']],
    [1790, 'Две переправы у торга', double, ['frolPlan']],
    [1803, 'Мощение Фроловского моста', stone, ['frolPaving', 'frolStone']],
    [1820, 'Церковь у моста разобрана', temple, ['frolTemple']],
    [1830, 'Овраг меняет очертания', works, ['ravine']],
    [1832, 'Площадь на месте моста', square, ['frolSquare']],
  ];
  for (const [year, title, body, refs] of events) {
    const previous = edition.timeline.find((entry) => entry[0] === year);
    if (!previous) edition.timeline.push([year, title, body, refs]);
    else if (year === 1715 || year === 1830) previous.splice(1, 3, title, body, refs);
    else {
      if (year === 1790) previous[1] = 'Мосты у Власьевских ворот и у торга';
      if (year === 1803) previous[1] = 'Училище и каменный Фроловский мост';
      if (year === 1832) previous[1] = 'Новая площадь, арка и манеж';
      previous[2] += ' ' + body;
      previous[3].push(...refs);
    }
  }
  edition.timeline.sort((a, b) => a[0] - b[0]);
}

export function frolStops(year) {
  if (year < 1101 || year >= 1835) return [];
  const state = frolAt(year);
  let title = 'Медведицкий овраг',
    text = early,
    links = [sources.frolDitch];
  if (state.linked) text = linked;
  if (state.bridge === 'frol-wood') {
    title = 'Фроловский мост';
    text = state.gate
      ? timber
      : 'В июне 1658 года деревянные стены Рубленого города погибли в огне. Мост оставлен до пожара 1711 года, в перечне потерь которого он назван прямо.';
    links = [sources.frolPlan];
  } else if (year === 1711 || state.bridge === 'frol-later') {
    title = state.second
      ? 'Два деревянных моста'
      : year === 1711
        ? 'После пожара у торга'
        : 'Фроловский мост';
    text = state.second ? double : later;
    links = [sources.frolPlan, sources.frolDecree];
  } else if (state.bridge === 'frol-stone') {
    title = 'Каменный Фроловский мост';
    text =
      stone + ' На шкале первая доступная дата после ведомости — 1803 год. Число и очертания сводов условны.';
    links = [sources.frolPaving, sources.frolStone];
  } else if (state.works || state.filled) {
    title = state.filled ? 'Площадь у двух спусков' : state.wet ? 'Разборка моста' : 'Осушенный ров';
    text = state.filled ? square : works;
    links = [['Осушение оврага · ГАЯО, вып. XIII', books + '13-sobolev.pdf#page=22'], sources.frolSquare];
  }
  const stops = [{ key: 'frol', title, text, links, camera: [518, -142, 175, 38, 25, 0] }];
  if (state.church || state.woodChurch)
    stops.push({
      key: 'frol-church',
      title: 'Церковь Флора и Лавра на торгу',
      text: state.woodChurch ? woodenTemple : temple,
      links: [sources.frolTemple],
      camera: [...atFrol(...frolChurch).map(Math.round), 84, -60, 22, 0],
    });
  return stops;
}
