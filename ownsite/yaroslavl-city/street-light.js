import { stoneMap } from './street-materials.js';

const limit = 6;
export const nightSky = `
vec3 nightAir(vec3 dir) {
  float h=sqrt(clamp(dir.z,0.,1.));
  return mix(vec3(.176,.215,.277),vec3(.016,.040,.100),h);
}
`;

// The sun, shadow camera, sky and exposure of the daylight path stay as-is.
// Short-range lamps have separate colours and inverse-square falloff with
// a finite emitter. The angular map occludes a source behind its nearest wall.
export const lightGLSL =
  nightSky +
  `
uniform bool nocturne;
uniform highp sampler2DArray blocks;
uniform int litCount;
uniform vec4 pools[${limit}];
uniform vec2 lampGainId[${limit}];

vec3 afterDark(vec3 p,vec3 n,vec3 base,float shadow,int objectId){
  vec3 light=vec3(.165,.206,.296)*(.75+.25*max(0.,n.z))*(.81+.19*shadow);
  vec3 emission=vec3(0.);
  for(int i=0;i<litCount;i++){
    vec3 toLamp=pools[i].xyz-p;
    float d2=dot(toLamp,toLamp);
    bool amber=pools[i].w<0.;
    float radius=amber?10.:16.;
    if(d2>=radius*radius)continue;
    vec3 hue=amber?vec3(1.,.659,.331):vec3(1.,.887,.692);
    if(objectId>0 && int(lampGainId[i].y)==objectId && abs(toLamp.z)<.208)
      emission=hue*lampGainId[i].x;
    float theta=atan(-toLamp.y,-toLamp.x+.000001)*.15915494;
    vec2 uv=vec2(fract(theta)*128.+1.,abs(pools[i].w)+.5)/130.;
    float wall=textureLod(blocks,vec3(uv,0.),0.).r*16.;
    float visible=1.-smoothstep(wall+.12,wall+.93,length(toLamp.xy));
    float fade=1.-smoothstep(.32*radius*radius,radius*radius,d2);
    float incidence=max(0.,dot(n,toLamp)*inversesqrt(max(.01,d2)));
    float hood=mix(.23,1.,smoothstep(-.56,1.6,toLamp.z));
    float foot=smoothstep(.13,.52,length(toLamp.xy));
    float gain=(amber?13.6:32.)/(d2+6.)*hood*mix(.46,1.,foot);
    light+=hue*(lampGainId[i].x*visible*fade*gain*(.13+.87*incidence));
  }
  vec3 rgb=base*light+emission;
  vec3 ray=p-eye;
  float fog=1.-exp(-length(ray)*.00042);
  return mix(rgb,nightAir(normalize(ray)),fog);
}
`;

// A restrained four-pane lantern and a taller diffusing bowl. Dimensions
// in metres are interpretative. Existing boulevard posts keep their models.
function fixture(electric) {
  const data = [];
  let z = 0;
  const point = (a, r, h) => [Math.cos(a) * r, Math.sin(a) * r, h];
  function tri(a, b, c, finish) {
    const dx = b[0] - a[0],
      dy = b[1] - a[1],
      dz = b[2] - a[2];
    const ex = c[0] - a[0],
      ey = c[1] - a[1],
      ez = c[2] - a[2];
    const nx = dy * ez - dz * ey,
      ny = dz * ex - dx * ez,
      nz = dx * ey - dy * ex;
    const n = Math.max(1e-8, Math.hypot(nx, ny, nz));
    for (const v of [a, b, c]) data.push(...v, nx / n, ny / n, nz / n, finish);
  }
  function ring(r, R, h, finish = 0, sides = 10) {
    for (let i = 0; i < sides; i++) {
      const a = (Math.PI * 2 * i) / sides + 0.33,
        b = (Math.PI * 2 * (i + 1)) / sides + 0.33;
      const p = point(a, r, z),
        q = point(b, r, z),
        t = point(b, R, h),
        u = point(a, R, h);
      tri(p, q, t, finish);
      tri(p, t, u, finish);
    }
    z = h;
  }
  z = -0.24;
  const height = electric ? 5.15 : 3.45;
  ring(0.178, 0.178, 0.12, 1);
  ring(0.178, 0.122, 0.175);
  ring(0.122, 0.103, 0.55);
  ring(0.103, 0.117, 0.59, 1);
  ring(0.117, 0.075, 0.66);
  ring(0.075, 0.049, height - 0.57);
  ring(0.052, 0.081, height - 0.52, 1);
  ring(0.081, 0.071, height - 0.45);
  ring(0.071, 0.149, height - 0.27);
  if (electric) {
    ring(0.148, 0.173, height - 0.195, 1);
    ring(0.173, 0.238, height - 0.073, 2);
    ring(0.238, 0.21, height + 0.13, 2);
    ring(0.21, 0.139, height + 0.216, 2);
    ring(0.139, 0.337, height + 0.24);
    ring(0.337, 0.099, height + 0.37);
  } else {
    ring(0.14, 0.221, height - 0.228, 1, 4);
    ring(0.221, 0.214, height - 0.2, 0, 4);
    const bottom = z;
    ring(0.207, 0.297, height + 0.218, 2, 4);
    for (let i = 0; i < 4; i++) {
      const a = Math.PI * 0.5 * i + 0.33;
      const p = point(a - 0.075, 0.224, bottom),
        q = point(a + 0.075, 0.224, bottom);
      const r = point(a + 0.058, 0.312, z),
        s = point(a - 0.058, 0.312, z);
      tri(p, q, r, 0);
      tri(p, r, s, 0);
    }
    ring(0.31, 0.323, height + 0.25, 1, 4);
    ring(0.323, 0.35, height + 0.272, 0, 4);
    ring(0.35, 0.073, height + 0.438, 0, 4);
  }
  ring(0.082, 0.068, z + 0.068, 1);
  ring(0.068, 0, z + 0.103);
  return new Float32Array(data);
}

