import { atlasGlaze } from '../yaroslavl-walk/src/bukharin/glaze.ts';
import { inspectAnchors } from '../yaroslavl-walk/src/strelka/anchors.ts';
import { bareBank, withdraw } from '../yaroslavl-walk/src/strelka/channel.ts';
import { elevation, region } from '../yaroslavl-walk/src/strelka/relief.ts';
import { rootHeight } from './grass.js';
import { StreetLayer } from './street-light.js';
import { footprint, streetField, surfaces } from './streets.js';
import { limes, bankTree } from '../yaroslavl-walk/src/strelka/planting.ts';
import { species } from './tree-model.js';
import { activeIn, stop } from '../yaroslavl-walk/src/strelka/plan.ts';
import { lyceumGarden } from '../yaroslavl-walk/src/strelka/lyceum-garden.ts';
import { lyceumColumns } from '../yaroslavl-walk/src/strelka/lyceum.ts';
import { supplement } from '../yaroslavl-walk/src/strelka/supplements.ts';
import { replacements } from '../yaroslavl-walk/src/strelka/models.ts';
import { stride, surface } from '../yaroslavl-walk/src/strelka/geometry.ts';
import { belfry, belfryHeight, belfrySource, support } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { extent, groundField, sampleIndex, unadorned } from '../yaroslavl-walk/src/strelka/field.ts';
import { districtIndex } from '../yaroslavl-walk/src/strelka/paving.ts';
import { surfaceTexture } from '../yaroslavl-walk/src/strelka/material.ts';
import { furniture } from '../yaroslavl-walk/src/strelka/furniture.ts';
import {
  GroundModels,
  placementGLSL,
  finishGLSL,
  finishInputs,
} from '../yaroslavl-walk/src/strelka/render.ts';

// A 1910/1911 curtain can share an era but must not share a writable
// elevation texture. Keep the unmodified era grid for the next request.
export function districtSurface(meta, source, samples, paving) {
  const {
    grid: [cols, rows],
    origin,
    cell,
  } = meta;
  const { west, south, width, height, pitch } = region;
  const i = (west - origin[0]) / cell,
    j = (south - origin[1]) / cell;
  if (
    cell !== pitch ||
    !Number.isInteger(i) ||
    !Number.isInteger(j) ||
    i < 0 ||
    j < 0 ||
    i + width > cols ||
    j + height > rows ||
    samples.length !== width * height
  )
    throw new Error('Выпуски рельефа не совпадают.');
  const values = source.values.slice();
  for (let k = 0; k < height; k++)
    values.set(samples.subarray(k * width, (k + 1) * width), i + cols * (k + j));
  const level = (x, y) => elevation(samples, x, y) ?? source.level(x, y);
  return { era: source.era, source, values, level, paving };
}

// The general-purpose YAR1 simplifier rounds every pair of shafts onto a
// single cell. Retain the full building outside the colonnade. Picking,
// obstruction and the moving level of detail all use the same local form.
export function colonnade(original) {
  const { data } = original;
  const source = new Uint32Array(data.buffer, data.byteOffset, data.length);
  const pillars = lyceumColumns().data;
  const vertices = new Float32Array(data.length + (pillars.length / stride) * 4);
  const words = new Uint32Array(vertices.buffer);
  let n = 0;
  for (let i = 0; i < data.length; i += 12) {
    const front = Math.min(data[i + 1], data[i + 5], data[i + 9]);
    const width = Math.max(Math.abs(data[i]), Math.abs(data[i + 4]), Math.abs(data[i + 8]));
    const top = Math.max(data[i + 2], data[i + 6], data[i + 10]);
    if (front > 11.28 && width < 12.5 && top < 12.9) continue;
    const back = Math.max(data[i + 1], data[i + 5], data[i + 9]);
    const edge = Math.min(Math.abs(data[i]), Math.abs(data[i + 4]), Math.abs(data[i + 8]));
    if (top < 12.93 && ((width < 11.55 && back < -8.13) || (edge > 30 && width < 43.7 && back < -10.26)))
      continue;
    words.set(source.subarray(i, i + 12), n);
    n += 12;
  }
  for (let i = 0; i < pillars.length; i += stride) {
    vertices[n++] = pillars[i];
    vertices[n++] = pillars[i + 1];
    vertices[n++] = pillars[i + 2];
    words[n++] = 0x03dae8eb;
  }
  return { ...original, data: vertices.subarray(0, n) };
}

