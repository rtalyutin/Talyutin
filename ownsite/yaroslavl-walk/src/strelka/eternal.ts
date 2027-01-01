import type { Support } from './alignment.ts';
import { type Mesh, type Vec, shade, surface } from './geometry.ts';
import { strip } from './outdoors.ts';
import { angle, at, origin } from './peace.ts';
import type { Point } from './plan.ts';
import { Site } from './scenery.ts';
import { paint, project, rectangle, type Structure } from './structures.ts';

// The short axis is positive towards Pochtovaya. All heights are relative
// to the levelled ground, including the single step up from the paving.
const step = 0.18;
const stone: Vec = [0.594, 0.608, 0.624];
const dark: Vec = [0.194, 0.203, 0.226];
const bronze: Vec = [0.819, 0.626, 0.341];
type Face = (x: number, z: number, relief: number) => Vec;

// Straight cuts on a 4 × 6 grid, grouped into continuous strokes.
// The dates are taller than the dedication and sit below it.
const cuts: Record<string, string> = {
  А: '002640 1333',
  В: '00063645443303 033342413000',
  Г: '000646',
  Д: '00014140 01163641',
  Е: '46060040 0333',
  И: '06004640',
  Л: '00164640',
  М: '0006234640',
  Н: '0600 0343 4640',
  О: '010516364541301001',
  Р: '00063645433303',
  С: '461605011040',
  Т: '0646 2620',
  У: '062246 2200',
  Я: '40461605041343 2300',
  '1': '042620 0040',
  '4': '160242 3630',
  '5': '4606033342413000',
  '9': '004245361605031343',
  '-': '0343',
};

function inscription(m: Mesh, p: Face, text: string, base: number, height: number, width: number) {
  const advance = width / (text.length - 0.22);
  const r = height * 0.073;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ' ') continue;
    for (const path of cuts[text[i]].split(' ')) {
      const read = (k: number): Point => [
        width / 2 - advance * (i + Number(path[k]) * 0.195),
        base + (height * Number(path[k + 1])) / 6,
      ];
      for (let k = 2; k < path.length; k += 2) {
        const [a, b] = read(k - 2),
          [c, d] = read(k);
        const scale = r / Math.hypot(c - a, d - b);
        const dx = (c - a) * scale,
          dz = (d - b) * scale;
        // The narrow return catches light below a darker carved stroke.
        const draw = (drop: number, depth: number, tone: Vec) => {
          const y = b - drop,
            z = d - drop;
          m.quad(
            p(a - dx * 0.5 - dz, y - dz * 0.5 + dx, depth),
            p(c + dx * 0.5 - dz, z + dz * 0.5 + dx, depth),
            p(c + dx * 0.5 + dz, z + dz * 0.5 - dx, depth),
            p(a - dx * 0.5 + dz, y - dz * 0.5 - dx, depth),
            tone
          );
        };
        draw(r * 0.8, 0.007, shade(stone, 1.09));
        draw(0, 0.014, shade(stone, 0.54));
      }
    }
  }
}

