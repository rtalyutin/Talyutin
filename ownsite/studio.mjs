import { readFileSync } from 'node:fs';
import {
  catalogue,
  deliveryFees,
  describeShelf,
  initialId,
  money,
  rooms,
  shelfOrder,
} from './public/studio/shelves.js';
import { escapeHtml } from './public/registry.js';
import {
  briefs,
  cleaning,
  departures,
  launchAmount,
  launchPrice,
  limits,
  marketplaceIntents,
  rental,
  shelves,
  shopEmail,
  supportAmount,
  supportPrice,
  supportRate,
  telegram,
  updateAmount,
  updatePrice,
} from './public/studio/model.js';

const fragment = (name, folder = 'studio') =>
  readFileSync(new URL('./public/' + folder + '/' + name + '.html', import.meta.url), 'utf8');
const template = fragment('index');
const clean = cleaning(true);
const first = catalogue[initialId];
const product = describeShelf(first);
const order = shelfOrder();
const example = shelfOrder('S60-O-F-B-2', 'city', 730);
const marketplaceName = 'Свой сайт для прямых заказов';
const marketplaceDescription =
  'Начнём с одной карточки на маркетплейсе. Покупатель выберет вариант, увидит стоимость и отправит вам заявку. Дальше можем взять на себя продвижение в поиске и проверку видимости в ответах ИИ';
const marketplaceRate = `Запуск одного товара — ${launchPrice}. Развитие по желанию — ${supportPrice}`;
const supportDescription =
  'Следим за работой сайта, улучшаем его по вопросам покупателей и проверяем видимость в Яндексе, Google, Алисе и ChatGPT';
const copy = {
  LAUNCH: launchPrice,
  LAUNCH_AMOUNT: launchAmount,
  SUPPORT: supportPrice,
  SUPPORT_RATE: supportRate,
  SUPPORT_AMOUNT: supportAmount,
  UPDATE_PRICE: updatePrice,
  UPDATE_AMOUNT: updateAmount,
  TELEGRAM: telegram,
  HANDLE: '@' + new URL(telegram).pathname.slice(1),
  AREA: clean.area,
  RATE: clean.rate,
  BASE: clean.base,
  WINDOWS: clean.windowLabel,
  WINDOW_RATE: clean.windowRate,
  EXTRA: clean.extra,
  TOTAL: clean.total,
  CLEANING_ORDER: clean.summary,
  FIRST_DEPARTURE: departures[0],
  LAST_DEPARTURE: departures[1],
  RENTAL_QUESTION: rental(departures[0]),
  SHELVES_QUESTION: shelves('oak'),
  SHELF_ID: initialId,
  SHELF_TITLE: product.title,
  SHELF_COUNT: product.count,
  SHELF_COLOR: product.color,
  SHELF_FITTINGS: product.fittings,
  SHELF_BASE: order?.price ?? '—',
  SHELF_DELIVERY: order?.method ?? '',
  SHELF_FEE: order?.fee ?? '—',
  SHELF_TOTAL: order?.total ?? '—',
  SHELF_ORDER: order?.summary ?? 'Не удалось рассчитать пример',
  SHELF_CITY: money(deliveryFees.city),
  SHELF_PAIR: example?.price ?? '—',
  SHELF_EXAMPLE: example?.total ?? '—',
  SHELF_VARIANTS: Object.keys(catalogue).length,
  SUPPORT_SCOPE:
    'Включены домен, хостинг, устранение сбоев, проверка формы, работа по одному согласованному приоритету и ежемесячный отчёт.',
};

