import { swim } from './art/animal.ts';
import { ellipse, layer, light } from './art/paint.ts';
import { scallop } from './art/shell.ts';
import { element, motion, notes, percent } from './interface.ts';
import { GENERATIONS, hear, record } from './legacy.ts';
import { accuracy, contributions } from './measure.ts';
import type { Voice } from './sound.ts';
import { checkpoints, type Random, type Reef, SHELLS, stream, TURNOVER } from './world.ts';

// A recorded call is sampled only once, before the next cohorts arrive.
// Replaying the recording cannot affect what the new listener chooses.
export class Capsule {
  private seed = 0;
  private founders: Reef = [];
  private future?: Reef;
  private random!: Random;
  private frame = 0;
  private selected = 2;
  private call?: number;
  private busy = false;
  private buttons: HTMLButtonElement[] = [];
  private send = element<HTMLButtonElement>('send');
  private play = element<HTMLButtonElement>('recording');
  private output = element('message');
  private letter = layer(462, 174, 2);
  private voice: Voice;
  constructor(voice: Voice) {
    this.voice = voice;
    element('journey').prepend(this.letter.canvas);
    for (let i = 0; i < SHELLS; i++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.setAttribute('aria-label', `Спрятать еду в № ${i + 1}`);
      const icon = layer(94, 90, 2);
      scallop(icon, i, 47, 58, 1, 1, 0.65);
      button.append(icon.canvas, String(i + 1));
      button.onclick = () => {
        if (!this.busy) this.select(i);
      };
      this.buttons.push(button);
      element('parcels').append(button);
    }
    this.send.onclick = () => this.start();
    this.play.onclick = () => {
      if (this.call !== undefined) this.voice.play(this.call, true);
    };
  }
  load(seed: number, founders: Reef) {
    cancelAnimationFrame(this.frame);
    this.seed = seed;
    this.founders = founders;
    this.future = undefined;
    this.random = stream(seed ^ 0x44e91871);
    this.lock(false);
    this.select(2);
  }

  private lock(busy: boolean) {
    this.busy = busy;
    this.send.disabled = busy;
    for (const button of this.buttons) button.disabled = busy;
  }

  private select(i: number) {
    this.selected = i;
    this.call = undefined;
    this.play.hidden = true;
    for (const [j, button] of this.buttons.entries()) button.setAttribute('aria-pressed', String(i === j));
    this.send.textContent = 'Отправить песню';
    this.output.textContent = `Еда в раковине № ${i + 1}. Что споёт первая стая?`;
    element('future-score').textContent = '';
    this.paint(0);
  }

  private paint(fraction: number) {
    const c = this.letter;
    c.clearRect(0, 0, 462, 174);
    const t = motion.matches ? 0 : fraction;
    light(c, 220, 90, 217, '#24968329', 0.44);
    swim(c, {
      x: 103,
      y: 90,
      direction: 1,
      angle: 0,
      scale: 0.68,
      time: 1.55 + t,
      amber: false,
      singing: fraction > 0 && fraction < 0.15 ? 1 : 0,
    });
    c.save();
    c.globalAlpha = 0.27 + fraction * 0.73;
    swim(c, {
      x: 359,
      y: 90,
      direction: -1,
      angle: 0,
      scale: 0.68,
      time: 2 + t,
      amber: true,
      singing: 0,
    });
    c.restore();
    for (let i = 0; i < 100; i++) {
      const high = this.call === undefined ? 0 : ((this.call >> (i < 50 ? 1 : 0)) & 1) * 2 - 1;
      const x = 145 + i * 1.72;
      const y = 90 + Math.sin(i * 0.39) * 4 - high * 14 * Math.sin((Math.PI * (i % 50)) / 50);
      const reached = i < fraction * 100;
      ellipse(c, x, y, 1, 1, reached ? '#ffe59f' : '#b9d1d05e');
      if (reached && i + 1 >= fraction * 100) light(c, x, y, 20, '#ffde72dc');
    }
  }

  private start() {
    if (this.busy) return;
    this.lock(true);
    this.call = record(this.founders, this.selected, this.random);
    this.play.hidden = false;
    this.play.setAttribute('aria-label', `Послушать запись, ${notes[this.call]}`);
    element('recorded-notes').textContent = notes[this.call];
    this.voice.play(this.call, false);
    this.output.textContent = 'На Лунном рифе сменяются поколения…';
    element('future-score').textContent = '';
    if (this.future) {
      this.paint(1);
      this.arrive(this.future, this.call);
      return;
    }
    // Only the first delivery needs a simulation. Yield regularly for input and paint.
    const cohort = checkpoints(this.seed, 'gradual', TURNOVER / 4, GENERATIONS);
    const call = this.call;
    const advance = () => {
      const limit = performance.now() + 11;
      for (;;) {
        const { value, done } = cohort.next();
        if (done) throw new Error('Missing last generation');
        const fraction = Math.max(0, (value.step / TURNOVER - 1) / GENERATIONS);
        if (fraction === 1) {
          this.future = value.reefs[0];
          this.paint(1);
          this.arrive(this.future, call);
          return;
        }
        if (performance.now() >= limit) {
          this.send.textContent = `${Math.floor(fraction * 100)} из 100`;
          if (!motion.matches) this.paint(fraction);
          this.frame = requestAnimationFrame(advance);
          return;
        }
      }
    };
    this.frame = requestAnimationFrame(advance);
  }
  private arrive(reef: Reef, call: number) {
    const { left, right, choice } = hear(reef, call, this.selected, this.random);
    const found = choice === this.selected;
    const score = accuracy(contributions(this.founders, reef));
    this.output.textContent = `Через сто поколений открылись № ${left + 1} и № ${right + 1}. Ловец поплыл к № ${choice + 1}. ${found ? 'Нашёл!' : 'Мимо.'}`;
    element('future-score').textContent =
      `Шанс добыть еду с певцом первой стаи по всем возможным парам — ${percent(score)}.`;
    this.send.textContent = 'Отправить ещё';
    this.lock(false);
  }
}
