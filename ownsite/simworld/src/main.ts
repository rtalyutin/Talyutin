import { Capsule } from './capsule.ts';
import { Deck } from './deck.ts';
import { element } from './interface.ts';
import { type Selection, Timeline } from './language.ts';
import { translate } from './translation.ts';
import { DURATION, history, STRIDE, TURNOVER } from './world.ts';

const deck = new Deck();
const capsule = new Capsule(deck.voice);
const timeline = new Timeline(deck.voice, present);
let seed = 42;
let histories: ReturnType<typeof simulate>;
let selection: Selection;

function simulate(n: number) {
  return { gradual: history(n), together: history(n, 'together') };
}

function present(patch: Partial<Selection>) {
  selection = { ...selection, ...patch };
  const frames = histories[selection.policy];
  timeline.show(frames, selection);
  deck.load(seed, frames[selection.step / STRIDE], selection.coast);
}

function openWorld(n: number) {
  timeline.pause();
  deck.voice.fade();
  seed = n;
  element('seed').textContent = String(n);
  element('footer-seed').textContent = String(n);
  histories = simulate(n);
  present({ step: DURATION, coast: 0, policy: 'gradual' });
  capsule.load(n, histories.gradual[TURNOVER / STRIDE].reefs[0]);
  translate(histories.gradual[DURATION / STRIDE].reefs, deck.voice);
  element<HTMLDetailsElement>('pairs').open = false;
}

element('switch').onclick = () => present({ coast: selection.coast === 0 ? 1 : 0 });
element('hero').addEventListener('click', () => timeline.pause(), { capture: true });
const world = element<HTMLDialogElement>('worlds');
const method = element<HTMLDialogElement>('method');
const cinema = element<HTMLDialogElement>('cinema');
const screen = element<HTMLVideoElement>('screen');
const film = element<HTMLAnchorElement>('film');
const number = element<HTMLInputElement>('number');
for (const dialog of [world, method, cinema]) {
  dialog.querySelector('button')?.addEventListener('click', () => dialog.close());
  dialog.onclick = (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  };
}
// Keep the direct link usable without JS. Load the MP4 only on an explicit request.
film.onclick = (event) => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  timeline.pause();
  deck.stopWatching();
  deck.voice.fade();
  cinema.showModal();
  if (!screen.src || screen.error) {
    element('film-error').hidden = true;
    screen.src = film.href;
  }
  // Browsers can require a second gesture. Native controls remain available.
  void screen.play().catch(() => {
    if (screen.error) element('film-error').hidden = false;
  });
};
screen.onerror = () => {
  element('film-error').hidden = false;
};
cinema.onclose = () => screen.pause();
for (const btn of document.querySelectorAll('.about'))
  btn.addEventListener('click', () => {
    timeline.pause();
    deck.stopWatching();
    method.showModal();
    method.scrollTop = 0;
  });

function chooseWorld() {
  timeline.pause();
  deck.stopWatching();
  number.value = String(seed);
  world.showModal();
  number.select();
}
element('world').onclick = chooseWorld;
element('another').onclick = chooseWorld;
element('seed-form').onsubmit = (e) => {
  e.preventDefault();
  const next = Number(number.value);
  if (!Number.isInteger(next) || next < 1 || next > 999999) return;
  world.close();
  openWorld(next);
  element('hero').scrollIntoView();
};
element('random').onclick = () => {
  const delta = 1 + Math.floor(Math.random() * 999998);
  number.value = String(1 + ((seed - 1 + delta) % 999999));
  element<HTMLFormElement>('seed-form').requestSubmit();
};

openWorld(seed);
