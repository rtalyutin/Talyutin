import { asFailure } from './launch.ts';
import type { Renderer } from './camera.ts';
import { type Checkpoint, restorable } from './checkpoint.ts';
import { initialYear, type Manifest, type Scene, type Year } from './contract.ts';
import { relocation } from './history.ts';
import { keepPlan, LayerCache, loadEpoch } from './load.ts';
import type { Prepared } from './passage.ts';
import { openContext, software, type TextureBank, webgl } from './webgl.ts';
import { arrive, initialView, type Viewpoint, World } from './world.ts';

export interface Session {
  world: World;
  draw: Renderer;
  scene: Scene;
  cover: ImageBitmap;
  slow: boolean;
}

export function release(session: Session) {
  session.draw.dispose();
  session.cover.close();
}

/** Reproject only a recognised, metre-compatible save. Never reuse its old ground height. */
export function atPosition(scene: Scene, from: Viewpoint) {
  const result = arrive(scene, from);
  if (result.kind === 'blocked') throw new Error('На участке нет безопасной опоры.');
  return {
    world: result.world,
    message: result.kind === 'moved' ? relocation(result.reason, result.world) : '',
  };
}

type Progress = (percent: number) => void;

/** A single graphics context and shared maps belong to one validated edition of the entire walk. */
export function sessions(view: HTMLCanvasElement, manifest: Manifest) {
  const bank: TextureBank = new Map();
  const cache = new LayerCache();
  const slow = software(openContext(view));

  async function create(
    year: Year,
    signal: AbortSignal,
    progress: Progress,
    place: (scene: Scene) => { world: World; message: string }
  ): Promise<Prepared<Session>> {
    const data = await loadEpoch(manifest, year, signal, progress, (key) => bank.has(key), cache);
    try {
      signal.throwIfAborted();
      const { world, message } = place(data.scene);
      progress(87);
      let draw: Renderer;
      try {
        draw = webgl(view, data, bank);
      } catch (error) {
        throw asFailure(error, 'RENDER', 'gpu');
      }
      return { visit: { world, draw, scene: data.scene, cover: keepPlan(data.images), slow }, message };
    } catch (error) {
      for (const image of Object.values(data.images)) image.close();
      throw error;
    }
  }

  return {
    initial(saved: Checkpoint | undefined, signal: AbortSignal, progress: Progress) {
      return create(saved?.year ?? initialYear, signal, progress, (scene) => {
        if (saved && saved.world !== manifest.world) return atPosition(scene, saved);
        const start = atPosition(scene, initialView(view.clientWidth / view.clientHeight)).world;
        if (saved && restorable(saved, start)) return { world: new World(scene, saved), message: '' };
        return {
          world: start,
          message: saved ? 'Сохранённая позиция недоступна. Вы у начала маршрута.' : '',
        };
      });
    },
    change(year: Year, from: Viewpoint, signal: AbortSignal, progress: Progress) {
      return create(year, signal, progress, (scene) => atPosition(scene, from));
    },
  };
}