export function facade({ data, walls, portraitVertices }) {
  const packed = new Float32Array((data.length / stride) * 4);
  const bytes = new Uint8ClampedArray(packed.buffer);
  let radius = 0,
    top = -Infinity,
    bottom = Infinity;
  for (let i = 0, k = 0; i < data.length; i += stride, k += 4) {
    const x = data[i],
      y = data[i + 1],
      z = data[i + 2];
    packed[k] = x;
    packed[k + 1] = y;
    packed[k + 2] = z;
    radius = Math.max(radius, x * x + y * y + z * z);
    top = Math.max(z, top);
    bottom = Math.min(z, bottom);
    for (let j = 0; j < 3; j++) bytes[k * 4 + 12 + j] = data[i + 6 + j] * 255;
    const finish = data[i + 9];
    bytes[k * 4 + 15] =
      finish === surface.iron || finish === surface.sheet ? 9 :
        finish === surface.wood ? 6 : finish === surface.glass ? 5 : finish === surface.glaze ? atlasGlaze :
          finish === surface.flame ? 15 : 3;
  }
  return { data: packed, walls, radius: Math.sqrt(radius), top, bottom, complete: true, portraitVertices };
}

// Read the same triangle ordinals as the walk adapter. The colour lane
// contains packed bytes and must not go through a float conversion.
function distant(data, profile) {
  if (!profile) return;
  if (data.length !== 4 * profile.count) throw new Error('Выпуски детализации не совпадают.');
  const input = new Uint32Array(data.buffer, data.byteOffset, data.length);
  const bytes = new Uint32Array(4 * profile.indices.length);
  let k = 0;
  for (const index of profile.indices)
    for (let i = 0; i < 4; i++) bytes[k++] = input[index * 4 + i];
  return new Float32Array(bytes.buffer);
}

export function placeLime(world,positions,i,tree,level,growth=1) {
  if (!tree || !Number.isFinite(growth) || growth<=0) throw Error('Нет привязки липы.');
  const {root,angle,width,height}=tree;
  const span=width*growth/(2*species.get('garden-lime')[1]);
  positions.set([...root,support(level,root),angle,span,span,height*growth/world.forms.get('garden-lime').top],i);
}

