// Local east/north metres, matching the walk's east/south extent.
export const strelka = [628, -492, 316, 440];
const scale = 2;
const unit = (value) => Math.max(0, Math.min(1, value));

function sheet([x, y, w, h]) {
  const canvas = document.createElement('canvas');
  canvas.width = w * scale;
  canvas.height = h * scale;
  const g = canvas.getContext('2d', { willReadFrequently: true });
  g.setTransform(scale, 0, 0, scale, -x * scale, -y * scale);
  g.lineJoin = g.lineCap = 'round';
  return g;
}

// Keep only the local crop. A texture shared by comparison panes can outlive
// its decoded bitmap, so this is called while staging historical covers.
export function cropCover(bitmap, meta, bounds) {
  const g = sheet(bounds);
  g.drawImage(bitmap, ...meta.origin, ...meta.grid.map((n) => (n - 1) * meta.cell));
  return g.getImageData(0, 0, g.canvas.width, g.canvas.height).data;
}

export function buildHabitat(world, epoch, year, place, covers, bounds, streetHabitat) {
  const [west, south, w, h] = bounds;
  const g = sheet(bounds),
    effects = sheet(bounds);
  const { forms, meta, count = meta.count } = world;
  const plan=epoch.plan ?? world.plan;
  const p = epoch.positions;
  function trace(points) {
    g.beginPath();
    for (const [x, y] of points) g.lineTo(x, y);
  }
  // Red encodes plot class. Blue is a hard veto, including paths
  // narrower than a source texel. Green records wear around their edges.
  const plots = { orchard: 40, turf: 80, lawn: 120, yard: 160, beds: 200 };
  for (const key of epoch.plots ?? epoch.gardens)
    for (const [material, points] of plan.gardens[key].plots) {
      trace(points);
      g.fillStyle = plots[material] ? `rgb(${plots[material]},0,0)` : 'blue';
      g.fill();
    }
  for (const key of epoch.plots ?? epoch.gardens)
    for (const [, width, points] of plan.gardens[key].ways) {
      trace(points);
      g.globalCompositeOperation = 'destination-over';
      g.strokeStyle = 'lime';
      g.lineWidth = width + 2.6;
      g.stroke();
      g.globalCompositeOperation = 'source-over';
      g.strokeStyle = 'blue';
      g.lineWidth = width + 0.5;
      g.stroke();
    }
  const boxes = new Map();
  for (let id = 1; id <= count; id++) {
    const i = id * 16;
    if (year < p[i + 11] || year >= p[i + 15] || (epoch.summer && epoch.forest?.omitted.has(id))) continue;
    const x = p[i],
      y = p[i + 1];
    const row = place(id),
      key = row[0],
      form = epoch.fortifications?.models.get(id) ?? epoch.quarter?.get(id) ?? (epoch.models ?? epoch.summer)?.get(key) ?? forms.get(key);
    if (!form || row[6] === 'navigation' || key === 'reed') continue;
    const radius = form.radius * Math.max(p[i + 4], p[i + 5]) + 6;
    if (x + radius < west || x - radius > west + w || y + radius < south || y - radius > south + h) continue;
    if (
      ['tree', 'garden', 'grove', 'avenue'].includes(row[6]) ||
      ['garden-lime', 'orchard-apple', 'garden-spruce'].includes(key)
    ) {
      const r = Math.max(0.35, p[i + 4] * 0.24);
      effects.fillStyle = 'rgba(0,255,0,.62)';
      effects.beginPath();
      effects.arc(x, y, 3 + r, 0, 7);
      effects.fill();
      g.fillStyle = 'blue';
      g.beginPath();
      g.arc(x, y, r, 0, 7);
      g.fill();
      continue;
    }
    if (form.walls) {
      g.save();
      g.fillStyle = g.strokeStyle = 'blue';
      g.lineWidth = 0.56;
      for (const ring of [...form.walls, ...(form.addition?.walls ?? [])]) {
        trace(ring);
        g.closePath();
        g.fill();
        g.stroke();
      }
      g.restore();
      continue;
    }
    // Conservative oriented bounds include low stairs and bridge decks.
    if (!boxes.has(form)) {
      let l = Infinity,
        b = Infinity,
        r = -Infinity,
        t = -Infinity;
      const a = form.data;
      for (let j = 0; j < a.length; j += 4) {
        l = Math.min(l, a[j]);
        b = Math.min(b, a[j + 1]);
        r = Math.max(r, a[j]);
        t = Math.max(t, a[j + 1]);
      }
      boxes.set(form, [l, b, r - l, t - b]);
    }
    const [l, b, width, height] = boxes.get(form);
    // A long railing can wrap around a whole garden. Rasterize the
    // projection of its mesh instead of reserving its whole bounding box.
    if (width * p[i + 4] > 80 || height * p[i + 5] > 80) {
      g.save();
      g.translate(x, y);
      g.rotate(p[i + 3]);
      g.fillStyle = g.strokeStyle = 'blue';
      g.lineWidth = 0.6;
      const a = form.data;
      for (let j = 0; j < a.length; j += 12) {
        g.beginPath();
        for (let k = j; k < j + 12; k += 4) g.lineTo(a[k] * p[i + 4], a[k + 1] * p[i + 5]);
        g.closePath();
        g.fill();
        g.stroke();
      }
      g.restore();
      continue;
    }
    const rect = (ctx, pad, color) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(p[i + 3]);
      ctx.fillStyle = color;
      ctx.fillRect(
        l * p[i + 4] - pad,
        b * p[i + 5] - pad,
        width * p[i + 4] + 2 * pad,
        height * p[i + 5] + 2 * pad
      );
      ctx.restore();
    };
    g.globalCompositeOperation = 'destination-over';
    rect(g, 1.1, 'lime');
    g.globalCompositeOperation = 'source-over';
    rect(g, 0.28, 'blue');
    // These are actual visible models, not a city-wide calendar timer.
    const damage = { 'demidov-fire': 255, 'demidov-works': 155, 'demidov-remains': 82 }[key];
    if (damage) rect(effects, 5, `rgb(${damage},0,0)`);
  }
  const cols = g.canvas.width,
    rows = g.canvas.height;
  const mask = g.getImageData(0, 0, cols, rows).data;
  const light = effects.getImageData(0, 0, cols, rows).data;
  const [a, b] = epoch.covers.map((date) => covers.get(date));
  const mix = (j) => a[j] + (b[j] - a[j]) * epoch.blend;
  return (x, y) => {
    const u = Math.floor((x - west) * scale),
      v = Math.floor((y - south) * scale);
    if (u < 0 || u >= cols || v < 0 || v >= rows) return;
    const j = 4 * (u + v * cols);
    if (mask[j + 2]) return;
    const street = streetHabitat?.(x, y);
    if (street === 'sealed') return;
    const z = epoch.surface.level(x, y);
    if (z < 0.28) return;
    const wet = unit(1 - z / 3);
    const shade = light[j + 1] / 255,
      disturbed = light[j] / 255;
    const plot = street === 'yard' ? plots.yard : mask[j],
      wear = mask[j + 1] / 255;
    const green = mix(j + 1) - mix(j);
    // Outside explicit plots the two dated land covers provide a
    // conservative veto on pale hardscape, bare sand and active streets.
    if (!plot && (green < 4 || mix(j) > 145)) return;
    const patch =
      0.5 +
      0.24 * Math.sin(0.63 * x + 0.26 * y + Math.sin(y)) +
      0.17 * Math.sin(1.43 * y - 0.76 * x) +
      0.09 * Math.cos(3 * x + y);
    const garden = plot === 40 || plot === 80;
    const type = disturbed
      ? 'waste'
      : plot === 120
        ? 'lawn'
        : garden
          ? 'garden'
          : plot || wear
            ? 'yard'
            : wet > 0.1
              ? 'bank'
              : 'meadow';
    const [low, high, cover] = habitats[type];
    const density =
      cover *
      (0.18 + 0.82 * patch) *
      (1 - 0.55 * shade) *
      (1 - 0.77 * wear) *
      (1 - 0.94 * disturbed) *
      (plot ? 1 : unit(green / 14));
    return { type, density, wet, wear, shade, disturbed, low, high, patch };
  };
}

