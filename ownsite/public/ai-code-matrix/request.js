// Only preset text is put into a Telegram URL. The visitor can edit it in Telegram.
const topics = [
  {
    label: 'Доработка',
    message: 'Хочу доработать продукт, собранный с ИИ. Поможете оценить задачу и понять, с чего начать?',
  },
  {
    label: 'Сбои после обновлений',
    project: 'yarkiberseason',
    message: 'После обновлений в моём продукте ломаются работающие функции. Хочу разобраться в причине и понять, как проверять следующие изменения.',
  },
  {
    label: 'Передача кода',
    project: 'talyutin-online',
    message: 'Хочу передать продукт, собранный с ИИ, на поддержку разработчикам. Поможете подготовить код к передаче?',
  },
];

export function telegramDraft(contact, project) {
  const topic = topics.find(item => item.project === project) ?? topics[0];
  const text = 'Здравствуйте! Я с сайта ИИКОТ. ' + topic.message;
  const url = new URL(contact);
  url.searchParams.set('text', text);
  return { text, href: url.href };
}

export function enhanceRequest() {
  const link = document.querySelector('#request .button[data-telegram]');
  const contact = link.href;
  const group = document.createElement('fieldset');
  group.className = 'request-topics';
  group.innerHTML = '<legend>Тема сообщения</legend>';
  const preview = document.createElement('div');
  preview.className = 'draft';
  preview.innerHTML = `
    <div class="draft-heading">Черновик для Telegram
      <button type="button" class="copy-draft" aria-live="polite">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
          <rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2"/>
        </svg><span>Скопировать</span>
      </button>
    </div>
    <div class="draft-text" aria-live="polite"></div>`;
  const message = preview.querySelector('.draft-text');
  const copy = preview.querySelector('button');
  const status = copy.querySelector('span');
  let reset;
  function select(topic) {
    const draft = telegramDraft(contact, topic.project);
    message.textContent = draft.text;
    link.href = draft.href;
    status.textContent = 'Скопировать';
  }
  for (const topic of topics) {
    const label = document.createElement('label');
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'message-topic';
    radio.checked = topic === topics[0];
    radio.addEventListener('change', () => select(topic));
    label.append(radio, topic.label);
    group.append(label);
    if (!topic.project) continue;
    const cta = document.querySelector(`[data-case-cta="${topic.project}"]`);
    cta?.addEventListener('click', () => {
      radio.checked = true;
      select(topic);
    });
  }
  copy.addEventListener('click', async () => {
    const text = message.textContent;
    try {
      await navigator.clipboard.writeText(text);
      if (message.textContent !== text) return;
      status.textContent = 'Скопировано';
    } catch {
      if (message.textContent !== text) return;
      const selection = window.getSelection();
      selection.selectAllChildren(message);
      status.textContent = 'Текст выделен';
    }
    clearTimeout(reset);
    reset = setTimeout(() => { status.textContent = 'Скопировать'; }, 2600);
  });
  link.before(group, preview);
  select(topics[0]);
}
