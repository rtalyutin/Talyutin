import type { Point } from './plan.ts';
import { type Support } from './alignment.ts';
import { shade, surface, type Vec } from './geometry.ts';
import { paint, rectangle, type Structure } from './structures.ts';
import { add, along, divided, Groundwork, length, railing, side, strip } from './outdoors.ts';
import { descent, gate, line } from './trails.ts';
import size from './dimensions.json' with { type: 'json' };

const crest = line('Z03-B1');
const pier = 0.14;
const opening = size['T08.04'];
// Follow the local crest. The points are the axes of the two end posts,
// not the inside edges of the 1.4 metre stair opening.
const [a, b] = crest.slice(7, 9);
const gap = ((opening + pier) * 0.5) / length(a, b);
export const stairMouth = [
  add(gate, [(a[0] - b[0]) * gap, (a[1] - b[1]) * gap]),
  add(gate, [(b[0] - a[0]) * gap, (b[1] - a[1]) * gap]),
];
const sample = line('Z03-O1');
// Shift along O1, not across the path. On the old georeference its first
// pier would stand in the cut below the southern end of the new bridge.
export const decorated = sample.map((p) => add(p, [5.33, -11.65]));

function grille(work: Groundwork) {
  const [a, b] = decorated;
  const h = size['T08.01'],
    clear = size['T08.02'];
  const n = 6;
  const width = length(a, b) / n - clear;
  const stations = divided(decorated, clear + width);
  const chalk = shade(paint.plaster, 0.94);
  for (const [index, p] of stations.entries()) {
    if (index % 3 === 0) {
      const [x, y, z] = work.at(p);
      work.mesh.box([x, y, z + 0.414], [width * 2.7, width * 2.95, h + 0.153], chalk);
      work.mesh.box([x, y, z + h + 0.033], [0.422, 0.422, 0.116], paint.stone);
      work.mesh.box([x, y, z + h + 0.115], [0.329, 0.329, 0.054], chalk);
    } else work.post(p, h + 0.016, width);
    if (!index) continue;
    const q = stations[index - 1];
    const low = 0.124;
    for (const z of [low, h - 0.053]) work.rod(work.at(q, z), work.at(p, z), 0.052);
    for (let i = 0; i < 5; i++) {
      const centre = along(q, p, (i + 0.5) / 5);
      const at = (j: number): Vec => {
        const angle = (j * Math.PI) / 6;
        const t = (0.192 * Math.cos(angle)) / length(q, p);
        return work.at(
          add(centre, [t * (p[0] - q[0]), t * (p[1] - q[1])]),
          h * 0.523 + 0.212 * Math.sin(angle)
        );
      };
      for (let j = 0; j < 12; j++) work.rod(at(j), at(j + 1), 0.023);
      work.rod(work.at(centre, low), work.at(centre, h * 0.523 - 0.21), 0.029);
      work.rod(work.at(centre, h * 0.523 + 0.21), work.at(centre, h - 0.051), 0.029);
    }
  }
  work.walls.push(strip(a, b, 0.282));
}

// The photographs support two pale edges and scattered risers only.
// A short strip of tamped earth follows the actual support triangle at
// each end. No continuous staircase, assumed step count or landing at sea.
function steps(work: Groundwork, trace: Point[]) {
  const w = size['T05.01'];
  const tread: Vec = [0.689, 0.579, 0.443];
  const nodes = divided(trace, 0.544);
  const borders = nodes.map((p, i) => {
    const a = nodes[Math.max(0, i - 1)],
      b = nodes[Math.min(nodes.length - 1, i + 1)];
    const incoming = i ? side(a, p, 1) : side(p, b, 1);
    const outgoing = i === nodes.length - 1 ? incoming : side(p, b, 1);
    const [dx, dy] = add(incoming, outgoing);
    const half = (w * 0.5) / (dx * incoming[0] + dy * incoming[1]);
    return [add(p, [-dx * half, -dy * half]), add(p, [dx * half, dy * half])];
  });
  for (let i = 1; i < nodes.length; i++) {
    const [a, b] = borders[i - 1],
      [u, v] = borders[i];
    const rise = i % 6 === 0 || (trace.length > 2 && i < 6) ? 0.021 : 0.063;
    work.cap(
      [work.at(a, 0.022), work.at(u, rise), work.at(v, rise), work.at(b, 0.022)],
      0.134,
      shade(tread, 1 + 0.046 * Math.sin(i * 19))
    );
    if (rise > 0.05)
      work.rod(work.at(u, 0.058), work.at(v, 0.058), 0.033, shade(paint.wood, 1.05), surface.wood);
    for (const [p, q] of [
      [a, u],
      [b, v],
    ])
      work.rod(work.at(p, 0.063), work.at(q, 0.063), 0.076, paint.plaster, surface.wood);
  }
}

