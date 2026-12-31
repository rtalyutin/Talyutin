import { distantRange, distanceSquared } from './camera.ts';
import { type Draw, featured, maps, type Scene, type Vec3 } from './contract.ts';
import { pipeline } from './pipeline.ts';
import { captureShader } from './shaders.ts';
import { placementGLSL, type GroundModels } from './strelka/render.ts';

// Each highlighted year owns its light map. Project the fixture silhouettes
// once into the unused alpha of that map, leaving the baked RGB intact.
// The receiver is locally tangent to each base on the flat upper square.
export function fixtureShadows(
  gl: WebGL2RenderingContext,
  scene: Scene,
  light: WebGLTexture,
  size: { width: number; height: number },
  models: GroundModels
) {
  const caster = pipeline(gl, 'тени на площади', {
    vertex:
      'precision highp float;\n' +
      placementGLSL +
      `
    uniform vec3 sun;
    uniform vec4 lightRect;
    void main(){
      vec3 p=mounted();
      float rise=max(0.,p.z-anchor.z);
      vec2 at=vec2(p.x,-p.y)-sun.xz*rise/max(.1,sun.y);
      gl_Position=vec4((at-lightRect.xy)*2./lightRect.zw-1.,0.,1.);
    }`,
    fragment: `precision highp float;
     out vec4 colour;
     void main(){colour=vec4(0.,0.,0.,.16);}`,
  });
  const target = gl.createFramebuffer();
  try {
    if (!target) throw new Error('Не хватило памяти для освещения.');
    gl.bindFramebuffer(gl.FRAMEBUFFER, target);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, light, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw new Error('Не удалось подготовить тени на площади.');
    gl.viewport(0, 0, size.width, size.height);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.BLEND);
    gl.colorMask(false, false, false, true);
    gl.useProgram(caster);
    gl.uniform3fv(gl.getUniformLocation(caster, 'sun'), scene.sun);
    gl.uniform4fv(gl.getUniformLocation(caster, 'lightRect'), scene.lightRect);
    models.cast(false);
  } finally {
    gl.colorMask(true, true, true, true);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(target);
    gl.useProgram(null);
    gl.deleteProgram(caster);
  }
  gl.activeTexture(gl.TEXTURE0 + maps.indexOf('landlight'));
  gl.bindTexture(gl.TEXTURE_2D, light);
  gl.generateMipmap(gl.TEXTURE_2D);
}

