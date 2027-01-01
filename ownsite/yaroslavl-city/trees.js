import { streetPlan } from './streets.js';
import { lightGLSL } from './street-light.js';
import { forms, species, skeleton, treeMesh, sample, variations } from './tree-model.js';
import { treeAtlas } from './tree-texture.js';

const cell = 64;
const coord = (x) => Math.floor(x / cell);
const keyOf = (x, y) => coord(x) + coord(y) * 1024;
const kinds = Object.keys(forms);
const stride = 13;
const groupCount = kinds.length * variations;

// Paths take priority over the city's typological scatter. Use their dated
// centre lines before streetField reserves the footprints of the trees.
function pathIndex(plan, year, gardens) {
  const sections = new Map();
  const paths = streetPlan(year, gardens, plan).routes;
  for (const key of gardens)
    for (const [, width, points] of plan.gardens[key].ways) paths.push({ width, points });
  for (const { width, points } of paths) {
    const radius = width * 0.5 + 0.21;
    for (let k = 1; k < points.length; k++) {
      const [a, b] = points[k - 1],
        [u, v] = points[k];
      const dx = u - a,
        dy = v - b;
      const segment = { a, b, dx, dy, sq: Math.max(0.01, dx * dx + dy * dy), margin: radius * radius };
      for (let i = coord(Math.min(a, u) - radius); i <= coord(Math.max(a, u) + radius); i++)
        for (let j = coord(Math.min(b, v) - radius); j <= coord(Math.max(b, v) + radius); j++) {
          const tag = i + 1024 * j;
          if (!sections.has(tag)) sections.set(tag, []);
          sections.get(tag).push(segment);
        }
    }
  }
  return (x, y) => {
    const local = sections.get(keyOf(x, y));
    if (!local) return false;
    for (const { a, b, dx, dy, sq, margin } of local) {
      const t = Math.max(0, Math.min(1, ((x - a) * dx + (y - b) * dy) / sq));
      if ((x - a - t * dx) ** 2 + (y - b - t * dy) ** 2 < margin) return true;
    }
    return false;
  };
}

// Prepare once per active historical epoch. Leave the source poses intact:
// terrain, historic lighting and the grass mask share them with the renderer.
export function treeStand(world, year, gardens, p, surface, place, sites) {
  if (year >= 2026) return;
  const onPath = pathIndex(world.plan, year, gardens);
  const grid = new Map(),
    omitted = new Set();
  for (const { key, rows, form } of world.groups) {
    const spec = species.get(key);
    if (!spec) continue;
    const [name, width, red, green, blue] = spec;
    const [height, spread] = forms[name];
    const kind = kinds.indexOf(name);
    for (const id of rows) {
      const i = 16 * id;
      if (year < p[i + 11] || year >= p[i + 15]) continue;
      const x = p[i],
        y = p[i + 1],
        z = p[i + 2];
      const scatter = !place(id)[6].startsWith('green-');
      if (surface.level(x, y) <= 0.18 || (scatter && (onPath(x, y) || !sites.free(x, y, 0)))) {
        omitted.add(id);
        continue;
      }
      const seed = world.seedOf?.(id) ?? id,
        hash = sample(seed),
        tone = sample(seed + 8712) - 0.5;
      const radius = width * p[i + 4],
        h = form.top * p[i + 6];
      const yaw = p[i + 3] + (hash - 0.5) * 0.93;
      const batch = kind * variations + Math.floor(hash * variations);
      const sw = radius / spread,
        sh = h / height;
      const data = [
        x,
        y,
        z,
        id,
        Math.cos(yaw),
        Math.sin(yaw),
        sw,
        sh,
        red * Math.sqrt(p[i + 8]) * (1 + 0.31 * tone),
        green * Math.sqrt(p[i + 9]) * (1 + 0.17 * tone),
        blue * Math.sqrt(p[i + 10]) * (1 - 0.24 * tone),
        tone,
      ];
      insert(x, y, z, h, radius, batch, data, seed);
    }
  }
  // Newly planted limes and hedges use the existing instanced tree LODs.
  // Anonymous planting has no catalogue entry or selection highlight.
  for (const [i, plant] of (world.plan.cape?.plants ?? world.plan.peace ?? []).entries()) {
    const {
      root: [x, y],
      kind,
      radius,
      height,
      yaw,
    } = plant;
    const [name, , r, g, b] = species.get(kind);
    const [rise, spread] = forms[name];
    const z = surface.level(x, y);
    const batch = kinds.indexOf(name) * variations + (i % variations);
    const tone = sample(811 + i) - 0.5;
    insert(
      x,
      y,
      z,
      height,
      radius,
      batch,
      [
        x,
        y,
        z,
        0,
        Math.cos(yaw),
        Math.sin(yaw),
        radius / spread,
        height / rise,
        r * (1 + 0.24 * tone),
        g * (1 + 0.17 * tone),
        b,
        tone,
      ],
      i
    );
  }
  return { blocks: Array.from(grid.values()), omitted };

  function insert(x, y, z, h, radius, batch, data, seed) {
    const tag = keyOf(x, y);
    let block = grid.get(tag);
    if (!block) {
      block = { x: (coord(x) + 0.5) * cell, y: (coord(y) + 0.5) * cell, low: z, high: z, rows: [] };
      grid.set(tag, block);
    }
    block.low = Math.min(block.low, z - 1);
    block.high = Math.max(block.high, z + 1.16 * h);
    block.rows.push({
      x,
      y,
      z: z + h * 0.52,
      radius: Math.hypot(h * 0.62, radius * 1.38),
      scale: (0.88 + 0.24 * sample(seed + 201)) * Math.min(1.21, 0.56 + h * 0.036),
      batch,
      data,
    });
  }
}

