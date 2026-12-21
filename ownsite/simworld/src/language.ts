import { type Coast, count, element, motif, notes, percent } from './interface.ts';
import { accuracy, contributions, mostLikely, vocabulary } from './measure.ts';
import type { Voice } from './sound.ts';
import {
  DURATION,
  type Frame,
  newcomers,
  POPULATION,
  SHELLS,
  STRIDE,
  type Succession,
  TURNOVER,
} from './world.ts';

function attr(id: string, key: string, value: string | number) {
  document.getElementById(id)?.setAttribute(key, String(value));
}

function plot(y: number[]) {
  const d = y.map((p, i) => `${(i === 0 ? 'M' : 'L') + (480 * i) / (y.length - 1)} ${p.toFixed(3)}`).join('');
  attr('line', 'd', d);
  attr('area', 'd', `${d}L480 156H0Z`);
  attr('future', 'd', d);
}

function mark(x: number, y: number) {
  attr('crop', 'width', x);
  attr('cursor', 'd', `M${x} ${y}V156`);
  attr('point', 'cx', x);
  attr('point', 'cy', y);
}

function rowSummary(calls: number[][], call: number) {
  const shells = calls.flatMap((p, i) =>
    mostLikely(p) === call && Math.max(...p) > 0.250001 ? [i + 1] : []
  );
  if (!shells.length) return 'Эту песню пока не предпочитают ни для одной раковины.';
  if (shells.length === 1) return `Чаще всего так поют, когда еда в № ${shells[0]}.`;
  return `Для раковин № ${shells.slice(0, -1).join(', ')} и ${shells.at(-1)} это самая частая песня.`;
}

class Lexicon {
  private calls: number[][] = [];
  private key = 3;
  private food?: number;
  private matrix = element('matrix');
  private rows: HTMLDivElement[] = [];
  private spots: HTMLButtonElement[][] = [];

  constructor(voice: Voice) {
    const labels = document.createElement('div');
    labels.className = 'matrix-row numbers';
    labels.innerHTML =
      '<span>Зов</span>' + Array.from({ length: SHELLS }, (_, i) => `<span>${i + 1}</span>`).join('');
    this.matrix.append(labels);
    for (const [call, caption] of notes.entries()) {
      const row = document.createElement('div');
      row.className = 'matrix-row';
      const listen = document.createElement('button');
      listen.type = 'button';
      listen.innerHTML = `<svg class="icon" aria-hidden="true"><use href="#play"/></svg>${motif(call)}`;
      listen.setAttribute('aria-label', `Послушать, ${caption}`);
      listen.title = caption;
      listen.onclick = () => {
        voice.play(call, true);
        this.key = call;
        this.food = undefined;
        this.reading();
      };
      row.append(listen);
      this.spots.push(
        Array.from({ length: SHELLS }, (_, i) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'spot';
          btn.onclick = () => {
            this.food = i;
            this.key = call;
            this.reading();
          };
          row.append(btn);
          return btn;
        })
      );
      this.matrix.append(row);
      this.rows.push(row);
    }
  }

  update(reef: Frame['reefs'][number]) {
    this.calls = vocabulary(reef);
    this.spots.forEach((row, call) => {
      row.forEach((node, shell) => {
        const p = this.calls[shell][call];
        node.style.setProperty('--size', String(Math.sqrt(p)));
        node.style.setProperty('--opacity', String(0.42 + p * 0.58));
        const text = `№ ${shell + 1}, ${notes[call]}, ${percent(p)}`;
        node.setAttribute('aria-label', text);
        node.title = text;
      });
    });
    this.reading();
  }
  private reading() {
    this.rows.forEach((row, i) => {
      row.classList.toggle('selected', i === this.key);
      this.spots[i].forEach((spot, shell) => {
        spot.classList.toggle('chosen', shell === this.food && this.key === i);
      });
    });
    let text = rowSummary(this.calls, this.key);
    if (this.food !== undefined) {
      text = `Если еда в № ${this.food + 1}, шанс услышать этот зов — ${percent(this.calls[this.food][this.key])}.`;
    } else if (this.calls.every((p) => p[this.key] === 0.25)) {
      text = 'Для любой раковины каждая из четырёх песен пока звучит с шансом 25%.';
    }
    element('reading').innerHTML = `<strong>${notes[this.key]}</strong> · ${text}`;
  }
}

export interface Selection {
  coast: Coast;
  policy: Succession;
  step: number;
}

export class Timeline {
  private lexicon: Lexicon;
  private input = element<HTMLInputElement>('time');
  private timer?: number;
  private frames?: Frame[];
  private current?: Selection;
  private scores: number[] = [];
  private change: (choice: Partial<Selection>) => void;