const habitats = {
  meadow: [0.2, 0.7, 1],
  bank: [0.38, 1.42, 0.84],
  yard: [0.05, 0.25, 0.49],
  garden: [0.12, 0.34, 1],
  lawn: [0.05, 0.12, 1],
  waste: [0.08, 0.56, 0.74],
};

export function randomAt(x, y, n) {
  let h = Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(n, 83492791);
  h = Math.imul(h ^ (h >>> 16), 0x7feb352d);
  h = Math.imul(h ^ (h >>> 15), 0x846ca68b);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// Terrain emits (west,north), (west,south),
// (east,north): the shared edge runs southwest to northeast.
export function rootHeight({ grid, origin, cell }, values, x, y) {
  const u = (x - origin[0]) / cell,
    v = (y - origin[1]) / cell;
  const i = Math.floor(u) + grid[0] * Math.floor(v),
    dx = u % 1,
    dy = v % 1;
  const h = (j) => Math.max(0, values[i + j]);
  return (
    h(0) * (1 - Math.max(dx, dy)) +
    h(grid[0] + 1) * Math.min(dx, dy) +
    h(dx > dy ? 1 : grid[0]) * Math.abs(dx - dy)
  );
}

// Eight botanical profiles: narrow, broad, arching, upright, straw,
// seed head, low flower and rush. The last three blades form small heads.
const vertex = `
layout(location=0) in vec4 root;
layout(location=1) in vec4 traits;
uniform float time;
uniform vec2 ranges;
uniform bool card;
out vec3 tint;
out vec2 uv;
void main(){
 float d=distance(eye,root.xyz);
 float lod=smoothstep(ranges.x*.68,ranges.x,d);
 float farFade=1.-smoothstep(ranges.y*.57,ranges.y,d);
 float size=card?smoothstep(.35,.85,lod)*farFade:1.-smoothstep(.55,1.,lod);
 if(size<=0.){gl_Position=vec4(2.);return;}
 int id=gl_VertexID;
 int blade=id/18;
 int k=id%6;
 float side=k==0||k==3||k==5?-1.:1.;
 float t=float(k==2||k>=4);
 float seed=traits.x;
 int kind=int(traits.y);
 float h=root.w*size;
 float gust=sin(dot(root.xy,vec2(.34,.18))+time*1.6)+.45*sin(root.y*.81-time*2.1+seed);
 vec2 breeze=vec2(.081,.036)*gust;
 vec3 p=root.xyz;
 bool head=false;
 float a=seed*6.283+float(blade)*2.39996;
 vec2 dir=vec2(cos(a),sin(a));
 if(card){
   uv=vec2(.5+side*.5,1.-t);
   p.xy+=rightAxis.xy*side*h*(.13+.39*t);
 }else{
   uv=vec2(.5);
   t=(float((id%18)/6)+t)/3.;
   float r=fract(seed*13.+float(blade)*.618);
   bool stem=(kind==5||kind==6)&&blade==0;
   float reach=stem?.085:kind==3?.22:(.24+.54*r)*(kind==2?1.32:kind==7?.54:1.);
   float width=kind==1||kind==6?.053:kind==4||kind==7?.019:.039;
   if(stem)width=.011;
   float rise=stem?1.:.52+.47*fract(r*3.1);
   if(blade>=7){
     head=true;
     float f=float(blade-7);
     vec2 axis=vec2(cos(seed*6.283),sin(seed*6.283));
     vec2 offset=axis*.085;
     if(kind==6){
       offset+=dir*.088*t;
       t=.94+.06*t;
       width=.042;
     }else if(kind==5){
       offset+=dir*.036*t;
       t=.77+.055*f+t*.18;
       width=.016;
     }else {gl_Position=vec4(2.);return;}
     p.xy+=h*(offset+vec2(-dir.y,dir.x)*width*side);
   }else{
     p.xy+=h*(dir*(.035*r+reach*t*t)+vec2(-dir.y,dir.x)*width*side*(1.-.98*t));
     t*=rise;
   }
 }
 p+=h*vec3(breeze*t*t,t);
 gl_Position=project(p);
 vec3 leaf=mix(vec3(.26,.34,.15),vec3(.62,.65,.29),fract(seed*7.));
 leaf=mix(leaf,vec3(.17,.34,.21),traits.z*.7);
 if(kind==4||head)leaf=vec3(.81,.69,.41);
 if(head&&kind==6)leaf=seed>.5?vec3(.98,.93,.74):vec3(.69,.64,.92);
 leaf=mix(leaf,vec3(.16,.12,.08),traits.w);
 float light=illumination(root.xyz+vec3(0.,0.,root.w*.5),.5);
 float glow=max(0.,dot(normalize(root.xyz-eye),sun));
 if(card)leaf=mix(leaf,vec3(.39,.53,.27),.57);
 tint=leaf*(.58+.57*t)*(.75+.25*light+.21*glow*glow);
 if(nocturne)tint=afterDark(root.xyz,vec3(0.,0.,1.),leaf*(.58+.57*t),light,0);
}`;
const fragment = `
in vec3 tint;
in vec2 uv;
uniform bool card;
uniform sampler2D blades;
out vec4 color;
void main(){
 if(card){
   // Sampling an averaged mip of a subpixel stalk can fill an entire
   // billboard. Keep the cutout and feather off individual tips.
   if(textureLod(blades,uv,0.).a<.55 || uv.y<.14*abs(2.*uv.x-1.))discard;
 }
 color=vec4(tint,1.);
}`;

function silhouette() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  for (let i = 0; i < 11; i++) {
    const x = 4 + i * 5.5,
      y = randomAt(i, 1, 7) * 29;
    g.beginPath();
    g.moveTo(20 + i * 2, 64);
    g.quadraticCurveTo(x, 30, x, y);
    g.quadraticCurveTo(x + 3, 30, 26 + i * 2, 64);
    g.fill();
  }
  return c;
}