const transitions = [22, 50, 87, 195];
// A narrow overlap costs one extra instance only along the boundaries.
// Jitter the radii per public id, not per frame or movement mode.
export function treeLevel(distance, scale, compact) {
  const d = distance / (scale * (compact ? 0.74 : 1));
  for (let i = 0; i < transitions.length; i++) {
    const ratio = d / transitions[i];
    if (ratio <= 0.946) return i;
    if (ratio < 1.054) return i + (ratio - 0.946) / 0.108;
  }
  return transitions.length;
}

function visible(stand, frame, depth, compact, shadow, moving) {
  const bins = [];
  let count = 0;
  function push(level, t, amount) {
    const index = level * groupCount + (level === 4 ? t.batch - (t.batch % variations) : t.batch);
    (bins[index] ??= []).push(t.data, amount);
    count++;
  }
  const [ex, ey, ez] = frame.eye;
  const onFoot = moving && ez < 110;
  for (const block of stand.blocks) {
    const { x, y, low, high, rows } = block;
    if (shadow) {
      const margin = 1.42 * shadow.span + 165;
      if (Math.abs(x - shadow.centre[0]) > margin || Math.abs(y - shadow.centre[1]) > margin) continue;
    } else if (!Number.isFinite(depth(frame, x, y, (low + high) * 0.5, Math.hypot(65, (high - low) * 0.5))))
      continue;
    for (const t of rows) {
      if (!shadow && !Number.isFinite(depth(frame, t.x, t.y, t.z, t.radius))) continue;
      const d = Math.sqrt((ex - t.x) ** 2 + (ey - t.y) ** 2 + (ez - t.z) ** 2);
      if (!shadow && onFoot && d > 780) continue;
      const lod = treeLevel(d, t.scale, compact);
      if (shadow) push(Math.max(shadow.span > 490 ? 4 : 2, Math.round(lod)), t, 1);
      else {
        const level = Math.floor(lod),
          amount = 1 - (lod - level);
        push(level, t, amount);
        if (amount < 1) push(level + 1, t, -amount);
      }
    }
  }
  const packed = new Float32Array(count * stride),
    ranges = [];
  let first = 0;
  for (let i = 0; i < bins.length; i++) {
    if (!bins[i]) continue;
    const bin = bins[i];
    ranges.push({ index: i, first, count: bin.length / 2 });
    for (let j = 0; j < bin.length; j += 2) {
      const offset = first++ * stride;
      packed.set(bin[j], offset);
      packed[offset + stride - 1] = bin[j + 1];
    }
  }
  return { ranges, packed };
}

