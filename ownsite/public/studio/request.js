import { draftText, limits, niches, telegramDestination, validateBrief } from './model.js';

const byId = (id) => document.getElementById(id);
const form = byId('answers');
const draft = byId('draft');
const message = byId('message');
const open = byId('open-chat');
const copy = byId('copy');
const warning = byId('replace-warning');
const status = byId('copy-status');
const fields = Object.keys(limits);
let generated = null;
let revision = 0;
let copying = false;

function answers() {
  return {
    topic: form.elements.topic.value,
    niche: byId('niche').value,
    city: byId('city').value,
    link: byId('link').value,
    task: byId('task').value,
  };
}

function fieldError(id, error = '') {
  byId(id + '-error').textContent = error;
  byId(id).setAttribute('aria-invalid', String(Boolean(error)));
}

function validate() {
  const values = answers();
  const errors = validateBrief(values);
  for (const id of fields) fieldError(id, errors[id]);
  const first = fields.find((id) => errors[id]);
  if (first) {
    byId(first).focus();
    return null;
  }
  return draftText(values);
}

function showForm() {
  revision++;
  warning.hidden = true;
  draft.hidden = true;
  form.hidden = false;
}

function refreshDraft() {
  revision++;
  status.textContent = '';
  const empty = !message.value.trim();
  const tooLong = telegramDestination(message.value).mode === 'direct';
  open.disabled = empty;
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
  byId('draft-title').focus({ preventScroll: true });
  byId('brief').scrollIntoView({ block: 'start' });
}

function prepare(replace = false) {
  const text = validate();
  if (!text) return;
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
form.addEventListener('input', (event) => {
  warning.hidden = true;
  const { id, value } = event.target;
  if (!fields.includes(id)) return;
  // Validate pasted text in full instead of letting maxlength silently clip the URL.
  const length = Array.from(value).length;
  const counter = byId(id + '-length');
  counter.textContent = `${length} / ${limits[id]}`;
  counter.classList.toggle('over', length > limits[id]);
  fieldError(id, length > limits[id] ? validateBrief(answers())[id] : '');
  if (id === 'task' && !byId('link').value.trim()) fieldError('link');
});
byId('replace').addEventListener('click', () => prepare(true));
byId('keep').addEventListener('click', showDraft);
byId('edit').addEventListener('click', () => {
  showForm();
  form.querySelector('input:checked').focus();
});
message.addEventListener('input', refreshDraft);

for (const link of document.querySelectorAll('a[href="#contact"][data-topic]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    showForm();
    form.elements.topic.value = link.dataset.topic === 'support' ? 'support' : 'launch';
    if (Object.hasOwn(niches, link.dataset.niche)) byId('niche').value = link.dataset.niche;
    // Keep native hash navigation and Back. Focusing a text field would open the mobile keyboard.
    requestAnimationFrame(() => form.querySelector('input:checked').focus({ preventScroll: true }));
  });
}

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

// Do not put an editable draft into a navigable href, the address bar or storage.
// Build the exact Telegram destination only in response to an explicit action.
open.addEventListener('click', () => {
  if (!message.value.trim()) return;
  const { href, mode } = telegramDestination(message.value);
  window.open(href, '_blank', 'noopener,noreferrer');
  document.dispatchEvent(new CustomEvent('studio:telegram', { detail: mode }));
});
byId('brief').hidden = false;
