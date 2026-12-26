import type { Year } from './contract.ts';
import type { Viewpoint, World } from './world.ts';

export interface Visit {
  world: World;
}
export interface Prepared<T extends Visit> {
  visit: T;
  message: string;
}
interface Services<T extends Visit> {
  prepare: (year: Year, from: Viewpoint, signal: AbortSignal) => Promise<Prepared<T>>;
  nextFrame: (signal: AbortSignal) => Promise<void>;
  paint: (visit: T) => void;
  release: (visit: T) => void;
  commit: (visit: T, message: string) => void;
  failed: (year: Year, reason: unknown) => void;
}
type Operation = { year: Year; controller: AbortController };

/** The only writer of the active epoch. The displayed visit survives every pre-commit failure. */
export class Passage<T extends Visit> {
  #current: T;
  #operation: Operation | null = null;
  readonly #services: Services<T>;
  #disposed = false;
  constructor(current: T, services: Services<T>) {
    this.#current = current;
    this.#services = services;
  }
  get current() {
    return this.#current;
  }
  get pending() {
    return this.#operation?.year ?? null;
  }
  cancel() {
    const job = this.#operation;
    this.#operation = null;
    job?.controller.abort();
  }
  dispose() {
    if (this.#disposed) return;
    this.#disposed = true;
    this.cancel();
    this.#services.release(this.#current);
  }
  /** A local move reuses this epoch's resources. Keep the last visit if drawing fails. */
  reposition(world: World) {
    if (this.#disposed || this.#operation || world.year !== this.#current.world.year) return false;
    const staged = { ...this.#current, world };
    try {
      this.#services.paint(staged);
    } catch {
      this.#services.paint(this.#current);
      return false;
    }
    this.#current = staged;
    return true;
  }
  select(year: Year) {
    if (this.#disposed || year === this.pending) return;
    this.cancel();
    if (year === this.current.world.year) return;
    const job = { year, controller: new AbortController() };
    this.#operation = job;
    return this.#run(job);
  }
  async #run(job: Operation) {
    const services = this.#services;
    const old = this.current;
    const signal = job.controller.signal;
    let staged: Prepared<T> | undefined;
    try {
      staged = await services.prepare(job.year, old.world.pose, signal);
      if (this.#operation !== job) return;
      if (staged.visit.world.year !== job.year) throw new Error('Получен другой год. Проверьте выпуск.');
      await services.nextFrame(signal);
      if (this.#operation !== job) return;
      // Painting and the synchronous commit share a frame. A GPU error must repaint the old world.
      try {
        services.paint(staged.visit);
      } catch (error) {
        services.paint(old);
        throw error;
      }
    } catch (error) {
      if (this.#operation === job) {
        this.#operation = null;
        job.controller.abort();
        services.failed(job.year, error);
      }
      return;
    } finally {
      if (staged && this.#operation !== job) services.release(staged.visit);
    }
    this.#current = staged.visit;
    this.#operation = null;
    try {
      services.commit(staged.visit, staged.message);
    } finally {
      services.release(old);
    }
  }
}

export function nextFrame(signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal.throwIfAborted();
    const id = requestAnimationFrame(() => {
      signal.removeEventListener('abort', cancel);
      resolve();
    });
    const cancel = () => {
      cancelAnimationFrame(id);
      reject(signal.reason);
    };
    signal.addEventListener('abort', cancel, { once: true });
  });
}