const treeVertex = `
layout(location=0) in vec3 point;
layout(location=1) in vec4 direction;
layout(location=2) in vec2 mapping;
layout(location=3) in vec2 material;
layout(location=4) in vec4 base;
layout(location=5) in vec4 shape;
layout(location=6) in vec4 leaves;
uniform float clockTime;
out vec2 uv;
flat out int tile;
#ifndef SHADOW
layout(location=7) in float overlap;
flat out float coverage;
out vec3 world;
out vec3 normal;
out vec3 tint;
flat out int number;
#endif
void main() {
  tile=int(material.x);
  vec2 scale=shape.zw;
  mat2 turn=mat2(shape.x,shape.y,-shape.y,shape.x);
  vec3 p=point*scale.xxy;
  p.xy=turn*p.xy;
  // The circumferential repeat count must stay integral at the seam.
  uv=tile<2?mapping*vec2(1.,scale.y):mapping;
#ifdef SHADOW
  gl_Position=vec4(shadowClip(p+base.xyz),1.);
#else
  // Coherent gusts and a much smaller flutter at the end of each twig.
  // The root, forks and the bottom edge of every cutout are anchored.
  if(direction.w>0. && clockTime>0.){
    float gust=sin(clockTime*1.65+dot(base.xy+p.xy,vec2(.23,.12)));
    float flutter=sin(clockTime*3.7+leaves.w*24.+p.z*.8+p.x);
    p.xy+=vec2(.067,.031)*(gust+.27*flutter)*direction.w*scale.x;
  }
  world=p+base.xyz;
  coverage=overlap;
  normal=normalize(vec3(turn*direction.xy,direction.z*scale.x/scale.y));
  number=int(base.w);
  tint=leaves.rgb;
  if(tile<2){
    tint=tile==1?vec3(.774,.75,.688):vec3(.394,.334,.262);
    tint*=1.+.24*leaves.w;
  }
  tint*=material.y/192.;
  gl_Position=project(world);
#endif
}`;

const cutout = `
uniform highp sampler2DArray sprays;
in vec2 uv;
flat in int tile;
vec3 surfaceColour(){
  vec4 sampleValue=texture(sprays,vec3(uv,float(tile)),-.32);
  float limit=tile>=7?.28:.39;
  // At grazing angles a whole spray could collapse into a single opaque
  // stripe of the coarsest mip. Reject only the compressed edge, in UV space.
  vec2 a=dFdx(uv),b=dFdy(uv);
  float aspect=abs(a.x*b.y-a.y*b.x)/max(.00000001,max(dot(a,a),dot(b,b)));
  if(tile>=2 && tile<7)limit+=.64*(1.-smoothstep(.06,.22,aspect));
  if(sampleValue.a<limit)discard;
  return sampleValue.rgb/sampleValue.a;
}
`;

const treeFragment = `
uniform bool picking;
uniform int selected;
uniform vec2 pickPixel;
flat in float coverage;
in vec3 world;
in vec3 normal;
in vec3 tint;
flat in int number;
out vec4 color;
void main(){
  vec3 detail=surfaceColour();
  if(coverage<1.){
    // Complementary screen-door masks retain depth ordering, including
    // picking into a one-pixel FBO. No alpha blend or per-leaf sorting.
    vec2 pixel=gl_FragCoord.xy+(picking?pickPixel:vec2(0.));
    float rank=fract(52.982*fract(dot(pixel,vec2(.06711056,.00583715))));
    if(coverage<0. ? rank < -coverage : rank >= coverage)discard;
  }
  if(picking){
    color=vec4(vec3(number&255,(number>>8)&255,(number>>16)&255)/255.,1.);
    return;
  }
  vec3 n=normalize(normal);
  vec3 base=tint;
  vec3 rgb;
  if(tile<2) {
    base*=detail.x*1.29+.048;
    base+=vec3(.027,.045,.025)*(detail.y-.5);
    n=normalize(n+vec3(-n.y,n.x,0.)*(detail.z-.5)*.89);
  } else base*=detail*vec3(1.188,1.197,1.33);
  float cosine=dot(n,sun);
  float light=illumination(world,max(0.,cosine));
  if(nocturne)rgb=afterDark(world,n,base,light,number);
  else {
    if(tile<2){
      rgb=base*(vec3(.56,.59,.64)+.17*n.z+vec3(.81,.685,.487)*max(0.,cosine)*light);
    } else {
      vec3 view=normalize(eye-world);
      float back=pow(max(0.,-dot(view,sun)),4.);
      float direct=max(0.,.32+.68*cosine);
      vec3 ambient=vec3(.57,.61,.66)+.116*n.z;
      vec3 sunlit=vec3(.624,.556,.378)*direct+vec3(.42,.397,.116)*back;
      rgb=base*(ambient+sunlit*(.185+.815*light));
    }
    rgb=mist(rgb,world);
  }
  if(number>0 && number==selected)rgb=mix(rgb,vec3(1.,.63,.18),.32);
  color=vec4(rgb,1.);
}`;