// Original low-relief studies. The two profiles turn towards the opening.
// Facets and clothing identify the subjects without tracing either carving.
function portrait(m: Mesh, p: Face, soldier: boolean) {
  const facet = (peak: Vec, edge: number, light: number, points: Point[]) => {
    const tip = p(...peak);
    for (let i = 0; i < points.length; i++) {
      const [x, z] = points[i],
        [u, v] = points[(i + 1) % points.length];
      const a = p(x, z, edge),
        b = p(u, v, edge);
      const clockwise = (x - peak[0]) * (v - peak[1]) < (u - peak[0]) * (z - peak[1]);
      const forward = clockwise === soldier;
      const l = forward ? a : b,
        r = forward ? b : a;
      m.triangle(l, r, tip, shade(stone, light + 0.065 * (v + z - 2 * peak[1])));
      if (edge > 0.005) {
        const left = forward ? p(x, z, 0) : p(u, v, 0),
          right = forward ? p(u, v, 0) : p(x, z, 0);
        m.quad(left, right, r, l, shade(stone, light * 0.7));
      }
    }
  };
  // Shoulder and folds of the coat or shawl.
  facet([0, 1.84, 0.16], 0.012, 0.79, [
    [-1.93, 1.12],
    [-1.76, 1.95],
    [-0.77, 2.38],
    [0.19, 2.56],
    [1.58, 1.85],
    [1.26, 1.12],
  ]);
  facet([-0.59, 1.66, 0.26], 0.13, 0.99, [
    [-1.89, 1.21],
    [-1.69, 1.83],
    [-0.54, 2.11],
    [0.35, 2.02],
    [-0.16, 1.16],
  ]);
  facet([0.68, 2.36, 0.173], 0.021, 0.87, [
    [0.05, 2.52],
    [0.61, 2.86],
    [1.15, 2.53],
    [0.76, 2.26],
    [1.35, 1.82],
    [0.16, 2.04],
  ]);
  facet([0.79, 1.94, 0.188], 0.023, 0.86, [
    [0.13, 1.31],
    [0.03, 2.24],
    [0.91, 2.33],
    [1.45, 2.13],
    [1.58, 1.84],
  ]);
  if (!soldier) {
    facet([-0.57, 2.69, 0.27], 0.113, 0.94, [
      [-1.88, 2.71],
      [-1.72, 3.29],
      [-1.13, 3.55],
      [-0.37, 3.49],
      [0.21, 2.97],
      [0.35, 2.14],
      [-1.04, 1.81],
    ]);
    facet([-0.21, 2.11, 0.31], 0.18, 1.02, [
      [0.43, 2.54],
      [0.41, 2.13],
      [-1.34, 1.71],
      [-1.67, 1.95],
      [-0.64, 2.13],
    ]);
  }
  // Brow, cheek, bridge, mouth, jaw. The plane of the head is kept
  // well inside the profile of the stone when seen from the side.
  facet([-0.95, 2.55, 0.384], 0.236, 1.02, [
    [-1.53, 2.97],
    [-0.89, 3.19],
    [-0.48, 2.96],
    [-0.46, 2.44],
    [-0.73, 2.18],
    [-1.21, 1.99],
    [-1.39, 2.035],
    [-1.46, 2.115],
    [-1.48, 2.35],
    [-1.5, 2.49],
  ]);
  facet([-1.17, 2.75, 0.404], 0.31, 1.01, [
    [-1.54, 2.81],
    [-0.98, 2.98],
    [-0.74, 2.79],
    [-1.28, 2.64],
  ]);
  facet([-1.27, 2.652, 0.392], 0.35, 0.56, [
    [-1.45, 2.645],
    [-1.31, 2.69],
    [-1.19, 2.7],
    [-1.1, 2.67],
    [-1.23, 2.625],
  ]);
  facet([-1.49, 2.44, 0.424], 0.314, 1.02, [
    [-1.43, 2.74],
    [-1.337, 2.53],
    [-1.33, 2.39],
    [-1.49, 2.37],
    [-1.598, 2.415],
  ]);
  facet([-1.35, 2.245, 0.351], 0.312, 0.67, [
    [-1.5, 2.246],
    [-1.39, 2.262],
    [-1.22, 2.225],
    [-1.42, 2.215],
  ]);
  if (soldier) {
    facet([-0.9, 3.16, 0.401], 0.281, 1.07, [
      [-1.79, 2.91],
      [-1.705, 3.12],
      [-1.54, 3.36],
      [-1.19, 3.58],
      [-0.856, 3.64],
      [-0.58, 3.62],
      [-0.31, 3.535],
      [-0.14, 3.4],
      [0.05, 2.97],
      [-0.02, 2.52],
      [-0.59, 2.78],
    ]);
    // Vertical barrel, casing and the soldier's grip.
    facet([0.36, 2.14, 0.25], 0.185, 0.88, [
      [0.21, 1.2],
      [0.19, 2.66],
      [0.48, 2.66],
      [0.52, 1.21],
    ]);
    for (let i = 0; i < 3; i++) {
      const z = 2.22 + 0.135 * i;
      facet([0.34, z, 0.27], 0.24, 0.49, [
        [0.29, z - 0.03],
        [0.29, z + 0.03],
        [0.39, z + 0.03],
        [0.39, z - 0.03],
      ]);
    }
    facet([0.54, 1.735, 0.303], 0.159, 0.86, [
      [0.15, 1.45],
      [0.29, 2.015],
      [0.7, 2.11],
      [0.93, 1.86],
      [0.78, 1.43],
      [0.45, 1.32],
    ]);
    for (let i = 0; i < 4; i++) {
      const z = 1.46 + 0.147 * i;
      facet([0.42, z, 0.36], 0.24, 1.03, [
        [0.16, z - 0.066],
        [0.115, z - 0.027],
        [0.118, z + 0.033],
        [0.16, z + 0.07],
        [0.66, z + 0.059],
        [0.72, z - 0.061],
      ]);
    }
  } else {
    facet([-0.74, 3.29, 0.375], 0.275, 1.1, [
      [-1.83, 2.94],
      [-1.76, 3.17],
      [-1.49, 3.42],
      [-1.25, 3.52],
      [-0.98, 3.56],
      [-0.67, 3.5],
      [-0.36, 3.38],
      [-0.13, 3.19],
      [0.12, 2.91],
      [-0.46, 3.1],
      [-0.73, 3.24],
      [-1.22, 3.255],
      [-1.44, 3.16],
    ]);
    facet([-0.39, 2.55, 0.386], 0.237, 0.96, [
      [-0.75, 2.11],
      [-0.58, 2.79],
      [-0.86, 3.25],
      [-0.19, 2.91],
      [0.12, 2.26],
    ]);
  }
}

