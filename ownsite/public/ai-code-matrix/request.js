// The same text drives the preview, the explicit copy action and the destination.
const topics = [
  {
    key: 'general',
    label: 'Доработка',
    message: 'Я собрал продукт с ИИ и хочу его доработать. Поможете понять, с чего начать и как оценить работу?',
  },
  {
    key: 'yarkiberseason',
    label: 'Сбои после обновлений',
    message: 'После обновлений перестают работать старые функции. Хочу разобраться, почему это происходит и как проверять следующие изменения.',
  },
  {
    key: 'talyutin-online',
    label: 'Передача кода',
    message: 'Хочу передать продукт, собранный с ИИ, на поддержку разработчику. Поможете подготовить код к передаче?',
  },
];

export function telegramDraft(contact, topic, answers = []) {
  const personal = topic === 'personal' && answers.length > 0;
  const message = personal ? [
    'Я собрал продукт с ИИ. Вот что меня беспокоит.',
    ...answers.map(text => '• ' + text),
    'С чего лучше начать и как оценить стоимость работы?',
  ].join('\n') : (topics.find(item => item.key === topic) ?? topics[0]).message;
  const text = 'Здравствуйте! Я с сайта ИИКОТ.\n' + message;
  const url = new URL(contact);
  url.searchParams.set('text', text);
  return { text, href: url.href };
}

function enableCopy(composer, message) {
  const status = composer.querySelector('.copy-status');
  let revision = 0;
  function clearStatus() {
    revision++;
    status.textContent = '';
  }
  composer.querySelector('.copy-draft').addEventListener('click', async () => {
    clearStatus();
    const operation = revision;
    try {
      await navigator.clipboard.writeText(message.textContent);
      if (operation === revision) status.textContent = 'Скопировано';
    } catch {
      if (operation !== revision) return;
      let selected = false;
      try {
        const selection = window.getSelection();
        selection.selectAllChildren(message);
        selected = selection.toString() === message.textContent;
      } catch { /* The preview remains ordinary selectable text. */ }
      status.textContent = selected ? 'Текст выделен, скопируй вручную' : 'Выдели текст и скопируй вручную';
    }
  });
  return clearStatus;
}

function enableComposer() {
  const composer = document.querySelector('#composer');
  const message = composer.querySelector('.draft-text');
  const link = composer.querySelector('[data-telegram]');
  const contact = link.href;
  const edit = composer.querySelector('#edit-answers');
  const clearStatus = enableCopy(composer, message);
  const radios = new Map();
  let confirmed = [];

  function select(key) {
    const radio = radios.get(key);
    if (!radio || radio.disabled) return;
    radio.checked = true;
    const draft = telegramDraft(contact, key, confirmed);
    if (draft.text === message.textContent) return;
    clearStatus();
    message.textContent = draft.text;
    link.href = draft.href;
    link.dataset.telegram = key === 'personal' ? 'personal' : 'standard';
  }

  for (const topic of [...topics, { key: 'personal', label: 'Мои ответы' }]) {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'message-topic';
    radio.value = topic.key;
    radio.autocomplete = 'off';
    radio.addEventListener('change', () => select(topic.key));
    label.append(radio, topic.label);
    composer.querySelector('fieldset').append(label);
    radios.set(topic.key, radio);
  }

  const personal = radios.get('personal');
  function setAnswers(answers, reset = false) {
    confirmed = answers;
    const wasPersonal = personal.checked;
    personal.disabled = !answers.length;
    personal.parentElement.hidden = personal.disabled;
    edit.hidden = personal.disabled;
    if (answers.length) select('personal');
    else if (reset || wasPersonal) select('general');
  }

  for (const anchor of document.querySelectorAll('a[href="#request"]')) {
    anchor.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const key = anchor.dataset.caseCta || anchor.dataset.topic;
      if (key) select(key);
      // Keep native hash navigation, including Back and repeated visits.
      requestAnimationFrame(() => document.querySelector('#request-title').focus({ preventScroll: true }));
    });
  }
  setAnswers([], true);
  composer.hidden = false;
  document.querySelector('#direct-note').hidden = false;
  document.querySelector('#direct-label').hidden = true;
  return setAnswers;
}

export function enhanceRequest() {
  const setAnswers = enableComposer();
  const controls = document.querySelector('#diagnosis-controls');
  const group = controls.querySelector('fieldset');
  const error = controls.querySelector('#diagnosis-error');
  const show = controls.querySelector('#show-result');
  const result = document.querySelector('#diagnosis-result');
  const heading = result.querySelector('h3');
  let started = false;

  // Static advice doubles as the single source of wording and display order.
  const choices = [...result.querySelectorAll('article')].map(article => {
    const text = article.querySelector('h4').textContent;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.autocomplete = 'off';
    label.append(input, text);
    group.append(label);
    return { input, article, text };
  });

  function invalidate(reset) {
    error.textContent = '';
    result.hidden = true;
    show.setAttribute('aria-expanded', 'false');
    setAnswers([], reset);
  }
  group.addEventListener('change', () => {
    invalidate(false);
    if (!started) {
      started = true;
      document.dispatchEvent(new Event('diagnosis_start'));
    }
  });
  controls.querySelector('.reset').addEventListener('click', () => {
    for (const { input } of choices) input.checked = false;
    invalidate(true);
  });
  show.addEventListener('click', () => {
    const answers = choices.filter(choice => choice.input.checked).map(choice => choice.text);
    if (!answers.length) {
      error.textContent = 'Выбери хотя бы один пункт или напиши без анкеты';
      group.focus();
      return;
    }
    const changed = result.hidden;
    for (const { input, article } of choices) article.hidden = !input.checked;
    setAnswers(answers);
    show.setAttribute('aria-expanded', 'true');
    result.hidden = false;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: 'start' });
    if (changed) document.dispatchEvent(new Event('diagnosis_result'));
  });

  result.hidden = true;
  result.querySelector('.section-note').hidden = false;
  result.querySelector('a').hidden = false;
  document.querySelector('#diagnosis-hint span').hidden = false;
  controls.hidden = false;
}
