import { type Session } from './session.ts';
import { onTrail } from './tour.ts';
import { ambientFile, fetchDetail } from './ultra.ts';
import type { Gait } from './world.ts';

const ambienceSeconds = 32;
const stride = { walk: 0.755, run: 1.45 };

/** Ambient stereo and mono Foley share a single verified bank. No music or speech. */
export function gardenMix(context: BaseAudioContext, bank: AudioBuffer) {
  if (bank.duration < 37.95 || bank.duration > 38.1) throw new Error('Неверная длина звуковой дорожки.');
  const output = context.createGain();
  output.gain.value = 0;
  output.connect(context.destination);
  const breeze = context.createBufferSource();
  breeze.buffer = bank;
  breeze.loop = true;
  breeze.loopEnd = ambienceSeconds;
  breeze.connect(output);
  breeze.start();
  let step = 0;
  return {
    active(value: boolean, at = context.currentTime) {
      output.gain.cancelScheduledValues(at);
      output.gain.setTargetAtTime(value ? 0.82 : 0, at, value ? 0.12 : 0.025);
    },
    footstep(soft: boolean, at = context.currentTime) {
      const shoe = context.createBufferSource();
      const grit = context.createBiquadFilter();
      const level = context.createGain();
      const stereo = context.createStereoPanner();
      const index = (step * 7 + 1) % 11;
      shoe.buffer = bank;
      shoe.playbackRate.value = 0.93 + (0.121 * ((step * 23) % 17)) / 17;
      stereo.pan.value = step % 2 ? 0.115 : -0.115;
      grit.type = 'lowpass';
      grit.frequency.value = soft ? 1260 : 8900;
      grit.Q.value = 0.36;
      level.gain.value = (soft ? 0.235 : 0.39) * (0.87 + ((step * 5) % 9) * 0.026);
      shoe.connect(grit).connect(stereo).connect(level).connect(output);
      shoe.start(at, ambienceSeconds + 0.5 + index * 0.5, 0.435);
      step++;
    },
  };
}

function onGrass(sample: CanvasRenderingContext2D, session: Session, detailed: boolean) {
  const { x, z } = session.world.pose;
  if (detailed && session.world.year === 1911 && onTrail(x, z)) return false;
  const [a, b, size] = session.scene.cover;
  sample.drawImage(session.cover, Math.round((x - a) / size), Math.round((z - b) / size), 1, 1, 0, 0, 1, 1);
  const [red, green] = sample.getImageData(0, 0, 1, 1).data;
  return green > red + 2;
}

export function soundControl(button: HTMLButtonElement, report: (message: string) => void) {
  let context: AudioContext | undefined;
  let mix: ReturnType<typeof gardenMix> | undefined;
  let request: AbortController | undefined;
  let sample: CanvasRenderingContext2D | null = null;
  let live = false,
    enabled = false,
    stepProgress = 0;
  function show() {
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-busy', String(!!request));
    button.title = request
      ? 'Загружаем звуки сада…'
      : enabled
        ? 'Выключить звук (V)'
        : 'Включить звуки прогулки (V)';
    mix?.active(enabled && live);
  }
  async function toggle() {
    if (request || enabled) {
      request?.abort();
      request = undefined;
      enabled = false;
      show();
      return;
    }
    const job = new AbortController();
    request = job;
    show();
    try {
      // This is the first audio operation, always inside a click or key event.
      context ??= new AudioContext();
      await context.resume();
      job.signal.throwIfAborted();
      if (!mix) {
        const signal = AbortSignal.any([job.signal, AbortSignal.timeout(30000)]);
        const bytes = await fetchDetail(ambientFile, signal);
        const bank = await context.decodeAudioData(bytes);
        signal.throwIfAborted();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 1;
        sample = canvas.getContext('2d', { willReadFrequently: true });
        mix = gardenMix(context, bank);
      }
      enabled = true;
    } catch {
      if (!job.signal.aborted) report('Звук недоступен. Прогулку можно продолжить без звука.');
    } finally {
      if (request === job) {
        request = undefined;
        show();
      }
    }
  }
  button.addEventListener('click', () => void toggle());
  return {
    toggle,
    play(value: boolean) {
      live = value;
      stepProgress = 0;
      mix?.active(live && enabled);
    },
    walk(session: Session, travel: number, gait: Gait, detailed: boolean) {
      // Even at maxDelta a frame covers less than one stride. Ignore jumps between viewpoints.
      if (!enabled || !live || !mix || travel <= 0 || travel > stride[gait]) return;
      stepProgress += travel / stride[gait];
      if (stepProgress < 1) return;
      stepProgress -= 1;
      mix.footstep(!!sample && onGrass(sample, session, detailed));
    },
  };
}