function pylon(site: Site, side: -1 | 1) {
  const u = side > 0 ? 4.9 : -4.95;
  const turn = (side * 23.8 * Math.PI) / 180;
  const local = project([u, 0], turn);
  const p: Face = (x, z, d) => [...local(x, 0.465 + d), step + z];
  const m = site.mesh;
  const w = 1.985;
  // OSM w244429137 / w244433163 constrain the footprint and the splay.
  site.walls.push(rectangle(at(...local(0, 0.18)), angle + turn, 2 * w, 1.29));
  m.quad(p(w, 0, -0.93), p(-w, 0, -0.93), p(-w, 0, 0), p(w, 0, 0), stone);
  m.quad(p(-w, 0, -0.93), p(w, 0, -0.93), p(w, 4, -0.93), p(-w, 4, -0.93), shade(stone, 0.95));
  m.quad(p(-w, 4, -0.93), p(w, 4, -0.93), p(w, 4, 0), p(-w, 4, 0), shade(stone, 1.07));
  for (const x of [-w, w]) {
    const a = x > 0 ? -0.93 : 0,
      b = x > 0 ? 0 : -0.93;
    m.quad(p(x, 0, a), p(x, 0, b), p(x, 4, b), p(x, 4, a), stone);
  }
  const seam = side * 0.11;
  for (const [l, r, t] of [
    [-w, seam - 0.01, 1],
    [seam - 0.01, seam + 0.01, 0.59],
    [seam + 0.01, w, 0.974],
  ]) {
    for (const [a, b, k] of [
      [0, 1.09, 0.86],
      [1.09, 1.117, 0.52],
      [1.117, 4, 1],
    ])
      m.quad(p(r, a, 0), p(l, a, 0), p(l, b, 0), p(r, b, 0), shade(stone, k * t));
  }
  portrait(m, (x, z, d) => p(x * side, z, d), side === 1);
  inscription(m, p, side === 1 ? 'СЛАВА ВОИНАМ-ГЕРОЯМ' : 'СЛАВА ГЕРОЯМ ТРУДА', 0.715, 0.259, 3.73);
  inscription(m, p, '1941-1945', 0.209, 0.367, 3.37);
}

