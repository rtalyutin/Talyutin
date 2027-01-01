import { cobbles } from './cobbles.ts';
import { paved } from './market-material.ts';
import { finishPass } from './finish.ts';
import { bindDetails, firstDetailUnit, gardenRenderer } from './garden.ts';
import type { UltraAssets } from './ultra.ts';
import { walkTextureLimit, LaunchError } from './launch.ts';
import { camera, frame, half, mirrorSize, visible, type View, type Pose, type Renderer } from './camera.ts';
import {
  type Box,
  type Draw,
  type EpochData,
  featured,
  isDatedMap,
  type MapName,
  maps,
  passes,
  type WorldData,
} from './contract.ts';
import { daylight, fixtureShadows } from './daylight.ts';
import { frameGate } from './pacing.ts';
import { pipeline, submitPipeline, type ShaderSource } from './pipeline.ts';
import { type FirstFrame, uploadMap } from './first-frame.ts';
import { shader, squareShader } from './shaders.ts';
import { facingWalls, squareWalls } from './square-walls.ts';
import { groundLevel } from './ground.ts';
import { unadorned } from './strelka/field.ts';
import { GroundModels } from './strelka/render.ts';
import { surfaceTexture } from './strelka/material.ts';

// Adapted from the atlas WebGL2 painter. Use metric geometry and a perspective
// transform here. A card's unit-box fit and synthetic shadow plane do not apply.
export const contextOptions: WebGLContextAttributes = {
  alpha: false,
  antialias: false,
  depth: true,
  stencil: false,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: false,
  premultipliedAlpha: false,
};

// Extensions belong to one live context. Query them before uploads so
// changing dates never has to drain the GPU queue for the same answers.
export function openDevice(canvas: HTMLCanvasElement) {
  const options = { ...contextOptions };
  if (matchMedia('(pointer:coarse)').matches) options.powerPreference = 'low-power';
  // WebKit can present the previous swap buffer on a stationary canvas, or
  // black after a resize. Menus, pause and reduced-motion views draw once.
  if (navigator.vendor?.startsWith('Apple')) options.preserveDrawingBuffer = true;
  const gl = canvas.getContext('webgl2', options);
  if (!gl) throw new LaunchError('WEBGL2', 'capabilities');
  if (gl.getParameter(gl.MAX_TEXTURE_SIZE) < walkTextureLimit)
    throw new LaunchError(
      'TEXTURE_LIMIT',
      'capabilities',
      {},
      `Для прогулки нужны текстуры ${walkTextureLimit} × ${walkTextureLimit}. Попробуйте другое устройство.`
    );
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const slow = Boolean(
    info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  );
  const multi = gl.getExtension('WEBGL_multi_draw');
  const filter = slow ? null : gl.getExtension('EXT_texture_filter_anisotropic');
  const aniso = filter && {
    name: filter.TEXTURE_MAX_ANISOTROPY_EXT,
    value: Math.min(4, gl.getParameter(filter.MAX_TEXTURE_MAX_ANISOTROPY_EXT)),
  };
  return { canvas, gl, slow, multi, aniso };
}

export type WalkDevice = ReturnType<typeof openDevice>;

export function projectCover(cover: WorldData['scene']['cover']): [number, number, number, number] {
  const [x, z, step, w, h] = cover;
  return [x - step / 2, z - step / 2, 1 / (w * step), 1 / (h * step)];
}