const services = [
  {
    key: 'marketplace',
    short: 'Маркетплейсы',
    label: 'Товары с маркетплейса',
    eyebrow: 'Интернет-магазин · SEO и GEO',
    heading: ['Свой сайт для', 'прямых заказов'],
    text: marketplaceDescription,
    cta: 'Как это работает',
    more: 'Пример с полкой',
    anchor: 'examples',
    name: marketplaceName,
    description: marketplaceDescription,
    rate: marketplaceRate,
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
  {
    key: 'support',
    short: 'Сопровождение',
    label: 'Сопровождение сайта',
    eyebrow: 'Сопровождение сайта',
    heading: ['Сайт запущен.', 'Кто за ним', 'следит?'],
    text: 'Берём на себя техподдержку, домен и хостинг. Работаем с SEO и GEO. Каждый месяц показываем, что сделали и откуда пришли заявки.',
    cta: 'Обсудить сопровождение',
    more: 'Пример отчёта',
    anchor: 'report',
    name: 'Сопровождение сайта',
    description:
      'Техподдержка, хостинг, домен, SEO и GEO. Каждый месяц вы получаете отчёт о работах, видимости сайта и заявках.',
    rate: supportPrice,
    icon: 'M6 26v-4a18 18 0 0 1 36 0v9q0 10-12 10h-2M6 22h7v13H9q-3 0-3-3Zm36 0h-7v13h5M21 39h7v4h-7Z',
  },
];
const number = (i) => String(i + 1).padStart(2, '0');
const slides = services
  .map(
    (s, i) => `
  <div id="slide-${s.key}" class="service-slide" data-slide="${s.key}" role="group" aria-roledescription="слайд" aria-label="${i + 1} из ${services.length}"${i ? ' inert' : ''}>
    <p class="eyebrow"><span aria-hidden="true"></span>${s.eyebrow}</p>
    <h2 class="slide-title">${s.heading.map((t) => '<span>' + t + '</span>').join(' ')}</h2>
    ${
      s.key === 'marketplace'
        ? `<div class="hero-text"><p>${s.text}</p><p class="slide-rate"><strong>${s.rate}</strong></p></div>`
        : `<p class="hero-text">${s.text}</p>`
    }
    <div class="hero-actions">
      <a class="button primary" data-open="${s.key}" href="/${s.key}">${s.cta} <span aria-hidden="true">↗</span></a>
      <a class="text-link" href="/${s.key}#${s.anchor}">${s.more} <span aria-hidden="true">→</span></a>
    </div>
  </div>`
  )
  .join('');
const carousel = `<div class="hero-copy">
  <h1 class="reader" id="headline">ИИ-КОТ — создание и сопровождение сайтов, доработка кода и поддержка Битрикса</h1>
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
      <strong>${s.rate}</strong>${s.key === 'marketplace' ? '\n      <span class="entry-action">Как это работает</span>' : ''}
    </a>${s.key === 'marketplace' ? '\n    <a class="text-link entry-example" href="/marketplace#examples">Пример с полкой <span aria-hidden="true">→</span></a>' : ''}
  </article>`
  )
  .join('');
const portrait = fragment('portrait');
const team = fragment('team');
const commonNav =
  '<a href="/#services">Все услуги</a><a href="#examples">Пример</a><a href="#pricing">Стоимость</a>';
const launchScope = fragment('launch');
const supportLink =
  '<a class="support-link" href="/support"><span>Сопровождение сайта <strong>{{SUPPORT}}</strong></span> <span aria-hidden="true">→</span></a>';
const launch =
  '<div><meta itemprop="price" content="{{LAUNCH_AMOUNT}}"><meta itemprop="priceCurrency" content="RUB"><strong>{{LAUNCH}}</strong> <span>разово</span></div>';