export class Trees {
  constructor(gl, Pipeline, compact, shared) {
    const { header, lens, air, shadowLight } = shared;
    this.gl = gl;
    this.compact = compact;
    this.meshes = new Map();
    this.stems = new Map();
    try {
      this.main = new Pipeline(
        gl,
        header + lens + treeVertex,
        header + lens + air + shadowLight + lightGLSL + cutout + treeFragment
      );
      this.shadow = new Pipeline(
        gl,
        header + '#define SHADOW\n' + lens + treeVertex,
        header + cutout + 'void main(){surfaceColour();}'
      );
      this.sprays = treeAtlas(gl, compact);
      this.instances = gl.createBuffer();
    } catch (error) {
      this.dispose();
      throw error;
    }
  }
  mesh(index) {
    if (this.meshes.has(index)) return this.meshes.get(index);
    const gl = this.gl;
    const type = index % groupCount;
    if (!this.stems.has(type))
      this.stems.set(type, skeleton(kinds[Math.floor(type / variations)], type % variations));
    const tree = this.stems.get(type);
    const { data, indices } = treeMesh(tree, Math.floor(index / groupCount));
    const vao = gl.createVertexArray(),
      points = gl.createBuffer(),
      elements = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, points);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, elements);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
    for (let j = 0; j < 8; j++) gl.enableVertexAttribArray(j);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.vertexAttribPointer(1, 4, gl.BYTE, true, 28, 12);
    gl.vertexAttribPointer(2, 2, gl.FLOAT, false, 28, 16);
    gl.vertexAttribPointer(3, 2, gl.UNSIGNED_BYTE, false, 28, 24);
    for (let j = 4; j < 8; j++) gl.vertexAttribDivisor(j, 1);
    const mesh = { vao, points, elements, count: indices.length };
    this.meshes.set(index, mesh);
    return mesh;
  }
  draw(
    stand,
    frame,
    layer,
    depth,
    { shadow = false, picking = false, moving = false, selected = 0, pixel } = {}
  ) {
    const gl = this.gl,
      program = shadow ? this.shadow : this.main;
    const list = picking
      ? layer.trees
      : visible(stand, frame, depth, this.compact, shadow ? layer : null, moving);
    if (!shadow && !picking) {
      layer.trees = list;
      list.time = matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 0
        : (performance.now() * 0.001) % 65536;
    }
    if (!list?.packed.length) return false;
    program.use(frame, layer.centre, layer.span);
    if (!shadow) {
      layer.street.bind(program);
      program.sampler('shade', 3, layer.shadows.depth);
      gl.uniform1i(program.at('picking'), Number(picking));
      gl.uniform1i(program.at('selected'), selected);
      if (picking) gl.uniform2fv(program.at('pickPixel'), pixel);
      gl.uniform1f(program.at('clockTime'), list.time);
    }
    gl.activeTexture(gl.TEXTURE10);
    gl.bindTexture(gl.TEXTURE_2D_ARRAY, this.sprays);
    gl.uniform1i(program.at('sprays'), 10);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.instances);
    gl.bufferData(gl.ARRAY_BUFFER, list.packed, gl.STREAM_DRAW);
    for (const { index, first, count } of list.ranges) {
      const { vao, count: elements } = this.mesh(index);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instances);
      for (let j = 0; j < 3; j++)
        gl.vertexAttribPointer(4 + j, 4, gl.FLOAT, false, 4 * stride, first * stride * 4 + j * 16);
      gl.vertexAttribPointer(7, 1, gl.FLOAT, false, 4 * stride, first * stride * 4 + 48);
      gl.drawElementsInstanced(gl.TRIANGLES, elements, gl.UNSIGNED_SHORT, 0, count);
    }
    gl.bindVertexArray(null);
    return list.ranges[0].index < groupCount && Boolean(list.time);
  }
  dispose() {
    const gl = this.gl;
    for (const { vao, points, elements } of this.meshes.values()) {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(points);
      gl.deleteBuffer(elements);
    }
    this.meshes.clear();
    this.stems.clear();
    if (this.main) gl.deleteProgram(this.main.program);
    if (this.shadow) gl.deleteProgram(this.shadow.program);
    if (this.sprays) gl.deleteTexture(this.sprays);
    if (this.instances) gl.deleteBuffer(this.instances);
  }
}
