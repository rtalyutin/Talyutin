import { calendar } from './calendar.ts';
import { featured, type Manifest, type Street, type Year, years } from './contract.ts';
import { streetChapter, streetNotes } from './bukharin/visits.ts';
import { marketChapter, marketNotes, streetName } from './market-visits.ts';
import { chapterFor } from './history.ts';
import { bakery, corner } from './bukharin/parcel.ts';

export function find<T extends Element = HTMLElement>(selector: string): T {
  const node = document.querySelector<T>(selector);
  if (!node) throw new Error(`Отсутствует элемент интерфейса ${selector}`);
  return node;
}

export function dismissOutside(dialog: HTMLDialogElement, close: () => void) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      close();
  });
}

interface Actions {
  available: () => boolean;
  freeze: () => void;
  select: (year: Year) => void;
  cancel: () => void;
  resume: () => void;
}

export function picker(actions: Actions, street?: Street) {
  const market = street === 'kazanskaya';
  const dialog = find<HTMLDialogElement>('#eras');
  const stop = find<HTMLButtonElement>('#stop');
  const label = find('#awaiting');
  const menu = find<HTMLButtonElement>('#yearMenu');
  const badge = find<HTMLButtonElement>('#badge');
  const buttons = years.map((year) => find<HTMLButtonElement>(`.era[data-year="${year}"]`));
  let current: Year = years[0];
  const row =
    street === 'andropova' && Number(new URLSearchParams(location.hash.slice(1)).get('object')) === corner
      ? corner
      : bakery;
  const chapterAt = (year: number) =>
    market ? marketChapter(year) : street ? streetChapter(year, row) : chapterFor(release, year);
  const dates = calendar(dialog, select, street ? (year) => chapterAt(year).title : undefined);
  let release: Manifest;
  function configure(manifest: Manifest) {
    release = manifest;
    dates.configure(manifest);
  }

  function update(year: Year) {
    current = year;
    dates.update(year);
    const chapter = chapterAt(year);
    const name = market ? streetName(year) : street ? 'Андропова' : 'Стрелка';
    if (market) {
      marketNotes(find('#street-notes'), year);
      find('#location').textContent = name;
      find('#badge span').textContent = name;
      document.title = 'Ярославль · ' + name + ' · Прогулка';
    } else if (street) streetNotes(find('#street-notes'), year, row);
    find('.date span').textContent = `${year} год`;
    find('.year').textContent = String(year);
    badge.setAttribute('aria-label', `${name}, ${year} год. Сменить год`);
    find('#landmark').textContent = chapter.landmark;
    find('#chapter').textContent = chapter.story;
    find('#directions').textContent = chapter.route;
    find('#now').textContent = `Сейчас · ${year} год`;
    find('#detailsYear').textContent = `Ярославль · ${year} год`;
    for (const [index, element] of buttons.entries())
      element.setAttribute('aria-pressed', String(years[index] === year));
  }
  function progress(target?: Year, percent = 0) {
    dates.progress(target);
    stop.hidden = target === undefined;
    for (const [index, button] of buttons.entries())
      button.toggleAttribute('data-pending', years[index] === target);
    label.textContent = target
      ? `Загружается ${target} год${percent ? ` · ${percent}%` : '…'}`
      : street
        ? 'Сравните виды улицы с одной точки.'
        : 'Выберите год, чтобы увидеть, как изменилась Стрелка.';
  }
  function show() {
    if (dialog.open || !actions.available()) return;
    actions.freeze();
    progress();
    dialog.showModal();
    dates.show(!featured(current));
    if (featured(current)) buttons[years.indexOf(current)].focus({ preventScroll: true });
  }
  function close() {
    if (!dialog.open) return;
    dialog.close();
    progress();
    actions.resume();
  }
  function cancel() {
    if (!dialog.open) return;
    actions.cancel();
    close();
  }
  function select(year: Year) {
    if (!dialog.open) show();
    if (!dialog.open) return;
    if (year === current) cancel();
    else actions.select(year);
  }
  for (const [index, button] of buttons.entries()) {
    button.addEventListener('click', () => select(years[index]));
    button.addEventListener('keydown', (event) => {
      const delta = ['ArrowLeft', 'ArrowUp'].includes(event.code)
        ? -1
        : ['ArrowRight', 'ArrowDown'].includes(event.code)
          ? 1
          : 0;
      if (delta) {
        event.preventDefault();
        buttons[(index + delta + buttons.length) % buttons.length].focus();
      }
    });
  }
  menu.addEventListener('click', show);
  badge.addEventListener('click', show);
  stop.addEventListener('click', cancel);
  find('#eraClose').addEventListener('click', cancel);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    cancel();
  });
  dismissOutside(dialog, cancel);
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.repeat || !actions.available()) return;
    if (event.code === 'KeyT') {
      event.preventDefault();
      if (dialog.open) cancel();
      else show();
    } else if (/^Digit[123]$/.test(event.code)) {
      event.preventDefault();
      select(years[Number(event.code.slice(-1)) - 1]);
    }
  });
  return { dialog, menu, configure, update, progress, select, close, cancel };
}
