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

const promise = 'Перенесём ваши товары с маркетплейса на отдельный сайт и возьмём на себя SEO и GEO.';
const services = [
  {
    key: 'marketplace',
    short: 'Маркетплейсы',
    label: 'Товары с маркетплейса',
    eyebrow: 'Интернет-магазин · SEO и GEO',
    heading: ['Ваши товары.', 'Ваш сайт.', 'Ваши клиенты.'],
    text: promise,
    cta: 'Перенести товары',
    more: 'Пример переноса',
    anchor: 'examples',
    name: 'Перенос товаров на свой сайт',
    description:
      'Соберём каталог из ваших карточек, покажем стоимость и зоны доставки. Подготовим сайт к поиску в Яндексе, Google, Алисе и ChatGPT.',
    rate: 'Одна позиция — ' + launchPrice,
    icon: 'M8 16 24 7l16 9-16 9Zm0 0v17l16 9 16-9V16M24 25v17M16 11.5l16 9V27',
  },
  {
    key: 'direct',
    short: 'Прямые заявки',
    label: 'Сайт из объявления',
    eyebrow: 'Сайт для услуг и мастерских',
    heading: ['Объявление', 'становится', 'сайтом.'],
    text: 'Сделаем из объявления страницу для прямых заказов. Покупатель сможет рассчитать цену, выбрать даты или отправить вам размеры.',
    cta: 'Создать сайт',
    more: 'Примеры заявок',
    anchor: 'examples',
    name: 'Сайт для прямых заявок',
    description:
      'Для мастеров, клининга и аренды. Настроим один сценарий заказа на вашем домене и проверим, как вы получаете заявки.',
    rate: 'Запуск за ' + launchPrice,
    icon: 'M39 22V10H6v25h15M6 17h33M11 13.5h1m3 0h1m-4 10h8m-8 5h5m8-6 17 7-7 3 6 6-4 4-6-7-3 6Z',
  },
  {
    key: 'ai-code',
    short: 'Код с ИИ',
    label: 'Доработка кода с ИИ',
    eyebrow: 'Доработка кода после ИИ',
    heading: ['ИИ написал.', 'Как теперь', 'обновлять?'],
    text: 'Разберём код работающего продукта, исправим проблемный участок и проверим, что следующую правку можно внести без поломок.',
    cta: 'Обсудить код',
    more: 'Смотреть кейсы',
    anchor: 'cases',
    name: 'Доработка кода после ИИ',
    description:
      'Если после обновления перестала работать оплата или вход в личный кабинет, найдём причину, исправим код и добавим тесты.',
    rate: 'Оценка по задаче',
    icon: 'm16 13-11 11 11 11m16-22 11 11-11 11M28 7l-8 34',
  },
  {
    key: 'php2shell',
    short: '1С-Битрикс',
    label: 'Обновление PHP',
    eyebrow: 'Защита сайта · 1С-Битрикс',
    heading: ['Обновим PHP.', 'Проверим', 'работу сайта.'],
    text: 'Проверим, нужен ли патч PHP2Shell. Перед обновлением сделаем резервную копию, после — проверим оформление заказа.',
    cta: 'Обсудить обновление',
    more: 'Состав работ',
    anchor: 'scope',
    name: 'Патч PHP2Shell для Битрикса',
    description:
      'Уточним, какие исправления уже установил хостинг. Если нужно обновление, подготовим план отката и проверим сайт после работ.',
    rate: 'От 5 000 ₽',
    icon: 'M24 5q8 6 17 6v11q0 12-17 21Q7 34 7 22V11q9 0 17-6Zm-7 18 5 5 10-10',
  },
];
const number = (i) => String(i + 1).padStart(2, '0');
const slides = services
  .map(
    (s, i) => `
  <div id="slide-${s.key}" class="service-slide" data-slide="${s.key}" role="group" aria-roledescription="слайд" aria-label="${i + 1} из ${services.length}"${i ? ' inert' : ''}>
    <p class="eyebrow"><span aria-hidden="true"></span>${s.eyebrow}</p>
    <h2 class="slide-title">${s.heading.map((t) => '<span>' + t + '</span>').join(' ')}</h2>
    <p class="hero-text">${s.text}</p>
    <div class="hero-actions">
      <a class="button primary" data-open="${s.key}" href="/${s.key}">${s.cta} <span aria-hidden="true">↗</span></a>
      <a class="text-link" href="/${s.key}#${s.anchor}">${s.more} <span aria-hidden="true">→</span></a>
    </div>
  </div>`
  )
  .join('');