const tileSize = 8;

// On the edge of a cleared square a tile may contain only a thin strip
// of grass. The card shader fades by distance to the root, not the tile
// centre. Bound just the sparse prefix once, without retaining its array.
function cardBounds(roots, count) {
  let west = Infinity,
    south = Infinity,
    east = -Infinity,
    north = -Infinity;
  for (let i = 0; i < count * 8; i += 8) {
    west = Math.min(west, roots[i]);
    east = Math.max(east, roots[i]);
    south = Math.min(south, roots[i + 1]);
    north = Math.max(north, roots[i + 1]);
  }
  return [west, south, east, north];
}

function inRange([west, south, east, north], x, y, far) {
  // A horizontal lower bound is conservative on slopes. Leave a centimetre
  // for conversion to the GPU's single-precision coordinates.
  const dx = Math.max(0, west - x, x - east);
  const dy = Math.max(0, south - y, y - north);
  return dx * dx + dy * dy <= (far + 0.01) ** 2;
}

export class Grass {
  tiles = new Map();
  constructor(gl, program, paint, habitat, meta, surface) {
    this.gl = gl;
    this.program = program;
    this.habitat = habitat;
    this.meta = meta;
    this.surface = surface;
    this.mobile = matchMedia('(pointer: coarse)').matches;
    this.ranges = this.mobile ? [8, 27] : [12, 42];
    this.card = paint(gl, silhouette());
  }
  tile(tx, ty) {
    const key = tx + ',' + ty;
    if (this.tiles.has(key)) return this.tiles.get(key);
    const gl = this.gl,
      instances = [];
    let middle = 0;
    // The sparse prefix is a subset of the same stable points.
    const count = this.mobile ? 8 : 18;
    for (let n = 0; n < count; n++) {
      for (let i = 0; i < tileSize * tileSize; i++) {
        const a = tx * tileSize + (i % tileSize),
          b = ty * tileSize + Math.floor(i / tileSize);
        const rand = (k) => randomAt(a, b, n * 7 + k);
        const x = a + rand(1),
          y = b + rand(2);
        const m = this.habitat(x, y);
        if (!m || rand(3) >= m.density) continue;
        const z = rootHeight(this.meta, this.surface.values, x, y);
        if (z < 0.22) continue;
        const wild = m.type === 'meadow' || m.type === 'bank' || m.type === 'waste';
        const k = rand(4);
        const kind =
          m.type === 'bank' && k < 0.55
            ? 7
            : wild && k < 0.018
              ? 6
              : wild && k < 0.16
                ? 5
                : k > 0.86
                  ? 4
                  : Math.floor(rand(5) * 4);
        const height = m.low + (m.high - m.low) * (0.54 * m.patch + 0.46 * rand(6));
        instances.push(x, y, z - 0.012, height, rand(0), kind, m.wet, m.disturbed);
      }
      if (n === (this.mobile ? 1 : 3)) middle = instances.length / 8;
    }
    const vao = gl.createVertexArray(),
      buffer = gl.createBuffer();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(instances), gl.STATIC_DRAW);
    for (let i = 0; i < 2; i++) {
      gl.enableVertexAttribArray(i);
      gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, i * 16);
      gl.vertexAttribDivisor(i, 1);
    }
    const bounds = middle ? cardBounds(instances, middle) : null;
    const tile = { vao, buffer, middle, bounds, count: instances.length / 8, tx, ty };
    this.tiles.set(key, tile);
    return tile;
  }
  draw(frame, layer) {
    const gl = this.gl,
      p = this.program,
      [near, far] = this.ranges;
    p.use(frame, layer.centre, layer.span);
    layer.street.bind(p);
    p.sampler('shade', 3, layer.shadows.depth);
    p.sampler('blades', 5, this.card);
    gl.uniform1f(p.at('time'), performance.now() * 0.001);
    gl.uniform2fv(p.at('ranges'), this.ranges);
    const [x, y] = frame.eye;
    const distance = (i, j) => Math.hypot((i + 0.5) * tileSize - x, (j + 0.5) * tileSize - y);
    for (const [key, t] of this.tiles) if (distance(t.tx, t.ty) > far + 18) this.drop(key, t);
    let visible = false;
    for (let i = Math.floor((x - far) / tileSize); i <= Math.floor((x + far) / tileSize); i++)
      for (let j = Math.floor((y - far) / tileSize); j <= Math.floor((y + far) / tileSize); j++) {
        const d = distance(i, j);
        if (d > far + 6) continue;
        const dx = (i + 0.5) * tileSize - x,
          dy = (j + 0.5) * tileSize - y;
        const lateral = Math.abs(dx * frame.right[0] + dy * frame.right[1]);
        const ahead = dx * frame.forward[0] + dy * frame.forward[1];
        if (Math.abs(frame.forward[2]) < 0.5 && lateral > frame.horizontal * (ahead + 12) + 7) continue;
        const t = this.tile(i, j);
        if (!t.count) continue;
        gl.bindVertexArray(t.vao);
        if (d < near + 6) {
          gl.uniform1i(p.at('card'), 0);
          gl.drawArraysInstanced(gl.TRIANGLES, 0, this.mobile ? 108 : 180, t.count);
          visible = true;
        }
        if (d > near * 0.68 - 6 && t.bounds && inRange(t.bounds, x, y, far)) {
          gl.uniform1i(p.at('card'), 1);
          gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, t.middle);
        }
      }
    gl.bindVertexArray(null);
    return visible;
  }
  drop(key, t) {
    this.gl.deleteBuffer(t.buffer);
    this.gl.deleteVertexArray(t.vao);
    this.tiles.delete(key);
  }
  dispose() {
    for (const [key, t] of this.tiles) this.drop(key, t);
    this.gl.deleteTexture(this.card);
    this.gl.deleteProgram(this.program.program);
  }
}
export function grassProgram(Pipeline, gl, header, lens, lighting) {
  return new Pipeline(gl, header + lens + lighting + vertex, header + fragment);
}
