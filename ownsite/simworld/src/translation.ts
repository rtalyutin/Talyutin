import { element, motif, notes, percent } from './interface.ts';
import { contexts, contrast, type Example, favorites } from './interpret.ts';
import { accuracy, contextual, contributions, dictionary, identity, vocabulary } from './measure.ts';
import type { Voice } from './sound.ts';
import type { Frame, Reef } from './world.ts';

const melodyNames = ['Две низкие ноты', 'Низкая и высокая ноты', 'Высокая и низкая ноты', 'Две высокие ноты'];

function shells(reef: Reef, call: number) {
  const shells = favorites(reef, call).map((s) => String(s + 1));
  if (!shells.length) return 'ни для одной раковины';
  if (shells.length === 1) return `для № ${shells[0]}`;
  return `для № ${shells.slice(0, -1).join(', ')} и ${shells.at(-1)}`;
}

function comparison([a, b]: Frame['reefs']) {
  const matrix = contributions(a, b);
  const guest = accuracy(matrix);
  const rates = [
    accuracy(contributions(a, a)),
    guest,
    accuracy(matrix, dictionary(matrix)),
    contextual(a, b).context,
  ];
  const labels = ['Свой ловец', 'Чужой ловец', 'Чужой со словарём', 'Чужой с учётом пары'];
  element('comparison').innerHTML = `${labels
    .map(
      (label, i) => `<div class="bar-row">
    <div><span>${label}</span><b>${percent(rates[i])}</b></div>
    <div class="track"><span></span></div>
    </div>`
    )
    .join('')}<span class="baseline">50% · наугад</span>`;
  element('comparison')
    .querySelectorAll<HTMLElement>('.track span')
    .forEach((bar, i) => {
      bar.style.width = `${rates[i] * 100}%`;
    });
  element('foreign-note').textContent =
    Math.abs(guest - 0.5) < 0.01
      ? 'Без перевода на этом рифе чужой зов помогает примерно так же, как жребий.'
      : guest < 0.5
        ? 'Без перевода чужой зов сбивает ловца с толку. Даже наугад он бы находил еду чаще.'
        : 'Некоторые привычки двух рифов совпали. Чужой зов помогает даже без перевода.';
}

function example(row: Example) {
  return `<div class="example">
    <span class="pair"><span>${row.a + 1}</span><span>${row.b + 1}</span></span>
    <button type="button" class="hear-translation" data-call="${row.best}" aria-label="Послушать перевод, ${notes[row.best]}">
    <svg class="icon" aria-hidden="true"><use href="#play"/></svg>${motif(row.best)}
    <span>${notes[row.best]}</span></button>
    <span>${percent(row.success)}</span>
    </div>`;
}

export function translate([a, b]: Frame['reefs'], voice: Voice) {
  comparison([a, b]);
  const incoming = element('incoming');
  incoming.innerHTML = notes
    .map(
      (name, i) =>
        `<button type="button" title="${name}" aria-label="Послушать и выбрать, ${name}"><svg class="icon" aria-hidden="true"><use href="#play"/></svg>${motif(i)}</button>`
    )
    .join('');
  const buttons = incoming.querySelectorAll('button');
  const select = (call: number) => {
    buttons.forEach((b, i) => {
      b.setAttribute('aria-pressed', String(i === call));
    });
    const home = shells(a, call),
      away = shells(b, call);
    const description = home.startsWith('ни')
      ? 'На Лунном рифе это редкий зов.'
      : `На Лунном рифе это любимый зов ${home}.`;
    const other = away.startsWith('ни') ? 'На Янтарном он нигде не стал главным.' : `На Янтарном — ${away}.`;
    element('dialects').innerHTML = `<strong>${melodyNames[call]}.</strong> ${description} ${other}`;
    const rows = contexts(a, b, call);
    element('examples').innerHTML = contrast(rows).map(example).join('');
    element('every-pair').innerHTML = rows.map(example).join('');
    for (const node of document.querySelectorAll<HTMLButtonElement>('.hear-translation')) {
      node.onclick = () => voice.play(Number(node.dataset.call), true);
    }
  };
  buttons.forEach((btn, call) => {
    btn.onclick = () => {
      select(call);
      voice.play(call, true);
    };
  });
  // At least one of the four songs must be modal for two of eight shells.
  const featured =
    identity
      .slice()
      .reverse()
      .find((i) => favorites(a, i).length >= 2) ?? 3;
  select(featured);
  const [first, second] = favorites(a, featured);
  const likelihoods = vocabulary(a).map((p) => p[featured]);
  const alternative = likelihoods.reduce(
    (best, p, i) => (i !== first && i !== second && (best < 0 || p < likelihoods[best]) ? i : best),
    -1
  );
  const chance = (other: number) => percent(likelihoods[first] / (likelihoods[first] + likelihoods[other]));
  element('discovery').textContent =
    `На Лунном рифе звучит «${notes[featured]}». Открыты № ${alternative + 1} и № ${first + 1}. Шанс, что еда в № ${first + 1}, равен ${chance(alternative)}. Теперь вместо № ${alternative + 1} откроем № ${second + 1}. Та же песня, та же раковина № ${first + 1}, а шанс уже ${chance(second)}. Одну половину слова поёт рыбка. Другую словно договаривает море.`;
}