const holder = `
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in float finish;
layout(location=3) in vec4 base;
`;
const postVertex =
  holder +
  `
out vec3 p;
flat out float part;
flat out float c;
void main(){
  p=base.xyz+point;
  gl_Position=project(p);
  c=dot(sun,normal);
  part=finish;
}
`;
const postFragment = `
in vec3 p;
flat in float c, part;
uniform bool nocturne, electric;
out vec4 color;
void main(){
  vec3 metal=part<.5 ? vec3(.132,.157,.154):vec3(.243,.219,.168);
  vec3 albedo=part>1.5 ? vec3(.646,.661,.591) : metal;
  vec3 rgb=albedo*(vec3(.56,.63,.72)+max(0.,c)*illumination(p,c)*vec3(.94,.79,.58));
  if(nocturne){
    rgb=part>1.5 ? (electric?vec3(1.,.955,.78):vec3(1.,.819,.451)):metal*vec3(.335,.353,.41);
  }
  color=vec4(rgb,1.);
}
`;
const glowVertex = `
layout(location=3) in vec4 source;
out vec2 uv;
flat out float amber;
void main(){
  int i=gl_VertexID;
  uv=vec2(i==1 || i==2 || i==4 ? 1.:-1., i==2 || i==4 || i==5 ? 1.:-1.);
  amber=source.w;
  vec3 q=source.xyz;
  gl_Position=project(q+(rightAxis*uv.x+upAxis*uv.y)*mix(1.04,.71,amber));
}
`;
const glowFragment = `
in vec2 uv;
flat in float amber;
out vec4 color;
void main(){
  float d=dot(uv,uv);
  float veil=exp(-5.5*d)*.125+exp(-19.*d)*.21;
  color=vec4(mix(vec3(1.,.90,.66),vec3(1.,.566,.215),amber)*veil,0.);
}
`;

export function streetPrograms(
  gl,
  Pipeline,
  compact,
  { header, lens, skyVertex, shadowLight, depthFragment }
) {
  const depth = new Pipeline(
    gl,
    header + lens + holder + `void main(){gl_Position=vec4(shadowClip(base.xyz+point),1.);}`,
    depthFragment
  );
  const posts = new Pipeline(gl, header + lens + postVertex, header + lens + shadowLight + postFragment);
  const glow = new Pipeline(gl, header + lens + glowVertex, header + glowFragment);
  const sky = new Pipeline(
    gl,
    skyVertex,
    header +
      nightSky +
      `
    in vec3 ray;
    out vec4 color;
    void main(){color=vec4(nightAir(normalize(ray)),1.);}
  `
  );
  const paving = stoneMap(gl, compact);
  const meshes = new Map();
  function mesh(type) {
    if (!meshes.has(type)) {
      const data = fixture(type === 'arc');
      const buffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
      meshes.set(type, { buffer, vertices: data.length / 7 });
    }
    return meshes.get(type);
  }
  return {
    compact,
    detailProgram(vertex, fragment) {
      return new Pipeline(
        gl,
        header + lens + vertex,
        fragment ? header + lens + shadowLight + lightGLSL + fragment : depthFragment
      );
    },
    mesh,
    paving,
    depth,
    posts,
    glow,
    sky,
    dispose() {
      gl.deleteTexture(paving);
      for (const { buffer } of meshes.values()) gl.deleteBuffer(buffer);
      for (const p of [depth, posts, glow, sky]) gl.deleteProgram(p.program);
    },
  };
}

