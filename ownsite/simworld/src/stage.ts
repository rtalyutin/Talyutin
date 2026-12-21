import { swim } from './art/animal.ts';
import { type Brush, ellipse, layer, light, TAU } from './art/paint.ts';
import { type Seascape, seabed } from './art/reef.ts';
import { scallop } from './art/shell.ts';
import type { Hunt } from './hunt.ts';
import { element, motion, notes, twoNotes } from './interface.ts';
import { SHELLS, stream } from './world.ts';

const ease = (t: number) => (t < 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
const now = () => performance.now() / 1000;

interface Layout extends Seascape {
  radius: number;
  actorY: number;
  distance: number;
  shellScale: number;
  shells: { x: number; y: number }[];
}

function layout(bounds: DOMRect, stage: DOMRect): Layout {
  const w = bounds.width,
    h = bounds.height;
  const left = stage.left - bounds.left,
    surface = stage.top - bounds.top;
  const narrow = w < 620;
  const unit = Math.min(stage.height / 340, w / 820, 1.3);
  const step = stage.width / SHELLS;
  const floor = surface + stage.height - (narrow ? 44 : 54);
  return {
    w,
    h,
    floor,
    surface,
    sun: w * 0.5,
    unit: Math.max(0.68, unit),
    radius: Math.min(step * 0.0105, stage.height / 285, 1.47),
    actorY: surface + stage.height * (narrow ? 0.41 : 0.381),
    distance: stage.width * (narrow ? 0.286 : 0.247),
    shellScale: Math.min(step * 0.0085, stage.height / 310),
    shells: Array.from({ length: SHELLS }, (_, i) => ({
      x: left + (i + 0.5) * step,
      y: floor - (narrow ? 5 : 12) * ((i - 3.5) / 3.5) ** 2 + unit * Math.sin(i * 3.1 + 1.6) * 5,
    })),
  };
}

function particles() {
  const random = stream(217);
  return Array.from({ length: 87 }, () => ({
    phase: random() * TAU,
    x: random(),
    height: random(),
    radius: 0.31 + random() ** 3 * 1.84,
    speed: 2 + random() * 11,
  }));
}

export class Stage {
  private host = element('hero');
  private stage = element('habitat');
  private back = element<HTMLCanvasElement>('water');
  private front = element<HTMLCanvasElement>('actors');
  private pen: Brush;
  private labels = [element('singer'), element('diver')];
  private buttons: HTMLButtonElement[] = [];
  private view?: Layout;
  private motes = particles();
  private shown = true;
  private last = -1;
  private raf = 0;
  private callTime = -10;
  private diveTime = -10;
  private destination = 0;
  private food?: number;
  private hunt?: Hunt;
  private hover = -1;
  private sprites: HTMLCanvasElement[][] = [];

  constructor(choose: (shell: number) => void) {
    const pen = this.front.getContext('2d');
    if (!pen) throw new Error('Нужен браузер с Canvas 2D');
    this.pen = pen;
    for (let i = 0; i < SHELLS; i++) {
      const button = document.createElement('button');
      button.className = 'shell';
      button.type = 'button';
      button.innerHTML = `<span>${i + 1}</span>`;
      button.onclick = () => choose(i);
      button.onpointerenter = () => {
        this.hover = i;
        this.animate();
      };
      button.onpointerleave = () => {
        this.hover = -1;
        this.animate();
      };
      this.stage.append(button);
      this.buttons.push(button);
    }
    const observer = new ResizeObserver(() => this.resize());
    observer.observe(this.host);
    observer.observe(this.stage);
    new IntersectionObserver(([entry]) => {
      this.shown = entry.isIntersecting;
      this.animate();
    }).observe(this.host);
    motion.addEventListener('change', () => this.animate());
  }

  private resize() {
    const view = layout(this.host.getBoundingClientRect(), this.stage.getBoundingClientRect());
    this.view = view;
    const { w, h, radius, actorY, distance, surface, shells, shellScale } = view;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(6000000 / (w * h)));
    this.back.width = this.front.width = Math.round(w * ratio);
    this.back.height = this.front.height = Math.round(h * ratio);
    const back = this.back.getContext('2d');
    if (!back) return;
    for (const pen of [this.pen, back]) {
      pen.scale(ratio, ratio);
      pen.lineCap = pen.lineJoin = 'round';
    }
    seabed(back, view);
    for (const [i, label] of this.labels.entries()) {
      label.style.left = `calc(50% + ${(i ? 1 : -1) * distance}px)`;
      label.style.top = `${actorY + radius * 59 - surface}px`;
    }
    element('listen').style.top = `${actorY - surface}px`;
    const rect = this.stage.getBoundingClientRect();
    this.sprites = shells.map(({ x, y }, i) => {
      const button = this.buttons[i];
      button.style.left = `${x - rect.left}px`;
      button.style.top = `${y - surface}px`;
      button.style.setProperty('--shell-size', `${shellScale * 100}px`);
      return [0, 1, 2].map((state) => {
        const tile = layer(180, 232, Math.max(1, ratio * shellScale));
        scallop(tile, i, 90, 128, 1, Number(state > 0), 0.7, state === 2);
        return tile.canvas;
      });
    });
    this.draw(now());
    this.animate();
  }

  setHunt(hunt: Hunt) {
    this.hunt = hunt;
    this.food = undefined;
    this.diveTime = -10;
    this.callTime = -10;
    element('singer').classList.remove('faint');
    element('diver').classList.remove('faint');
    element('wave').innerHTML = twoNotes(hunt.call);
    element('notes').textContent = notes[hunt.call];
    for (const [i, button] of this.buttons.entries()) {
      const open = i === hunt.left || i === hunt.right;
      button.disabled = !open;
      button.className = `shell${open ? ' open' : ''}`;
      button.setAttribute('aria-label', `Раковина № ${i + 1}, ${open ? 'открыта' : 'закрыта'}`);
    }
    this.animate();
  }
  sing() {
    this.callTime = now();
    if (!motion.matches) {
      for (const [i, node] of document.querySelectorAll('.wave .note').entries()) {
        node.animate([{ opacity: 1 }, { opacity: 0.2 }, { opacity: 1 }], {
          duration: 380,
          delay: i * 405,
        });
      }
    }
    this.animate();
  }
  lock() {
    for (const button of this.buttons) button.disabled = true;
  }
  dive(choice: number) {
    this.lock();
    this.destination = choice;
    this.buttons[choice].classList.add('picked');
    this.diveTime = now();
    if (!motion.matches) {
      element('diver').classList.add('faint');
      if (choice < 3) element('singer').classList.add('faint');
    }
    this.animate();
  }
  reveal(food: number) {
    this.food = food;
    this.buttons[food].classList.add('found');
    this.buttons[food].setAttribute('aria-label', `В раковине № ${food + 1} еда`);
    this.animate();
  }

  private animate = () => {
    if (!this.shown || this.raf) return;
    this.raf = requestAnimationFrame((ms) => {
      this.raf = 0;
      if (ms - this.last > 32 || motion.matches) {
        this.draw(ms / 1000);
        this.last = ms;
      }
      if (!motion.matches) this.animate();
    });
  };

  private draw(time: number) {
    if (!this.view || !this.hunt) return;
    const c = this.pen;
    const { w, h, unit: u, radius, distance, actorY, shells, shellScale: s } = this.view;
    const t = motion.matches ? 1.4 : time;
    const dive = motion.matches ? -1 : t - this.diveTime;
    const flight = ease(dive / 0.91) * (1 - ease((dive - 1.36) / 1.15));
    if (this.diveTime >= 0 && (motion.matches || dive > 2.45)) {
      for (const label of this.labels) label.classList.remove('faint');
      this.diveTime = -10;
    }
    const song = motion.matches ? -1 : t - this.callTime;
    c.clearRect(0, 0, w, h);
    for (const p of this.motes) {
      const x = w * p.x + Math.sin(t * 0.62 + p.phase) * 8;
      const y = h - ((p.height * h + p.speed * t) % h);
      const size = (0.78 + 0.22 * Math.sin(t + p.phase)) * p.radius;
      ellipse(c, x, y, size, size, '#c1fffb8c');
      if (size > 1.3) light(c, x, y, size * 6, '#82faff4a');
    }
    shells.forEach(({ x, y }, i) => {
      const open = i === this.hunt?.left || i === this.hunt?.right;
      const food = i === this.food;
      const hover = open && this.hover === i && !this.buttons[i].disabled;
      const z = hover ? s * 1.09 : s;
      const base = y - (hover ? 3 : 0);
      if (open) {
        light(c, x, base - 22 * s, 63 * s, `rgba(255,215,132,${0.16 + 0.1 * Math.sin(t * 2 + i)})`, 1.4);
        for (let j = 0; j < 12; j++) {
          const k = (t * 0.35 + j * 0.277 + i * 0.433) % 1;
          const a = x + s * (27 * Math.cos(46 * j) + 4 * Math.sin(j + t * 2));
          const b = base - s * (12 + 76 * k),
            r = 0.56 + s * 0.9 * Math.cos(j + t) ** 2;
          c.globalAlpha = 0.92 * Math.sin(k * Math.PI);
          ellipse(c, a, b, r, r, '#fff4c2');
        }
        c.globalAlpha = 1;
      }
      c.drawImage(this.sprites[i][food ? 2 : open ? 1 : 0], x - z * 90, base - z * 128, z * 180, z * 232);
    });
    const target = shells[this.destination];
    for (const i of [0, 1]) {
      const diver = i === 1;
      const start = w / 2 + distance * (diver ? 1 : -1);
      const k = diver ? flight : 0;
      const uprise = Math.sin(k * Math.PI);
      const left = target.x < start;
      const sign = diver ? -1 : 1;
      const face = diver && !left && k > 0.12 ? 1 : sign;
      const scale = radius * (1 - 0.38 * k);
      const x = start + Math.cos(0.91 * t + 3.1 * i) * 3 * u + (target.x - start - face * scale * 12) * k;
      const y =
        actorY +
        Math.sin(t * 1.58 + 0.6 + 2.6 * i) * 5 * u +
        (target.y - actorY - 53 * scale) * k +
        uprise * radius * 32;
      swim(c, {
        x,
        y,
        scale,
        direction: face,
        angle: 0.054 * Math.cos(t * 1.28 + i * 3) + 0.64 * k + 0.12 * uprise,
        time: t + i * 1.58,
        amber: diver,
        singing: !diver && song >= 0 && song < 0.9 ? Math.abs(Math.sin(song * 7.9)) : 0,
      });
      if (!diver && song > 0 && song < 1.6) {
        for (let j = 0; j < 2; j++) {
          const age = song - j * 0.4;
          if (age <= 0 || age > 1.16) continue;
          c.globalAlpha = Math.sin((age * Math.PI) / 1.16);
          c.beginPath();
          c.arc(x + (32 + age * 76) * radius, y, radius * (28 + age * 25), -0.76, 0.76);
          c.strokeStyle = '#bffff4';
          c.lineWidth = 1.6;
          c.stroke();
        }
        c.globalAlpha = 1;
      }
    }
  }
}