// Only epoch-local positions are mutable. The city catalogue and its
// shared era surface remain valid for the other side of a comparison.
export function alignAtlas(world, year, positions, surface, sites, place) {
  if (!activeIn(year)) return;
  if (surface.source) {
    let lime = 0;
    for (let id = 1; id <= world.meta.count; id++) {
      const i = id * 16,
        x = positions[i],
        y = positions[i + 1];
      if (year < positions[i + 11] || year >= positions[i + 15] || x < 92 || x > 1736 || y < -1275 || y > 468)
        continue;
      const row = place(id);
      const h = surface.level(x, y);
      const plant = species.has(row[0]) || row[0] === 'reed';
      if (row[6] === 'green-garden' && row[0] === 'garden-lime') {
        placeLime(world,positions,i,limes[lime++],surface.level);
        continue;
      }
      const tree = row[0] === 'quay-lime' ? bankTree(x, y) : undefined;
      if (tree) {
        const { root, angle, width, height } = tree;
        const diameter = 2 * species.get(row[0])[1];
        const rise = world.forms.get(row[0]).top;
        positions.set(
          [...root, support(surface.level, root), angle, width / diameter, width / diameter, height / rise],
          i
        );
        continue;
      }
      if (plant ? bareBank(x, y, h) : withdraw(row[0], x, y, row[6] === 'navigation')) {
        positions[i + 11] = positions[i + 15];
      } else if (plant) {
        const original = surface.source.level(x, y);
        positions[i + 2] = h + Math.max(-0.21, Math.min(0.16, positions[i + 2] - original));
      }
    }
    if (lime !== limes.length) throw new Error('В выпуске изменились посадки Демидовского сада.');
  }
  const issues = inspectAnchors((key) => {
    const row = replacements.has(key) ? world.summerRows?.get(key) : sites[key]?.row;
    const k = row * 16;
    return (
      row &&
      place(row)[0] === key &&
      world.forms.has(key) &&
      positions[k + 11] <= year &&
      year < positions[k + 15]
    );
  });
  if (surface.source) surface.issues = issues;
  const missing = issues?.missing;
  if (!missing?.has('bell-19')) {
    const i = sites['bell-19'].row * 16;
    const body = world.forms.get('bell-19');
    if (!body || Math.hypot(positions[i] - belfrySource[0], positions[i + 1] - belfrySource[1]) > 0.01) {
      throw new Error('Изменилась привязка колокольни.');
    }
    const rise = belfryHeight / (body.top - body.bottom);
    positions[i] = belfry[0];
    positions[i + 1] = belfry[1];
    positions[i + 2] = support(surface.level, belfry) - body.bottom * rise;
    positions[i + 6] = rise;
  }
  const key = 'demidov-law';
  const k = sites[key]?.row * 16;
  const forms = new Map();
  for (const [name, model] of surface.churches ?? []) {
    const row = sites[name]?.row;
    if (
      !missing?.has(name) &&
      row &&
      place(row)[0] === name &&
      positions[row * 16 + 11] <= year &&
      year < positions[row * 16 + 15]
    ) {
      const extra = supplement(name, surface.level, positions[row * 16 + 2]);
      if (!extra) forms.set(name, model);
      else {
        const addition = facade(extra.includesBase ? { ...extra, walls: [] } : extra);
        forms.set(name, {
          ...model,
          // A rebuilt flight replaces both its high-detail mesh and hull.
          ...(extra.includesBase ? { complete: true, walls: extra.walls } : {}),
          addition,
          radius: Math.max(model.radius, addition.radius),
          top: Math.max(model.top, addition.top),
        });
      }
    }
  }
  if (!missing?.has(key)) {
    const building = colonnade(world.forms.get(key));
    if (surface.source) {
      const addition = facade(lyceumGarden(surface.level, positions[k + 2]));
      building.addition = addition;
      building.radius = Math.max(building.radius, addition.radius);
    }
    forms.set(key, building);
  }
  for (const [name, assemble] of replacements) {
    const row = world.summerRows?.get(name);
    if (!row || missing?.has(name)) continue;
    const off = row * 16;
    if (positions[off + 11] > year || positions[off + 15] <= year) continue;
    const structure = assemble(surface.level);
    const [east, north] = structure.source;
    if (Math.hypot(positions[off] - east, positions[off + 1] - north) > 0.02)
      throw new Error('Изменилась привязка ' + name);
    positions.set([...structure.centre, structure.floor, structure.angle, 1, 1, 1, 0, 1, 1, 1], off);
    positions.set([1, 1, 1], off + 12);
    forms.set(name, facade(structure));
  }
  // Only the low solid outlines block a pedestrian. Roof overhangs and
  // the snapped 44-cell preview of the colonnade must not close a path.
  for (const [name, rings] of surface.foundations ?? []) {
    if (missing?.has(name)) continue;
    const model = forms.get(name) ?? world.forms.get(name);
    if (!model || model.walls) continue;
    const walls =
      name === 'bell-19'
        ? rings.map((r) =>
            r.map(([x, y]) => [x + belfry[0] - belfrySource[0], y + belfry[1] - belfrySource[1]])
          )
        : rings;
    forms.set(name, { ...model, walls });
  }
  if (surface.levels) {
    for (const [name, shape] of forms) {
      const profile = surface.levels.get(name);
      const overview = distant(shape.data, profile);
      if (profile?.sections) shape.sections=profile.sections;
      const extra = shape.addition && distant(shape.addition.data, surface.levels.get(name + '/grounds'));
      if (overview) shape.distant = overview;
      if (extra) shape.addition.distant = extra;
    }
  }
  return forms;
}

