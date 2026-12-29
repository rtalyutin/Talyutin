import { type Field, type Terrain, extent } from './field.ts';
import { canopy, distantCanopy, village, distantBank, contrast, type Band } from './horizon.ts';
import { lyceumDoor } from './lyceum.ts';
import { chainLink, cable, bollard, hangingLight, westPortal, porticoLight } from './fixtures.ts';
import { bunch, fallenLeaf, gravel, root, rosette, twig } from './flora.ts';
import { type Furniture, type Placement } from './furniture.ts';
import { type Mesh, type Vec, stride, surface } from './geometry.ts';
import { meadowExtent } from './channel.ts';
import { meadowLimit, scatter, scatterLimit, tileSize, type Detail, type DetailFloor } from './scatter.ts';

const models = {
  canopy,
  distantCanopy,
  village,
  post: () => bollard(true),
  postFar: () => bollard(false),
  pole: () => hangingLight(true),
  poleFar: () => hangingLight(false),
  portal: () => westPortal(true),
  portalFar: () => westPortal(false),
  link: chainLink,
  cable,
  grass: () => bunch(true),
  head: () => bunch(true, true),
  meadow: () => bunch(false),
  herb: rosette,
  gravel,
  leaf: fallenLeaf,
  twig,
  root,
  lamp: porticoLight,
  lyceum: () => lyceumDoor(true),
  lyceumFar: () => lyceumDoor(false),
};
type Model = keyof typeof models;
export interface Frustum {
  eye: Vec;
  pixelsPerMetreAtOne: number;
  visible: (x: number, y: number, z: number, radius: number) => boolean;
}

export const placementGLSL = `
layout(location=0) in vec3 shape;
layout(location=1) in vec3 face;
layout(location=2) in vec4 pigment;
layout(location=3) in vec4 anchor;
layout(location=4) in vec4 orientation;
layout(location=5) in vec3 size;
vec3 orient(vec3 v){
  if(anchor.w<0.)v.yz=vec2(-v.z,v.y);
  vec4 a=orientation;
  v.xz=mat2(a.z,a.w,-a.w,a.z)*v.xz;
  v.xy=mat2(a.x,a.y,-a.y,a.x)*v.xy;
  return v;
}
vec3 mounted(){return anchor.xyz+orient(shape*size);}
`;
export const finishGLSL = `
out vec3 localPosition;
out vec3 localNormal;
out vec4 finish;
void prepareDetail(){
 localPosition=mounted();
 localNormal=orient(face/size);
 if(pigment.a==${surface.blade}.0)localNormal=vec3(localNormal.xy*.12,5.);
 localNormal=normalize(localNormal);
 float shift=abs(anchor.w);
 finish=vec4(pigment.rgb*shift,pigment.a);
 if(pigment.a==${surface.blade}.0)finish.rb*=vec2(1.+.64*(shift-.95),.89);
}
`;
export const finishInputs = `
in vec3 localPosition;
in vec3 localNormal;
in vec4 finish;
// Only the far shore samples live east of the river in this layer.
// Apply the photographic contrast to display values in both renderers.
vec3 distantTone(vec3 rgb,float metres){
  float t=mix(1.,${contrast.toFixed(3)},smoothstep(220.,470.,metres));
  t*=1.-smoothstep(886.,1470.,metres);
  return mix(vec3(.78,.821,.831),rgb,t);
}
vec3 substance(){
 vec3 p=localPosition;
 vec3 colour=finish.rgb;
 if(finish.a==${surface.wood}.0){
  float fibre=sin(p.x*109.+p.y*187.+sin(p.z*2.7));
  colour*=.97+.073*fibre;
 }
 if(finish.a==${surface.matte}.0){
   vec3 h=fract(floor(p*87.)*vec3(.1031,.11369,.13787));
   h+=dot(h,h.yzx+19.19);
   colour*=.951+.098*fract((h.x+h.y)*h.z);
 }
 return colour;
}
`;

