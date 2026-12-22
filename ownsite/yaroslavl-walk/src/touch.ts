/** The assignment is made at contact, never by the finger's current half of the screen. */
export interface Contact {
  id: number;
  x: number;
  y: number;
}
export interface Pad {
  x: number;
  y: number;
  radius: number;
}

export const deadZone = 0.13;
export function deflection(dx: number, dy: number, radius: number) {
  const size = Math.hypot(dx, dy);
  const reach = Math.min(size, radius);
  const speed = Math.max(0, (reach / radius - deadZone) / (1 - deadZone));
  const unit = size > 0 ? 1 / size : 0;
  return {
    x: reach * dx * unit,
    y: reach * dy * unit,
    side: speed * dx * unit,
    straight: -speed * dy * unit,
  };
}
type Steering = ReturnType<typeof deflection>;
const neutral: Steering = { x: 0, y: 0, side: 0, straight: 0 };

export class TouchPair {
  #stick?: Contact;
  #look?: Contact;
  #radius = 1;
  #steering = neutral;
  get ids() {
    return [this.#look, this.#stick].flatMap((p) => (p ? [p.id] : []));
  }
  get steering() {
    return this.#steering;
  }
  get stick() {
    return this.#stick;
  }
  begin(p: Contact, width: number, pad: Pad) {
    if (this.ids.includes(p.id)) return false;
    if (p.x < width * 0.5) {
      if (this.#stick || pad.radius <= 0) return false;
      const atRing = Math.hypot(p.x - pad.x, p.y - pad.y) <= pad.radius * 1.64;
      this.#stick = atRing ? { id: p.id, x: pad.x, y: pad.y } : p;
      this.#radius = pad.radius;
      this.move(p);
    } else {
      if (this.#look) return false;
      this.#look = p;
    }
    return true;
  }
  move(p: Contact) {
    if (this.#stick?.id === p.id) {
      this.#steering = deflection(p.x - this.#stick.x, p.y - this.#stick.y, this.#radius);
    }
    if (this.#look?.id !== p.id) return;
    const dx = p.x - this.#look.x,
      dy = p.y - this.#look.y;
    if (Math.hypot(dx, dy) < 0.45) return;
    this.#look = p;
    return { dx, dy };
  }
  end(id: number) {
    if (this.#stick?.id === id) {
      this.#steering = neutral;
      this.#stick = undefined;
    }
    if (this.#look?.id === id) this.#look = undefined;
  }
  clear() {
    this.#stick = undefined;
    this.#look = undefined;
    this.#steering = neutral;
  }
}

function contact(event: PointerEvent): Contact {
  return { id: event.pointerId, x: event.clientX, y: event.clientY };
}

export function touchControls(
  canvas: HTMLCanvasElement,
  pad: HTMLElement,
  turn: (x: number, y: number) => void
) {
  const pair = new TouchPair();
  const thumb = pad.querySelector<HTMLElement>('.thumb');
  if (!thumb) throw new Error('Не найден джойстик.');
  const update = () => {
    const { x, y } = pair.steering;
    thumb.style.transform = `translate(${x}px, ${y}px)`;
    pad.toggleAttribute('data-held', !!pair.stick);
    if (!pair.stick) pad.style.removeProperty('transform');
  };
  function begin(event: PointerEvent) {
    document.body.dataset.touch = 'true';
    const rect = pad.getBoundingClientRect();
    const cx = rect.x + rect.width / 2,
      cy = rect.y + rect.height / 2;
    if (!pair.begin(contact(event), canvas.clientWidth, { x: cx, y: cy, radius: rect.width * 0.31 })) return;
    if (pair.stick?.id === event.pointerId) {
      const offset = pair.stick;
      pad.style.transform = `translate(${offset.x - cx}px,${offset.y - cy}px)`;
      update();
    }
    canvas.setPointerCapture(event.pointerId);
  }
  function move(event: PointerEvent) {
    const delta = pair.move(contact(event));
    if (delta) {
      const rate = Math.min(0.007, 2.1 / Math.min(canvas.clientHeight, canvas.clientWidth));
      turn(delta.dx * rate, -delta.dy * rate * 0.82);
    } else if (pair.stick?.id === event.pointerId) update();
  }
  function end(event: PointerEvent) {
    const reset = pair.stick?.id === event.pointerId;
    pair.end(event.pointerId);
    if (reset) update();
  }
  function clear() {
    const ids = pair.ids;
    pair.clear();
    update();
    for (const id of ids) if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  }
  return { begin, move, end, clear, axes: () => pair.steering };
}