const request = fragment('request');
const legal = fragment('legal').trimEnd();
const shopLegal = fragment('legal', 'php2shell');
const pages = {
  home: {
    title: 'ИИ-КОТ — создание и сопровождение сайтов, SEO и GEO',
    description:
      'Создаём сайты для прямых заявок из карточек товаров и объявлений. Сопровождаем сайты, дорабатываем код после ИИ и обновляем PHP на Битриксе.',
    alt: 'ИИ-КОТ. Сайты для продаж. Поддержка и развитие.',
    nav: '<a href="#services">Услуги</a><a href="#works">Команда</a><a href="#research">Исследования</a><a href="#contact">Контакты</a>',
    hero: carousel,
    page: fragment('home').replace('{{CARDS}}', () => cards),
    scripts: ['/studio/carousel.js'],
  },
  direct: {
    title: 'Сайт из объявления на Авито для прямых заказов | ИИ-КОТ',
    description: `Сделаем из объявления сайт для прямых заявок из поиска и по рекомендациям. Одна услуга в одном городе или районе — ${launchPrice} разово.`,
    nav: commonNav,
    alt: 'ИИ-КОТ. Сайт из объявления для прямых заявок.',
    hero: fragment('direct-hero'),
    page: fragment('direct'),
    additional: 'Отдельно оценим связь с календарём, складом и запуск в других городах.',
    more: '<a href="/#works" id="works">Команда</a><a href="/portfolio#works">Работы Романа</a><a href="/portfolio#contact">Личные контакты Романа</a>',
    form: 'contact',
    scripts: ['/studio/examples.js', '/studio/request.js'],
  },
  marketplace: {
    title: marketplaceName + ' | ИИ-КОТ',
    description: `Сайт для продавцов WB, Ozon и Яндекс Маркета. ${marketplaceRate} Каталог рассчитывается отдельно.`,
    nav: '<a href="/#services">Все услуги</a><a href="#examples">Пример</a><a href="#terms">Условия</a>',
    alt: 'ИИ-КОТ. «А у вас напрямую можно?» Ответьте ссылкой на свой сайт.',
    hero: fragment('market-hero'),
    page: fragment('market').replace('{{ROOMS}}', () =>
      Object.entries(rooms)
        .map(
          ([room, name]) =>
            `<button type="button" data-room="${room}" aria-pressed="${room === 'living'}"><img width="112" height="80" alt="" src="/studio/shelves/${room}.webp">${name}</button>`
        )
        .join('\n')
    ),
    form: 'contact',
    css: '/studio/market.css',
    scripts: ['/studio/market.js', '/studio/request.js'],
  },
  'ai-code': {
    title: 'Доработка сервиса, созданного с ИИ | ИИ-КОТ',
    description:
      'Исправим сбой в сервисе и проверим важные для выручки функции. Стоимость и проверку согласуем до старта. Для оценки хватит описания.',
    nav: fragment('nav', 'ai-code'),
    alt: 'ИИ-КОТ. Доработка сервиса, созданного с ИИ.',
    hero: fragment('offer', 'ai-code'),
    page: fragment('sections', 'ai-code'),
    more: fragment('footer-links', 'ai-code'),
    form: 'request',
    css: '/ai-code/service.css',
    scripts: ['/studio/request.js'],
  },
  php2shell: {
    title: 'Проверка и обновление PHP для 1С-Битрикс | ИИ-КОТ',
    description: `Проверим, нужны ли исправления PHP для магазина на 1С-Битрикс. Обновление с резервной копией и проверкой заказа ${updatePrice}.`,
    nav: '<a href="/#services">Все услуги</a><a href="#scope">Что сделаем</a><a href="#report">Пример отчёта</a>',
    alt: 'ИИ-КОТ. Проверка и обновление PHP для 1С-Битрикс.',
    hero: fragment('offer', 'php2shell'),
    page: fragment('index', 'php2shell'),
    form: 'request',
    css: '/php2shell/styles.css',
    scripts: ['/php2shell/app.js', '/studio/request.js'],
  },
  support: {
    title: 'Сопровождение сайта, техподдержка, SEO и GEO | ИИ-КОТ',
    description: `Сопровождение сайта ${supportPrice} ${supportDescription}.`,
    nav: '<a href="/#services">Все услуги</a><a href="#scope">Что входит</a><a href="#report">Пример отчёта</a>',
    alt: 'ИИ-КОТ. Кто будет развивать сайт после запуска?',
    hero: fragment('support-hero'),
    page: fragment('support'),
    form: 'contact',
    scripts: ['/studio/request.js'],
  },
};
export const servicePaths = services.map((s) => '/' + s.key);

function field(id, label, { placeholder = '', domain = false, hint = '' } = {}) {
  const first = id === 'answer';
  const limit = first ? limits.answer : limits.detail;
  const attrs = `id="${id}" aria-describedby="${id}-error${domain ? '' : ' ' + id + '-length'}${hint ? ' ' + id + '-hint' : ''}${first ? ' privacy' : ''}" autocomplete="off" spellcheck="false"${first ? ' required placeholder="' + escapeHtml(placeholder) + '"' : ''}`;
  return `<div class="field">
    <label for="${id}">${escapeHtml(label)}</label>${hint ? '\n    <p class="hint" id="' + id + '-hint">' + escapeHtml(hint) + '</p>' : ''}
    ${domain ? '<input type="text" inputmode="url" autocapitalize="none" ' + attrs + '>' : '<textarea rows="' + (first ? 3 : 2) + '" ' + attrs + '></textarea>'}
    <div class="field-info">
      <span class="error" id="${id}-error" role="alert"></span>
      ${domain ? '' : '<span class="length" id="' + id + '-length">0 / ' + limit + '</span>'}
    </div>
  </div>`;
}

