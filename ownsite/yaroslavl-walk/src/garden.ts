import { fitGrove } from './riverbanks.ts';
import { distanceSquared, visible, type View } from './camera.ts';
import { type Heights, type Scene, maps } from './contract.ts';
import { visitorCount, visitorPose, type Visitor } from './visitors.ts';
import type { Garden, GardenDraw } from './ultra.ts';
import { pipeline } from './pipeline.ts';
import { gardenShader } from './shaders.ts';
import { barkKind } from './garden-light.ts';

export const detailUniforms = ['surfaceMap', 'reliefMap', 'botanyMap', 'gardenMap'];
export const firstDetailUnit = maps.length + 1;
export function bindDetails(gl: WebGL2RenderingContext, program: WebGLProgram) {
  detailUniforms.forEach((name, index) =>
    gl.uniform1i(gl.getUniformLocation(program, name), firstDetailUnit + index)
  );
}
export type Allocate = <T>(object: T | null, release: (value: T) => void) => T;

export function gardenLayout(data: Garden, heights: Heights) {
  if (!heights.district) return { draws: data.draws, instances: data.mesh.instances };
  const { indices, normals } = data.mesh;
  const instances = data.mesh.instances.slice();
  // Ultra stores each trunk separately from its crown. Only bark is rooted
  // in the opaque pass. Portico vertices and flying gulls already carry altitude.
  const isTrunk = (d: GardenDraw) =>
    indices.subarray(d.start, d.start + d.length).every((v) => normals[v * 4 + 3] === barkKind);
  const draws = fitGrove(structuredClone(data.draws), instances, heights, isTrunk);
  return { draws, instances };
}