// Use the exact same historical poses as the trees, footprints and street
// lighting. Survey row numbers may shift on the next import.
export function atlasSite(world, epoch, year, place) {
  if (!activeIn(year) || epoch.surface.issues?.square === false || !epoch.gardens.includes('green-lyceum'))
    return;
  const { meta, forms } = world;
  const [west, south, width, height] = extent;
  const missing = new Set(['bell-19', 'usp-19', 'demidov-law']);
  const p = epoch.positions;
  const stems = [];
  const walls = [];
  for (let id = 1; id <= meta.count; id++) {
    const k = id * 16;
    if (year < p[k + 11] || year >= p[k + 15] || epoch.forest?.omitted.has(id)) continue;
    const x = p[k],
      y = p[k + 1],
      sx = p[k + 4],
      sy = p[k + 5];
    const row = place(id),
      key = row[0];
    const form = epoch.fortifications?.models.get(id) ?? epoch.summer?.get(key) ?? forms.get(key);
    if (!form || row[6] === 'navigation' || key === 'reed') continue;
    const r = form.radius * Math.max(sx, sy) + 5;
    if (x + r < west || y + r < south || x - r > west + width || y - r > south + height) continue;
    missing.delete(key);
    if (species.has(key)) {
      stems.push([x, y, Math.max(0.32, sx * 0.24)]);
      continue;
    }
    if (form.addition?.walls) walls.push(...form.addition.walls);
    if (form.walls) {
      walls.push(...form.walls);
      continue;
    }
    const c = Math.cos(p[k + 3]),
      s = Math.sin(p[k + 3]);
    const point = (a, b) => [x + a * sx * c - b * sy * s, y + a * sx * s + b * sy * c];
    // The survey houses have open bottoms. Landmark meshes do include
    // plinths, so trace their low faces instead of shadowing empty corners.
    if (row[6] === 'site') {
      const a = form.data;
      for (let i = 0; i < a.length; i += 12) {
        if (Math.min(a[i + 2], a[i + 6], a[i + 10]) > 1.3) continue;
        const area = (a[i + 4] - a[i]) * (a[i + 9] - a[i + 1]) - (a[i + 8] - a[i]) * (a[i + 5] - a[i + 1]);
        if (Math.abs(area) < 0.002) continue;
        walls.push([point(a[i], a[i + 1]), point(a[i + 4], a[i + 5]), point(a[i + 8], a[i + 9])]);
      }
      continue;
    }
    for (const [l, b, r, t] of footprint(form)) {
      walls.push([point(l, b), point(r, b), point(r, t), point(l, t)]);
    }
  }
  if (missing.size) return;
  return { stems, walls, level: (x, y) => rootHeight(meta, epoch.surface.values, x, y) };
}