function formMarkup(kind) {
  const brief = briefs[kind];
  const shop = kind === 'php2shell';
  const market = kind === 'marketplace';
  const parts = {
    CONTACT_COPY: market
      ? '<p id="market-brief-reply">' +
        escapeHtml(brief.reply) +
        '</p><p id="market-review-terms">Ответим в Telegram. Разбор бесплатный, запуск заказывать необязательно.</p>'
      : '<p>{{REPLY}}</p>',
    INTENTS: market
      ? '<div class="market-intents mp-options" role="group" aria-label="Цель обращения">' +
        Object.entries(marketplaceIntents)
          .map(
            ([intent, { label }]) =>
              `<button type="button" data-intent="${intent}" aria-pressed="${intent === 'review'}">${escapeHtml(label)}</button>`
          )
          .join('') +
        '</div>'
      : '',
    SUBMIT: market ? 'Проверить текст' : 'Подготовить сообщение',
    ANSWER: field('answer', brief.label, { placeholder: brief.placeholder, domain: shop, hint: brief.hint }),
    QUESTIONS: brief.questions.map((label, i) => field('detail-' + i, label)).join('\n'),
    REQUEST_ALIAS:
      kind === 'ai-code'
        ? '<span id="contact"></span>'
        : kind === 'direct'
          ? '<span id="faq-site"></span>'
          : '',
    MAIL_LINK: shop ? '<a class="text-link" href="mailto:{{EMAIL}}">{{EMAIL}}</a>' : '',
    MAIL_BUTTON: shop
      ? '<button type="button" class="button outline" id="email-request">Открыть письмо</button>'
      : '',
  };
  return request.replace(/\{\{([A-Z_]+)\}\}/g, (token, key) => parts[key] ?? token).replace(/^ +\n/gm, '');
}

// Only versioned template fragments may contribute markup. Escape all data tokens separately.
export function renderStudio(counter, kind = 'home') {
  const page = pages[kind];
  const home = kind === 'home';
  const hero = home
    ? page.hero
    : `<div class="hero-copy" itemscope itemtype="https://schema.org/Service">
        <meta itemprop="name" content="{{SERVICE_NAME}}">
        <link itemprop="url" href="https://talyutin.ru{{PATH}}">
        ${page.hero.replace('{{LAUNCH_PRICE}}', () => launch)}
      </div>`;
  const markup = {
    NAV: page.nav,
    HERO: hero,
    PORTRAIT: portrait,
    CONTROLS: home ? controls : '',
    PAGE: home
      ? page.page.replace('{{TEAM}}', () => team)
      : page.page
          .replace('{{LAUNCH_SCOPE}}', () => launchScope)
          .replace('{{SUPPORT_LINK}}', () => supportLink) +
        '\n' +
        formMarkup(kind),
    EXTRA_CSS: home
      ? ''
      : ['/studio/landing.css', page.css]
          .filter(Boolean)
          .map((path) => `<link rel="stylesheet" href="${path}">`)
          .join('\n'),
    RELATED: services
      .filter((s) => kind !== s.key)
      .map((s) => `<a href="/${s.key}">${s.label}</a>`)
      .join(''),
    LEGAL: kind === 'php2shell' ? shopLegal : legal,
    MORE_LINKS: page.more ?? '',
    SCRIPTS: page.scripts.map((path) => `<script type="module" src="${path}"></script>`).join(''),
  };
  const values = {
    ...copy,
    COUNTER: counter,
    TITLE: page.title,
    DESCRIPTION: page.description,
    PATH: home ? '/' : '/' + kind,
    CARD: kind === 'direct' ? 'social-preview' : kind + '-preview',
    CARD_ALT: page.alt,
    SERVICE: home ? 'marketplace' : kind,
    KIND: kind,
    EMAIL: kind === 'php2shell' ? shopEmail : 'r.talyutin@gmail.com',
    ADDITIONAL: page.additional,
    FORM_ANCHOR: page.form,
    QUESTION: briefs[kind]?.title,
    REPLY: briefs[kind]?.reply,
    SERVICE_NAME: page.title.split(' | ')[0],
  };
  return (
    template
      .replace(/\{\{([A-Z_]+)\}\}/g, (token, key) => markup[key] ?? token)
      .replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
        if (values[key] === undefined) throw new Error('Unknown studio template key: ' + key);
        return escapeHtml(String(values[key]));
      })
      .trimEnd() + '\n'
  );
}
