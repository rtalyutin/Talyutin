import { type Hunt, hunt } from './hunt.ts';
import { type Coast, count, element, motion, reefName } from './interface.ts';
import { vocabulary } from './measure.ts';
import { Voice } from './sound.ts';
import { Stage } from './stage.ts';
import { type Frame, type Random, type Reef, stream } from './world.ts';

const ROUNDS = 5;
type Mode = 'idle' | 'watch' | 'play' | 'dive' | 'answer';

export class Deck {
  private stage = new Stage((shell) => this.choose(shell));
  readonly voice = new Voice(() => this.sing(true));
  private mode: Mode = 'idle';
  private trial!: Hunt;
  private reef!: Reef;
  private random!: Random;
  private score = 0;
  private round = 0;
  private timer?: number;
  private watch = element<HTMLButtonElement>('watch');
  private status = element('status');
  private feedback = element('feedback');
  private next = element('next');

  constructor() {
    this.watch.onclick = () => {
      if (this.mode === 'watch') {
        this.stopWatching();
      } else {
        this.mode = 'watch';
        this.buttons();
        this.observe();
      }
    };
    new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) this.stopWatching();
    }).observe(element('habitat'));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.stopWatching();
    });
    element('listen').onclick = () => this.sing(true);
    element('join').onclick = () => {
      if (this.mode === 'watch') this.draw();
      this.start();
      this.sing(false);
    };
    this.next.onclick = () => {
      if (this.mode !== 'answer') return;
      this.draw();
      if (this.round === ROUNDS) this.start();
      else {
        this.round++;
        this.prompt();
      }
      this.sing(false);
    };
    element('leave').onclick = () => {
      this.idle();
      this.draw();
    };
    element('clue').onclick = () => {
      const { left, right, call } = this.trial;
      const calls = vocabulary(this.reef);
      const a = calls[left][call],
        b = calls[right][call];
      this.feedback.textContent =
        Math.abs(a - b) < 0.03
          ? 'Эта песня почти одинаково вероятна для обеих раковин.'
          : `Для № ${a > b ? left + 1 : right + 1} эту песню выбирают чаще. Певец тоже может ошибиться.`;
    };
  }

  load(seed: number, frame: Frame, coast: Coast) {
    if (this.mode === 'watch') this.voice.fade();
    this.idle();
    this.reef = frame.reefs[coast];
    this.random = stream(seed ^ 0x13);
    element('coast').textContent = reefName[coast];
    document.getElementById('coast-icon')?.setAttribute('href', coast === 0 ? '#moon' : '#sun');
    element('age').textContent = frame.step === 0 ? 'До первой охоты' : `${count(frame.step)} охот`;
    this.draw();
  }

  stopWatching() {
    if (this.mode !== 'watch') return;
    this.voice.fade();
    this.idle();
    this.draw();
  }

  private idle() {
    clearTimeout(this.timer);
    this.mode = 'idle';
    this.status.textContent = '';
    this.buttons();
  }

  private buttons() {
    const watching = this.mode === 'watch';
    const playing = !watching && this.mode !== 'idle';
    this.watch.hidden = playing;
    element('join').hidden = playing;
    element('leave').hidden = !playing;
    this.next.hidden = this.mode !== 'answer';
    element('clue').hidden = this.mode !== 'play';
    element('location').hidden = this.mode !== 'idle';
    document.getElementById('watch-icon')?.setAttribute('href', watching ? '#pause' : '#play');
    element('watch-label').textContent = watching ? 'Остановить' : 'Наблюдать';
    this.feedback.textContent = '';
  }

  private draw() {
    this.trial = hunt(this.reef, this.random);
    this.stage.setHunt(this.trial);
  }

  private sing(explicit: boolean) {
    this.voice.play(this.trial.call, explicit);
    this.stage.sing();
  }

  private observe() {
    const { choice, food } = this.trial;
    this.stage.lock();
    this.sing(false);
    this.status.textContent = 'Певец подаёт сигнал…';
    this.timer = window.setTimeout(() => {
      this.stage.dive(choice);
      this.status.textContent = `Ловец плывёт к № ${choice + 1}…`;
      this.timer = window.setTimeout(
        () => {
          this.stage.reveal(food);
          this.status.textContent =
            food === choice
              ? `В № ${food + 1} еда! Оба поели.`
              : `В № ${choice + 1} пусто. Еда была в № ${food + 1}.`;
          this.timer = window.setTimeout(() => {
            this.draw();
            this.observe();
          }, 2450);
        },
        motion.matches ? 480 : 960
      );
    }, 1110);
  }

  private start() {
    clearTimeout(this.timer);
    this.round = 1;
    this.score = 0;
    this.prompt();
  }

  private prompt() {
    this.mode = 'play';
    this.buttons();
    element('listen').focus({ preventScroll: true });
    this.status.textContent = `${this.round} из ${ROUNDS} · Выбери одну из двух светящихся раковин.`;
  }

  private choose(index: number) {
    if (this.mode === 'idle') this.start();
    if (this.mode !== 'play') return;
    this.mode = 'dive';
    this.buttons();
    const { choice, food } = this.trial;
    this.stage.dive(index);
    this.status.textContent = `Ныряем к № ${index + 1}…`;
    this.timer = window.setTimeout(
      () => {
        if (index === food) this.score++;
        this.mode = 'answer';
        this.stage.reveal(food);
        this.buttons();
        const last = this.round === ROUNDS;
        const result = index === food ? `Верно! Еда в № ${food + 1}.` : `Мимо. Еда в № ${food + 1}.`;
        this.status.textContent = `${result} Улов ${this.score} из ${this.round}.`;
        this.feedback.textContent =
          choice === index ? 'Местный ловец выбрал ту же раковину.' : `Местный ловец выбрал № ${choice + 1}.`;
        element('next-label').textContent = last ? 'Ещё пять охот' : 'Дальше';
        if (document.activeElement === document.body) this.next.focus({ preventScroll: true });
      },
      motion.matches ? 30 : 920
    );
  }
}