/** Local vegetation shares the atlas camera, projection, depth and sun. */
export function gardenRenderer(
  gl: WebGL2RenderingContext,
  scene: Scene,
  data: Garden,
  allocate: Allocate,
  coarse: boolean
) {
  if (data.selection !== scene.selection || scene.year !== 1911)
    throw new Error('Сад относится к другому выпуску.');
  const vao = allocate(gl.createVertexArray(), (v) => gl.deleteVertexArray(v));
  gl.bindVertexArray(vao);
  const buffer = (target: number, bytes: ArrayBufferView<ArrayBufferLike>) => {
    const b = allocate(gl.createBuffer(), (v) => gl.deleteBuffer(v));
    gl.bindBuffer(target, b);
    gl.bufferData(target, bytes, gl.STATIC_DRAW);
    return b;
  };
  const { mesh } = data;
  buffer(gl.ELEMENT_ARRAY_BUFFER, mesh.indices);
  function vertex(
    loc: number,
    bytes: ArrayBufferView<ArrayBufferLike>,
    size: number,
    type: number,
    normalised: boolean
  ) {
    buffer(gl.ARRAY_BUFFER, bytes);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, type, normalised, 0, 0);
  }
  vertex(0, mesh.xyz, 3, gl.FLOAT, false);
  vertex(1, mesh.normals, 4, gl.BYTE, false);
  vertex(2, mesh.paint, 4, gl.UNSIGNED_BYTE, true);
  vertex(3, mesh.uv, 2, gl.UNSIGNED_SHORT, true);
  const { draws: groups, instances: plants } = gardenLayout(data, scene.heights);
  const instances = buffer(gl.ARRAY_BUFFER, plants);
  for (const a of [4, 5]) {
    gl.enableVertexAttribArray(a);
    gl.vertexAttribDivisor(a, 1);
  }
  const program = allocate(pipeline(gl, 'garden', gardenShader(coarse)), (p) => gl.deleteProgram(p));
  gl.useProgram(program);
  const loc = (name: string) => gl.getUniformLocation(program, name);
  bindDetails(gl, program);
  gl.uniform1i(loc('mineralTex'), maps.indexOf('mineral'));
  gl.uniform3fv(loc('sun'), scene.sun);
  const clip = loc('clip'),
    eye = loc('eye'),
    clock = loc('time');
  const byType = (pass: string) => groups.filter((d) => d.pass === pass && d.actor === undefined);
  const visitors = groups.filter((d) => d.actor !== undefined);
  const ordered = [...byType('masonry'), ...byType('grove'), ...byType('meadow')];
  const actor = loc('actor'),
    origin = loc('visitorOrigin'),
    motion = loc('motion'),
    casting = loc('casting'),
    left = loc('leftLeg'),
    right = loc('rightLeg');
  const shadow = allocate(gl.createFramebuffer(), (f) => gl.deleteFramebuffer(f));
  const mask = allocate(gl.createTexture(), (t) => gl.deleteTexture(t));
  // The terrain needs the depth texture. Only masonry reads the reflection.
  const unit = maps.indexOf('reflection');
  const extent = coarse ? 256 : 512;
  const tile = extent / 2;
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, mask);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.R8, extent, extent);
  for (const param of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
    gl.texParameteri(gl.TEXTURE_2D, param, gl.LINEAR);
  for (const param of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D, param, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadow);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, mask, 0);
  const ready = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  if (!ready) throw new Error('Не удалось подготовить тени прохожих.');
  const staged: { draw: GardenDraw; pose: Visitor }[] = [];
  const regions = new Float32Array(visitorCount * 4);
  function bind(view: View, time: number) {
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    gl.disable(gl.CULL_FACE);
    gl.useProgram(program);
    gl.uniformMatrix4fv(clip, false, view.clip);
    gl.uniform3fv(eye, view.eye);
    gl.uniform1f(clock, time);
  }
  function submit(d: GardenDraw) {
    gl.vertexAttribPointer(4, 4, gl.FLOAT, false, 32, d.offset * 32);
    gl.vertexAttribPointer(5, 4, gl.FLOAT, false, 32, d.offset * 32 + 16);
    gl.drawElementsInstanced(gl.TRIANGLES, d.length, gl.UNSIGNED_INT, d.start * 4, d.count);
  }
  function person(draw: GardenDraw, p: Visitor) {
    gl.uniform1i(actor, draw.actor!);
    gl.uniform4fv(origin, p.origin);
    gl.uniform4fv(motion, p.motion);
    gl.uniform4fv(left, p.left);
    gl.uniform4fv(right, p.right);
    submit(draw);
  }
  return {
    shadows(view: View, time: number) {
      staged.length = 0;
      regions.fill(-10000);
      for (const draw of visitors) {
        const id = draw.actor!;
        const pose = visitorPose(id, time, scene.heights);
        const [x, y, z] = pose.origin;
        const distance = Math.hypot(view.eye[0] - x, view.eye[2] - z);
        if (
          distance > 92 ||
          distance < 0.38 ||
          !visible([x - 1, y - 0.2, z - 4.1, x + 1, y + 2, z + 0.8], view)
        )
          continue;
        regions.set([x, z, 0.5 * (id % 2), 0.5 * (id >> 1)], id * 4);
        staged.push({ draw, pose });
      }
      if (!staged.length) return 0;
      bind(view, time);
      gl.uniform1i(casting, 1);
      gl.bindFramebuffer(gl.FRAMEBUFFER, shadow);
      gl.disable(gl.DEPTH_TEST);
      gl.clearColor(1, 1, 1, 1);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.clearColor(0, 0, 0, 0);
      for (const { draw, pose } of staged) {
        const id = draw.actor!;
        gl.viewport(tile * (id % 2), tile * (id >> 1), tile, tile);
        person(draw, pose);
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.enable(gl.DEPTH_TEST);
      return staged.length;
    },
    land(tiles: WebGLUniformLocation | null, silhouettes: WebGLUniformLocation | null) {
      gl.uniform4fv(tiles, regions);
      gl.uniform1i(silhouettes, unit);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, mask);
    },
    render(view: View, time: number) {
      bind(view, time);
      gl.uniform1i(casting, 0);
      for (const { draw, pose } of staged) person(draw, pose);
      let count = staged.length;
      for (const d of ordered) {
        if (!visible(d.box, view)) continue;
        if (d.fade && distanceSquared(d.box, view.eye) > d.fade * d.fade) continue;
        submit(d);
        count++;
      }
      return count;
    },
  };
}
