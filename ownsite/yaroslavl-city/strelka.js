import { rootHeight } from './grass.js';
import { StreetLayer } from './street-light.js';
import { footprint, streetField, surfaces } from './streets.js';
import { species } from './tree-model.js';
import { activeIn, stop } from '../yaroslavl-walk/src/strelka/plan.ts';
import { extent, groundField, sampleIndex } from '../yaroslavl-walk/src/strelka/field.ts';
import { surfaceTexture } from '../yaroslavl-walk/src/strelka/material.ts';
import { furniture } from '../yaroslavl-walk/src/strelka/furniture.ts';
import {
  GroundModels,
  placementGLSL,
  finishGLSL,
  finishInputs,
} from '../yaroslavl-walk/src/strelka/render.ts';

// Use the exact same historical poses as the trees, footprints and street
// lighting. Survey row numbers may shift on the next import.
export function atlasSite(world, epoch, year, place) {
  if (!activeIn(year) || !epoch.gardens.includes('green-lyceum')) return;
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
    const form = forms.get(key);
    if (!form || row[6] === 'navigation' || key === 'reed') continue;
    const r = form.radius * Math.max(sx, sy) + 5;
    if (x + r < west || y + r < south || x - r > west + width || y - r > south + height) continue;
    missing.delete(key);
    if (species.has(key)) {
      stems.push([x, y, Math.max(0.32, sx * 0.24)]);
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
  if (!site) return new StreetLayer(gl, programs, epoch, city);
  site.walls.push(fixtures.steps);
  const near = city.routes.filter(({ key }) =>
    ['portico', 'frontage', 'entrance', 'margin', 'green-lyceum', 'green-courtyard'].includes(key)
  );
  site.ways = near.filter((r) => r.material !== surfaces.verge);
  site.verge = near.filter((r) => r.material === surfaces.verge);
  const feet = city.lights.filter((l) => l.type !== 'pendant').map(({ x, y }) => [x, y, 0.18]);
  const field = groundField(site, [...feet, ...fixtures.feet]);
  const street = city.habitat;
  city.habitat = (x, y) => {
    const i = sampleIndex(x, y);
    if (i >= 0 && field.data[4 * i + 3] > 64) return 'sealed';
    return street(x, y);
  };
  city.visits.unshift(stop);
  const models = new GroundModels(gl, site, field, fixtures, programs.compact);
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
      colour=vec4(rgb,1.);
    }
   `
    );
    texture = surfaceTexture(gl, field);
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
    layer.barriers.push(...fixtures.barriers.map(({ edge }) => edge));
    // The solid landing blocks a descent from flight. Trace all four
    // outer edges as well so the rounded player clears the tread corners.
    for (const [i, point] of fixtures.steps.entries()) {
      layer.barriers.push([...point, ...fixtures.steps.at(i - 1), 0]);
    }
    return layer;
  } catch (error) {
    dispose();
    throw error;
  }
}
