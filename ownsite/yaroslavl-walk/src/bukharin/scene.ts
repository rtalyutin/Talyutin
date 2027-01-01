import {
  type Barrier,
  type Heights,
  type Mesh,
  type Rect,
  type Scene,
  type Street,
  type Tread,
  type Vec2,
  type Vec3,
  object,
  requireData,
  validBarrier,
  validGrid,
  validDraw,
  vector,
} from '../contract.ts';
import { attach, type Patch, structurePatch, surveyPatch } from '../mesh-patch.ts';
import { binary, geometry } from '../strelka/yar.ts';
import { architecture, perimeter } from './architecture.ts';
import { stride } from '../strelka/geometry.ts';
import { market } from '../kazanskaya/market.ts';
import { marketBounds, marketTreeExcluded } from '../market-visits.ts';
import { bodyAt } from './parcel.ts';

export const bounds: Rect = [-96, -219, -17, -135];
interface Site {
  id: number;
  key: string;
  from: number;
  to: number;
  angle: number;
  floor: number;
  rampartFloor?: number;
  centre: Vec2;
  scale: Vec3;
  tree: boolean;
  shape?: Vec2[];
}
type Road = { points: Vec2[]; width: number };
export interface District {
  heights: Heights;
  models: Record<string, string>;
  paints: Record<number, number>;
  objects: Site[];
  roads: Road[];
  rampart?: number[];
}

// The generated document is pinned to the walk client by digest and size.
// Also check local invariants before feeding geometry to the GPU.
export function readStreet(data: unknown, district: Street = 'andropova'): District {
  const marketArea = district === 'kazanskaya';
  requireData(
    object(data) &&
      validGrid(data.heights, marketArea ? marketBounds : bounds) &&
      (!marketArea || vector(data.rampart, data.heights.samples.length)) &&
      object(data.paints) &&
      object(data.models) &&
      Array.isArray(data.objects) &&
      data.objects.length <= (marketArea ? 1536 : 1024) &&
      data.objects.every(
        (item) =>
          object(item) &&
          Number.isSafeInteger(item.id) &&
          typeof item.key === 'string' &&
          vector(item.centre, 2) &&
          vector(item.scale, 3) &&
          (item.rampartFloor === undefined || Number.isFinite(item.rampartFloor)) &&
          [item.from, item.to, item.angle, item.floor].every(Number.isFinite)
      ) &&
      Array.isArray(data.roads) &&
      data.roads.every((road) => Array.isArray(road.points) && road.width > 0),
    'участок ' + district
  );
  return data as unknown as District;
}

function barrier(id: number, ring: Vec2[]): Barrier {
  // East/north to east/south. Collision polygons require positive area
  // with no duplicated closing vertex.
  const points = ring.map(([x, y]): Vec2 => [x, -y]);
  const last = points.at(-1)!;
  if (last[0] === points[0][0] && last[1] === points[0][1]) points.pop();
  if (
    points.reduce((sum, [x, z], i) => {
      const [u, v] = points[(i + 1) % points.length];
      return sum + x * v - z * u;
    }, 0) < 0
  )
    points.reverse();
  return { id, points };
}
function outline(site: Site, model: ReturnType<typeof geometry>): Barrier {
  const {
    id,
    shape,
    centre: [x, y],
    scale,
    angle,
    tree,
  } = site;
  if (tree) return { id, circle: [x, -y, 0.23 * scale[0]] };
  if (shape) return barrier(id, shape);
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const { origin, size } = model;
  const ring = [
    [0, 0],
    [1, 0],
    [1, 1],
    [0, 1],
  ].map(([i, j]): Vec2 => {
    const a = scale[0] * (origin[0] + i * size[0]),
      b = scale[1] * (origin[1] + j * size[1]);
    return [x + c * a - s * b, y + s * a + c * b];
  });
  return barrier(id, ring);
}

// A small indexed height grid and a fullscreen triangle for the sky. The
// diagonal must match groundLevel, including at the two front doors.
function terrain(scene: Scene): Mesh {
  const { width: w, depth: d, x, z, pitch, samples } = scene.heights;
  const n = w * d,
    k = 6 * (w - 1) * (d - 1);
  const xyz = new Float32Array(3 * (n + 3)),
    normals = new Int8Array(4 * (n + 3)),
    indices = new Uint32Array(k + 3);
  let p = 0;
  for (let j = 0; j < d; j++)
    for (let i = 0; i < w; i++) {
      const a = j * w + i;
      xyz.set([x + i * pitch, samples[a], z + j * pitch], 3 * a);
      normals[a * 4 + 1] = 127;
      if (i === w - 1 || j === d - 1) continue;
      indices.set([a, a + w, a + w + 1, a, a + w + 1, a + 1], p);
      p += 6;
    }
  xyz.set([-1, -1, 0, 3, -1, 0, -1, 3, 0], n * 3);
  indices.set([n, n + 1, n + 2], k);
  scene.draws.push(
    {
      pass: 'land',
      start: 0,
      length: k,
      offset: 0,
      count: 1,
      box: [x, 0, z, x + (w - 1) * pitch, 30, z + (d - 1) * pitch],
    },
    { pass: 'sky', start: k, length: 3, offset: 0, count: 1, box: [-1, -1, 0, 3, 3, 0] }
  );
  return {
    xyz,
    normals,
    indices,
    paint: new Uint8Array(4 * (n + 3)),
    uv: new Uint16Array(2 * (n + 3)),
    instances: new Float32Array([0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0]),
  };
}

