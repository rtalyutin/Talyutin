import { houseRow, standing } from './house156/site.ts';
import { firstFrame } from './first-frame.ts';
import { activeIn } from './strelka/plan.ts';
import { bridgeSupport } from './strelka/crossing.ts';
import { asFailure } from './launch.ts';
import { type Checkpoint, restorable } from './checkpoint.ts';
import { initialYear, type Manifest, type Scene, type Street, type Year } from './contract.ts';
import { relocation } from './history.ts';
import { Ground } from './ground.ts';
import type { Square } from './square.ts';
import { keepPlan, LayerCache, loadEpoch } from './load.ts';
import type { Prepared } from './passage.ts';
import { type TextureBank, type WalkDevice, type WalkRenderer, webgl } from './webgl.ts';
import { arrive, initialView, type Viewpoint, World } from './world.ts';

export interface Session {
  world: World;
  draw: WalkRenderer;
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

// A checkpoint that was valid against the previous survey can now occupy a
// post or the steps. Verify the old support first. An unrelated invalid save
// must still fall back to the original starting point.
export function initialPosition(
  scene: Scene,
  square: Square | undefined,
  saved: Checkpoint | undefined,
  manifest: Manifest,
  aspect: number
) {
  if (saved && saved.world !== manifest.world) return { ...atPosition(scene, saved), restored: true };
  const start = atPosition(scene, initialView(aspect)).world;
  if (saved) {
    if (restorable(saved, start))
      return {
        world: new World(scene, { ...saved, deck: saved.support === bridgeSupport }),
        message: '',
        restored: true,
      };
    if (square?.previous) {
      const { heights, bounds, barriers } = square.previous;
      if (restorable(saved, { year: scene.year, ground: new Ground(heights, bounds, barriers) }))
        return { ...atPosition(scene, saved), restored: true };
    }
    // The local house does not change the terrain or the imported world id.
    // Revalidate an earlier save against the original barriers before moving it.
    const surveyed = standing(scene.year)
      ? scene.barriers.filter(({ id }) => id !== houseRow)
      : square?.surveyed;
    if (
      surveyed &&
      restorable(saved, {
        year: scene.year,
        ground: new Ground(scene.heights, scene.bounds, surveyed),
      })
    )
      return { ...atPosition(scene, saved), restored: true };
  }
  return {
    world: start,
    message: saved ? 'Сохранённая позиция недоступна. Вы у начала маршрута.' : '',
    restored: false,
  };
}

/** A single graphics context and shared maps belong to one validated edition of the entire walk. */
export function sessions(device: WalkDevice, manifest: Manifest, street?: Street) {
  const bank: TextureBank = new Map();
  const cache = new LayerCache();
  const { canvas: view, slow } = device;

  async function create(
    year: Year,
    signal: AbortSignal,
    progress: Progress,
    place: (scene: Scene, square: Square | undefined) => { world: World; message: string; restored?: boolean }
  ): Promise<Prepared<Session> & { restored?: boolean }> {
    signal.throwIfAborted();
    const staged = !street && activeIn(year) && !bank.size ? firstFrame(device) : undefined;
    let draw: WalkRenderer | undefined;
    let data: Awaited<ReturnType<typeof loadEpoch>> | undefined;
    try {
      data = await loadEpoch(
        manifest,
        year,
        signal,
        progress,
        (key) => bank.has(key),
        cache,
        staged?.upload,
        street
      );
      signal.throwIfAborted();
      const { world, message, restored } = place(data.scene, data.square);
      progress(87);
      try {
        draw = webgl(device, data, bank, undefined, staged);
      } catch (error) {
        throw asFailure(error, 'RENDER', 'gpu');
      }
      return {
        visit: { world, draw, scene: data.scene, cover: keepPlan(data), slow },
        message: [message, data.scene.issues?.message].filter(Boolean).join(' '),
        restored,
      };
    } catch (error) {
      draw?.dispose();
      if (data) for (const image of Object.values(data.images)) image.close();
      throw error;
    } finally {
      staged?.dispose();
    }
  }

  return {
    initial(saved: Checkpoint | undefined, signal: AbortSignal, progress: Progress) {
      return create(saved?.year ?? initialYear, signal, progress, (scene, square) =>
        initialPosition(scene, square, saved, manifest, view.clientWidth / view.clientHeight)
      );
    },
    change(year: Year, from: Viewpoint, signal: AbortSignal, progress: Progress) {
      return create(year, signal, progress, (scene) => atPosition(scene, from));
    },
  };
}
