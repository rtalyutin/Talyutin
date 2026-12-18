import { readFileSync } from 'node:fs';
import { escapeHtml } from './public/registry.js';
import {
  cleaning,
  departures,
  launchPrice,
  limits,
  niches,
  rental,
  shelves,
  supportPrice,
  telegram,
} from './public/studio/model.js';

const template = readFileSync(new URL('./public/studio/index.html', import.meta.url), 'utf8');
const clean = cleaning(true);
const stay = rental(departures[0]);
const shelf = shelves('oak');
const copy = {
  TITLE: 'Сайт для прямых заказов из объявления | ИИ-КОТ',
  DESCRIPTION:
    'Создаём сайты для клининга, посуточной аренды и производителей. Готовим страницы для поиска и ИИ-помощников, подключаем прямые заявки',
  LAUNCH: launchPrice,
  SUPPORT: supportPrice,
  TELEGRAM: telegram,
  HANDLE: '@' + new URL(telegram).pathname.slice(1),
  CLEANING: niches.cleaning,
  RENTAL: niches.rental,
  SHELVES: niches.shelves,
  OTHER: niches.other,
  CITY_LIMIT: limits.city,
  LINK_LIMIT: limits.link,
  TASK_LIMIT: limits.task,
  AREA: clean.area,
  RATE: clean.rate,
  BASE: clean.base,
  WINDOWS: clean.windowLabel,
  WINDOW_RATE: clean.windowRate,
  EXTRA: clean.extra,
  TOTAL: clean.total,
  CLEANING_QUESTION: clean.question,
  FIRST_DEPARTURE: departures[0],
  LAST_DEPARTURE: departures[1],
  DATES: stay.dates,
  NIGHTS: stay.nights,
  RENTAL_QUESTION: stay.question,
  SIZE: shelf.size,
  WOOD: shelf.material,
  ASH: shelves('ash').material,
  SHELVES_QUESTION: shelf.question,
};

// Studio tokens always occur in text or quoted attributes, never in JS, CSS or raw HTML.
export function renderStudio(counter) {
  const values = { ...copy, COUNTER: counter };
  return template.replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(values, key)) throw new Error('Unknown studio template key: ' + key);
    return escapeHtml(values[key]);
  });
}
