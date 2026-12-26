import {
  draftText,
  fitsTelegram,
  getBrief,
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
const modes = document.querySelectorAll('#brief [data-intent]');
const market = service === 'marketplace';
const newDraft = () => ({ source: null, generated: '', text: '', edited: false });
const drafts = { review: newDraft(), launch: newDraft() };
let intent = 'review';
let revision = 0;
let copying = false;

function answers() {
  return { service, intent, answer: answer.value, details: details.map((field) => field.value) };
}

function snapshot({ answer, details }) {
  return JSON.stringify([answer.trim(), ...details.map((detail) => detail.trim())]);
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
  message.value = drafts[intent].text;
  form.hidden = true;
  warning.hidden = true;
  draft.hidden = false;
  refreshDraft();
  message.focus({ preventScroll: true });
  byId('brief').scrollIntoView({ block: 'start' });
}

function prepare(action) {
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
  const saved = drafts[intent];
  const source = snapshot(values);
  const changed = market ? source !== saved.source : text !== saved.generated;
  if (changed) {
    if (!action && saved.edited) {
      warning.hidden = false;
      byId('warning').focus();
      return;
    }
    // Keeping a marketplace draft acknowledges these answers, while retaining the manual text.
    if (action !== 'keep' || market) {
      saved.source = source;
      saved.generated = text;
    }
    if (action !== 'keep') {
      saved.text = text;
      saved.edited = false;
      document.dispatchEvent(new Event('studio:draft'));
    }
  }
  showDraft();
}

function showAnswers(focus = true) {
  revision++;
  warning.hidden = true;
  draft.hidden = true;
  form.hidden = false;
  if (focus) answer.focus();
}

function selectIntent(next, fromLink = false) {
  intent = next;
  for (const button of modes) button.setAttribute('aria-pressed', String(button.dataset.intent === intent));
  const { title, reply } = getBrief(service, intent);
  byId('contact-title').textContent = title;
  byId('market-brief-reply').textContent = reply;
  byId('market-review-terms').hidden = intent === 'launch';
  if (!fromLink && drafts[intent].source === snapshot(answers())) showDraft();
  else showAnswers(!fromLink);
}

for (const button of modes) {
  button.addEventListener('click', () => {
    if (button.dataset.intent !== intent) selectIntent(button.dataset.intent);
  });
}
if (market) {
  document.addEventListener('click', (event) => {
    const link = event.target.closest?.('a[data-request-intent]');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey)
      return;
    const next = link.dataset.requestIntent;
    if (next === 'review' || next === 'launch') {
      selectIntent(next, true);
      // Firefox can paint before a native fragment jump. Wait for the jump itself.
      const focusAnswer = () => {
        if (intent === next && !form.hidden && location.hash === '#contact') answer.focus();
      };
      if (location.hash === '#contact') {
        // A second visit to the same fragment does not fire hashchange.
        event.preventDefault();
        byId('contact').scrollIntoView({ block: 'start' });
        focusAnswer();
      } else window.addEventListener('hashchange', focusAnswer, { once: true });
    }
  });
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
byId('replace').addEventListener('click', () => prepare('replace'));
byId('keep').addEventListener('click', () => prepare('keep'));
byId('edit').addEventListener('click', () => showAnswers());
message.addEventListener('input', () => {
  if (draft.hidden) return;
  const saved = drafts[intent];
  saved.text = message.value;
  saved.edited = saved.text !== saved.generated;
  refreshDraft();
});

copy.addEventListener('click', async () => {
  if (draft.hidden || copying || !message.value.trim()) return;
  const operation = ++revision;
  const copiedIntent = intent;
  copying = copy.disabled = true;
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(message.value);
    if (operation === revision) status.textContent = 'Скопировано';
    if (copiedIntent === intent) document.dispatchEvent(new Event('studio:copy'));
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
  if (draft.hidden || !message.value.trim()) return;
  const { href, mode } = telegramDestination(message.value);
  window.open(href, '_blank', 'noopener,noreferrer');
  document.dispatchEvent(new CustomEvent('studio:telegram', { detail: mode }));
});
email?.addEventListener('click', () => {
  if (message.value.trim()) location.href = letterDestination(message.value);
});
byId('brief').hidden = false;
