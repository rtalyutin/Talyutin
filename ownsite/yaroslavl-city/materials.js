// Original procedural surfaces. One wrapping RGBA8 layer per material:
// albedo multiplier / 2, signed height slopes X and Y, perceptual roughness.
// Sizes are repeat distances in metres, not measurements of individual sites.
export const finishes = [
  ['brick', 2.24, 1.44],
  ['timber', 2.56, 1.76],
  ['plaster', 2.4, 2.4],
  ['stone', 1.8, 1.8],
  ['soil', 2, 2],
  ['paving', 2.4, 2.4],
];

function hash(x, y) {
  let h = Math.imul(x + 141, 374761393) ^ Math.imul(y + 735, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const mix = (a, b, t) => a + (b - a) * t;
const fract = (x) => x - Math.floor(x);
const clamp = (x) => Math.max(0, Math.min(1, x));
function smooth(x) {
  const t = clamp(x);
  return t * t * (3 - 2 * t);
}

// Periodic value noise. Both grid counts must be powers of two.
function noise(u, v, n, m = n) {
  const x = u * n,
    y = v * m,
    i = Math.floor(x),
    j = Math.floor(y);
  const a = i & (n - 1),
    b = j & (m - 1),
    c = (i + 1) & (n - 1),
    d = (j + 1) & (m - 1);
  const tx = smooth(x - i),
    ty = smooth(y - j);
  return mix(mix(hash(a, b), hash(c, b), tx), mix(hash(a, d), hash(c, d), tx), ty) - 0.5;
}

const tau = Math.PI * 2;
function finish(name, u, v) {
  const broad = noise(u, v, 4),
    chips = noise(u, v, 32),
    sand = noise(u, v, 128),
    grit = noise(u, v, 256);
  const pore = Math.max(0, -sand - 0.17) * 3;
  const grain = 0.13 * sand + 0.12 * grit - 0.15 * pore;
  let tone = 1 + grain + 0.1 * chips,
    height = 0.0007 * sand + 0.0006 * grit,
    rough;
  if (name === 'brick' || name === 'paving') {
    const paving = name === 'paving',
      rows = paving ? 18 : 16,
      cols = paving ? 12 : 8;
    const y = v * rows + (paving ? 0.11 : 0.026) * chips;
    const j = Math.floor(y),
      row = (j + rows) % rows;
    const x =
      u * cols + (row % 2) * 0.5 + (paving ? 0.47 : 0.09) * hash(row, 0) + (paving ? 0.12 : 0.025) * chips;
    const unit = hash((Math.floor(x) + cols) % cols, row);
    const dx = Math.abs(fract(x) - 0.5),
      dy = Math.abs(fract(y) - 0.5);
    const edge = Math.min((0.5 - dx) * (paving ? 1.5 : 3.1), 0.5 - dy) - 0.054 * pore;
    const joint = smooth((edge - 0.014) / (paving ? 0.15 : 0.083));
    const crown = (0.5 - dx * dx - dy * dy) * joint;
    height += (paving ? 0.011 : 0.0045) * joint + (paving ? 0.014 : 0.002) * crown + 0.0017 * chips;
    tone *= mix(paving ? 0.61 : 1.26, 0.98 + 0.32 * (unit - 0.5) + 0.1 * broad, joint);
    rough = mix(0.94, paving ? 0.59 : 0.77, joint) + 0.13 * sand;
  } else if (name === 'timber') {
    const row = Math.floor(v * 8);
    const along = fract(v * 8);
    const dx = fract(u + hash(row, 8)) - 0.5,
      dy = along - 0.26 - 0.48 * hash(row, 2);
    const knot = Math.exp(-dx * dx * 790 - dy * dy * 29);
    const sweep = noise(u, v, 4, 16) + knot * dy * 2.7;
    const z = v + 0.012 * sweep;
    const fibres = noise(u, z, 8, 128);
    const rings = Math.sin(tau * (z * 64 + 0.46 * noise(u, z, 4, 32)));
    const split = smooth((noise(u, z, 8, 256) - 0.25) * 6);
    const bevel = smooth(Math.min(along, 1 - along) * 12);
    height +=
      0.004 * bevel + 0.009 * Math.sin(Math.PI * along) + 0.0016 * fibres - 0.001 * split - 0.002 * knot;
    tone =
      (0.97 +
        0.25 * (hash(row, 3) - 0.5) +
        0.24 * fibres +
        0.054 * rings -
        0.26 * split -
        0.19 * knot +
        0.4 * grain) *
      (0.56 + 0.44 * bevel);
    rough = 0.73 + 0.1 * fibres + 0.16 * split;
  } else if (name === 'plaster') {
    const stain = noise(u, v, 8) + 0.53 * chips + 0.2 * sand;
    const flake = smooth((-stain - 0.31) * 7);
    height += 0.0013 * chips + 0.002 * broad - 0.0013 * flake;
    tone = 1 + 0.63 * grain + 0.08 * stain + 0.065 * broad - 0.105 * flake;
    rough = 0.82 + 0.08 * chips + 0.09 * flake;
  } else if (name === 'stone') {
    // No regular joints on carved trim or curved mouldings.
    const vein = noise(u + 0.043 * chips, v + 0.04 * broad, 8, 16);
    const inclusion = smooth((0.048 - Math.abs(vein + 0.12)) * 20);
    height += 0.0023 * chips + 0.002 * vein - 0.0013 * pore;
    tone += 0.21 * vein + 0.12 * broad - 0.08 * inclusion - 0.09 * pore;
    rough = 0.72 + 0.21 * chips + 0.14 * pore;
  } else {
    const lump = noise(u, v, 64);
    const pebble = smooth((lump + 0.27 * sand - 0.17) * 5);
    height += 0.006 * chips + 0.002 * lump + 0.005 * pebble;
    tone += 0.25 * chips + 0.25 * broad + 0.21 * lump + 0.14 * pebble - 0.11 * pore;
    rough = 0.91 - 0.24 * pebble + 0.07 * chips;
  }
  return [tone, height, rough];
}

// Yield between scanline groups so a new date can cancel preparation.
export async function bake(size, signal) {
  let start = performance.now();
  const area = size * size;
  const pixels = new Uint8ClampedArray(area * finishes.length * 4);
  const heights = new Float32Array(area);
  for (const [layer, [name, w, h]] of finishes.entries()) {
    const offset = layer * area;
    for (let i = 0; i < area; i++) {
      if ((i & 2047) === 0) {
        signal?.throwIfAborted();
        if (performance.now() - start > 6) {
          await (globalThis.scheduler?.yield?.() ?? new Promise((resolve) => setTimeout(resolve, 0)));
          start = performance.now();
        }
      }
      const [tone, z, r] = finish(name, ((i % size) + 0.5) / size, (Math.floor(i / size) + 0.5) / size);
      heights[i] = z;
      pixels[4 * (offset + i)] = tone * 127.5;
      pixels[4 * (offset + i) + 3] = r * 255;
    }
    for (let i = 0; i < area; i++) {
      const x = i % size;
      const dx = heights[x + 1 === size ? i + 1 - size : i + 1] - heights[x ? i - 1 : i + size - 1];
      const dy = heights[(i + size) % area] - heights[(i + area - size) % area];
      pixels[4 * (offset + i) + 1] = 128 + (dx * size * 63.5) / w;
      pixels[4 * (offset + i) + 2] = 128 + (dy * size * 63.5) / h;
    }
  }
  return new Uint8Array(pixels.buffer);
}

function uploadMaterials(gl, image, compact, pixels) {
  const size = compact ? 128 : 256;
  const target = gl.TEXTURE_2D_ARRAY;
  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(target, image);
  gl.texImage3D(target, 0, gl.RGBA8, size, size, finishes.length, 0, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
  gl.generateMipmap(target);
  gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  const ext = gl.getExtension('EXT_texture_filter_anisotropic');
  if (ext && !compact)
    gl.texParameterf(
      target,
      ext.TEXTURE_MAX_ANISOTROPY_EXT,
      Math.min(4, gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
    );
}

// Preserve the legacy palette and vertex layout. Only the historical vertex
// shader needs to distinguish stone from unclassified faces, and plaster
// from painted trim and car bodies. Compare the original packed RGB, before tint.
export function classify(palette) {
  function match(label) {
    const values = Object.entries(palette)
      .filter(([, v]) => v === label)
      .map(([k]) => 'rgb==' + Number.parseInt(k.slice(0, 6), 16));
    return values.join('||') || 'false';
  }
  return `
int surfaceIndex(int k, vec3 raw){
 if(k==8)return 0;
 if(k==6)return 1;
 int rgb=int(raw.r)*65536+int(raw.g)*256+int(raw.b);
 if(k==3&&(${match('plaster')}))return 2;
 if(k==0&&(${match('stone')}))return 3;
 return -1;
}`;
}

export const materialGLSL = `
uniform highp sampler2DArray finishes;
uniform float detailRange;
const vec2 periods[6]=vec2[6](${finishes.map(([, w, h]) => 'vec2(' + w + ',' + h + ')').join(',')});

// Height gradients are measured per metre. Project onto the real triangle
// using screen derivatives. No tangent stream or shared light changes.
void relief(int layer,vec2 metres,vec3 p,float amount,inout vec3 base,inout vec3 normal,out float rough){
 vec2 uv=metres/periods[layer];
 vec2 ux=dFdx(metres),uy=dFdy(metres);
 vec3 px=dFdx(p),py=dFdy(p);
 // Shift the grain at each timber joint, without changing its mip level.
 if(layer==1)uv.x+=hash(vec2(floor(uv.y*8.),.92));
 vec4 texel=textureGrad(finishes,vec3(uv,float(layer)),ux/periods[layer],uy/periods[layer]);
 float macro=noiseAt(metres*.57)-.5;
 float mottle=noiseAt(metres*2.15)-.5;
 float tone=texel.r*2.;
 float fade=amount*(1.-smoothstep(.06,.32,max(length(ux),length(uy))));
 vec2 slope=(texel.gb*255.-128.)/127.;
 vec3 tangent=cross(py,normal),bitangent=cross(normal,px);
 vec3 gradient=(dot(slope,ux)*tangent+dot(slope,uy)*bitangent)/max(1.e-10,dot(px,tangent));
 float profile=layer==2?.68:layer==4?.71:layer==3?.78:1.;
 normal=normalize(normal-gradient*(fade*profile));
 rough=mix(.85,texel.a,fade);
 base*=1.+profile*((tone-1.)*fade+amount*(.17*macro+.08*mottle));
 if(layer==2){
   float wash=noiseAt(metres*vec2(9.,.81)+.13*mottle);
   base*=1.-.065*fade*smoothstep(.57,.93,wash);
 }
 if(layer==0){
   // Lime joints lose saturation relative to the fired body.
   base=mix(base,vec3(.69,.61,.49),fade*.74*smoothstep(1.12,1.27,tone));
 }
 if(layer==1)base*=1.+vec3(.11,.055,-.04)*macro*amount;
}

float sheen(vec3 n,vec3 v,float rough){
 float h=max(0.,dot(n,normalize(sun+v)));
 return (.019+.065*(1.-rough))*pow(h,mix(65.,9.,rough));
}
`;

// Link while terrain and cover data are in flight. The caller owns the batch
// until finish() transfers it to the renderer or cancellation disposes it.
export function detailedPipelines(gl, Pipeline, sources, palette, compact) {
  const { objectVertex, objectFragment, landVertex, landFragment } = sources;
  const prefix = (src) => src.replace('#version 300 es\n', '#version 300 es\n#define HISTORICAL_FINISH\n');
  const vertex = prefix(objectVertex).replace('// HISTORICAL_CLASSIFIER', classify(palette));
  const pending = [];
  let objects, land, map;
  function dispose() {
    if (map) gl.deleteTexture(map);
    for (const program of pending) gl.deleteProgram(program.program);
  }
  try {
    objects = new Pipeline(gl, vertex, prefix(objectFragment), pending);
    land = new Pipeline(gl, prefix(landVertex), prefix(landFragment), pending);
    gl.flush();
  } catch (error) {
    dispose();
    throw error;
  }
  function bind(program, moving) {
    gl.uniform1i(program.at('moving'), Number(moving));
    gl.activeTexture(gl.TEXTURE7);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, map);
    gl.uniform1i(program.at('finishes'), 7);
    gl.uniform1f(program.at('detailRange'), compact ? 45 : 100);
  }
  return {
    finish(pixels) {
      for (const program of pending) program.verify();
      map = gl.createTexture();
      if (!map) throw new Error('Material texture unavailable');
      uploadMaterials(gl, map, compact, pixels);
      return { objects, land, bind, dispose };
    },
    dispose,
  };
}
