// Shared by the HTML renderer and browser. Demo conditions never enter the brief.
export const telegram = 'https://t.me/evieer';
export const telegramUrlLimit = 1800;
export const limits = Object.freeze({ city: 80, link: 500, task: 300 });
export const niches = Object.freeze({
  cleaning: 'Клининг',
  rental: 'Посуточная аренда',
  shelves: 'Производство полок',
  other: 'Другое',
});

function rubles(value) {
  return new Intl.NumberFormat('ru-RU').format(value).replace(/\u00a0/g, ' ') + ' ₽';
}

export const launchPrice = rubles(19900);
export const supportPrice = 'от ' + rubles(9900) + '/мес.';

export function cleaning(windows) {
  const area = 50;
  const rate = 100;
  const count = 3;
  const perWindow = 400;
  const base = area * rate;
  const extra = count * perWindow;
  const total = rubles(base + (windows ? extra : 0));
  return {
    area: `${area} м²`,
    rate: rubles(rate),
    base: rubles(base),
    extra: rubles(extra),
    windowRate: rubles(perWindow),
    windowLabel: `Мойка ${count} окон`,
    question: windows ? 'Три окна.' : 'Без окон.',
    total,
    summary: `Уборка после ремонта, ${area} м², ${windows ? count + ' окна' : 'без мойки окон'}, ориентир ${total}`,
  };
}

export const departures = Object.freeze(['17', '18']);
export function rental(departure) {
  if (!departures.includes(departure)) throw new RangeError('Unknown departure');
  const arrival = 15;
  const dates = `${arrival}–${departure} января 2027`;
  const nights = Number(departure) - arrival;
  return {
    dates,
    nights: `${nights} ночи`,
    question: nights === 2 ? 'на две ночи' : 'на три ночи',
    summary: `${dates}, ${nights} ночи, 4 гостя, одно место на парковке. Свободны ли эти даты и место для машины?`,
  };
}

export function shelves(material) {
  if (material !== 'oak' && material !== 'ash') throw new RangeError('Unknown wood');
  const size = '83 × 27 см';
  const ash = material === 'ash';
  return {
    size,
    material: ash ? 'Ясень' : 'Дуб',
    question: ash ? 'из ясеня' : 'из дуба',
    summary: `Полка ${ash ? 'из ясеня' : 'из дуба'} в нишу ${size}. Можно ли её изготовить и сколько это будет стоить?`,
  };
}

// URL is only used as a parser. Never visit, resolve or normalize the user's text.
export function isPublicLink(text) {
  if (!/^https?:\/\/[^/?#]/i.test(text) || /[\s\\\p{Cc}]/u.test(text)) return false;
  try {
    const url = new URL(text);
    const authority = text.split('/')[2].split(/[?#]/)[0];
    // WHATWG accepts "." as a host and normalizes away empty credentials.
    const host = url.hostname.replace(/\.$/, '');
    return host.split('.').every(Boolean) && !url.username && !url.password && !authority.includes('@');
  } catch {
    return false;
  }
}

export function validateBrief(answers) {
  const errors = {};
  for (const [field, limit] of Object.entries(limits)) {
    if (Array.from(answers[field]).length > limit) errors[field] = `Укажите не больше ${limit} символов.`;
  }
  const link = answers.link.trim();
  if (!link && !answers.task.trim()) {
    errors.link ??= 'Добавьте ссылку или коротко опишите задачу';
  } else if (link && !isPublicLink(link)) {
    errors.link ??= 'Нужна открытая ссылка с https:// или http://';
  }
  return errors;
}

export function draftText({ topic, niche, city, link, task }) {
  const support = topic === 'support';
  return [
    support
      ? `Здравствуйте! Хочу уточнить условия сопровождения сайта ${supportPrice}`
      : `Здравствуйте! Хочу обсудить запуск сайта за ${launchPrice}.`,
    Object.hasOwn(niches, niche) && `Сфера — ${niches[niche].toLowerCase()}.`,
    city.trim() && `Город или регион — ${city.trim()}`,
    link.trim() && `${support ? 'Сайт' : 'Ссылка'} — ${link.trim()}`,
    task.trim() && `Задача — ${task.trim()}`,
    support ? 'Что войдёт в сопровождение?' : 'Уложимся в этот пакет?',
  ]
    .filter(Boolean)
    .join('\n');
}

export function telegramDestination(text) {
  // An edited draft is unbounded. Avoid encoding a large paste that cannot fit even as plain ASCII.
  if (text.length > telegramUrlLimit) return { href: telegram, mode: 'direct' };
  const url = new URL(telegram);
  url.searchParams.set('text', text);
  return url.href.length > telegramUrlLimit
    ? { href: telegram, mode: 'direct' }
    : { href: url.href, mode: 'draft' };
}
