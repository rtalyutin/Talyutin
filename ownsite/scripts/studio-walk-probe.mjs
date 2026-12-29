import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { gunzipSync } from 'node:zlib';
import { readDistrict } from '../yaroslavl-walk/src/strelka/district.ts';
import { bankGrid } from '../yaroslavl-walk/src/riverbanks.ts';
import { groundLevel } from '../yaroslavl-walk/src/ground.ts';

export async function checkpoint(root, pose) {
  const read = async (name) =>
    JSON.parse(await readFile(resolve(root, 'public/yaroslavl-walk', name), 'utf8'));
  const { world, catalogue, calendar, zone, release } = await read('walk.json');
  const scene = await read('scene.json');
  assert.equal(scene.year, pose.year);
  const releaseFiles = await read('manifest.json');
  if (releaseFiles.files['district.bin.gz']) {
    const raw = gunzipSync(await readFile(resolve(root, 'public/yaroslavl-walk/district.bin.gz')));
    scene.heights = bankGrid(
      readDistrict(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength)).values
    );
  }
  const level = groundLevel(scene.heights, pose.x, pose.z);
  assert.ok(Number.isFinite(level));
  const saved = {
    version: 1,
    world,
    catalogue,
    zone: zone.name,
    coordinates: 1,
    axes: zone.axes,
    ...pose,
    support: 'terrain/' + calendar[pose.year].terrain,
    level,
  };
  return { saved, release, meshBytes: scene.byteLength };
}

// Count real submissions. A fence follows the last draw, including all
// off-screen passes. The software renderer uses a fixed motion pixel budget.
export function instrument({ saved, profile, ultra }) {
  if (saved) localStorage.setItem('yaroslavl-walk:strelka', JSON.stringify(saved));
  if (profile) performance.setResourceTimingBufferSize(2048);
  const state = (window.frameSample = { capture: false, frames: [], eye: null });
  if (profile === 'walk') {
    // Measure the actual transition. Playwright's selector polls may
    // otherwise add hundreds of milliseconds on a busy renderer.
    const ready = new MutationObserver(() => {
      if (document.body?.dataset.mode !== 'ready') return;
      if (document.querySelector('#quality')?.getAttribute('aria-pressed') !== String(ultra)) return;
      state.readyMS = performance.now();
      ready.disconnect();
    });
    ready.observe(document, {
      attributes: true,
      attributeFilter: ['data-mode', 'aria-pressed'],
      subtree: true,
    });
  }
  const gl = WebGL2RenderingContext.prototype;
  const eyes = new WeakSet();
  const lookup = gl.getUniformLocation,
    write = gl.uniform3fv;
  gl.getUniformLocation = function (p, k) {
    const loc = lookup.call(this, p, k);
    if (k === 'eye' && loc && lookup.call(this, p, 'clip')) eyes.add(loc);
    return loc;
  };
  gl.uniform3fv = function (loc, value, ...args) {
    if (eyes.has(loc)) state.eye = Array.from(value);
    return write.call(this, loc, value, ...args);
  };
  // The original walk runner only counts submissions. The square runner
  // additionally samples live buffer allocations, heap and instance counts.
  let instances = 0,
    bytes = 0,
    peak = 0;
  if (profile) {
    const sizes = new WeakMap(),
      bindings = new Map();
    const bind = gl.bindBuffer,
      allocate = gl.bufferData,
      drop = gl.deleteBuffer;
    gl.bindBuffer = function (target, buffer) {
      bindings.set(target, buffer);
      return bind.call(this, target, buffer);
    };
    gl.bufferData = function (target, value, ...rest) {
      const buffer = bindings.get(target);
      if (buffer && value !== null) {
        const n =
          typeof value === 'number' ? value : rest[2] ? rest[2] * value.BYTES_PER_ELEMENT : value.byteLength;
        bytes += n - (sizes.get(buffer) ?? 0);
        peak = Math.max(peak, bytes);
        sizes.set(buffer, n);
      }
      return allocate.call(this, target, value, ...rest);
    };
    gl.deleteBuffer = function (buffer) {
      bytes -= sizes.get(buffer) ?? 0;
      sizes.delete(buffer);
      return drop.call(this, buffer);
    };
  }
  let draws = 0,
    indices = 0;
  for (const key of ['drawElements', 'drawArrays', 'drawElementsInstanced', 'drawArraysInstanced']) {
    const op = gl[key];
    const count = key.startsWith('drawElements') ? 1 : 2;
    const instanced = key.endsWith('Instanced');
    gl[key] = function (...args) {
      draws++;
      if (profile && instanced) instances += args.at(-1);
      indices += args[count] * (instanced ? args.at(-1) : 1);
      return op.apply(this, args);
    };
  }
  const extensions = new WeakSet();
  const extension = gl.getExtension;
  gl.getExtension = function (name) {
    const api = extension.call(this, name);
    if (api && name === 'WEBGL_multi_draw' && !extensions.has(api)) {
      extensions.add(api);
      const batch = api.multiDrawElementsInstancedWEBGL;
      api.multiDrawElementsInstancedWEBGL = function (...args) {
        draws++;
        const [, counts, first, , , , copies, start, length] = args;
        for (let i = 0; i < length; i++) {
          indices += counts[first + i] * copies[start + i];
          if (profile) instances += copies[start + i];
        }
        return batch.apply(this, args);
      };
    }
    return api;
  };
  const mark = gl.fenceSync;
  gl.fenceSync = function (...args) {
    const fence = mark.apply(this, args);
    // The walk becomes interactive after its initial draw. Measure both the
    // GPU marker and the later UI transition without consuming the app fence.
    if (profile === 'walk' && !state.initial) {
      const first = mark.apply(this, args);
      state.initial = performance.now();
      const watch = () => {
        const status = this.clientWaitSync(first, 0, 0);
        if (status === this.TIMEOUT_EXPIRED) return setTimeout(watch, 5);
        this.deleteSync(first);
        if (status === this.WAIT_FAILED) throw Error('Initial frame fence failed');
        state.firstFrame = performance.now();
      };
      setTimeout(watch, 1);
    }
    if (state.capture || profile === 'atlas') {
      const row = {
        t: performance.now(),
        draws,
        indices,
        width: this.drawingBufferWidth,
        height: this.drawingBufferHeight,
      };
      if (profile) Object.assign(row, { instances, peak, heap: performance.memory.usedJSHeapSize });
      state.frames.push(row);
      if (profile === 'atlas') {
        // A separate sync must not consume or delete the application's own fence.
        const observed = mark.apply(this, args);
        queueMicrotask(() => {
          row.view = this.canvas.dataset.view;
          row.year = this.canvas.dataset.dates;
        });
        const poll = () => {
          const status = this.clientWaitSync(observed, 0, 0);
          if (status === this.TIMEOUT_EXPIRED) return setTimeout(poll, 5);
          this.deleteSync(observed);
          if (status === this.WAIT_FAILED) throw Error('WebGL fence failed');
          row.end = performance.now();
        };
        setTimeout(poll, 1);
      }
    }
    instances = draws = indices = 0;
    return fence;
  };
}