function batch(gl, mesh, values) {
  const vao = gl.createVertexArray(),
    buffer = gl.createBuffer();
  gl.bindVertexArray(vao);
  if (mesh) {
    gl.bindBuffer(gl.ARRAY_BUFFER, mesh.buffer);
    for (let j = 0; j < 3; j++) {
      gl.enableVertexAttribArray(j);
      gl.vertexAttribPointer(j, j === 2 ? 1 : 3, gl.FLOAT, false, 28, j * 12);
    }
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(3);
  gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 16, 0);
  gl.vertexAttribDivisor(3, 1);
  gl.bindVertexArray(null);
  return {
    draw() {
      gl.bindVertexArray(vao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, mesh?.vertices ?? 6, values.length / 4);
      gl.bindVertexArray(null);
    },
    dispose() {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(buffer);
    },
  };
}

// A layer belongs to exactly one epoch. It never supplies a texture, a
// uniform or an instance to the winter scene or to a picking pass.
export class StreetLayer {
  constructor(gl, programs, epoch, field, square) {
    this.gl = gl;
    this.programs = programs;
    this.square = square;
    const { data, count, side, lights, habitat, visits } = field;
    this.visits = visits;
    this.habitat = habitat;
    this.lights = lights;
    this.barriers = lights.filter((l) => !l.id && l.type !== 'pendant').map(({ x, y }) => [x, y, x, y, 0.15]);
    this.field = gl.createTexture();
    const target = gl.TEXTURE_2D_ARRAY;
    gl.bindTexture(target, this.field);
    gl.texImage3D(target, 0, gl.RGBA8, side, side, count, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(target, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(target, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(target, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(target, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    this.groups = new Map();
    for (const type of ['lantern', 'arc']) {
      const bases = lights
        .filter((l) => l.type === type)
        .flatMap(({ x, y }) => [x, y, epoch.surface.level(x, y), 0]);
      if (bases.length) this.groups.set(type, batch(gl, programs.mesh(type), bases));
    }
    if (lights.length)
      this.halo = batch(
        gl,
        null,
        lights.flatMap(({ x, y, z, type }) => [x, y, z, Number(type === 'lantern')])
      );
  }
  pools = new Float32Array(limit * 4);
  gains = new Float32Array(limit * 2);
  prepare(frame, night) {
    this.night = night;
    this.active = 0;
    if (!night || !this.lights.length) return;
    const [x, y, z] = frame.eye;
    const range = this.programs.compact ? 70 : 120;
    const nearest = this.lights
      .map((l) => ({ ...l, d: Math.hypot(x - l.x, y - l.y, z - l.z) }))
      .filter((l) => l.d < range)
      .sort((a, b) => a.d - b.d)
      .slice(0, this.programs.compact ? 4 : limit);
    for (const l of nearest) {
      const i = this.active++;
      this.pools.set([l.x, l.y, l.z, l.type === 'lantern' ? -l.row : l.row], i * 4);
      this.gains.set([Math.min(1, (range - l.d) / (range * 0.32)), l.id ?? 0], i * 2);
    }
  }
  bind(program, terrain = false) {
    const gl = this.gl;
    gl.uniform1i(program.at('nocturne'), Number(this.night));
    gl.uniform1i(program.at('litCount'), this.active);
    if (this.active) {
      gl.uniform4fv(program.at('pools[0]'), this.pools);
      gl.uniform2fv(program.at('lampGainId[0]'), this.gains);
    }
    gl.activeTexture(gl.TEXTURE8);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.field);
    gl.uniform1i(program.at('blocks'), 8);
    if (terrain) {
      program.sampler('roundStone', 9, this.programs.paving);
      gl.uniform1i(program.at('sobornaya'), Number(!!this.square));
      program.sampler('squareMap', 10, this.square?.texture ?? this.programs.paving);
    }
  }
  draw(frame, layer, shadow = false) {
    this.square?.draw(frame, layer, shadow);
    if (!this.lights.length) return;
    const gl = this.gl;
    const program = shadow ? this.programs.depth : this.programs.posts;
    program.use(frame, layer.centre, layer.span);
    if (!shadow) {
      gl.uniform1i(program.at('nocturne'), Number(this.night));
      program.sampler('shade', 3, layer.shadows.depth);
    }
    for (const [type, b] of this.groups) {
      if (!shadow) gl.uniform1i(program.at('electric'), Number(type === 'arc'));
      b.draw();
    }
  }
  glow(frame, layer) {
    if (!this.night || !this.halo) return;
    const gl = this.gl;
    this.programs.glow.use(frame, layer.centre, layer.span);
    gl.depthMask(false);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    this.halo.draw();
    gl.blendFunc(gl.ONE, gl.ZERO);
    gl.disable(gl.BLEND);
    gl.depthMask(true);
  }
  dispose() {
    this.square?.dispose();
    this.gl.deleteTexture(this.field);
    this.halo?.dispose();
    for (const b of this.groups.values()) b.dispose();
  }
}
