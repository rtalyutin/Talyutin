import test from 'node:test';
import assert from 'node:assert/strict';
import { createPair, presets, parameters, readSettings } from '../public/cat-modeler/behavior.js';
import { scenarios, sampleScene, fps, maxFrames } from '../public/cat-modeler/scenes.js';
import { Session, readExperiment, recordedId, maxFileSize } from '../public/cat-modeler/session.js';

const play = (samples, settings = presets[0], seed = 41) => samples.map(createPair(settings, seed));

test('identical inputs reproduce every pose; parameters affect only B', () => {
  const samples = sampleScene(scenarios[0]);
  const first = play(samples);
  assert.deepEqual(play(samples), first);
  const other = play(samples, presets[1]);
  assert.deepEqual(
    first.map((frame) => frame.a),
    other.map((frame) => frame.a)
  );
  assert.notDeepEqual(
    first.map((frame) => frame.b),
    other.map((frame) => frame.b)
  );
  assert.notDeepEqual(first, play(samples, presets[0], 42));
});

test('the opening scene exhibits all six states and the experiment blinks', () => {
  const frames = play(sampleScene(scenarios[0]));
  const states = new Set(frames.map((frame) => frame.state));
  assert.deepEqual(states, new Set(['calm', 'curious', 'alert', 'hunting', 'bored', 'surprised']));
  assert.ok(frames.some((frame) => frame.b.blink > 0.95));
  assert.ok(frames.some((frame) => frame.b.pupil > 2));
});

test('holding the target loses B’s attention, a new motion restores it', () => {
  const watch = createPair(presets[0]);
  const still = { x: 0.84, y: -0.2 };
  let frame;
  for (let n = 0; n < (presets[0].patience + 1) * fps; n++) frame = watch(still);
  assert.equal(frame.state, 'bored');
  assert.ok(frame.a.eyeX > 0.8 && frame.b.eyeX < 0);
  assert.equal(watch({ x: -0.7, y: 0.1 }).state, 'surprised');
  assert.equal(watch(null).state, 'calm');
});

test('the same glyph reaches both cats and all named scenarios stay bounded', () => {
  for (const scene of scenarios) {
    const samples = sampleScene(scene);
    assert.ok(samples.length > fps && samples.length <= 30 * fps);
    for (const preset of presets) {
      const frames = play(samples, preset);
      for (const [index, { a, b }] of frames.entries()) {
        for (const pose of [a, b]) {
          for (const key of ['eyeX', 'eyeY', 'x', 'y', 'ear']) assert.ok(Math.abs(pose[key]) <= 1);
          assert.equal(pose.glyph, samples[index]?.glyph ?? null);
        }
        assert.ok(b.blink >= 0 && b.blink <= 1);
      }
    }
  }
  assert.ok(sampleScene(scenarios.find((scene) => scene.id === 'rain')).some((target) => target?.glyph));
});

test('invalid saved settings are rejected atomically', () => {
  const settings = readSettings(presets[0]);
  assert.equal(Object.keys(settings).length, parameters.length);
  for (const bad of [
    null,
    [],
    {},
    { ...settings, eyes: '52' },
    { ...settings, head: NaN },
    { ...settings, patience: 1000 },
    { ...settings, curiosity: -1 },
  ]) {
    assert.equal(readSettings(bad), null);
  }
  assert.deepEqual(readSettings({ ...settings, extra: 'ignored' }), settings);
});

test('recording starts on entry, retains gaps and replays the exact poses after a round trip', () => {
  const session = new Session();
  session.arm();
  session.tick(null);
  assert.equal(session.captured, 0);
  session.begin({ x: 0.6, y: 0 });
  const frames = [session.frame];
  for (const point of [{ x: 0.7, y: -0.5 }, null, null, { x: -0.7, y: 0 }]) {
    session.tick(point);
    frames.push(session.frame);
  }
  session.finish();
  assert.equal(session.scene, recordedId);
  assert.equal(session.length, frames.length);
  const loaded = new Session();
  loaded.load(readExperiment(session.save()));
  for (const [i, frame] of frames.entries()) {
    loaded.seek(i);
    assert.deepEqual(loaded.frame, frame);
  }
  session.arm();
  session.finish();
  assert.equal(session.length, frames.length);
  assert.equal(session.save(), loaded.save());
});

test('recording is bounded and changing settings preserves the playhead', () => {
  const session = new Session();
  const dot = { x: 0.91, y: -0.32 };
  session.arm();
  session.begin(dot);
  assert.equal(session.configure(presets[1]), false);
  for (let i = 0; i < maxFrames + 5; i++) session.tick(dot);
  assert.equal(session.mode, 'replay');
  assert.equal(session.length, maxFrames);
  assert.equal(session.playing, false);
  session.seek(80);
  const before = session.frame;
  session.configure(presets[2]);
  assert.equal(session.cursor, 80);
  assert.deepEqual(session.frame.a, before.a);
  assert.notDeepEqual(session.frame.b, before.b);
  session.loop = false;
  session.seek(maxFrames - 2);
  session.toggle();
  session.tick(null);
  session.tick(null);
  assert.equal(session.playing, false);
  assert.equal(session.cursor, maxFrames - 1);
  session.toggle();
  assert.equal(session.cursor, 0);
  assert.equal(session.playing, true);
});

test('bad files cannot inject new scenarios or out-of-range data', () => {
  const session = new Session();
  const data = JSON.parse(session.save());
  for (const value of [
    '{',
    'null',
    'x'.repeat(maxFileSize + 1),
    JSON.stringify({ ...data, scene: '<img>' }),
    JSON.stringify({ ...data, settings: null }),
    JSON.stringify({ ...data, samples: [] }),
  ]) {
    assert.equal(readExperiment(value), null);
  }
  for (const samples of [
    null,
    [],
    [null],
    [[]],
    [[0, 2]],
    [[1, null]],
    [[1, 1, 1]],
    Array(maxFrames + 1).fill([0, 0]),
  ]) {
    assert.equal(readExperiment(JSON.stringify({ ...data, scene: recordedId, samples })), null);
  }
});

test('editing the character during live tracking never resets the reference', () => {
  const edited = new Session();
  const control = new Session();
  edited.live();
  control.live();
  const target = { x: 0.85, y: -0.4 };
  for (let n = 0; n < 30; n++) {
    edited.tick(target);
    control.tick(target);
  }
  edited.configure(presets[1]);
  assert.deepEqual(edited.frame.a, control.frame.a);
  for (let n = 0; n < 50; n++) {
    edited.tick(target);
    control.tick(target);
    assert.deepEqual(edited.frame.a, control.frame.a);
  }
  assert.notDeepEqual(edited.frame.b, control.frame.b);
});