/** Owned by one release and one context. A cancelled preparation may never dispose the front frame. */
export type TextureBank = Map<MapName, { texture: WebGLTexture; users: number }>;
export interface WalkRenderer extends Renderer {
  waitForFrame(signal: AbortSignal): Promise<void>;
  install(assets: UltraAssets, signal?: AbortSignal): Promise<void>;
  detailed(): boolean;
  discardDetail(): void;
  setQuality(enabled: boolean): void;
}
export function webgl(
  device: WalkDevice,
  world: EpochData,
  bank: TextureBank = new Map(),
  initial?: UltraAssets,
  firstFrame?: FirstFrame
): WalkRenderer {
  const { gl, canvas, slow: softwareSampling, multi, aniso } = device;
  // Capture the small survey separately. Referring to world inside the
  // texture setup callback pins the complete YW01 buffer after upload.
  const { mesh, images, scene } = world;
  const square = world.square ?? (scene.paving && unadorned((x, y) => groundLevel(scene.heights, x, -y)));
  const dated = !!scene.probe;
  const baked = dated && !scene.street && featured(scene.year);
  const market = scene.street === 'kazanskaya';
  const coarse = matchMedia('(pointer:coarse)').matches;
  const release: Array<() => void> = [];
  const gate = frameGate(gl);
  release.push(gate.clear);
  function dispose() {
    for (const action of release.splice(0).reverse()) action();
  }
  function allocate<T>(object: T | null, free: (value: T) => void, owner = release): T {
    if (!object) throw new Error('Не хватило графической памяти для квартала.');
    owner.push(() => free(object));
    return object;
  }
  function upload(target: number, bytes: ArrayBufferView<ArrayBufferLike>) {
    const buffer = allocate(gl.createBuffer(), (b) => gl.deleteBuffer(b));
    gl.bindBuffer(target, buffer);
    gl.bufferData(target, bytes, gl.STATIC_DRAW);
    return buffer;
  }
  try {
    const vao = allocate(gl.createVertexArray(), (v) => gl.deleteVertexArray(v));
    gl.bindVertexArray(vao);
    upload(gl.ELEMENT_ARRAY_BUFFER, mesh.indices);
    function attribute(
      index: number,
      bytes: ArrayBufferView<ArrayBufferLike>,
      size: number,
      type: number,
      normalized: boolean
    ) {
      upload(gl.ARRAY_BUFFER, bytes);
      gl.enableVertexAttribArray(index);
      gl.vertexAttribPointer(index, size, type, normalized, 0, 0);
    }
    attribute(0, mesh.xyz, 3, gl.FLOAT, false);
    attribute(1, mesh.normals, 4, gl.BYTE, false);
    attribute(2, mesh.paint, 4, gl.UNSIGNED_BYTE, true);
    attribute(3, mesh.uv, 2, gl.UNSIGNED_SHORT, true);
    const instances = upload(gl.ARRAY_BUFFER, mesh.instances);
    const columns = dated && !baked ? 4 : 2;
    const stride = columns * 16;
    let offset = -1;
    function moveBase(draw: Draw) {
      if (draw.offset !== offset) {
        offset = draw.offset;
        for (let i = 0; i < columns; i++)
          gl.vertexAttribPointer(i + 4, 4, gl.FLOAT, false, stride, offset * stride + i * 16);
      }
    }
    function submit(draw: Draw) {
      moveBase(draw);
      gl.drawElementsInstanced(gl.TRIANGLES, draw.length, gl.UNSIGNED_INT, 4 * draw.start, draw.count);
    }
    for (let i = 4; i < 4 + columns; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribDivisor(i, 1);
    }
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    // Group consecutive ranges only when they use the same instance base and
    // winding state. Visibility, near-to-far order and index ranges stay unchanged.
    const counts = new Int32Array(scene.draws.length);
    const starts = new Int32Array(scene.draws.length);
    const repetitions = new Int32Array(scene.draws.length);
    function batch(list: Draw[], i: number) {
      const first = list[i];
      let end = i + 1;
      if (multi) {
        while (end < list.length && list[end].offset === first.offset && list[end].cull === first.cull) end++;
        if (end > i + 1) {
          moveBase(first);
          for (let j = i; j < end; j++) {
            const item = list[j];
            counts[j - i] = item.length;
            starts[j - i] = 4 * item.start;
            repetitions[j - i] = item.count;
          }
          multi.multiDrawElementsInstancedWEBGL(
            gl.TRIANGLES,
            counts,
            0,
            gl.UNSIGNED_INT,
            starts,
            0,
            repetitions,
            0,
            end - i
          );
          return end;
        }
      }
      submit(first);
      return end;
    }
    const bindings = maps.map((key) => {
      const shared = !isDatedMap(key);
      const old = shared ? bank.get(key) : undefined;
      const loaded = old ? undefined : firstFrame?.takeMap(key);
      const tex = old?.texture ?? loaded ?? gl.createTexture();
      if (!tex) throw new Error('Не хватило памяти для материалов квартала.');
      const resource = old ?? { texture: tex, users: 0 };
      if (shared && !old) bank.set(key, resource);
      resource.users++;
      release.push(() => {
        if (--resource.users === 0) {
          if (shared) bank.delete(key);
          gl.deleteTexture(tex);
        }
      });
      if (old || loaded || (dated && (key === 'reflection' || key === 'walls'))) return tex;
      if (market && key === 'grove') {
        // No billboard draws use this slot in the isolated street session.
        // Upload raw RGBA to keep the slope channels independent of alpha.
        const side = coarse ? 128 : 256;
        gl.activeTexture(gl.TEXTURE0 + maps.indexOf(key));
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, side, side, 0, gl.RGBA, gl.UNSIGNED_BYTE, cobbles(side));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        if (aniso) gl.texParameterf(gl.TEXTURE_2D, aniso.name, aniso.value);
        gl.generateMipmap(gl.TEXTURE_2D);
        return tex;
      }
      const bitmap = images[key];
      if (!bitmap) throw new Error('Пропущен материал квартала.');

      uploadMap(device, key, tex, bitmap, !!square);
      return tex;
    });
    const mirror = allocate(gl.createFramebuffer(), (f) => gl.deleteFramebuffer(f));
    const surface = allocate(gl.createTexture(), (t) => gl.deleteTexture(t));
    const depth = allocate(gl.createRenderbuffer(), (b) => gl.deleteRenderbuffer(b));
    gl.bindFramebuffer(gl.FRAMEBUFFER, mirror);
    gl.activeTexture(gl.TEXTURE0 + maps.length);
    gl.bindTexture(gl.TEXTURE_2D, surface);
    gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, mirrorSize.width, mirrorSize.height);
    for (const direction of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(gl.TEXTURE_2D, direction, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER])
      gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, surface, 0);
    gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, mirrorSize.width, mirrorSize.height);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw new Error('Не удалось подготовить отражения на воде.');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    // The survey is part of the confirmed epoch. Both quality settings
    // retain it, including rollback after a failed Ultra installation.
    const field =
      square && allocate(surfaceTexture(gl, square.field, scene.paving), (t) => gl.deleteTexture(t));
    const dressing =
      square &&
      allocate(new GroundModels(gl, square.terrain, square.field, square.fixtures, coarse), (layer) =>
        layer.dispose()
      );
    function squarePass(program: WebGLProgram) {
      if (!dressing) return;
      const loc = (name: string) => gl.getUniformLocation(program, name);
      gl.useProgram(program);
      gl.uniform3fv(loc('sun'), scene.sun);
      gl.uniform4fv(loc('lightRect'), scene.lightRect);
      gl.uniform1i(loc('landlightTex'), maps.indexOf('landlight'));
      gl.uniform1i(loc('wallsTex'), maps.indexOf('walls'));
      const eye = loc('eye'),
        clip = loc('clip');
      // Frustum rejection runs for every near clump, thousands per frame.
      // The camera test consumes this box synchronously.
      const box: Box = [0, 0, 0, 0, 0, 0];
      return (view: View) => {
        gl.useProgram(program);
        gl.disable(gl.CULL_FACE);
        gl.uniform3fv(eye, view.eye);
        gl.uniformMatrix4fv(clip, false, view.clip);
        return dressing.draw({
          eye: [view.eye[0], -view.eye[2], view.eye[1]],
          pixelsPerMetreAtOne: gl.drawingBufferHeight / (2 * half),
          visible(x, y, h, r) {
            box[0] = x - r;
            box[1] = h - r;
            box[2] = -y - r;
            box[3] = x + r;
            box[4] = h + r;
            box[5] = -y + r;
            return visible(box, view);
          },
        });
      };
    }
    function preparePrograms(detail: boolean, park: boolean, pending?: Array<() => void>) {
      const destroy = (p: WebGLProgram) => gl.deleteProgram(p);
      const prepare = (pass: string, source: ShaderSource) => {
        if (!pending)
          return () =>
            allocate(
              (!detail && firstFrame?.takeProgram(pass, source)) || pipeline(gl, pass, source),
              destroy
            );
        const program = allocate(gl.createProgram(), destroy, pending);
        return submitPipeline(gl, program, pass, source);
      };
      const stages = (['mirror', ...passes] as const).map((pass) => ({
        pass,
        ready: prepare(
          pass,
          shader(
            pass,
            softwareSampling,
            dated,
            coarse,
            detail,
            park,
            !!field,
            baked,
            market && paved(scene.year)
          )
        ),
      }));
      const ground = dressing && prepare('square', squareShader(detail, dated));
      return () => {
        const steps = stages.map(({ pass, ready }) => {
          const program = ready();
          const locate = (key: string) => gl.getUniformLocation(program, key);
          gl.useProgram(program);
          maps.forEach((key, i) => {
            gl.uniform1i(locate(`${key}Tex`), i);
          });
          gl.uniform1i(locate('mirrorTex'), maps.length);
          if (field) gl.uniform1i(locate('squareMap'), maps.length);
          if (detail) bindDetails(gl, program);
          gl.uniform3fv(locate('sun'), scene.sun);
          gl.uniform4fv(locate('lightRect'), scene.lightRect);
          gl.uniform4fv(locate('covering'), projectCover(scene.cover));
          return {
            pass,
            program,
            hasMirror: locate('hasMirror'),
            clip: locate('clip'),
            eye: locate('eye'),
            forward: locate('forwardAxis'),
            up: locate('upAxis'),
            right: locate('rightAxis'),
            time: locate('time'),
            soot: locate('soot'),
            regions: locate('visitorTile[0]'),
            silhouettes: locate('silhouettes'),
          };
        });
        return { steps, drawSquare: ground && squarePass(ground()) };
      };
    }
    const { steps: base, drawSquare } = preparePrograms(false, false)();
    // Link the base programs before queuing the one-time shadow draw.
    // A synchronous link check would otherwise have to wait for its mipmaps.
    if (dressing) fixtureShadows(gl, scene, bindings[maps.indexOf('landlight')], images.landlight, dressing);
    const baseResources = release.length;
    type BindDetail = ReturnType<typeof prepareDetail>;
    let enhanced: ReturnType<BindDetail> | undefined;
    let enabled = false;
    function prepareDetail(assets: UltraAssets, pending?: Array<() => void>) {
      const textures = assets.maps.map((bitmap, i) => {
        const sky = i === assets.maps.length - 1;
        const unit = sky ? maps.indexOf('clouds') : firstDetailUnit + i;
        const tex = allocate(gl.createTexture(), (value) => gl.deleteTexture(value), pending);
        gl.activeTexture(gl.TEXTURE0 + unit);
        const t = gl.TEXTURE_2D;
        gl.bindTexture(t, tex);
        gl.texImage2D(t, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
        gl.texParameteri(t, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(t, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(t, gl.TEXTURE_WRAP_S, sky ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        gl.texParameteri(t, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(t);
        if (aniso && i < 2) gl.texParameterf(t, aniso.name, aniso.value);
        return { unit, texture: tex };
      });
      const garden = assets.garden;
      const bind = preparePrograms(true, !!garden, pending);
      return () => {
        const drawGarden = garden && gardenRenderer(gl, scene, garden, allocate, coarse);
        const skip = garden?.skip;
        const draws = skip
          ? scene.draws.filter((d) => !skip.has(d.offset) || (d.pass !== 'masonry' && d.pass !== 'grove'))
          : scene.draws;
        return {
          textures,
          draws,
          drawGarden,
          post: finishPass(gl, allocate, coarse),
          ...bind(),
        };
      };
    }
    function discardDetail() {
      enabled = false;
      enhanced = undefined;
      // A failed resize can leave the post-process target bound and OUT_OF_MEMORY
      // pending. Release optional resources before repainting the regular scene.
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      for (const free of release.splice(baseResources).reverse()) free();
      gl.getError();
    }
    function activate(complete: BindDetail) {
      const layer = complete();
      finish();
      enhanced = layer;
      enabled = true;
    }
    async function install(assets: UltraAssets, signal?: AbortSignal) {
      if (enhanced) return;
      // The visitor may keep walking or switch dates during this upload.
      // Neither the marker nor the cleanup list belongs to the live frame.
      const pending: Array<() => void> = [];
      try {
        const complete = prepareDetail(assets, signal ? pending : undefined);
        if (signal) {
          const transfer = frameGate(gl);
          try {
            transfer.mark();
            await transfer.waitForFrame(signal);
            signal.throwIfAborted();
          } finally {
            transfer.clear();
          }
          // Transfer ownership only after the staging marker succeeds.
          release.push(...pending);
          pending.length = 0;
        }
        activate(complete);
      } catch (error) {
        if (!signal?.aborted) discardDetail();
        throw error;
      } finally {
        for (const free of pending.reverse()) free();
      }
    }
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.frontFace(gl.CCW);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    if (dated) {
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      daylight(gl, scene, bindings, projectCover(scene.cover), coarse, submit);
    }
    function finish() {
      gl.finish();
      const error = gl.getError();
      if (error !== gl.NO_ERROR) throw new Error(`Сбой графики WebGL 2. Код ${error}.`);
    }
    const panels = scene.barriers.flatMap((shape) => ('points' in shape && shape.opaque ? shape.opaque : []));
    const walls = square ? squareWalls(scene, mesh) : [];
    function render(pose: Pose, time: number, moving = false) {
      const view = camera(pose, canvas.width / canvas.height);
      const layer = enabled ? enhanced : undefined;
      const steps = layer?.steps ?? base;
      const target = layer?.post.prepare() ?? null;
      const batches = frame(layer?.draws ?? scene.draws, view, facingWalls(view.eye, panels, walls), moving);
      const reflect = batches.mirror.length > 0;
      // Preparation and rollback can change context-wide state while the original scene survives.
      gl.disable(gl.CULL_FACE);
      let culling = false;
      for (const [unit, texture] of bindings.entries()) {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(dated && maps[unit] === 'reflection' ? gl.TEXTURE_CUBE_MAP : gl.TEXTURE_2D, texture);
      }
      gl.activeTexture(gl.TEXTURE0 + maps.length);
      gl.bindTexture(gl.TEXTURE_2D, surface);
      layer?.textures.forEach(({ texture, unit }) => {
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, texture);
      });
      let calls = layer?.drawGarden?.shadows(view, time) ?? 0;
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, instances);
      offset = -1;
      for (const p of steps) {
        // The reflection pass writes an offscreen image. Only the river
        // samples it, so the land and its depth buffer always mask the result.
        if (p.pass === 'mirror' && reflect) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, mirror);
          gl.viewport(0, 0, mirrorSize.width, mirrorSize.height);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        }
        if (p.pass === passes[0]) {
          gl.bindFramebuffer(gl.FRAMEBUFFER, target);
          gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
          gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        }
        const list = batches[p.pass];
        if (!list.length) continue;
        // Land and meadow never sample the mirror. Restore that unit for
        // the water pass without claiming a seventeenth texture on mobile.
        if (field && (p.pass === 'land' || p.pass === 'meadow' || p.pass === 'water')) {
          gl.activeTexture(gl.TEXTURE0 + maps.length);
          gl.bindTexture(gl.TEXTURE_2D, p.pass === 'water' ? surface : field);
        }
        gl.useProgram(p.program);
        if (p.pass === 'land') layer?.drawGarden?.land(p.regions, p.silhouettes);
        if (p.hasMirror) gl.uniform1i(p.hasMirror, Number(reflect));
        gl.uniform3fv(p.eye, view.eye);
        gl.uniformMatrix4fv(p.clip, false, view.clip);
        gl.uniform3fv(p.forward, view.forward);
        gl.uniform3fv(p.up, view.up);
        gl.uniform3fv(p.right, view.right);
        gl.uniform1f(p.time, time);
        let previousSoot = -1;
        for (let i = 0; i < list.length;) {
          const draw = list[i];
          if (p.soot && previousSoot !== (draw.soot ?? 0)) {
            previousSoot = draw.soot ?? 0;
            gl.uniform1f(p.soot, previousSoot);
          }
          const exterior = draw.cull === 'back';
          if (culling !== exterior) {
            if (exterior) gl.enable(gl.CULL_FACE);
            else gl.disable(gl.CULL_FACE);
            culling = exterior;
          }
          i = batch(list, i);
          calls++;
        }
      }
      if (layer?.drawGarden) calls += layer.drawGarden.render(view, time);
      calls += (layer?.drawSquare ?? drawSquare)?.(view) ?? 0;
      if (layer) {
        layer.post.draw(view, scene.sun);
        calls++;
      }
      gate.mark();
      return calls;
    }
    if (initial) activate(prepareDetail(initial));
    return {
      render,
      dispose,
      finish,
      available: gate.available,
      waitForFrame: gate.waitForFrame,
      install,
      detailed: () => !!enhanced,
      discardDetail,
      setQuality(value) {
        enabled = value && !!enhanced;
      },
    };
  } catch (error) {
    dispose();
    throw error;
  }
}