// The low posts outline the stone, leaving an opening to lay flowers.
// Dated views establish their presence, not the year of installation.
function perimeter(site: Site) {
  const m = site.mesh,
    post = paint.iron;
  const chain = (a: Point, b: Point) => {
    site.walls.push(strip(at(...a), at(...b), 0.154));
    const point = (t: number): Vec => [
      a[0] + t * (b[0] - a[0]),
      a[1] + t * (b[1] - a[1]),
      step + 0.652 - 0.836 * t * (1 - t),
    ];
    for (let i = 0; i < 5; i++) m.tube(point(i / 5), point((i + 1) / 5), 0.019, 0.019, post, surface.iron, 3);
  };
  const row: Point[] = [];
  for (let i = 1; i <= 4; i++) row.push([2.1 * i, 6.13]);
  for (let i = 1; i <= 2; i++) row.push([8.4, 6.13 - 2.5 * i]);
  for (let i = 0; i < 8; i++) row.push([8.4 - 2.4 * i, -1.37]);
  for (let i = 2; i >= 1; i--) row.push([-8.4, 6.13 - 2.5 * i]);
  for (let i = 4; i >= 1; i--) row.push([-2.1 * i, 6.13]);
  for (const [i, p] of row.entries()) {
    m.turn(
      ...p,
      [
        [step, 0.113, post],
        [0.34, 0.105, post],
        [0.4, 0.075, post],
        [0.821, 0.068, post],
        [0.848, 0.09, post],
        [0.914, 0.055, post],
        [0.942, 0, post],
      ],
      6
    );
    if (i) chain(row[i - 1], p);
  }
}

function grate(m: Mesh, x: number, y: number, z: number) {
  const ray = (r: number, i: number, d = 0): Vec => [
    x + r * Math.cos((i * Math.PI) / 16),
    y + r * Math.sin((i * Math.PI) / 16),
    z + d,
  ];
  for (let i = 0; i < 32; i++) {
    for (const r of [0.235, 0.578]) {
      m.quad(ray(r, i), ray(r + 0.035, i), ray(r + 0.035, i + 1), ray(r, i + 1), bronze, surface.iron);
      m.quad(
        ray(r + 0.035, i, -0.047),
        ray(r + 0.035, i + 1, -0.047),
        ray(r + 0.035, i + 1),
        ray(r + 0.035, i),
        shade(bronze, 0.62),
        surface.iron
      );
    }
    for (const side of [-1, 1])
      m.tube(
        ray(0.253, i + 0.5, -0.014),
        ray(0.599, i + 0.5 + 0.49 * side, -0.014),
        0.014,
        0.014,
        bronze,
        surface.iron,
        3
      );
  }
  m.tube([x, y, z - 0.072], [x, y, z + 0.02], 0.206, 0.192, dark, surface.iron, 16);
  // Offset, tapering tongues. No timer or transparent billboard.
  const gold: Vec = [1, 0.854, 0.233],
    amber: Vec = [1, 0.382, 0.074];
  for (const [dx, dy, h] of [
    [0, 0, 0.63],
    [0.108, 0.062, 0.41],
    [-0.09, 0.04, 0.31],
    [0.043, -0.102, 0.347],
  ]) {
    const ring = (i: number, r: number, shift: number, rise: number): Vec => [
      x + dx + shift + r * Math.cos((i * Math.PI) / 3),
      y + dy + r * Math.sin((i * Math.PI) / 3),
      z + h * rise,
    ];
    const bottom = (i: number) => ring(i, 0.079, 0, -0.06);
    const belly = (i: number) => ring(i, 0.066, -0.028, 0.33);
    const neck = (i: number) => ring(i, 0.028, 0.046, 0.67);
    for (let i = 0; i < 6; i++) {
      m.quad(bottom(i), bottom(i + 1), belly(i + 1), belly(i), gold, surface.flame);
      m.quad(belly(i), belly(i + 1), neck(i + 1), neck(i), [1, 0.615, 0.097], surface.flame);
      m.triangle(neck(i), neck(i + 1), [x + dx + 0.02, y + dy + 0.014, z + h], amber, surface.flame);
    }
  }
}

