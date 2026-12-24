// Shared by the HTML renderer and browser. Demo conditions never enter the brief.
export const telegram = 'https://t.me/evieer';
export const telegramUrlLimit = 1800;
export const shopEmail = 'R.talyutin@gmail.com';
export const limits = Object.freeze({ answer: 700, detail: 250 });

const amount = new Intl.NumberFormat('ru-RU');
function rubles(value) {
  return amount.format(value).replace(/\u00a0/g, ' ') + ' ₽';
}

export const launchAmount = 19900;
export const updateAmount = 5000;
export const supportAmount = 9900;
export const launchPrice = rubles(launchAmount);
export const supportRate = 'от ' + rubles(supportAmount);
export const supportPrice = supportRate + '/мес.';
export const updatePrice = 'от ' + rubles(updateAmount);

export const marketplaceIntents = Object.freeze({
  review: {
    label: 'Бесплатный разбор',
    title: 'Разберём ваш товар',
    greeting:
      'Роман, добрый день! Хочу бесплатный разбор товара. Покажите пример поиска, экран сайта и заявку.',
  },
  launch: {
    label: 'Запуск за ' + launchPrice,
    title: 'Обсудим запуск сайта',
    greeting: `Роман, добрый день! Хочу обсудить запуск за ${launchPrice}. Давайте сверим объём, дополнительные расходы и дату старта.`,
    reply: 'Сверим объём, расходы и дату старта в открываемом чате Telegram.',
  },
});

export const briefs = {
  marketplace: {
    title: marketplaceIntents.review.title,
    greeting: marketplaceIntents.review.greeting,
    reply:
      'Пришлите ссылку или опишите товар. Бесплатно покажем один пример поиска, первый экран сайта и заявку, которую мог бы получить ваш магазин. Предложим первый шаг по продвижению. Ничего не публикуем.',
    label: 'Ссылка на карточку или описание товара',
    placeholder: 'Например, керамическая кружка 350 мл за 900 ₽',
    hint: 'Нет ссылки? Напишите название, варианты и цену',
    error: 'Добавьте ссылку на товар или пару слов о нём.',
    questions: ['Что спрашивает покупатель?', 'Где и как доставляете?', 'Как хотите получать заявки?'],
  },
  direct: {
    title: 'Что у вас заказывают?',
    reply: 'Предложим, что клиент сможет узнать и заказать на вашей странице.',
    label: 'Ссылка на объявление или описание услуги',
    placeholder: 'Например, убираем квартиры после ремонта в Ярославле',
    error: 'Пришлите ссылку или кратко опишите услугу.',
    greeting: 'Здравствуйте! Хочу обсудить сайт из объявления для прямых заявок.',
    questions: [
      'Где работаете?',
      'Откуда приходят заказы?',
      'Что мешает получать заказы?',
      'Что клиент должен сделать на сайте?',
      'Что хотите улучшить в первую очередь?',
    ],
  },
  'ai-code': {
    title: 'Что перестало работать?',
    reply: 'Предложим, какую функцию проверить первой и как принять результат.',
    label: 'Что сделал клиент и что пошло не так?',
    placeholder: 'Например, оплатил подписку, но доступ остался закрыт',
    error: 'Опишите действие клиента и что произошло после него.',
    greeting: 'Здравствуйте! Хочу обсудить доработку сервиса, созданного с ИИ.',
    questions: [
      'Что делает ваш продукт?',
      'Как сбой влияет на бизнес?',
      'После чего появилась проблема?',
      'Кто сейчас вносит изменения?',
      'Что важно сохранить и к какому сроку?',
    ],
  },
  php2shell: {
    title: 'Какой магазин проверить?',
    reply: 'Уточним, нужны ли работы и какие действия покупателя проверить.',
    label: 'Домен магазина',
    placeholder: 'shop.example.ru',
    error: 'Укажите только домен, например shop.example.ru.',
    greeting: 'Здравствуйте! Хочу обсудить проверку и обновление PHP для 1С-Битрикс.',
    questions: [
      'На чём работает сайт?',
      'Что произошло?',
      'Что ответил хостинг?',
      'Как понять, что магазин работает?',
      'Когда меньше всего заказов?',
    ],
  },
  support: {
    title: 'Какой сайт взять на сопровождение?',
    reply: 'Предложим план на первый месяц и назовём стоимость.',
    label: 'Ссылка на сайт или описание задачи',
    placeholder: 'Например, у нас сайт мастерской. Иногда пропадают заявки.',
    error: 'Добавьте ссылку на сайт или опишите задачу.',
    greeting: 'Здравствуйте! Хочу обсудить ежемесячное сопровождение сайта.',
    questions: [
      'На чём работает сайт?',
      'Где сейчас размещён сайт и зарегистрирован домен?',
      'Что нужно исправить в первую очередь?',
      'Какие товары или услуги должны находить клиенты?',
      'Что важно видеть в ежемесячном отчёте?',
    ],
  },
};

const lengths = { 60: 2400, 80: 2900, 100: 3400 };
const methods = {
  pickup: ['Самовывоз', 0],
  city: ['Доставка по Ярославлю', 500],
  region: ['Доставка по Ярославской области', 900],
};