function apron(work: Groundwork) {
  const points = line('Z02-S2');
  const end = descent[1].at(-1)!;
  // Loose stones occur below the shelf in separate stretches. Deliberate
  // gaps keep the revetment from reading as a solid embankment.
  const bands = [
    [
      [789, -109],
      [799, -141],
    ],
    [
      [834, -231],
      [842, -264],
    ],
    ...points.slice(1).map((b, i) => [points[i], b]),
    [
      [875, -387],
      [873, -399],
    ],
  ] as Point[][];
  for (const trace of bands) {
    const row = divided(trace, 1.37);
    for (const [i, p] of row.entries()) {
      if (i % 11 >= 7 || length(p, end) < 2.9) continue;
      const place = add(p, [2 + Math.sin(i * 7) * 0.78, Math.cos(i * 3) * 0.65]);
      const low = work.at(place, -0.184);
      const high: Vec = [
        low[0] + Math.cos(i) * 0.092,
        low[1] - 0.12,
        low[2] + 0.281 + Math.sin(i * 11) * 0.065,
      ];
      const colour = shade(paint.stone, 0.68 + 0.23 * Math.cos(i * 7));
      work.mesh.tube(low, high, 0.87, 0.41, colour, surface.matte, 6);
      work.mesh.tube(
        high,
        [high[0] + 0.12, high[1] - 0.09, high[2] + 0.087],
        0.41,
        0,
        colour,
        surface.matte,
        6
      );
    }
  }
  // Patchy low growth. Keep sightlines open between clumps.
  const h = size['T09.04'];
  for (const [i, p] of (
    [
      [778, -148],
      [804, -215],
      [818, -267],
      [844, -297],
      [851, -314],
      [872, -373],
      [856, -363],
      [863, -415],
    ] as Point[]
  ).entries()) {
    for (let j = -4; j <= 4; j++) {
      const pt = add(p, [Math.cos(i * 11 + j) * 0.654, j * 0.61]);
      const a = work.at(pt, -0.094);
      const c: Vec = [a[0] - 0.064, a[1] + 0.137, a[2] + h * (0.84 + 0.25 * Math.cos(i * 8 + j))];
      const leaf: Vec = [0.275 + 0.052 * Math.sin(i + j), 0.364 + 0.068 * Math.cos(j), 0.143];
      work.mesh.tube(a, c, 0.51, 0.339, leaf, surface.matte, 5);
      work.mesh.tube(c, [c[0] + 0.17, c[1], c[2] + 0.18], 0.339, 0, shade(leaf, 1.19), surface.matte, 5);
    }
  }
}

export function riverRail(level: Support): Structure {
  const centre: Point = [790, -235];
  const work = new Groundwork(centre, level);
  const sections: number[] = [];
  grille(work);
  const h = size['T08.01'];
  // No second post on the last masonry support.
  const next = along(decorated[1], crest[1], 0.12);
  for (const z of [0.154, h - 0.031]) work.rod(work.at(decorated[1], z), work.at(next, z), 0.047);
  sections.push(work.mesh.count);
  railing(work, [next, ...crest.slice(1, 8), stairMouth[0]], h, 2.38, paint.iron, 8, pier, sections);
  sections.push(work.mesh.count);
  railing(work, [stairMouth[1], ...crest.slice(8)], h, 2.38, paint.iron, 8, pier);
  for (const trace of descent) steps(work, trace);
  const landing = rectangle(descent[1].at(-1)!, 0, size['T05.05'], size['T05.05']);
  work.cap(
    landing.map((p) => work.at(p, 0.031)),
    0.106,
    [0.644, 0.563, 0.431]
  );
  sections.push(work.mesh.count);
  apron(work);
  sections.push(work.mesh.count);
  return {
    key: 'volga-rail',
    sections,
    source: centre,
    triangles: 60364,
    angle: 0,
    centre,
    floor: 0,
    walls: work.walls,
    data: work.mesh.data,
  };
}
