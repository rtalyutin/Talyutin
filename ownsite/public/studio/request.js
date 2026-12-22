import {
  draftText,
  fitsTelegram,
  letterDestination,
  limits,
  telegramDestination,
  validateBrief,
} from './model.js';

const byId = (id) => document.getElementById(id);
const service = document.body.dataset.service;
const form = byId('answers');
const answer = byId('answer');
const more = byId('details');
const details = [...more.querySelectorAll('textarea')];
const fields = [answer, ...details];
const draft = byId('draft');
const message = byId('message');
const open = byId('open-chat');
const email = byId('email-request');
const copy = byId('copy');
const warning = byId('replace-warning');
const status = byId('copy-status');
let generated = null;
let revision = 0;
let copying = false;

function answers() {
  return { service, answer: answer.value, details: details.map((field) => field.value) };
}

function fieldError(field, error = '') {
  byId(field.id + '-error').textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
}

function refreshDraft() {
  revision++;
  status.textContent = '';
  const empty = !message.value.trim();
  const tooLong = !fitsTelegram(message.value);
  open.disabled = empty;
  if (email) email.disabled = empty;
  copy.disabled = empty || copying;
  byId('long-draft').hidden = !tooLong;
  byId('transfer').hidden = tooLong;
  message.setAttribute('aria-describedby', tooLong ? 'long-draft' : 'transfer');
  open.querySelector('span').textContent = tooLong ? 'Открыть чат без текста' : 'Открыть Telegram';
}

function showDraft() {
  form.hidden = true;
  warning.hidden = true;
  draft.hidden = false;
  refreshDraft();
  message.focus({ preventScroll: true });
  byId('brief').scrollIntoView({ block: 'start' });
}

function prepare(replace = false) {
  const values = answers();
  const errors = validateBrief(values);
  for (const field of fields) fieldError(field, errors[field.id]);
  const first = fields.find((field) => errors[field.id]);
  if (first) {
    if (details.some((field) => errors[field.id])) more.open = true;
    first.focus();
    return;
  }
  const text = draftText(values);
  if (text !== generated) {
    if (!replace && generated !== null && message.value !== generated) {
      warning.hidden = false;
      byId('warning').focus();
      return;
    }
    generated = text;
    message.value = text;
    document.dispatchEvent(new Event('studio:draft'));
  }
  showDraft();
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.hidden) prepare();
});
form.addEventListener('input', ({ target }) => {
  warning.hidden = true;
  if (!fields.includes(target)) return;
  const limit = target === answer ? limits.answer : limits.detail;
  // Validate a paste intact. Native maxlength clips URLs and splits the Unicode count.
  const length = Array.from(target.value.trim()).length;
  const counter = byId(target.id + '-length');
  if (counter) {
    counter.textContent = `${length} / ${limit}`;
    counter.classList.toggle('over', length > limit);
  }
  fieldError(target, counter && length > limit ? validateBrief(answers())[target.id] : '');
});
byId('replace').addEventListener('click', () => prepare(true));
byId('keep').addEventListener('click', showDraft);
byId('edit').addEventListener('click', () => {
  revision++;
  draft.hidden = true;
  form.hidden = false;
  answer.focus();
});
message.addEventListener('input', refreshDraft);

copy.addEventListener('click', async () => {
  if (copying || !message.value.trim()) return;
  const operation = ++revision;
  copying = copy.disabled = true;
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(message.value);
    if (operation === revision) status.textContent = 'Скопировано';
    document.dispatchEvent(new Event('studio:copy'));
  } catch {
    if (operation !== revision) return;
    message.focus();
    message.select();
    status.textContent = 'Не удалось скопировать автоматически. Текст выделен, скопируйте его вручную.';
  } finally {
    copying = false;
    copy.disabled = !message.value.trim();
  }
});

// Never expose the editable draft in a navigable href, the address bar or storage.
open.addEventListener('click', () => {
  if (!message.value.trim()) return;
  const { href, mode } = telegramDestination(message.value);
  window.open(href, '_blank', 'noopener,noreferrer');
  document.dispatchEvent(new CustomEvent('studio:telegram', { detail: mode }));
});
email?.addEventListener('click', () => {
  if (message.value.trim()) location.href = letterDestination(message.value);
});
byId('brief').hidden = false;