export function shelfOrder(length = '80', wood = 'oak', method = 'pickup') {
  if (!Object.hasOwn(lengths, length) || !['oak', 'ash'].includes(wood) || !Object.hasOwn(methods, method)) {
    throw new RangeError('Unknown shelf option');
  }
  const [delivery, fee] = methods[method];
  const ash = wood === 'ash';
  const base = lengths[length];
  const material = ash ? 400 : 0;
  const price = base + material;
  const dimensions = `${length} × 20 см`;
  const item = (ash ? 'из ясеня' : 'из дуба') + ', ' + dimensions;
  const total = rubles(price + fee);
  return {
    price: rubles(price),
    base: rubles(base),
    materialFee: rubles(material),
    delivery,
    fee: rubles(fee),
    total,
    summary: `Полка ${item}. ${delivery}. Итого ${total}.`,
  };
}

export function cleaning(windows) {
  const area = 50;
  const rate = 100;
  const count = 3;
  const perWindow = 400;
  const base = area * rate;
  const extra = windows ? count * perWindow : 0;
  const total = rubles(base + extra);
  return {
    area: `${area} м²`,
    rate: rubles(rate),
    base: rubles(base),
    extra: rubles(extra),
    windowRate: rubles(perWindow),
    windowLabel: `Вымыть ${count} окна`,
    total,
    summary: `Уборка после ремонта, ${area} м²${windows ? ', ' + count + ' окна' : ''}, ориентир ${total}`,
  };
}

export const departures = Object.freeze(['17', '18']);
export function rental(departure) {
  if (!departures.includes(departure)) throw new RangeError('Unknown departure');
  const arrival = 15;
  const dates = `${arrival}–${departure} января 2027`;
  const nights = Number(departure) - arrival;
  return `${dates}, ${nights} ночи, 4 гостя, одно место на парковке. Свободны ли эти даты и место для машины?`;
}

export function shelves(material) {
  if (material !== 'oak' && material !== 'ash') throw new RangeError('Unknown wood');
  return `Полка из ${material === 'ash' ? 'ясеня' : 'дуба'} в нишу 83 × 27 см. Можно ли её изготовить и сколько это будет стоить?`;
}

// Check the submitted syntax before URL can strip credentials, paths or empty ports.
// The parser converts Unicode labels to ASCII locally. Keep the original text in the draft.
export function isDomain(text) {
  if (!/^[\p{L}\p{M}\p{N}.-]+$/u.test(text)) return false;
  try {
    const host = new URL('https://' + text).hostname;
    const labels = host.split('.');
    return (
      host.length <= 253 &&
      labels.length > 1 &&
      /[a-z]/i.test(labels.at(-1)) &&
      labels.every(
        (label) => /^[a-z0-9-]{1,63}$/i.test(label) && !label.startsWith('-') && !label.endsWith('-')
      )
    );
  } catch {
    return false;
  }
}

// Parse only. The site never fetches a product link or shares it with analytics.
export function isPublicLink(text) {
  if (!/^https?:\/\/[^/?#]/i.test(text) || /[\s\\\p{Cc}]/u.test(text)) return false;
  try {
    const url = new URL(text);
    const authority = text.split('/')[2].split(/[?#]/)[0];
    const host = url.hostname.replace(/\.$/, '');
    return isDomain(host) && !/\.(local|localhost|internal)$/i.test(host) && !authority.includes('@');
  } catch {
    return false;
  }
}

export function validateBrief({ service, answer, details = [] }) {
  const errors = {};
  const value = answer.trim();
  if (!value || (service === 'php2shell' && !isDomain(value))) {
    errors.answer = briefs[service].error;
  } else if (service !== 'php2shell' && Array.from(value).length > limits.answer) {
    errors.answer = `Укажите не больше ${limits.answer} символов.`;
  } else if (
    ['marketplace', 'direct', 'support'].includes(service) &&
    (/^(?:[a-z][a-z0-9+.-]*:(?!\s)|https?:|\/\/)/i.test(value) ||
      (service === 'marketplace' && /^(?:javascript|data|file|ftp|mailto|tel|vbscript):/i.test(value))) &&
    !isPublicLink(value)
  ) {
    errors.answer =
      briefs[service].error + ' Используйте публичную ссылку с https:// или http:// без логина и пароля.';
  }
  details.forEach((detail, i) => {
    if (Array.from(detail.trim()).length > limits.detail) {
      errors['detail-' + i] = `Укажите не больше ${limits.detail} символов.`;
    }
  });
  return errors;
}

export function getBrief(service, intent) {
  const brief = briefs[service];
  if (service !== 'marketplace' || intent !== 'launch') return brief;
  const { title, greeting, reply } = marketplaceIntents.launch;
  return { ...brief, title, greeting, reply };
}

export function draftText({ service, answer, details = [], intent }) {
  const { greeting, questions } = getBrief(service, intent);
  const lines = [greeting, answer.trim()];
  questions.forEach((question, i) => {
    const value = details[i]?.trim();
    if (value) lines.push(question + ' ' + value);
  });
  return lines.join('\n');
}

// Measure the encoded query during editing. Construct a destination only on explicit navigation.
function draftQuery(text) {
  if (text.length > telegramUrlLimit) return null;
  const query = new URLSearchParams({ text }).toString();
  return telegram.length + 1 + query.length <= telegramUrlLimit ? query : null;
}

export function fitsTelegram(text) {
  return draftQuery(text) !== null;
}

export function telegramDestination(text) {
  const query = draftQuery(text);
  return query === null
    ? { href: telegram, mode: 'direct' }
    : { href: telegram + '?' + query, mode: 'draft' };
}

export function letterDestination(text) {
  return (
    'mailto:' +
    shopEmail +
    '?subject=' +
    encodeURIComponent('Обновление PHP для 1С-Битрикс') +
    '&body=' +
    encodeURIComponent(text)
  );
}
