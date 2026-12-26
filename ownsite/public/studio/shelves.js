// One kit per calculation. Only these five attributes identify the model.
export const lengths = [40, 50, 60, 80];
export const initialShelf = Object.freeze({
  length: 60,
  finish: 'oak',
  bracket: 'curved',
  hardware: 'white',
  pack: 1,
});
export const rooms = {
  living: 'Гостиная',
  bedroom: 'Спальня',
  kitchen: 'Кухня',
  nursery: 'Детская',
  office: 'Кабинет',
  hall: 'Прихожая',
};
export const finishes = {
  white: { code: 'W', label: 'белый', hardware: ['white'] },
  oak: { code: 'O', label: 'дуб', hardware: ['white', 'black'] },
  wenge: { code: 'V', label: 'венге', hardware: ['black'] },
};
const brackets = { straight: 'S', curved: 'F' };
const hardwareCodes = { white: 'W', black: 'B' };
const scenes = Object.freeze(Object.keys(rooms));

// Prices in kopecks, per kit (single / pair), independent of the finish.
const prices = {
  40: [120000, 220000],
  50: [140000, 260000],
  60: [160000, 300000],
  80: [190000, 360000],
};
export const deliveryFees = { pickup: 0, city: 50000 };
const decimal = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2 });
export const cm = (mm) => decimal.format(mm / 10) + ' см';
export const money = (kop) => decimal.format(kop / 100).replace(/\u00a0/g, ' ') + ' ₽';

export function shelfId({ length, finish, bracket, hardware, pack }) {
  if (
    !lengths.includes(length) ||
    !Object.hasOwn(finishes, finish) ||
    !finishes[finish].hardware.includes(hardware) ||
    !Object.hasOwn(brackets, bracket) ||
    ![1, 2].includes(pack)
  )
    return null;
  return `S${length}-${finishes[finish].code}-${brackets[bracket]}-${hardwareCodes[hardware]}-${pack}`;
}

export function changeFinish(choice, finish) {
  const options = finishes[finish]?.hardware;
  const hardware = options?.includes(choice.hardware) ? choice.hardware : options?.[0];
  return { ...choice, finish, hardware };
}

function buildCatalogue() {
  const items = Object.create(null);
  for (const length of lengths) {
    for (const [finish, options] of Object.entries(finishes)) {
      for (const hardware of options.hardware) {
        for (const bracket of Object.keys(brackets)) {
          for (const pack of [1, 2]) {
            const id = shelfId({ length, finish, bracket, hardware, pack });
            items[id] = Object.freeze({
              id,
              lengthMm: length * 10,
              depthMm: 140,
              thicknessMm: 20,
              finish,
              bracket,
              hardware,
              pack,
              priceKop: prices[length]?.[pack - 1],
              media: Object.freeze({ cover: '/studio/shelves/' + id + '.webp', scenes }),
            });
          }
        }
      }
    }
  }
  return Object.freeze(items);
}
export const catalogue = buildCatalogue();
export const initialId = shelfId(initialShelf);

// Empty means manual selection. An invalid or unapplied measurement cannot yield a quote.
export function parseWidth(text) {
  const value = text.trim();
  if (!value) return null;
  const parts = /^(\d+)(?:[.,](\d))?$/.exec(value);
  if (!parts) return NaN;
  const mm = Number(parts[1]) * 10 + Number(parts[2] ?? 0);
  return mm > 0 && mm <= 9999 ? mm : NaN;
}

export function longestShelf(widthMm) {
  return lengths.findLast((length) => length * 10 <= widthMm);
}

export function compareWidth(widthMm, length) {
  const spareMm = widthMm - length * 10;
  if (spareMm < 0) return `Не хватает ${cm(-spareMm)}`;
  if (!spareMm) return 'По длине впритык. Уточните место под крепления';
  return `Остаётся ${cm(spareMm)}, по ${cm(spareMm / 2)} с каждой стороны при центровке.`;
}

export function describeShelf(item) {
  const { pack, lengthMm, depthMm, thicknessMm, bracket, finish, hardware } = item;
  const count = pack === 2 ? '2 полки' : '1 полка';
  const size = [lengthMm, depthMm, thicknessMm].map((v) => v / 10).join(' × ') + ' см';
  const color = finishes[finish].label;
  const shape = bracket === 'straight' ? 'Прямые' : 'Фигурные';
  const metal = hardware === 'white' ? 'белые' : 'чёрные';
  const fittings = `${shape} кронштейны, ${metal}`;
  return { count, size, color, fittings, title: `${count} · ${size}` };
}

export function shelfOrder(id = initialId, delivery = 'pickup', widthMm = null, items = catalogue) {
  const item = items[id];
  if (
    !item ||
    item.id !== id ||
    !Number.isSafeInteger(item.priceKop) ||
    item.priceKop <= 0 ||
    !Object.hasOwn(deliveryFees, delivery) ||
    (widthMm !== null && (!Number.isInteger(widthMm) || widthMm < item.lengthMm || widthMm > 9999))
  ) {
    return null;
  }
  const { size, color, fittings } = describeShelf(item);
  const pair = item.pack === 2;
  const feeKop = deliveryFees[delivery];
  const totalKop = item.priceKop + feeKop;
  const price = money(item.priceKop);
  const fee = money(feeKop);
  const total = money(totalKop);
  const method = delivery === 'city' ? 'Доставка по Ярославлю' : 'Самовывоз';
  const lines = [
    'ДЕМО · Пример заявки без отправки',
    `Настенные полки · ${id} · 1 комплект из ${pair ? '2 полок' : '1 полки'}`,
    `${pair ? 'Каждая ' : ''}${size} · лиственница · цвет «${color}»`,
    `${fittings} · саморезы в цвет`,
  ];
  if (widthMm !== null) lines.push(`Свободная ширина ${cm(widthMm)} · возможность монтажа нужно уточнить`);
  lines.push(
    `Комплект ${price} + ${method[0].toLowerCase() + method.slice(1)} ${fee}`,
    `Итого по примеру ${total}`
  );
  return { item, method, price, feeKop, fee, totalKop, total, lines, summary: lines.join('\n') };
}