const carousel = `<div class="hero-copy">
  <h1 class="reader" id="headline">ИИ-КОТ — сайты для прямых продаж, доработка кода и поддержка Битрикса</h1>
  <div id="slides" aria-live="polite" aria-atomic="true">${slides}</div>
</div>`;
const controls = `<div class="picker" hidden>
  <div class="service-switch" role="group" aria-label="Выбрать услугу">
    ${services.map((s, i) => `<button type="button" aria-controls="slide-${s.key}" aria-pressed="${!i}" data-pick="${s.key}"><span aria-hidden="true">${number(i)}</span>${s.short}</button>`).join('')}
  </div>
  <div class="steppers">
    <button type="button" data-step="-1" aria-label="Предыдущая услуга" aria-controls="slides"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m7-7-7 7 7 7"></path></svg></button>
    <button type="button" data-step="1" aria-label="Следующая услуга" aria-controls="slides"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"></path></svg></button>
  </div>
</div>`;
const cards = services
  .map(
    (s, i) => `
  <article itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">
    <meta itemprop="position" content="${i + 1}">
    <a href="/${s.key}" class="entry" data-open="${s.key}" itemprop="item" itemscope itemtype="https://schema.org/Service">
      <link itemprop="url" href="https://talyutin.ru/${s.key}">
      <div class="entry-cap" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="${s.icon}"></path></svg><span>↗</span></div>
      <h3 itemprop="name">${s.name}</h3>
      <p itemprop="description">${s.description}</p>
      <strong>${s.rate}</strong>
    </a>
  </article>`
  )
  .join('');
const fragment = (name) =>
  readFileSync(new URL('./public/studio/' + name + '.html', import.meta.url), 'utf8');
export const portrait = fragment('portrait');
const team = fragment('team');
const commonNav =
  '<a href="/#services">Все услуги</a><a href="#examples">Примеры</a><a href="#pricing">Стоимость</a>';
const pages = {
  home: {
    title: 'ИИ-КОТ — сайты для продаж, SEO и GEO, доработка кода и Битрикс',
    description:
      'Переносим товары с маркетплейсов на отдельные сайты, создаём страницы из объявлений, дорабатываем код после ИИ и обновляем PHP на 1С-Битрикс.',
    alt: 'ИИ-КОТ. Сайты для продаж и поддержка кода.',
    path: '/',
    service: 'marketplace',
    nav: '<a href="#services">Услуги</a><a href="#works">Команда</a><a href="#research">Исследования</a><a href="#contact">Контакты</a>',
    hero: carousel,
    page: fragment('home').replace('{{CARDS}}', () => cards),
    scripts: ['carousel'],
  },
  direct: {
    title: copy.TITLE,
    description: copy.DESCRIPTION,
    path: '/direct',
    service: 'direct',
    nav: commonNav,
    alt: 'ИИ-КОТ. Свой сайт. Заказы напрямую.',
    hero: fragment('direct-hero'),
    page: fragment('direct'),
    scripts: ['examples', 'request'],
  },
  marketplace: {
    title: 'Перенос товаров с маркетплейса на свой сайт, SEO и GEO | ИИ-КОТ',
    description:
      promise +
      ' Укажем цены, зоны и сроки доставки. Настроим прямые заявки и проверим видимость магазина в поиске и ответах ИИ.',
    path: '/marketplace',
    service: 'marketplace',
    nav: commonNav,
    alt: 'ИИ-КОТ. С маркетплейса на свой сайт.',
    hero: fragment('market-hero'),
    page: fragment('market'),
    scripts: ['market'],
  },
};
export const servicePaths = services.map((s) => '/' + s.key);

// Only versioned template fragments may contribute markup. Escape all data tokens separately.
export function renderStudio(counter, kind = 'home') {
  const page = pages[kind];
  const markup = {
    NAV: page.nav,
    HERO: page.hero,
    PORTRAIT: portrait,
    CONTROLS: kind === 'home' ? controls : '',
    PAGE: page.page.replace('{{TEAM}}', () => team),
    EXTRA_CSS: kind === 'marketplace' ? '<link rel="stylesheet" href="/studio/market.css">' : '',
    RELATED: services
      .filter((s) => kind !== s.key)
      .map((s) => `<a href="/${s.key}">${s.label}</a>`)
      .join(''),
    SCRIPTS: page.scripts.map((name) => `<script type="module" src="/studio/${name}.js"></script>`).join(''),
  };
  const values = {
    ...copy,
    COUNTER: counter,
    TITLE: page.title,
    DESCRIPTION: page.description,
    PATH: page.path,
    CARD: kind === 'direct' ? 'social-preview' : kind + '-preview',
    CARD_ALT: page.alt,
    SERVICE: page.service,
    KIND: kind,
    PROMISE: promise,
  };
  return (
    template
      .replace(/\{\{([A-Z_]+)\}\}/g, (token, key) => markup[key] ?? token)
      .replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
        if (!Object.hasOwn(values, key)) throw new Error('Unknown studio template key: ' + key);
        return escapeHtml(values[key]);
      })
      .trimEnd() + '\n'
  );
}