// Only retain the upward low faces of the sidewalk and the open galleries.
// Sampling the mesh keeps the stepped floor and each passage in register
// without holding the render buffers after the renderer uploads them.
function addTreads(steps: Tread[], data: Float32Array, [x, y]: Vec2, floor: number) {
  for (let i = 0; i < data.length; i += 3 * stride) {
    if (data[i + 5] < 0.99 || data[i + 2] > 0.47 || data[i + 2] < -0.35) continue;
    const points = [i, i + stride, i + 2 * stride].map((k): Vec2 => [x + data[k], -y - data[k + 1]]);
    const [[a, b], [c, d], [e, f]] = points;
    if (Math.abs((c - a) * (f - b) - (d - b) * (e - a)) < 0.035) continue;
    const level = floor + (data[i + 2] + data[i + stride + 2] + data[i + 2 * stride + 2]) / 3;
    steps.push({ points, level });
  }
}

export function streetScene(data: District, year: number, district: Street = 'andropova') {
  const marketArea = district === 'kazanskaya';
  const rampart = marketArea && year >= 1536 && year < 1785 ? data.rampart : undefined;
  const heights: Heights = { ...data.heights, withoutDeck: true };
  if (rampart) heights.samples = Float32Array.from(heights.samples, (height, i) => height + rampart[i] / 100);
  const scene: Scene = {
    version: 1,
    year,
    coordinates: 'east,up,south/m',
    street: district,
    bounds: marketArea ? marketBounds : bounds,
    heights,
    // Afternoon light across the street reaches the recessed shopfronts.
    sun: marketArea ? [-0.48, 0.64, 0.6] : [-0.0457852573, 0.4957134586, 0.8672784312],
    cover: marketArea ? [-319.8125, -59.8125, 0.375, 1024, 1024] : [-181.875, -305.875, 0.25, 1024, 1024],
    lightRect: marketArea ? [-320, -60, 384, 384] : [-181, -305, 256, 256],
    barriers: [],
    draws: [],
    byteLength: 0,
    probe: marketArea ? [-125, 21.5, 134] : [-45, 21.5, -187],
  };
  const mesh = terrain(scene);
  const patches: Patch[] = [];
  const shapes = new Map<string, ReturnType<typeof geometry>>();
  for (const site of data.objects) {
    if (year < site.from || year >= site.to) continue;
    const { id, centre, key } = site;
    const floor = rampart ? (site.rampartFloor ?? site.floor) : site.floor;
    if (marketArea && marketTreeExcluded(id, year)) continue;
    const form = marketArea ? market(id, year) : undefined;
    const body = !marketArea && bodyAt(id, year);
    if (form) {
      patches.push(structurePatch(undefined, { centre, angle: 0, floor, data: form.data }));
      addTreads((heights.steps ??= []), form.data, centre, floor);
      for (const ring of form.walls) scene.barriers.push(barrier(id, ring));
    } else if (body) {
      patches.push(structurePatch(undefined, { centre, angle: 0, floor, data: architecture(body) }));
      scene.barriers.push(barrier(id, perimeter(body)));
    } else {
      let model = shapes.get(key);
      if (!model) {
        model = geometry(binary(data.models[key]));
        shapes.set(key, model);
      }
      patches.push(surveyPatch({ ...site, floor }, model, data.paints));
      scene.barriers.push(outline(site, model));
    }
  }
  attach(scene, mesh, patches, new Map());
  scene.byteLength = Object.values(mesh).reduce((sum, array) => sum + array.byteLength, 0);
  requireData(
    scene.byteLength < 16 * 1024 * 1024 && scene.barriers.every(validBarrier) && scene.draws.every(validDraw),
    'геометрия участка ' + district
  );
  return { scene, mesh };
}

export function streetSurface(scene: Scene, roads: Road[]) {
  const [x, z, pitch, w, h] = scene.cover;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d');
  requireData(g, 'покрытие улиц');
  g.fillStyle = scene.year < 1778 ? '#879458' : '#aaa67f';
  g.fillRect(0, 0, w, h);
  // Approximate only the street corridors in the regular city. Footways
  // describe access; they do not prove the historic paving material.
  if (scene.year >= 1778) {
    g.setTransform(1 / pitch, 0, 0, -1 / pitch, 0.5 - x / pitch, 0.5 - z / pitch);
    g.lineJoin = g.lineCap = 'round';
    for (const { points, width } of roads) {
      if (width < 2 && scene.year < 1850) continue;
      g.beginPath();
      for (const [u, v] of points) g.lineTo(u, v);
      g.lineWidth = width;
      g.strokeStyle =
        width < 2 ? '#c9baa1' : scene.street === 'kazanskaya' && scene.year >= 1957 ? '#888784' : '#b49e83';
      g.stroke();
    }
  }
  return g.getImageData(0, 0, w, h);
}