type DetailTile = { u: number; v: number; floor: DetailFloor; items: Detail[] };
const floats = 11;
// One reusable stream per visible model, irrespective of how many tiles or
// spans cross the frustum. Both input arrays and GPU buffers grow geometrically.
class Stream {
  private readonly gl: WebGL2RenderingContext;
  private readonly shape: WebGLBuffer;
  private readonly copies: WebGLBuffer;
  private readonly vao: WebGLVertexArrayObject;
  private readonly vertices: number;
  private buffer = new Float32Array(floats * 16);
  private allocated = 0;
  private cursor = 0;
  constructor(gl: WebGL2RenderingContext, mesh: Mesh) {
    this.gl = gl;
    const shape = gl.createBuffer(),
      copies = gl.createBuffer(),
      vao = gl.createVertexArray();
    if (!shape || !copies || !vao) {
      gl.deleteBuffer(shape);
      gl.deleteBuffer(copies);
      gl.deleteVertexArray(vao);
      throw new Error('Unable to allocate square meshes');
    }
    this.shape = shape;
    this.copies = copies;
    this.vao = vao;
    const data = mesh.data;
    this.vertices = data.length / stride;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, shape);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    function attribute(i: number, n: number, offset: number, perInstance = false) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, n, gl.FLOAT, false, (perInstance ? floats : stride) * 4, offset * 4);
      if (perInstance) gl.vertexAttribDivisor(i, 1);
    }
    attribute(0, 3, 0);
    attribute(1, 3, 3);
    attribute(2, 4, 6);
    gl.bindBuffer(gl.ARRAY_BUFFER, copies);
    attribute(3, 4, 0, true);
    attribute(4, 4, 4, true);
    attribute(5, 3, 8, true);
    gl.bindVertexArray(null);
  }
  emit(p: Placement, fade: number) {
    if (this.cursor === this.buffer.length) {
      const b = new Float32Array(this.cursor * 2);
      b.set(this.buffer);
      this.buffer = b;
    }
    const b = this.buffer,
      k = this.cursor;
    b[k] = p.point[0];
    b[k + 1] = p.point[1];
    b[k + 2] = p.point[2];
    b[k + 3] = p.tint;
    b[k + 4] = Math.cos(p.yaw);
    b[k + 5] = Math.sin(p.yaw);
    b[k + 6] = Math.cos(p.pitch);
    b[k + 7] = Math.sin(p.pitch);
    b[k + 8] = p.size[0] * fade;
    b[k + 9] = p.size[1] * fade;
    b[k + 10] = p.size[2] * fade;
    this.cursor += floats;
  }
  draw() {
    if (!this.cursor) return 0;
    const gl = this.gl;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.copies);
    if (this.allocated < this.cursor) {
      gl.bufferData(gl.ARRAY_BUFFER, this.buffer.byteLength, gl.DYNAMIC_DRAW);
      this.allocated = this.buffer.length;
    }
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.buffer, 0, this.cursor);
    gl.bindVertexArray(this.vao);
    gl.drawArraysInstanced(gl.TRIANGLES, 0, this.vertices, this.cursor / floats);
    this.cursor = 0;
    return 1;
  }
  dispose() {
    this.gl.deleteBuffer(this.shape);
    this.gl.deleteBuffer(this.copies);
    this.gl.deleteVertexArray(this.vao);
  }
}

