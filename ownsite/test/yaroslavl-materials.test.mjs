import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { bake, classify, detailedPipelines, finishes } from '../yaroslavl-city/materials.js';

test('historical finishes submit both links before waiting for covers, then roll back as a set', () => {
  const sources = { objectVertex: 'walls', objectFragment: '', landVertex: 'land', landFragment: '' };
  for (const failure of ['abort', 'submission', 'land', 'texture']) {
    const calls = [];
    const live = new Set();
    const fault = new Error(failure);
    class Pipeline {
      constructor(gl, vertex, fragment, batch) {
        calls.push('submit ' + vertex);
        if (vertex === 'land' && failure === 'submission') throw fault;
        this.program = { vertex };
        live.add(this.program);
        if (batch) batch.push(this);
        else this.verify();
      }
      verify() {
        const { vertex } = this.program;
        calls.push('verify ' + vertex);
        if (vertex === failure) throw fault;
      }
    }
    const gl = {
      flush: () => calls.push('flush'),
      createTexture() {
        calls.push('texture');
        const map = {};
        live.add(map);
        return map;
      },
      activeTexture() {},
      bindTexture() {},
      texImage3D() {
        throw fault;
      },
      deleteTexture: (map) => assert.ok(live.delete(map)),
      deleteProgram: (program) => assert.ok(live.delete(program)),
    };
    const submit = () => detailedPipelines(gl, Pipeline, sources, {}, false);
    if (failure === 'submission') {
      assert.throws(submit, (e) => e === fault);
    } else {
      const batch = submit();
      const queued = ['submit walls', 'submit land', 'flush'];
      assert.deepEqual(calls, queued);
      if (failure !== 'abort') {
        assert.throws(
          () => batch.finish(new Uint8Array()),
          (e) => e === fault
        );
        const expected = [...queued, 'verify walls', 'verify land'];
        if (failure === 'texture') expected.push('texture');
        assert.deepEqual(calls, expected);
      }
      batch.dispose();
    }
    assert.equal(live.size, 0, failure);
  }
});

test('Y3D1 palette distinguishes original stone and plaster from paint, glass and cars', () => {
  const bytes = gunzipSync(readFileSync(new URL('../public/yaroslavl/city3d-layout.bin', import.meta.url)));
  const { palette } = JSON.parse(bytes.subarray(4, 4 + bytes.readUInt32LE(0)));
  const shader = classify(palette);
  for (const [key, value] of Object.entries(palette)) {
    const code = Number.parseInt(key.slice(0, 6), 16);
    const match = new RegExp('rgb==' + code + '\\b').test(shader);
    assert.equal(match, ['stone', 'plaster'].includes(value), key + ' ' + value);
  }
});

test('both quality tiers have a bounded, repeatable atlas and centred slopes', async () => {
  assert.deepEqual(
    finishes.map(([name]) => name),
    ['brick', 'timber', 'plaster', 'stone', 'soil', 'paving']
  );
  for (const size of [128, 256]) {
    const data = await bake(size);
    const area = size * size;
    assert.equal(data.byteLength, area * 4 * 6);
    if (size === 128) assert.deepEqual(data, await bake(size));
    for (let layer = 0; layer < 6; layer++) {
      const sum = [0, 0, 0, 0],
        lo = [255, 255, 255, 255],
        hi = [0, 0, 0, 0];
      for (let i = layer * area * 4; i < (layer + 1) * area * 4; i++) {
        const channel = i % 4;
        sum[channel] += data[i];
        lo[channel] = Math.min(lo[channel], data[i]);
        hi[channel] = Math.max(hi[channel], data[i]);
      }
      for (const c of [1, 2]) assert.ok(Math.abs(sum[c] / area - 128) < 0.1);
      for (const c of [0, 1, 2, 3]) assert.ok(hi[c] - lo[c] >= 8);
      assert.ok(lo[3] > 100);
    }
  }
});

test('superseded historical requests cancel before uploading any texture', async () => {
  const abort = new AbortController();
  abort.abort();
  await assert.rejects(bake(256, abort.signal), { name: 'AbortError' });
});