function bowl(site: Site, year: number) {
  const m = site.mesh,
    x = -0.49,
    y = 3.75;
  const deck = step + 0.036;
  site.block(x, y, 2.72, 2.72);
  m.box([x, y, step + 0.01], [2.72, 2.72, 0.052], dark);
  for (const s of [-1, 1]) {
    m.box([x + 1.312 * s, y, deck], [0.096, 2.72, 0.09], dark);
    m.box([x, y + 1.312 * s, deck], [2.624, 0.096, 0.09], dark);
  }
  grate(m, x, y, deck + 0.047);
  if (year < 2009) return;
  // Small iron guard around the burner, visible in the 2008 photograph.
  for (let i = 0; i < 4; i++) {
    const local = project([x, y], (i * Math.PI) / 2);
    const post = local(0.979, 0.979);
    m.box([...post, deck + 0.19], [0.091, 0.091, 0.38], paint.iron);
    m.box([...post, deck + 0.397], [0.136, 0.136, 0.038], paint.iron);
    const point = (u: number, h: number): Vec => [...local(u, 0.979), deck + h];
    const top = (u: number) => 0.18 + 0.184 * Math.min(1, (u / 0.814) ** 2);
    m.tube(point(-0.98, 0.065), point(0.98, 0.065), 0.022, 0.022, paint.iron, surface.iron, 4);
    for (let k = -5; k <= 5; k++) {
      const t = k * 0.192;
      if (k > -5)
        m.tube(point(t - 0.192, top(t - 0.192)), point(t, top(t)), 0.022, 0.022, paint.iron, surface.iron, 4);
      if (k % 2 === 0)
        m.tube(point(t, 0.065), point(t, top(t) + 0.014), 0.014, 0.014, paint.iron, surface.iron, 4);
    }
  }
}

function foundation(site: Site) {
  // Anosov, 9 May 1965. The tablet is upright on a polished base.
  const m = site.mesh;
  site.block(0, 0, 3, 3);
  m.box([0, 0, 0.118], [3, 3, 0.412], dark);
  m.box([0, 0, 0.345], [3.04, 3.04, 0.059], shade(dark, 1.24));
  const outline: Point[] = [
    [-0.55, 0.37],
    [-0.51, 1.71],
    [-0.42, 1.787],
    [0.12, 1.813],
    [0.51, 1.767],
    [0.561, 0.934],
    [0.54, 0.37],
  ];
  for (const [i, [x, z]] of outline.entries()) {
    const [u, v] = outline[(i + 1) % outline.length];
    m.triangle([x, 0.114, z], [u, 0.114, v], [0, 0.114, 1.1], stone);
    m.triangle([u, -0.114, v], [x, -0.114, z], [0, -0.114, 1.1], stone);
    m.quad([x, -0.114, z], [u, -0.114, v], [u, 0.114, v], [x, 0.114, z], shade(stone, 0.92));
  }
  m.box([0, 0.105, 1.237], [0.896, 0.068, 0.894], dark);
  for (let i = 0; i < 7; i++) {
    const w = [0.69, 0.62, 0.79, 0.572, 0.498, 0.752, 0.423][i];
    const words = i === 4 || i === 6 ? 1 : 3;
    for (let j = 0; j < words; j++)
      m.box(
        [w * ((j + 0.5) / words - 0.5), 0.14, 1.576 - i * 0.092],
        [w / words - 0.028, 0.006, 0.024],
        stone
      );
  }
  inscription(m, (x, z, d) => [x, 0.137 + d, z], '1941-1945', 0.864, 0.062, 0.416);
}

export function eternal(year: number, level: Support): Structure | undefined {
  if (year < 1965) return;
  const site = new Site(origin, angle, level);
  if (year < 1968) foundation(site);
  else {
    const m = site.mesh;
    const paving: Vec = [0.672, 0.605, 0.58];
    m.box([0, 2.35, 0.047], [17.4, 8, 0.248], shade(paving, 0.8));
    for (let i = 0; i < 20; i++)
      for (let j = 0; j < 10; j++) {
        const x = (i - 10) * 0.87,
          y = (j - 5) * 0.8 + 2.35;
        const tone = shade(paving, 0.975 + 0.027 * Math.cos(i * 11 + j * 79));
        m.quad([x, y, step], [x + 0.86, y, step], [x + 0.86, y + 0.79, step], [x, y + 0.79, step], tone);
      }
    pylon(site, 1);
    pylon(site, -1);
    bowl(site, year);
    if (year >= 2018) perimeter(site);
  }
  return { ...site.finish(), key: 'flame', source: [522.5, -105.5], triangles: 276 };
}
