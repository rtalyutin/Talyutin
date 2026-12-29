import type { WalkDevice } from './webgl.ts';
import { type MapName, passes, maps } from './contract.ts';
import { shader, squareShader, textureRules } from './shaders.ts';
import { type ShaderSource, submitPipeline } from './pipeline.ts';
import { asFailure } from './launch.ts';

export function uploadMap(
  device: WalkDevice,
  key: MapName,
  tex: WebGLTexture,
  bitmap: ImageBitmap,
  field: boolean
) {
  const { gl, aniso } = device;
  const rule = textureRules[key];
  const unit = maps.indexOf(key);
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
  if (rule.mips && !(field && key === 'landlight')) gl.generateMipmap(target);
  if (aniso && (key === 'soil' || key === 'grass')) gl.texParameterf(target, aniso.name, aniso.value);
}

// Only the first 1911 view can stage uploads. A live scene never borrows
// GL state from a pending date. Check each program at the normal point
// of use, after the driver has also had time to decode the first maps.
export function firstFrame(device: WalkDevice) {
  const { gl, slow } = device;
  const textures = new Map<MapName, WebGLTexture>();
  const programs = new Map<
    string,
    { source: ShaderSource; program: WebGLProgram; ready: () => WebGLProgram }
  >();
  function submit(pass: string, source: ShaderSource) {
    const program = gl.createProgram();
    if (!program) throw new Error('Не удалось создать графическую программу.');
    try {
      programs.set(pass, { source, program, ready: submitPipeline(gl, program, pass, source) });
    } catch (e) {
      gl.deleteProgram(program);
      throw e;
    }
  }
  function dispose() {
    for (const tex of textures.values()) gl.deleteTexture(tex);
    for (const { program } of programs.values()) gl.deleteProgram(program);
    textures.clear();
    programs.clear();
  }
  try {
    const coarse = matchMedia('(pointer:coarse)').matches;
    for (const pass of ['mirror', ...passes] as const)
      submit(pass, shader(pass, slow, true, coarse, false, false, true, true));
    submit('square', squareShader(false, true));
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.flush();
  } catch (e) {
    dispose();
    throw asFailure(e, 'RENDER', 'gpu');
  }
  return {
    upload(key: MapName, bitmap: ImageBitmap) {
      try {
        const tex = gl.createTexture();
        if (!tex) throw new Error('Не хватило памяти для материалов квартала.');
        textures.set(key, tex);
        uploadMap(device, key, tex, bitmap, true);
        gl.flush();
      } catch (e) {
        throw asFailure(e, 'RENDER', 'gpu');
      }
    },
    takeMap(key: MapName) {
      const texture = textures.get(key);
      textures.delete(key);
      return texture;
    },
    takeProgram(pass: string, code: ShaderSource) {
      const item = programs.get(pass);
      if (!item || item.source.vertex !== code.vertex || item.source.fragment !== code.fragment) return;
      const program = item.ready();
      programs.delete(pass);
      return program;
    },
    dispose,
  };
}
export type FirstFrame = ReturnType<typeof firstFrame>;
