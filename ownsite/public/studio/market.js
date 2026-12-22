import { isPublicLink, limits, telegramDestination } from './model.js';

const byId = (id) => document.getElementById(id);
const product = document.querySelector('.mp-product');
const options = byId('mp-options');
const prices = { 60: 2400, 80: 2900, 100: 3400 };
const methods = {
  pickup: ['Самовывоз', 0],
  city: ['Доставка по Ярославлю', 500],
  region: ['Доставка по Ярославской области', 900],
};
const rubles = (value) => value.toLocaleString('ru-RU').replace(/\s/g, ' ') + ' ₽';
function recalculate() {
  const selected = (key) => options.querySelector('[data-' + key + '][aria-pressed="true"]').dataset[key];
  const size = selected('length');
  const material = selected('wood');
  const ash = material === 'ash';
  const [delivery, fee] = methods[selected('delivery')];
  const amount = prices[size] + (ash ? 400 : 0);
  const dimensions = size + ' × 20 см';
  const spec = (ash ? 'из ясеня' : 'из дуба') + ', ' + dimensions;
  product.dataset.size = size;
  product.dataset.material = material;
  byId('mp-selected').textContent = (ash ? 'Ясень' : 'Дуб') + ' · ' + dimensions;
  byId('mp-item').textContent = 'Полка ' + spec;
  byId('mp-price').textContent = rubles(amount);
  byId('mp-method').textContent = delivery;
  byId('mp-fee').textContent = rubles(fee);
  byId('mp-total').textContent = rubles(amount + fee);
  byId('mp-order').textContent =
    'Здравствуйте! Нужна настенная полка ' +
    spec +
    '. ' +
    delivery +
    '. Итого ' +
    rubles(amount + fee) +
    '. Когда будет готова?';
}
for (const group of options.querySelectorAll('.mp-options')) {
  const buttons = group.querySelectorAll('button');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      recalculate();
    });
  }
}
options.hidden = false;

const form = byId('answers');
const draft = byId('draft');
const message = byId('message');
const status = byId('copy-status');
const copy = byId('copy');
const chat = byId('open-chat');

function fieldError(input, error) {
  input.setAttribute('aria-invalid', String(Boolean(error)));
  byId(input.id + '-error').textContent = error;
}

// Parse only. The site never fetches a product link or shares it with analytics.
function validShopLink(link) {
  if (!isPublicLink(link)) return false;
  const host = new URL(link).hostname;
  return host.includes('.') && !/\.(?:local|localhost|internal|\d+)\.?$/i.test(host);
}

function prepare() {
  const link = byId('link').value.trim();
  const quantity = byId('quantity').value.trim();
  const city = byId('city').value.trim();
  const errors = {};
  if (Array.from(link).length > limits.link) {
    errors.link = `Ссылка длиннее ${limits.link} символов. Уберите лишние параметры.`;
  } else if (!validShopLink(link)) {
    errors.link = 'Вставьте публичную ссылку с https:// или http:// без логина и пароля.';
  }
  if (!/^[1-9]\d{0,8}$/.test(quantity)) errors.quantity = 'Укажите целое число от 1 до 999 999 999.';
  if (!/\p{L}/u.test(city) || Array.from(city).length > limits.city) {
    errors.city = `Укажите город или регион доставки, до ${limits.city} символов.`;
  }
  for (const field of ['link', 'quantity', 'city']) fieldError(byId(field), errors[field] || '');
  const invalid = form.querySelector('[aria-invalid="true"]');
  if (invalid) {
    invalid.focus();
    return;
  }
  const support = form.elements.topic.value === 'support';
  message.value = [
    support
      ? 'Здравствуйте! Хочу обсудить SEO и GEO для своего магазина.'
      : 'Здравствуйте! Хочу перенести товары с маркетплейса на свой сайт и подключить SEO и GEO.',
    link,
    `Количество товаров — ${quantity}.`,
    `Регион доставки — ${city}.`,
    support
      ? 'Что войдёт в сопровождение и сколько оно стоит?'
      : 'Сколько будет стоить перенос и в какой срок можно запустить сайт?',
  ].join('\n');
  const manual = telegramDestination(message.value).mode === 'direct';
  chat.querySelector('span').textContent = manual ? 'Открыть чат без текста' : 'Открыть Telegram';
  byId('transfer').textContent = manual
    ? 'Текст слишком длинный для ссылки. Скопируйте его, откройте чат и вставьте вручную.'
    : 'При открытии Telegram туда передаётся текст. Отправляете его вы.';
  status.textContent = '';
  form.hidden = true;
  draft.hidden = false;
  byId('draft-title').focus({ preventScroll: true });
  byId('brief').scrollIntoView({ block: 'start' });
  document.dispatchEvent(new Event('studio:draft'));
}

function showForm() {
  draft.hidden = true;
  form.hidden = false;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.hidden) prepare();
});
form.addEventListener('input', ({ target }) => {
  if (target.hasAttribute('aria-invalid')) fieldError(target, '');
});
byId('edit').addEventListener('click', () => {
  showForm();
  byId('link').focus();
});
for (const link of document.querySelectorAll('a[href="#contact"]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    showForm();
    form.elements.topic.value = link.dataset.topic === 'support' ? 'support' : 'launch';
    requestAnimationFrame(() => form.querySelector('input:checked').focus({ preventScroll: true }));
  });
}
copy.addEventListener('click', async () => {
  const current = message.value;
  copy.disabled = true;
  try {
    await navigator.clipboard.writeText(current);
    if (current === message.value) status.textContent = 'Скопировано';
    document.dispatchEvent(new Event('studio:copy'));
  } catch {
    if (draft.hidden || current !== message.value) return;
    message.focus();
    message.select();
    status.textContent = 'Текст выделен. Скопируйте его вручную.';
  } finally {
    copy.disabled = false;
  }
});
chat.addEventListener('click', () => {
  const { href, mode } = telegramDestination(message.value);
  window.open(href, '_blank', 'noopener,noreferrer');
  document.dispatchEvent(new CustomEvent('studio:telegram', { detail: mode }));
});
byId('brief').hidden = false;
