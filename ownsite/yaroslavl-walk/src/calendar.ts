import type { Manifest, Year } from './contract.ts';
import { chapterFor } from './history.ts';

/** Each century is a single tab stop. The arrow keys follow the actual grid after a resize. */
export function calendar(
  dialog: HTMLDialogElement,
  select: (year: Year) => void,
  caption?: (year: Year) => string
) {
  const node = <T extends HTMLElement = HTMLElement>(id: string) => {
    const value = dialog.querySelector<T>(`#${id}`);
    if (!value) throw new Error(`Нет элемента календаря ${id}`);
    return value;
  };
  const button = node<HTMLButtonElement>('calendar');
  const home = node('highlights'),
    panel = node('chronology'),
    grid = node('dateGrid');
  const century = node<HTMLSelectElement>('century');
  const back = node<HTMLButtonElement>('older'),
    ahead = node<HTMLButtonElement>('newer');
  const previous = node('backToEras');
  const targets = new Map<Year, HTMLButtonElement>();
  const groups = new Map<number, HTMLElement>();
  let years: Year[] = [];
  let current = 0,
    pending: Year | undefined;
  const period = (year: Year) => Math.ceil(year / 100);
  const roman = ['XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'];
  function configure(manifest: Manifest) {
    grid.replaceChildren();
    century.replaceChildren();
    targets.clear();
    groups.clear();
    years = manifest.years;
    node('calendarLabel').textContent = `Все ${years.length} дат`;
    node('dateRange').textContent = `${years[0]}–${years.at(-1)}`;
    for (const [index, year] of years.entries()) {
      const n = period(year);
      let group = groups.get(n);
      if (!group) {
        const label = `${roman[n - 11]} век`;
        const available = years.filter((y) => period(y) === n);
        const title = `${label} · ${available[0]}–${available.at(-1)}`;
        century.add(new Option(title, String(n)));
        group = document.createElement('div');
        group.className = 'date-group';
        group.setAttribute('role', 'group');
        group.setAttribute('aria-label', label);
        grid.append(group);
        groups.set(n, group);
      }
      const option = document.createElement('button');
      const title = caption?.(year) ?? chapterFor(manifest, year).title;
      option.type = 'button';
      option.className = 'calendar-year';
      option.dataset.date = String(year);
      option.tabIndex = -1;
      option.textContent = String(year);
      option.setAttribute('aria-label', `${year} год. ${title}`);
      option.title = title;
      option.addEventListener('click', () => select(year));
      option.addEventListener('keydown', (event) => navigate(event, index));
      option.addEventListener('focus', () => setRoving(option));
      group.append(option);
      targets.set(year, option);
    }
  }
  let selected: HTMLButtonElement | undefined;
  function setRoving(element: HTMLButtonElement) {
    if (selected) selected.tabIndex = -1;
    selected = element;
    selected.tabIndex = 0;
  }
  function display(n: number, desired?: Year, focus = false) {
    const group = groups.get(n);
    if (!group) return;
    for (const [i, section] of groups) section.hidden = i !== n;
    century.value = String(n);
    back.disabled = century.selectedIndex <= 0;
    ahead.disabled = century.selectedIndex >= century.length - 1;
    grid.scrollTop = 0;
    const target = desired ?? (period(current) === n ? current : undefined);
    const option =
      target !== undefined ? targets.get(target) : group.querySelector<HTMLButtonElement>('button');
    if (!option) return;
    setRoving(option);
    if (focus) option.focus({ preventScroll: true });
    option.scrollIntoView({ block: 'nearest' });
  }
  function shift(delta: number, focus = false) {
    const to = century.options[century.selectedIndex + delta];
    if (to) display(Number(to.value), undefined, focus);
  }
  function navigate(event: KeyboardEvent, index: number) {
    const group = groups.get(period(years[index]));
    if (!group || event.ctrlKey || event.metaKey || event.altKey) return;
    const width = getComputedStyle(group).gridTemplateColumns.split(' ').length;
    const steps: Record<string, number> = {
      ArrowDown: width,
      ArrowUp: -width,
      ArrowRight: 1,
      ArrowLeft: -1,
      Home: -index,
      End: years.length - 1 - index,
    };
    if (event.key === 'PageUp' || event.key === 'PageDown') {
      event.preventDefault();
      shift(event.key === 'PageUp' ? -1 : 1, true);
    } else if (Object.hasOwn(steps, event.key)) {
      event.preventDefault();
      const year = years[Math.min(years.length - 1, Math.max(0, index + steps[event.key]))];
      if (period(year) !== Number(century.value)) display(period(year), year, true);
      else targets.get(year)?.focus();
    }
  }
  function show(open: boolean) {
    panel.hidden = !open;
    home.hidden = open;
    button.setAttribute('aria-expanded', String(open));
    node('eraTitle').textContent = open ? 'Календарь' : 'Год прогулки';
    dialog.scrollTop = 0;
    if (open) display(period(current), current, true);
  }
  function update(year: Year) {
    targets.get(current)?.removeAttribute('aria-current');
    current = year;
    targets.get(year)?.setAttribute('aria-current', 'date');
  }
  function progress(year?: Year) {
    if (pending === year) return;
    if (pending) targets.get(pending)?.removeAttribute('data-pending');
    pending = year;
    if (year) targets.get(year)?.toggleAttribute('data-pending', true);
  }
  back.addEventListener('click', () => shift(-1));
  ahead.addEventListener('click', () => shift(1));
  century.addEventListener('change', () => display(Number(century.value)));
  button.addEventListener('click', () => show(true));
  previous.addEventListener('click', () => {
    show(false);
    button.focus({ preventScroll: true });
  });
  return { configure, show, update, progress };
}