  constructor(voice: Voice, change: (choice: Partial<Selection>) => void) {
    this.lexicon = new Lexicon(voice);
    this.change = change;
    this.input.oninput = () => this.seek({ step: this.input.valueAsNumber });
    for (const button of document.querySelectorAll<HTMLButtonElement>('[data-step]')) {
      button.onclick = () => this.seek({ step: Number(button.dataset.step) });
    }
    document.querySelectorAll<HTMLButtonElement>('.reef').forEach((btn, idx) => {
      btn.onclick = () => this.seek({ coast: idx === 0 ? 0 : 1 });
    });
    document.querySelectorAll<HTMLButtonElement>('.policy').forEach((btn, idx) => {
      btn.onclick = () => this.seek({ policy: idx === 0 ? 'gradual' : 'together', step: DURATION });
    });
    element('replay').onclick = () => {
      if (this.timer !== undefined) {
        this.pause();
        return;
      }
      if (this.input.valueAsNumber === DURATION) this.change({ step: 0 });
      this.timer = window.setInterval(() => {
        const step = this.input.valueAsNumber + STRIDE * 2;
        if (step >= DURATION) this.pause();
        this.change({ step: Math.min(step, DURATION) });
      }, 110);
      this.label();
    };
    document.querySelectorAll('a[href="#hero"]').forEach((link) => {
      link.addEventListener('click', () => this.pause());
    });
  }

  private seek(selection: Partial<Selection>) {
    this.pause();
    this.change(selection);
  }

  pause() {
    clearInterval(this.timer);
    this.timer = undefined;
    this.label();
  }
  private label() {
    const playing = this.timer !== undefined;
    attr('replay-icon', 'href', playing ? '#pause' : '#play');
    element('replay-label').textContent = playing
      ? 'Пауза'
      : this.input.valueAsNumber % DURATION === 0
        ? 'С начала'
        : 'Продолжить';
  }
  show(frames: Frame[], selection: Selection) {
    const { coast, step, policy } = selection;
    const frame = frames[step / STRIDE];
    if (this.frames !== frames || this.current?.coast !== coast) {
      this.frames = frames;
      this.scores = frames.map(({ reefs }) => accuracy(contributions(reefs[coast], reefs[coast])));
      plot(this.scores.map((p) => 140 - 320 * (p - 0.5)));
      document.querySelectorAll('.reef').forEach((node, i) => {
        node.setAttribute('aria-pressed', String(i === coast));
      });
      document.querySelectorAll('.policy').forEach((node, i) => {
        node.setAttribute('aria-pressed', String(i === (policy === 'gradual' ? 0 : 1)));
      });
      element('notebook').classList.toggle('amber', coast === 1);
    }
    this.current = selection;
    this.lexicon.update(frame.reefs[coast]);
    this.input.valueAsNumber = step;
    this.input.setAttribute('aria-valuetext', `${count(step)} охот`);
    this.label();
    const p = this.scores[step / STRIDE];
    mark((480 * step) / DURATION, 140 - 320 * (p - 0.5));
    element('success').textContent = percent(p);
    element('instant').textContent = step === 0 ? 'До первой охоты' : `${count(step)} охот`;
    const gradual = policy === 'gradual';
    const arrived = step <= TURNOVER ? 0 : gradual ? newcomers(step) : POPULATION;
    const schedule = gradual
      ? 'Первый новичок приходит после 24 000 охот. Затем каждые 3 000 охот сменяется ещё один житель.'
      : 'Сразу после 24 000 охот все восемь уступают место новичкам.';
    element('population').textContent =
      schedule +
      ' Каждый начинает с пустой памятью. ' +
      (arrived === POPULATION
        ? 'Никого из первой восьмёрки уже нет.'
        : `Сейчас новичков на рифе — ${arrived} из 8.`);
    const founders = vocabulary(frames[TURNOVER / STRIDE].reefs[coast]);
    const present = vocabulary(frame.reefs[coast]);
    const kept = present.map((p, i) => mostLikely(p) === mostLikely(founders[i]));
    element('memory').innerHTML = kept
      .map((yes, i) => `<span class="memory-token ${step >= TURNOVER && yes ? 'saved' : ''}">${i + 1}</span>`)
      .join('');
    element('kept').textContent =
      step >= TURNOVER
        ? `Самый частый зов сохранился у ${kept.filter(Boolean).length} из 8 раковин.`
        : 'На отметке 24 000 запомним самый частый зов для каждой раковины.';
  }
}
