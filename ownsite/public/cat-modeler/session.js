import { createPair, presets, readSettings } from './behavior.js';
import { maxFrames, sampleScene, scenarios } from './scenes.js';

export const recordedId = 'recorded';
export const maxFileSize = 256 * 1024;
const format = 'iikot-lab/1';

function validTrack(samples) {
  return (
    Array.isArray(samples) &&
    samples.length > 0 &&
    samples.length <= maxFrames &&
    samples.every(
      (p) =>
        p === null ||
        (Array.isArray(p) && p.length === 2 && p.every((n) => Number.isFinite(n) && Math.abs(n) <= 1))
    ) &&
    samples.some(Boolean)
  );
}

// Only coordinates from the portrait may enter a recording. Never accept pose data,
// rendered markup, labels or arbitrary event objects from an imported experiment.
export function readExperiment(text) {
  if (typeof text !== 'string' || text.length > maxFileSize) return null;
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    return null;
  }
  if (data?.format !== format) return null;
  const settings = readSettings(data.settings);
  if (!settings) return null;
  if (data.scene === recordedId) {
    if (!validTrack(data.samples)) return null;
    const samples = data.samples.map((p) => p && { x: p[0], y: p[1] });
    return { settings, scene: recordedId, samples };
  }
  if (!scenarios.some((s) => s.id === data.scene) || 'samples' in data) return null;
  return { settings, scene: data.scene };
}

/** One transport for both portraits. Time advances only in integral simulation ticks. */
export class Session {
  mode = 'replay';
  playing = false;
  loop = true;
  speed = 1;
  cursor = 0;
  recording = [];
  #draft = [];
  #liveStep;
  #samples;
  #frames;
  #liveFrame;
  #trail = [];

  /** @param {import('./behavior.js').Settings} settings */
  constructor(settings = presets[0]) {
    this.settings = readSettings(settings);
    this.select(scenarios[0].id);
  }

  get capturing() {
    return this.mode === 'armed' || this.mode === 'recording';
  }
  get frame() {
    return this.mode === 'replay' ? this.#frames[this.cursor] : this.#liveFrame;
  }
  get length() {
    return this.#frames.length;
  }
  get captured() {
    return this.#draft.length;
  }
  get trail() {
    return this.mode === 'replay'
      ? this.#samples.slice(Math.max(0, this.cursor - 10), this.cursor + 1)
      : this.#trail;
  }

  select(id) {
    const scene = scenarios.find((s) => s.id === id);
    if (!scene && !(id === recordedId && this.recording.length)) throw new RangeError('Нет такого сценария');
    this.scene = id;
    this.mode = 'replay';
    this.#draft = [];
    this.cursor = 0;
    this.#samples = scene ? sampleScene(scene) : this.recording;
    this.#frames = this.#samples.map(createPair(this.settings));
  }

  configure(value) {
    const settings = readSettings(value);
    if (!settings || this.capturing) return false;
    this.settings = settings;
    this.#frames = this.#samples.map(createPair(settings));
    if (this.mode === 'live') this.#liveStep.configure(settings);
    return true;
  }

  live() {
    this.#draft = [];
    this.#liveStep = createPair(this.settings);
    this.#trail = [];
    this.mode = 'live';
    this.playing = true;
    this.#liveFrame = createPair(this.settings)(null);
  }

  arm() {
    if (this.capturing) return;
    this.live();
    this.mode = 'armed';
    this.playing = false;
  }

  // The wait between pressing Record and entering the stage is not part of the take.
  begin(point) {
    if (this.mode !== 'armed' || !point) return;
    this.mode = 'recording';
    this.playing = true;
    this.tick(point);
  }

  finish(autoplay = false) {
    if (!this.capturing) return;
    if (this.#draft.length) {
      this.recording = this.#draft;
      this.select(recordedId);
      this.playing = autoplay;
    } else {
      this.mode = 'replay';
      this.playing = false;
    }
  }

  seek(index) {
    if (this.capturing) return;
    this.mode = 'replay';
    this.playing = false;
    this.cursor = Math.max(0, Math.min(this.length - 1, Math.round(index)));
  }

  toggle() {
    if (this.capturing) return;
    if (this.mode === 'live') this.seek(0);
    if (!this.playing && this.cursor === this.length - 1) this.cursor = 0;
    this.playing = !this.playing;
  }

  tick(point) {
    if (!this.playing) return;
    if (this.mode !== 'replay') {
      this.#liveFrame = this.#liveStep(point);
      this.#trail.push(point);
      if (this.#trail.length > 11) this.#trail.shift();
      if (this.mode === 'recording') {
        this.#draft.push(point);
        if (this.#draft.length === maxFrames) this.finish();
      }
    } else if (this.cursor < this.length - 1) this.cursor++;
    else if (this.loop) this.cursor = 0;
    else this.playing = false;
  }

  save() {
    const data = { format, scene: this.scene, settings: this.settings };
    if (this.scene === recordedId) data.samples = this.recording.map((p) => p && [p.x, p.y]);
    return JSON.stringify(data);
  }

  load(experiment) {
    if (experiment.samples) this.recording = experiment.samples;
    this.settings = experiment.settings;
    this.select(experiment.scene);
    this.playing = false;
  }
}
