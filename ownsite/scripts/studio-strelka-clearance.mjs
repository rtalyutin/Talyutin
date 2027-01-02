// A read-only second measurement. Index the active clients' real obstacles
// once, apart from the broad phase and sliding logic of their movement code.
import { crossingCoordinates, span, soffit } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { region } from '../yaroslavl-walk/src/strelka/relief.ts';
const cell = (x) => Math.floor(x / 9);
const slot = (i, j) => i + 2048 * j;
function edge(x, y, a, b, c, d) {
  const u = c - a,
    v = d - b;
  const t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v || 1)));
  return Math.hypot(x - a - t * u, y - b - t * v);
}

function obstacles(radius) {
  const tiles = new Map();
  function index(x0, y0, x1, y1, probe) {
    for (let j = cell(y0 - 8); j <= cell(y1 + 8); j++) {
      for (let i = cell(x0 - 8); i <= cell(x1 + 8); i++) {
        const key = slot(i, j);
        if (!tiles.has(key)) tiles.set(key, []);
        tiles.get(key).push(probe);
      }
    }
  }
  function wall([x, y, u, v, r = 0], kind = 'wall', owner) {
    index(
      Math.min(x, u) - r,
      Math.min(y, v) - r,
      Math.max(x, u) + r,
      Math.max(y, v) + r,
      (a, b, floor, hit) => hit(edge(a, b, x, y, u, v) - r, kind, owner)
    );
  }
  function polygon(ring, owner) {
    for (const [i, p] of ring.entries()) wall([...ring.at(i - 1), ...p], 'wall', owner);
  }
  function stem(x, y, r) {
    index(x - r, y - r, x + r, y + r, (a, b, floor, hit) => hit(Math.hypot(a - x, b - y) - r, 'tree'));
  }

  // The named reference is the zero contour of the triangulated land,
  // not a centre-height threshold converted using a hypothetical slope.
  function shoreline(level) {
    const { west, south, pitch } = region;
    const triangle = (a, b, c) => {
      const crossing = [];
      const contour = ([x, y, z], [u, v, w]) => {
        if (z <= 0 === w <= 0) return;
        const t = z / (z - w);
        crossing.push(x + t * (u - x), y + t * (v - y));
      };
      contour(a, b);
      contour(b, c);
      contour(c, a);
      if (crossing.length) wall(crossing, 'shore');
    };
    const at = (x, y) => [x, y, level(x, y)];
    for (let x = west; x < 1080; x += pitch) {
      if (x < 176) continue;
      for (let y = south; y < 279; y += pitch) {
        if (y < -991) continue;
        const a = at(x, y),
          b = at(x + pitch, y),
          c = at(x, y + pitch),
          d = at(x + pitch, y + pitch);
        if (a[2] > 0 && b[2] > 0 && c[2] > 0 && d[2] > 0) continue;
        // Y3D1 splits from south-west to north-east.
        triangle(a, b, d);
        triangle(a, c, d);
      }
    }
  }
  function measure() {
    let closest = 8,
      point,
      object,
      owner,
      head = Infinity;
    return {
      sample(x, y, floor, tier) {
        function hit(distance, kind, id) {
          if (distance < closest) {
            closest = distance;
            point = [x, y];
            object = kind;
            owner = id;
          }
          return closest;
        }
        for (const check of tiles.get(slot(cell(x), cell(y))) ?? []) check(x, y, floor, hit);
        const [u, v] = crossingCoordinates(x, y);
        if (tier === 'deck') hit(span.clear - Math.abs(u), 'rail');
        else if (Math.abs(u) < span.edge + radius && v > span.start && v < span.end) {
          hit(span.opening - Math.abs(v), 'pier');
          const roof = soffit(Math.max(-span.edge, u - radius), Math.abs(v) + radius);
          head = Math.min(head, roof - floor - 1.86 - span.grade * radius - 0.04);
        }
      },
      result() {
        if (!point) throw Error('No observed edge within the measured range');
        return { gap: closest - radius, point, object, owner, head: Number.isFinite(head) ? head : null };
      },
    };
  }
  return { wall, polygon, stem, index, measure, shoreline };
}
export function walkObstacles(scene, radius, level) {
  const map = obstacles(radius);
  for (const shape of scene.barriers) {
    if ('circle' in shape) {
      const [x, z, r] = shape.circle;
      map.stem(x, -z, r);
    } else
      map.polygon(
        shape.points.map(([x, z]) => [x, -z]),
        shape.id
      );
  }
  map.shoreline(level);
  return map.measure;
}

// Use the occupied triangles of the active LOD, with the same threshold
// above street level as inside(). Replacements supply explicit EN rings.
// This code never changes the production clearances or the camera.
export function cityObstacles(streets, place, radius) {
  const map = obstacles(radius);
  const [registry] = streets.obstacles;
  const { epoch, world } = registry,
    p = epoch.positions;
  const owners = new Set();
  const edges = new Set();
  for (const group of registry.fences.values()) for (const item of group) edges.add(item);
  for (const item of edges) map.wall(item);
  for (const group of registry.occupants.values()) for (const id of group) owners.add(id);
  for (const id of owners) {
    const i = id * 16,
      x = p[i],
      y = p[i + 1],
      z = p[i + 2];
    const row = place(epoch.park?.publicId(id) ?? id);
    if (registry.tree(row)) {
      if (x > 152 && x < 1100 && y > -985 && y < 315) map.stem(x, y, 0.23 * p[i + 4]);
      continue;
    }
    const form = epoch.quarter.get(id) ?? epoch.summer?.get(row[0]) ?? world.forms.get(row[0]);
    for (const ring of form.addition?.walls ?? []) map.polygon(ring, row[0]);
    if (form.walls) {
      for (const ring of form.walls) map.polygon(ring, row[0]);
      continue;
    }
    const sx = p[i + 4],
      sy = p[i + 5],
      sz = p[i + 6],
      skew = p[i + 7];
    const r = form.radius * Math.max(sx, sy) + 1;
    if (x + r < 165 || x - r > 1090 || y + r < -980 || y - r > 305) continue;
    const c = Math.cos(p[i + 3]),
      s = Math.sin(p[i + 3]),
      a = form.data;
    map.index(x - r, y - r, x + r, y + r, (east, north, floor, hit) => {
      const u = (east - x) * c + (north - y) * s,
        v = (north - y) * c - (east - x) * s;
      if (u * u + v * v > (r + 8) ** 2) return;
      // A valid walker is outside every blocking triangle. Nearest
      // distances are therefore attained on one of its three segments.
      let best = 8;
      for (let k = 0; k < a.length; k += 12) {
        const ax = a[k] * sx,
          bx = a[k + 4] * sx,
          cx = a[k + 8] * sx;
        if (Math.max(ax, bx, cx) < u - best || Math.min(ax, bx, cx) > u + best) continue;
        const ay = a[k + 1] * sy,
          by = a[k + 5] * sy,
          cy = a[k + 9] * sy;
        if (Math.max(ay, by, cy) < v - best || Math.min(ay, by, cy) > v + best) continue;
        if (z + Math.max(a[k + 2], a[k + 6], a[k + 10]) * sz + u * skew < floor + 0.22) continue;
        best = hit(
          Math.min(edge(u, v, ax, ay, bx, by), edge(u, v, bx, by, cx, cy), edge(u, v, cx, cy, ax, ay)),
          'mesh',
          row[0]
        );
      }
    });
  }
  map.shoreline(epoch.surface.level);
  return map.measure;
}