export class GroundModels {
  private readonly gl: WebGL2RenderingContext;
  private readonly site: Terrain;
  private readonly field: Field;
  private readonly fixtures: Furniture | undefined;
  private readonly compact: boolean;
  private readonly horizon: Band[];
  private readonly streams = new Map<Model, Stream>();
  private readonly tiles = new Map<number, DetailTile>();
  private readonly meadow = new Map<number, DetailTile>();
  private readonly near = new WeakSet<object>();
  constructor(
    gl: WebGL2RenderingContext,
    site: Terrain,
    field: Field,
    fixtures: Furniture | undefined,
    compact: boolean
  ) {
    this.gl = gl;
    this.site = { level: site.level, stems: site.stems };
    this.field = field;
    this.fixtures = fixtures;
    this.compact = compact;
    this.horizon = distantBank(site.level);
  }
  private push(model: Model, p: Placement, fade = 1) {
    let stream = this.streams.get(model);
    if (!stream) {
      stream = new Stream(this.gl, models[model]());
      this.streams.set(model, stream);
    }
    stream.emit(p, fade);
  }
  private detailed(key: object, distance: number, limit: number) {
    const close = distance < limit * (this.near.has(key) ? 1.09 : 0.93);
    if (close) this.near.add(key);
    else this.near.delete(key);
    return close;
  }
  private ground(view: Frustum, meadow: boolean) {
    const [x, y, z] = view.eye;
    const far = meadow
      ? Math.min(meadowLimit, view.pixelsPerMetreAtOne * 0.24)
      : this.compact
        ? scatterLimit.compact
        : scatterLimit.desktop;
    const [a, b, w, h] = meadow ? meadowExtent : extent;
    const tiles = meadow ? this.meadow : this.tiles;
    for (const [key, tile] of tiles) {
      if ((tile.u - x) ** 2 + (tile.v - y) ** 2 > (far + 16) ** 2 || z > far + 30) tiles.delete(key);
    }
    if (x < a - far || y < b - far || x > a + w + far || y > b + h + far || z > far + 24) return;
    const r = tileSize * 0.71;
    for (let i = Math.floor((x - far) / tileSize); i <= Math.floor((x + far) / tileSize); i++)
      for (let j = Math.floor((y - far) / tileSize); j <= Math.floor((y + far) / tileSize); j++) {
        const u = (i + 0.5) * tileSize,
          v = (j + 0.5) * tileSize;
        if (
          u < a - r ||
          v < b - r ||
          u > a + w + r ||
          v > b + h + r ||
          (u - x) ** 2 + (v - y) ** 2 > (far + r) ** 2
        )
          continue;
        const level = this.site.level(u, v);
        if (level === null || !view.visible(u, v, level, r + 2)) continue;
        const key = i + j * 1024;
        // Use the nearest possible point of the tile. Retain the denser
        // set for one extra tile on departure to avoid boundary churn.
        const distance = Math.hypot(u - x, v - y) - r;
        const floor = meadow ? 0 : distance >= 21 ? 21 : distance >= 14 ? 14 : 0;
        let tile = tiles.get(key);
        if (!tile || tile.floor > floor || (tile.floor < floor && distance > floor + tileSize)) {
          tile = { u, v, floor, items: scatter(this.site, this.field, i, j, this.compact, floor) };
          tiles.set(key, tile);
        }
        for (let k = 0; k < tile.items.length; k++) {
          const p = tile.items[k],
            px = p.point[0],
            py = p.point[1],
            pz = p.point[2];
          const d2 = (px - x) ** 2 + (py - y) ** 2 + (pz - z) ** 2;
          if (d2 >= p.range * p.range) continue;
          // Seed heads and individual blades cannot be resolved when
          // the whole tuft spans two pixels. Keep the soil and footprint
          // while fading the mesh over the next two pixels.
          const grass = p.kind === 'grass' || p.kind === 'head';
          const d = Math.sqrt(d2);
          const pixels = (view.pixelsPerMetreAtOne * (grass ? p.size[2] : p.size[0])) / d;
          const fade = Math.min(1, (1 - d / p.range) * 4.5, meadow ? pixels - 0.7 : (pixels - 2.25) * 0.5);
          if (fade < 0.02 || pixels * fade < 0.66) continue;
          // A whole 8 m tile often straddles the camera. Clip individual
          // clumps too, allowing room for seed heads and lateral root spurs.
          const radius =
            p.kind === 'root' ? p.size[0] + 0.33 : Math.max(p.size[0], p.size[1], 1.4 * p.size[2]);
          if (!view.visible(px, py, pz, radius)) continue;
          const fine = Math.min(this.compact ? 7 : 12, (view.pixelsPerMetreAtOne * p.size[2]) / 10);
          const model = grass && !this.detailed(p, d, fine) ? 'meadow' : p.kind;
          this.push(model, p, fade);
        }
      }
  }
  // The atlas renders the full depth pass. The baked walk has only six
  // light texels per metre, too coarse to project individual chain links.
  cast(cables = true) {
    if (!this.fixtures) return 0;
    const { posts, pole, portal, spans, lamp } = this.fixtures;
    this.push('poleFar', pole);
    if (lamp) this.push('lamp', lamp);
    if (this.fixtures.opposite) this.push('lamp', this.fixtures.opposite);
    this.push('lyceumFar', this.fixtures.door);
    this.push('portalFar', portal);
    for (const post of posts) this.push('postFar', post);
    if (cables) for (const span of spans) for (const link of span.line) this.push('cable', link);
    return this.flush();
  }
  private furniture(view: Frustum) {
    if (!this.fixtures) return;
    const { posts, spans, pole, portal } = this.fixtures;
    const [x, y, z] = view.eye;
    const place = (piece: Placement, high: Model, low: Model, r: number) => {
      const [u, v, h] = piece.point;
      if (!view.visible(u, v, h + r * 0.8, r)) return;
      const d = Math.hypot(u - x, v - y, h - z);
      if (d > 205) return;
      const limit = Math.min(this.compact ? 31 : 48, (r * view.pixelsPerMetreAtOne) / 10);
      this.push(this.detailed(piece, d, limit) ? high : low, piece);
    };
    place(pole, 'pole', 'poleFar', 3.65);
    if (this.fixtures.lamp) place(this.fixtures.lamp, 'lamp', 'lamp', 2.45);
    if (this.fixtures.opposite) place(this.fixtures.opposite, 'lamp', 'lamp', 2.45);
    const door = this.fixtures.door;
    const [u, v, h] = door.point;
    if (view.visible(u, v, h + 7, 19) && Math.hypot(u - x, v - y) < 148)
      this.push(Math.hypot(u - x, v - y) < 88 ? 'lyceum' : 'lyceumFar', door);
    place(portal, 'portal', 'portalFar', 3.2);
    for (const post of posts) place(post, 'post', 'postFar', 0.65);
    for (const span of spans) {
      const [u, v, h] = span.centre;
      if (!view.visible(u, v, h, 2.4)) continue;
      const d = Math.hypot(u - x, v - y, h - z);
      if (d > 105) continue;
      const close = this.detailed(span, d, Math.min(this.compact ? 7 : 12, 0.02 * view.pixelsPerMetreAtOne));
      for (const link of close ? span.links : span.line) this.push(close ? 'link' : 'cable', link);
    }
  }
  draw(view: Frustum) {
    this.furniture(view);
    for (const { kind, placement } of this.horizon) {
      const [a, b, c] = placement.point;
      if (!view.visible(a, b, c + 5, 18)) continue;
      const far =
        kind === 'canopy' && Math.hypot(view.eye[0] - a, view.eye[1] - b) > view.pixelsPerMetreAtOne * 1.12;
      this.push(far ? 'distantCanopy' : kind, placement);
    }
    if (this.fixtures) this.ground(view, false);
    this.ground(view, true);
    return this.flush();
  }
  private flush() {
    let calls = 0;
    for (const stream of this.streams.values()) calls += stream.draw();
    this.gl.bindVertexArray(null);
    return calls;
  }
  dispose() {
    for (const stream of this.streams.values()) stream.dispose();
    this.streams.clear();
    this.tiles.clear();
    this.meadow.clear();
  }
}