// A box outside the pyramid of a cube face cannot contribute to that face.
function inFace(draw: Draw, point: Vec3, face: number) {
  const axis = face >> 1,
    a = (axis + 1) % 3,
    b = (axis + 2) % 3;
  const box = draw.box;
  const far = face % 2 ? point[axis] - box[axis] : box[axis + 3] - point[axis];
  return (
    far >= Math.max(0.09, box[a] - point[a], point[a] - box[a + 3], box[b] - point[b], point[b] - box[b + 3])
  );
}
export function daylight(
  gl: WebGL2RenderingContext,
  scene: Scene,
  textures: WebGLTexture[],
  covering: number[],
  coarse: boolean,
  submit: (draw: Draw) => void
) {
  const eye = scene.probe;
  if (!eye) return;
  const side = coarse ? 128 : 192,
    size = coarse ? 1536 : 2048;
  const buffer = gl.createFramebuffer();
  const z = gl.createRenderbuffer();
  const programs: WebGLProgram[] = [];
  function prepare(depth: boolean) {
    const program = pipeline(
      gl,
      depth ? 'солнечный свет' : 'отражения',
      captureShader(depth, !scene.andropova && featured(scene.year))
    );
    programs.push(program);
    gl.useProgram(program);
    const at = (name: string) => gl.getUniformLocation(program, name);
    for (const map of ['herbs', 'grove', 'cover'] as const) {
      const unit = maps.indexOf(map);
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, textures[unit]);
      gl.uniform1i(at(`${map}Tex`), unit);
    }
    gl.uniform3fv(at('sun'), scene.sun);
    gl.uniform4fv(at('covering'), covering);
    gl.uniform4fv(at('lightRect'), scene.lightRect);
    return at;
  }
  function verify() {
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE)
      throw new Error('Не удалось построить карту освещения.');
  }
  // A texel in the 1911 sun volume spans at least 0.57 m. Use its
  // sub-texel silhouettes for the one-time shadow and reflection passes.
  const geometry: Draw[] = [];
  for (const full of scene.draws) {
    if (full.pass !== 'masonry' && full.pass !== 'land' && full.pass !== 'grove') continue;
    const d = distantRange(full);
    if (d) geometry.push(d);
  }
  try {
    if (!buffer || !z) throw new Error('Не хватило памяти для освещения.');
    gl.bindFramebuffer(gl.FRAMEBUFFER, buffer);
    prepare(true);
    const target = gl.TEXTURE_2D;
    const depth = textures[maps.indexOf('walls')];
    gl.activeTexture(gl.TEXTURE0 + maps.indexOf('walls'));
    gl.bindTexture(target, depth);
    gl.texStorage2D(target, 1, gl.DEPTH_COMPONENT24, size, size);
    gl.texParameteri(target, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
    gl.texParameteri(target, gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T])
      gl.texParameteri(target, wrap, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MAG_FILTER, gl.TEXTURE_MIN_FILTER])
      gl.texParameteri(target, filter, gl.LINEAR);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, target, depth, 0);
    gl.drawBuffers([gl.NONE]);
    gl.readBuffer(gl.NONE);
    verify();
    gl.viewport(0, 0, size, size);
    gl.clear(gl.DEPTH_BUFFER_BIT);
    // Keep out-of-frame occluders. Only cull boxes fully outside the sun volume in plan.
    for (const d of geometry) {
      const box = d.box;
      if (scene.heights.district || scene.andropova) {
        // The large, shallow sand flats receive shadow but have no
        // overhangs. Rasterising them into their own PCF map causes bands.
        if (d.pass === 'land') continue;
        const [x, z, u, v] = scene.bounds;
        if (box[3] < x - 86 || box[0] > u + 86 || box[5] < z - 86 || box[2] > v + 86) continue;
      } else if (box[3] < 557 || box[0] > 1016 || box[5] < 0 || box[2] > 610) continue;
      submit(d);
    }
    const at = prepare(false);
    gl.uniform3fv(at('eye'), eye);
    const faceHandle = at('face'),
      terrain = at('terrain');
    const cube = gl.TEXTURE_CUBE_MAP;
    const reflection = textures[maps.indexOf('reflection')];
    gl.activeTexture(gl.TEXTURE0 + maps.indexOf('reflection'));
    gl.bindTexture(cube, reflection);
    gl.texStorage2D(cube, 1 + Math.floor(Math.log2(side)), gl.RGBA8, side, side);
    gl.texParameteri(cube, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(cube, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    for (const wrap of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R])
      gl.texParameteri(cube, wrap, gl.CLAMP_TO_EDGE);
    gl.bindRenderbuffer(gl.RENDERBUFFER, z);
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, side, side);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, z);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0]);
    gl.readBuffer(gl.COLOR_ATTACHMENT0);
    gl.viewport(0, 0, side, side);
    const nearby = geometry.filter((d) => !d.omitFromProbe && distanceSquared(d.box, eye) < 240 ** 2);
    for (let face = 0; face < 6; face++) {
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_CUBE_MAP_POSITIVE_X + face,
        reflection,
        0
      );
      verify();
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1i(faceHandle, face);
      for (const draw of nearby) {
        if (!inFace(draw, eye, face)) continue;
        gl.uniform1i(terrain, Number(draw.pass === 'land'));
        submit(draw);
      }
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.generateMipmap(cube);
  } finally {
    gl.useProgram(null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    gl.deleteFramebuffer(buffer);
    gl.deleteRenderbuffer(z);
    for (const program of programs) gl.deleteProgram(program);
  }
}
