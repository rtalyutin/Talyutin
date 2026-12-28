import { finishPass } from './finish.ts';
import { bindDetails, firstDetailUnit, gardenRenderer } from './garden.ts';
import type { UltraAssets } from './ultra.ts';
import { walkTextureLimit, LaunchError } from './launch.ts';
import { camera, frame, mirrorSize, type Pose, type Renderer } from './camera.ts';
import {
  type Draw,
  type EpochData,
  isDatedMap,
  type MapName,
  maps,
  passes,
  type WorldData,
} from './contract.ts';
import { daylight } from './daylight.ts';
import { frameGate } from './pacing.ts';
import { pipeline } from './pipeline.ts';
import { shader, textureRules } from './shaders.ts';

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

export function openContext(canvas: HTMLCanvasElement) {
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
  return gl;
}

export function software(gl: WebGL2RenderingContext) {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return Boolean(
    info && /swiftshader|llvmpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL))
  );
}

export function projectCover(cover: WorldData['scene']['cover']): [number, number, number, number] {
  const [x, z, step, w, h] = cover;
  return [x - step / 2, z - step / 2, 1 / (w * step), 1 / (h * step)];
}

/** Owned by one release and one context. A cancelled preparation may never dispose the front frame. */
export type TextureBank = Map<MapName, { texture: WebGLTexture; users: number }>;
export interface WalkRenderer extends Renderer {
  install(assets: UltraAssets): void;
  detailed(): boolean;
  discardDetail(): void;
  setQuality(enabled: boolean): void;
}
export function webgl(
  canvas: HTMLCanvasElement,
  world: EpochData,
  bank: TextureBank = new Map(),
  initial?: UltraAssets
): WalkRenderer {
  const gl = openContext(canvas);
  const { mesh, images, scene } = world;
  const dated = !!scene.probe;
  const coarse = matchMedia('(pointer:coarse)').matches;
  const release: Array<() => void> = [];
  const gate = frameGate(gl);
  release.push(gate.clear);
  function dispose() {
    for (const action of release.splice(0).reverse()) action();
  }
  function allocate<T>(object: T | null, free: (value: T) => void): T {
    if (!object) throw new Error('Не хватило графической памяти для квартала.');
    release.push(() => free(object));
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
    const columns = dated ? 4 : 2;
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
    const softwareSampling = software(gl);
    // Group consecutive ranges only when they use the same instance base and
    // winding state. Visibility, near-to-far order and index ranges stay unchanged.
    const multi = gl.getExtension('WEBGL_multi_draw');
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
    const aniso = softwareSampling ? null : gl.getExtension('EXT_texture_filter_anisotropic');
    const bindings = maps.map((key, unit) => {
      const rule = textureRules[key];
      const shared = !isDatedMap(key);
      const old = shared ? bank.get(key) : undefined;
      const tex = old?.texture ?? gl.createTexture();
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
      if (old || (dated && (key === 'reflection' || key === 'walls'))) return tex;
      const bitmap = images[key];
      if (!bitmap) throw new Error('Пропущен материал квартала.');

      const target = gl.TEXTURE_2D;
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(target, tex);
      // The baked facade map encodes direct and ambient light only. RG8
      // preserves both bytes without allocating unused blue and alpha planes.
      if (key === 'walls') gl.texImage2D(target, 0, gl.RG8, gl.RG, gl.UNSIGNED_BYTE, bitmap);
      else gl.texImage2D(target, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
      gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, rule.mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
      gl.texParameteri(
        target,
        gl.TEXTURE_WRAP_S,
        rule.repeat || key === 'clouds' || key === 'reflection' ? gl.REPEAT : gl.CLAMP_TO_EDGE
      );
      gl.texParameteri(target, gl.TEXTURE_WRAP_T, rule.repeat ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      if (rule.mips) gl.generateMipmap(target);
      if (aniso && (key === 'soil' || key === 'grass'))
        gl.texParameterf(
          target,
          aniso.TEXTURE_MAX_ANISOTROPY_EXT,
          Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
        );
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
    const programs = (detail = false, park = false) =>
      (['mirror', ...passes] as const).map((pass) => {
        const program = allocate(
          pipeline(gl, pass, shader(pass, softwareSampling, dated, coarse, detail, park)),
          (p) => gl.deleteProgram(p)
        );
        const locate = (key: string) => gl.getUniformLocation(program, key);
        gl.useProgram(program);
        maps.forEach((key, i) => {
          gl.uniform1i(locate(`${key}Tex`), i);
        });
        gl.uniform1i(locate('mirrorTex'), maps.length);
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
    const base = programs();
    const baseResources = release.length;
    let enhanced: ReturnType<typeof makeDetail> | undefined;
    let enabled = false;
    function makeDetail(assets: UltraAssets) {
      const textures = assets.maps.map((bitmap, i) => {
        const sky = i === assets.maps.length - 1;
        const unit = sky ? maps.indexOf('clouds') : firstDetailUnit + i;
        const tex = allocate(gl.createTexture(), (value) => gl.deleteTexture(value));
        gl.activeTexture(gl.TEXTURE0 + unit);
        const t = gl.TEXTURE_2D;
        gl.bindTexture(t, tex);
        gl.texImage2D(t, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bitmap);
        gl.texParameteri(t, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(t, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(t, gl.TEXTURE_WRAP_S, sky ? gl.REPEAT : gl.CLAMP_TO_EDGE);
        gl.texParameteri(t, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(t);
        if (aniso && i < 2)
          gl.texParameterf(
            t,
            aniso.TEXTURE_MAX_ANISOTROPY_EXT,
            Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
          );
        return { unit, texture: tex };
      });
      const garden = assets.garden;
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
        steps: programs(true, !!garden),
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
    function install(assets: UltraAssets) {
      if (enhanced) return;
      try {
        const layer = makeDetail(assets);
        finish();
        enhanced = layer;
        enabled = true;
      } catch (error) {
        discardDetail();
        throw error;
      }
    }
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.disable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.frontFace(gl.CCW);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    if (dated) daylight(gl, scene, bindings, projectCover(scene.cover), coarse, submit);
    function finish() {
      gl.finish();
      const error = gl.getError();
      if (error !== gl.NO_ERROR) throw new Error(`Сбой графики WebGL 2. Код ${error}.`);
    }
    const panels = scene.barriers.flatMap((shape) => ('points' in shape && shape.opaque ? shape.opaque : []));
    function render(pose: Pose, time: number) {
      const view = camera(pose, canvas.width / canvas.height);
      const layer = enabled ? enhanced : undefined;
      const steps = layer?.steps ?? base;
      const target = layer?.post.prepare() ?? null;
      const batches = frame(layer?.draws ?? scene.draws, view, panels);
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
      if (layer) {
        layer.post.draw(view, scene.sun);
        calls++;
      }
      gate.mark();
      return calls;
    }
    if (initial) install(initial);
    return {
      render,
      dispose,
      finish,
      available: gate.available,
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
