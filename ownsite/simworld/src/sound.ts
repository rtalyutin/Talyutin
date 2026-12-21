import { element } from './interface.ts';

/** Short, softly struck tones. A new gesture cuts off the previous one with a fade. */
export class Voice {
  private context?: AudioContext;
  private active?: GainNode;
  private enabled = false;
  private button = element<HTMLButtonElement>('audio');
  constructor(replay: () => void) {
    if (typeof AudioContext === 'undefined') {
      this.button.hidden = true;
      return;
    }
    this.button.onclick = () => {
      if (this.enabled) this.mute();
      else replay();
    };
  }
  private mute() {
    this.fade();
    this.enabled = false;
    this.button.setAttribute('aria-pressed', 'false');
    element('audio-label').textContent = 'Звук выключен';
  }
  fade() {
    if (this.active && this.context) {
      this.active.gain.setTargetAtTime(0, this.context.currentTime, 0.012);
    }
  }
  play(call: number, explicit = false) {
    if (!this.enabled && !explicit) return;
    if (typeof AudioContext === 'undefined') return;
    this.context ??= new AudioContext();
    const ctx = this.context;
    if (ctx.state === 'suspended') void ctx.resume().catch(() => this.mute());
    this.enabled = true;
    this.button.setAttribute('aria-pressed', 'true');
    element('audio-label').textContent = 'Звук включён';
    this.fade();
    this.active = ctx.createGain();
    this.active.gain.value = 0.29;
    this.active.connect(ctx.destination);
    const start = ctx.currentTime + 0.035;
    phrase(ctx, this.active, call, start);
  }
}

export function phrase(ctx: BaseAudioContext, output: AudioNode, call: number, start: number) {
  for (const [index, note] of [call >> 1, call & 1].entries()) {
    const root = note ? 659.255 : 391.995;
    const at = start + index * 0.405;
    for (const [multiple, volume, duration, delay] of [
      [1, 0.8, 0.68, 0],
      [2.005, 0.19, 0.31, 0],
      [3.02, 0.06, 0.24, 0.005],
      [0.5, 0.1, 0.4, 0],
      [1, 0.105, 0.69, 0.147],
    ]) {
      const osc = ctx.createOscillator(),
        envelope = ctx.createGain();
      const onset = at + delay;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(root * multiple * 0.9, onset);
      osc.frequency.exponentialRampToValueAtTime(root * multiple, onset + 0.053);
      osc.frequency.exponentialRampToValueAtTime(root * multiple * 1.008, onset + duration);
      envelope.gain.setValueAtTime(0, onset);
      envelope.gain.linearRampToValueAtTime(volume, onset + 0.026);
      envelope.gain.exponentialRampToValueAtTime(0.0001, onset + duration);
      osc.connect(envelope);
      envelope.connect(output);
      osc.start(onset);
      osc.stop(onset + duration + 0.01);
    }
  }
}
