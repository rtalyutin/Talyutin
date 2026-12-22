'use strict';
// This is a fixed question for the host, independent of the visitor's message to the studio.
const question = document.getElementById('hosting-question');
const copy = document.getElementById('copy-hosting');
const statusLine = document.getElementById('hosting-status');
copy.addEventListener('click', async () => {
  copy.disabled = true;
  statusLine.textContent = '';
  try {
    await navigator.clipboard.writeText(question.textContent.trim());
    statusLine.textContent = 'Скопировано';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(question);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    statusLine.textContent = 'Текст выделен. Скопируйте вопрос вручную.';
  } finally {
    copy.disabled = false;
  }
});
copy.hidden = false;