export async function sweep(count) {
  const state = window.frameSample;
  const canvas = document.getElementById('view');
  const needle = document.getElementById('needle');
  const samples = [];
  state.capture = true;
  for (let i = 0; i < count; i++) {
    const start = performance.now();
    const x = 640 + Math.round(Math.sin(((i + 1) * Math.PI) / 50) * 425);
    // Keep the pointer held at the current target until the frame is
    // submitted. Identical repeat events have zero angular displacement.
    do {
      canvas.dispatchEvent(
        new PointerEvent('pointermove', {
          pointerId: 1,
          pointerType: 'mouse',
          buttons: 1,
          clientX: x,
          clientY: 360,
          bubbles: true,
        })
      );
      await new Promise(requestAnimationFrame);
      if (performance.now() - start > 15000) throw new Error('No frame after input ' + i);
    } while (state.frames.length === i);
    if (state.frames.length !== i + 1) throw new Error('Unscheduled frame ' + i);
    samples.push({ ...state.frames[i], heading: needle.style.transform });
  }
  state.capture = false;
  return samples;
}

export function percentile(values, p) {
  return values.toSorted((a, b) => a - b)[Math.ceil(values.length * p) - 1];
}
export function summary(samples, frames) {
  const intervals = samples.slice(1).map((s, i) => s.t - samples[i].t);
  const mean = (k) => samples.slice(1).reduce((s, f) => s + f[k], 0) / intervals.length;
  assert.equal(intervals.length, frames);
  return {
    p50: percentile(intervals, 0.5),
    p95: percentile(intervals, 0.95),
    p99: percentile(intervals, 0.99),
    fps: (frames * 1000) / (samples.at(-1).t - samples[0].t),
    draws: mean('draws'),
    indices: mean('indices'),
  };
}