export function cityStreets(gl, programs, world, epoch, year, place) {
  const site = atlasSite(world, epoch, year, place);
  // Let the driver finish earlier uploads while the CPU lays out the square.
  if (site) gl.flush();
  const fixtures = site && furniture(site.level);
  const city = streetField(world, epoch, year, place, fixtures?.emitter);
  if (!site && !epoch.surface.paving) return new StreetLayer(gl, programs, epoch, city);
  let field, terrain;
  if (site) {
    site.walls.push(fixtures.steps, fixtures.treads);
    const near = city.routes.filter(({ key }) =>
      ['portico', 'frontage', 'entrance', 'margin', 'green-lyceum', 'green-courtyard'].includes(key)
    );
    site.ways = near.filter((r) => r.material !== surfaces.verge);
    site.verge = near.filter((r) => r.material === surfaces.verge);
    const feet = city.lights.filter((l) => l.type !== 'pendant').map(({ x, y }) => [x, y, 0.18]);
    field = groundField(site, [...feet, ...fixtures.feet]);
    terrain = site;
    city.visits.unshift(stop);
  } else ({ field, terrain } = unadorned(epoch.surface.level));
  const pixels = epoch.surface.paving;
  const street = city.habitat;
  city.habitat = (x, y) => {
    const i = sampleIndex(x, y);
    if (i >= 0 && field.data[4 * i + 3] > 64) return 'sealed';
    if (pixels && x > 708 && epoch.surface.level(x, y) < 1.6) return 'sealed';
    const d = districtIndex(x, y) * 4;
    if (pixels && d >= 0 && pixels[d + 3] > 55 && pixels[d] < 84) return 'sealed';
    return street(x, y);
  };
  const models = new GroundModels(gl, terrain, field, fixtures, programs.compact);
  let depth, lit, texture;
  function dispose() {
    models.dispose();
    if (texture) gl.deleteTexture(texture);
    if (depth) gl.deleteProgram(depth.program);
    if (lit) gl.deleteProgram(lit.program);
  }
  // The host can only roll back layers it has already registered. Keep
  // ownership here until every program and texture has been allocated.
  try {
    depth = programs.detailProgram(
      placementGLSL + 'void main(){gl_Position=vec4(shadowClip(mounted()),1.);}'
    );
    lit = programs.detailProgram(
      placementGLSL + finishGLSL + 'void main(){prepareDetail();gl_Position=project(localPosition);}',
      finishInputs +
        `
    out vec4 colour;
    void main(){
      vec3 n=normalize(localNormal);
      float incidence=dot(n,sun);
      float shadow=illumination(localPosition,incidence);
      vec3 base=substance();
      vec3 light=vec3(.597,.662,.727)+vec3(.905,.745,.521)*max(0.,incidence)*shadow;
      vec3 rgb=base*light;
      if(nocturne){
        rgb=afterDark(localPosition,n,base,shadow,0);
        if(abs(finish.a-2.)<.25)rgb=vec3(1.,.952,.797);
      }
      if(localPosition.x>1060.&&!nocturne)rgb=distantTone(rgb,distance(localPosition,eye));
      colour=vec4(rgb,1.);
    }
   `
    );
    texture = surfaceTexture(gl, field, pixels);
    const square = {
      texture,
      draw(frame, layer, shadow) {
        if (shadow) {
          const [u, v, w, h] = extent;
          const [x, y] = layer.centre;
          if (Math.hypot(x - u - w / 2, y - v - h / 2) > Math.hypot(w, h) / 2 + layer.span * 3 + 145) return;
          depth.use(frame, layer.centre, layer.span);
          models.cast();
          return;
        }
        lit.use(frame, layer.centre, layer.span);
        layer.street.bind(lit);
        lit.sampler('shade', 3, layer.shadows.depth);
        const { eye, right, up, forward, horizontal, vertical } = frame;
        models.draw({
          eye,
          pixelsPerMetreAtOne: gl.drawingBufferHeight / (2 * vertical),
          visible(x, y, z, r) {
            const dx = x - eye[0],
              dy = y - eye[1],
              dz = z - eye[2];
            const dot = (v) => dx * v[0] + dy * v[1] + dz * v[2];
            const d = dot(forward) + r;
            return d > 0 && Math.abs(dot(right)) < d * horizontal + r && Math.abs(dot(up)) < d * vertical + r;
          },
        });
      },
      dispose,
    };
    const layer = new StreetLayer(gl, programs, epoch, city, square);
    if (!fixtures) return layer;
    layer.barriers.push(...fixtures.barriers.map(({ edge }) => edge));
    // The solid landing blocks a descent from flight. Trace all four
    // outer edges as well so the rounded player clears the tread corners.
    for (const ring of [fixtures.steps, fixtures.treads])
      for (const [i, point] of ring.entries()) {
        layer.barriers.push([...point, ...ring.at(i - 1), 0]);
      }
    return layer;
  } catch (error) {
    dispose();
    throw error;
  }
}
