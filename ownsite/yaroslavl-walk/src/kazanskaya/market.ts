import type { Vec2 } from '../contract.ts';
import { Mesh, shade, surface, type Vec } from '../strelka/geometry.ts';
import { Front, handcart, iron, ivory, stone, wood } from './front.ts';
import { marketPlot, street } from './site.ts';
import { tower, works } from './edge.ts';
import { yard } from './yard.ts';
export { street } from './site.ts';

const lime: Vec = [0.827, 0.774, 0.682],
  apricot: Vec = [0.838, 0.662, 0.495],
  straw: Vec = [0.882, 0.784, 0.57],
  pearl: Vec = [0.754, 0.764, 0.692],
  rose: Vec = [0.771, 0.576, 0.478],
  zinc: Vec = [0.372, 0.417, 0.431],
  verdigris: Vec = [0.254, 0.386, 0.362];
type Style = 'plain' | 'open' | 'shop' | 'arched' | 'gate' | 'loft' | 'ruin';
type Roof = 'hip' | 'gable' | 'attic';

// Heights at the kerb, sampled from the unchanged 3.5 m city grid.
// Gradual fall toward the monastery, not one flat plinth per property.
const levels = [
  18.78, 18.86, 18.97, 19.12, 19.18, 19.16, 19.12, 19.09, 19.11, 19.17, 19.24, 19.28, 19.25, 19.17, 19.1,
  19.06, 19.02, 18.99, 19.01, 19.05, 19.08, 19.05, 18.98, 18.88, 18.79, 18.73, 18.7, 18.7, 18.69, 18.67,
  18.56,
];
function kerb(u: number) {
  const k = Math.max(0, Math.min(levels.length - 1.001, 22 + u / 10));
  const i = Math.floor(k);
  return levels[i] + (levels[i + 1] - levels[i]) * (k - i);
}

export function market(id: number, year: number, far = false) {
  const plot = marketPlot(id, year);
  if (!plot) return;
  if (id === 15845 || id === 16396 || (id === 42586 && year < 1918)) return yard(id, year, far);
  const centre: Vec2 = [plot[3], plot[4]],
    floor = plot[5];
  if (id === 41773) return tower(centre, year < 1920, far);
  if (id === 16672) return works(centre, far);
  const m = new Mesh(),
    walls: Vec2[][] = [];
  const photo = year >= 1895 && year < 1905,
    trading = year >= 1895 && year < 1918;
  // South of Rozhdestvenskaya the line of the frontage turns towards
  // the eastern wall. These two lots follow their own survey bearings.
  const along = id === 16378 ? [103.09, 1.56, 0.307] : id === 16377 ? [151.31, 20.64, 0.316] : undefined;
  const project = (u: number, v: number): Vec2 => {
    if (!along) return street(u, v);
    const [x, y, a] = along;
    return street(x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a));
  };
  const xy = (u: number, v: number, z: number): Vec => {
    const [x, y] = project(u, v);
    return [x - centre[0], y - centre[1], z];
  };
  function rect(l: number, r: number, d: number, t: number) {
    walls.push([project(l, d), project(r, d), project(r, t), project(l, t)]);
  }
  function pavement(l: number, r: number) {
    if (year < 1895 || year >= 1930) return;
    const n = Math.ceil((r - l) / (far ? 4.7 : 1.04));
    for (let i = 0; i < n; i++) {
      const a = l + ((r - l) * i) / n,
        b = l + ((r - l) * (i + 1)) / n;
      const at = (u: number, v: number, dz = 0) => xy(u, v, kerb(u) - floor + 0.137 + dz);
      const tone = shade(stone, 1.14 + 0.027 * Math.sin(i * 37));
      m.quad(at(a, -2.61), at(b, -2.61), at(b, 0), at(a, 0), tone);
      if (!far) {
        m.quad(
          at(a, -2.83),
          at(b, -2.83),
          at(b, -2.61),
          at(a, -2.61),
          shade(tone, 1.18 + 0.09 * Math.sin(i))
        );
        m.quad(at(a, -2.83, -0.25), at(b, -2.83, -0.25), at(b, -2.83), at(a, -2.83), stone);
        m.quad(
          at(a, -2.83, 0.004),
          at(a + 0.018, -2.83, 0.004),
          at(a + 0.018, -2.61, 0.004),
          at(a, -2.61, 0.004),
          shade(stone, 0.58)
        );
      }
    }
    if (year >= 1918) return;
    const count = Math.floor((r - l) / 3.45);
    for (let i = 0; i < count; i++) {
      const u = l + ((i + 0.5) * (r - l)) / count;
      if (u > -5 && u < 0) continue;
      const [x, y, z] = xy(u, -2.54, kerb(u) - floor + 0.118);
      m.turn(
        x,
        y,
        [
          [z, 0.152, stone],
          [z + 0.1, 0.146, stone],
          [z + 0.55, 0.098, stone],
          [z + 0.592, 0.114, stone],
          [z + 0.65, 0, shade(stone, 1.19)],
        ],
        far ? 4 : 7
      );
      rect(u - 0.12, u + 0.12, -2.66, -2.42);
    }
  }

  // A range can have a skew back wall or a clipped street corner. Roof
  // ridges run parallel to the street except on the wings around the court.
  function body(
    l: number,
    r: number,
    depth: number,
    h: number,
    bays: number,
    style: Style,
    wall: Vec,
    metal: Vec = zinc,
    roof: Roof = 'hip',
    v = 0,
    backL = l,
    backR = r,
    cut = 0
  ) {
    const w = r - l,
      origin: Vec2 = [l, v];
    const front = new Front(m, far, centre, origin, [r, v], project);
    const p = front.point,
      panel = front.panel.bind(front);
    const gallery = style === 'open',
      gate = style === 'gate',
      ruin = style === 'ruin';
    const tall = h > 10;
    const setback = gallery ? 2.16 : 0;
    const sep = 4.18,
      bay = w / bays;
    const shaft = (a: number, b: number) => {
      panel(a, b, -0.7, sep, 0, wall);
      panel(a, b, -0.65, 0.51, -0.052, stone);
      if (!far) panel(a, b, 0.51, 0.594, -0.09, shade(stone, 1.2), surface.matte, 0.09);
    };
    const portal = l === -216.45 ? 2.65 : w - 2.65;
    if (gallery) {
      const points: Vec2[] = [
        [l, v + setback],
        [r, v + setback],
      ];
      if (cut > 0) points.push([r + cut * 0.734, v + cut]);
      points.push([backR, v + depth], [backL, v + depth]);
      if (cut < 0) points.push([l + cut, v - cut]);
      walls.push(points.map(([a, b]) => project(a, b)));
      panel(0, w, -0.74, sep, setback, shade(wall, 0.57));
      m.quad(p(0, 0, sep), p(0, setback, sep), p(w, setback, sep), p(w, 0, sep), shade(stone, 0.69));
      m.quad(p(0, 0, 0.24), p(w, 0, 0.24), p(w, setback, 0.24), p(0, setback, 0.24), stone);
      panel(0, w, -0.55, 0.24, 0, stone);
      const edge = Math.min(0.437, bay * 0.137);
      for (let j = 0; j <= bays; j++) {
        const a = Math.max(0, j * bay - edge),
          b = Math.min(w, j * bay + edge);
        rect(l + a, l + b, v, v + 0.62);
        shaft(a, b);
        panel(a, b, -0.6, 2.38, 0.62, shade(wall, 0.7));
        panel(a - 0.07, b + 0.07, 0.48, 0.64, -0.109, ivory, surface.matte, 0.17);
        if (j === bays) break;
        const x = (j + 0.5) * bay;
        front.arch(x, bay * 0.5 - edge, 2.29, Math.min(1.47, bay * 0.34), sep, 0.62, wall);
        if (!far) {
          panel(a, b, 2.29, sep, 0.62, shade(wall, 0.69));
          // Return the underside of the gallery ceiling to the back wall.
          for (const k of [a, b])
            m.quad(p(k, 0.62, 2.29), p(k, 0.62, sep), p(k, 0, sep), p(k, 0, 2.29), wall);
        }
      }
    } else if (gate) {
      const radius = 1.575;
      rect(l, l + portal - radius, v, v + depth);
      walls.push([
        street(l + portal + radius, v),
        street(r, v),
        street(backR, v + depth),
        street(l + portal + radius, v + depth),
      ]);
      shaft(0, portal - radius);
      shaft(portal + radius, w);
      front.arch(portal, radius, 2.49, 1.345, sep, depth, wall);
      m.quad(
        p(portal - radius, 0, 0.12),
        p(portal + radius, 0, 0.12),
        p(portal + radius, depth, 0.12),
        p(portal - radius, depth, 0.12),
        stone
      );
    } else if (ruin) panel(0, w, -0.72, h, 0, wall);
    else shaft(0, w);
    if (!ruin) {
      panel(0, w, sep, h, 0, wall);
      panel(0, w, sep - 0.115, sep + 0.12, -0.159, ivory, surface.matte, 0.176);
      if (!far) {
        panel(0, w, sep + 0.2, sep + 0.29, -0.081, ivory, surface.matte, 0.1);
        panel(0, w, h - 0.43, h - 0.34, -0.13, ivory, surface.matte, 0.135);
      }
      panel(-0.035, w + 0.035, h - 0.26, h, -0.285, ivory, surface.matte, 0.312);
      if (tall) panel(0, w, 7.99, 8.18, -0.127, ivory, surface.matte, 0.15);
      const axes = style === 'plain' || gate || style === 'arched' ? bays : bays * 2;
      for (let j = 0; j < axes; j++) {
        const x = ((j + 0.5) * w) / axes;
        for (let k = 0; k <= (tall ? 1 : 0); k++)
          front.sash(
            x,
            5.08 + k * 3.59,
            (k ? h : tall ? 7.93 : h) - 1.04,
            Math.min(1.32, (0.5 * w) / axes),
            style === 'arched' || style === 'loft' || (l === -142.96 && year >= 1880)
          );
        if (style === 'arched' && photo && j !== 1) front.awning(x, h - 2.24, 1.49, true);
      }
      for (let i = 0; i <= bays; i++) {
        const x = i * bay;
        if (!far && (gallery || i === 0 || i === bays || style === 'loft')) {
          panel(
            Math.max(0, x - 0.177),
            Math.min(w, x + 0.177),
            4.31,
            h - 0.26,
            -0.094,
            ivory,
            surface.matte,
            0.1
          );
          panel(
            Math.max(0, x - 0.238),
            Math.min(w, x + 0.238),
            h - 0.61,
            h - 0.38,
            -0.16,
            ivory,
            surface.matte,
            0.17
          );
        }
        if (i === bays || style === 'plain') continue;
        const u = x + bay * 0.5;
        if (gate && Math.abs(u - portal) < 2.13) continue;
        const entry = i % 2 === 1;
        front.stall(u, Math.min(2.84, bay * 0.72), setback, entry);
        if (trading && style === 'arched') {
          if (i === 1) {
            front.canopy(u);
            for (const sign of [-1, 1])
              rect(l + u + sign * 1.175 - 0.06, l + u + sign * 1.175 + 0.06, -2.09, -1.97);
          } else if (photo) front.awning(u, 2.63, Math.min(2.2, bay * 0.8), false);
        }
      }
      if (style === 'plain' && !far)
        for (let j = 0; j < bays; j++) front.sash((j + 0.5) * bay, 0.94, 3.3, 1.23);
      if (roof === 'attic') {
        const cx = w / 2,
          k = Math.min(3.37, w * 0.31);
        panel(cx - k, cx + k, h, h + 0.65, -0.108, wall, surface.matte, 0.35);
        panel(cx - k - 0.095, cx + k + 0.095, h + 0.58, h + 0.77, -0.21, ivory, surface.matte, 0.5);
        m.triangle(
          p(cx - k * 0.72, -0.12, h + 0.76),
          p(cx + k * 0.72, -0.12, h + 0.76),
          p(cx, -0.12, h + 1.54),
          ivory
        );
        m.tube(p(cx, -0.13, h + 0.84), p(cx, -0.159, h + 0.84), 0.235, 0, iron, surface.iron, 12);
        if (!far)
          for (const u of [cx - k, cx + k])
            panel(u - 0.23, u + 0.23, h, h + 0.89, -0.184, ivory, surface.matte, 0.49);
      }
      if (!far && style !== 'plain') {
        const x = w - 0.29;
        m.tube(p(x, -0.139, 0.49), p(x, -0.139, h - 0.1), 0.072, 0.066, iron, surface.iron, 6);
        m.tube(p(x, -0.139, 0.49), p(x, -0.389, 0.36), 0.07, 0.08, iron, surface.iron, 6);
      }
    }
    const corners: Vec2[] = [
      [l, v],
      [r, v],
    ];
    if (cut > 0) corners.push([r + cut * 0.734, v + cut]);
    corners.push([backR, v + depth], [backL, v + depth]);
    if (cut < 0) corners.push([l + cut, v - cut]);
    if (!gallery && !gate) walls.push(corners.map(([a, b]) => project(a, b)));
    for (let j = 1; j < corners.length; j++) {
      const side = new Front(m, far, centre, corners[j], corners[(j + 1) % corners.length], project);
      const len = side.width;
      const band = side.panel.bind(side);
      if (gate && j === 2) {
        band(0, backR - l - portal - 1.575, -0.6, sep, 0, wall);
        band(backR - l - portal + 1.575, len, -0.6, sep, 0, wall);
        band(0, len, sep, h, 0, wall);
      } else band(0, len, -0.71, h, 0, shade(wall, 0.93));
      if (ruin) continue;
      band(0, len, h - 0.235, h, -0.14, ivory, surface.matte, 0.145);
      const balcony = year >= 1880 && year < 1918 && cut < 0 && j === 4;
      if (balcony) side.balcony(0, len, sep + 0.085);
      const clipped = (cut < 0 && j === 4) || (cut > 0 && j === 1);
      const flank = (cut !== 0 && j === 3) || (l === -142.96 && j === 1) || (cut > 0 && j === 2);
      if (clipped || flank || (!far && j === 2 && !gate)) {
        const n = Math.max(1, Math.floor(len / 2.95));
        for (let i = 0; i < n; i++) {
          const x = ((i + 0.5) * len) / n;
          if (clipped || flank) side.stall(x, Math.min(2.15, len / n - 0.46), 0, i % 2 === 0);
          side.sash(x, balcony ? 4.27 : 5, h - 0.93, 1.27, clipped);
        }
      }
    }
    if (ruin) return;
    const corners3 = corners.map(([x, y]) => xy(x, y, h));
    const ridge = h + Math.min(3.02, depth * 0.224);
    const inset = roof === 'gable' ? 0 : Math.min(w * 0.35, depth * 0.37);
    const left = p(inset, depth * 0.5, ridge),
      right = p(w - inset, depth * 0.5, ridge);
    const [a, b] = corners3,
      rear = cut > 0 ? 3 : 2;
    const c = corners3[rear],
      d = corners3[rear + 1];
    m.quad(a, b, right, left, metal, surface.sheet);
    m.quad(c, d, left, right, shade(metal, 0.94), surface.sheet);
    for (let j = 1; j < corners.length; j++) {
      if (j === rear) continue;
      const tip = j < rear ? right : left;
      m.triangle(
        corners3[j],
        corners3[(j + 1) % corners.length],
        tip,
        roof === 'gable' ? wall : metal,
        roof === 'gable' ? surface.matte : surface.sheet
      );
    }
    if (far) return;
    m.tube(left, right, 0.067, 0.067, metal, surface.sheet, 5);
    for (let x = 0.62; x < w; x += 0.82) {
      const u = inset + (x * (w - 2 * inset)) / w;
      m.tube(p(x, 0, h), p(u, depth * 0.5, ridge), 0.016, 0.016, shade(metal, 1.23), surface.sheet, 3);
    }
    for (let x = w * 0.31; x < w; x += 19) {
      const [cx, cy] = p(x, depth * 0.52, ridge);
      m.box([cx, cy, ridge - 0.285], [0.53, 0.61, 2.33], shade(wall, 0.93));
      m.box([cx, cy, ridge + 0.815], [0.66, 0.74, 0.19], stone);
      m.box([cx, cy, ridge + 0.96], [0.58, 0.65, 0.107], iron, surface.iron);
    }
    if (w > 12 && style !== 'plain') {
      const u = w * 0.535;
      const a = p(u - 0.762, 1.26, h + 0.38),
        b = p(u + 0.762, 1.26, h + 0.38),
        c = p(u, 1.26, h + 1.47),
        q = p(u, depth * 0.39, h + 1.41);
      m.triangle(a, b, c, wall);
      m.triangle(a, c, q, metal, surface.sheet);
      m.triangle(c, b, q, metal, surface.sheet);
      panel(u - 0.34, u + 0.34, h + 0.57, h + 1.03, 1.249, wood, surface.wood);
    }
  }

  switch (id) {
    case 18933: {
      // Uzdyanoy Row. The postcard distinguishes short neighbouring
      // fronts, with matching three-axis elevations and upper sunshades.
      const early = year < 1880;
      if (year === 1918 || year === 1919) body(-216.45, -196, 11.43, 3.82, 1, 'ruin', stone);
      else body(-216.45, -196, 11.43, 8.29, 8, 'gate', lime, zinc, 'attic');
      body(-196, -179.38, 11.53, 8.66, 4, early ? 'open' : 'shop', straw, verdigris, 'attic');
      body(-179.38, -168.14, 11.47, 8.13, 3, early ? 'open' : 'arched', rose, shade(zinc, 0.8), 'gable');
      body(-168.14, -156.49, 11.57, 8.58, 3, early ? 'open' : 'arched', lime, iron, 'attic');
      pavement(-216.45, -156.49);
      break;
    }
    case 18951:
    case 15605:
      body(-152.63, -143.12, 5.08, 8.67, 3, year < 1880 ? 'open' : 'arched', straw, zinc, 'attic');
      body(-142.96, -123.81, 14.4, 8.41, 4, 'open', lime, zinc, 'gable');
      body(-123.81, -111.1, 14.33, 7.99, 4, year < 1880 ? 'open' : 'arched', straw, shade(zinc, 1.16));
      body(-119.14, -108.97, 19.7, 7.85, 4, 'plain', straw, zinc, 'hip', 14.38);
      pavement(-152.63, -111.1);
      break;
    case 16381:
      body(-81, -60.6, 15.77, 8.84, 5, 'open', straw, shade(zinc, 0.84), 'hip', 0, -84.4, -60.6, -4.56);
      body(-60.6, -37.4, 15.65, 8.32, 6, 'open', lime, verdigris);
      body(
        -37.4,
        -20.28,
        15.67,
        8.95,
        4,
        year < 1880 ? 'open' : 'shop',
        pearl,
        zinc,
        'gable',
        0,
        -37.4,
        -20.28
      );
      body(-20.28, 0, 7.55, 9.12, 10, 'gate', lime, shade(zinc, 0.85), 'hip', 0, -20.28, -0.77);
      body(-83.9, -65.62, 18.17, 7.92, 6, 'plain', lime, iron, 'hip', 15.8);
      body(-65.62, -27.23, 10.48, 7.73, 12, 'plain', straw, zinc, 'gable', 15.8);
      body(-27.23, -12.86, 24.07, 8.1, 4, 'plain', pearl, iron, 'hip', 15.8, -26.91, -12.46);
      pavement(-81, 0);
      break;
    case 14481:
    case 16395:
      body(
        0,
        12.56,
        16.7,
        year < 1880 ? 8.23 : 12.03,
        3,
        year < 1880 ? 'open' : 'loft',
        apricot,
        zinc,
        'hip',
        0,
        -1.64,
        10.67
      );
      pavement(0, 12.56);
      break;
    case 14515:
    case 15627:
      body(12.56, 21.08, 16.54, 8.62, 2, 'open', pearl, verdigris, 'hip', 0, 10.71, 21.1);
      pavement(12.56, 21.08);
      break;
    case 16394:
      body(29.27, 43.3, 16.23, 8.85, 4, 'open', straw, iron, 'attic', 0, 29.3, 41.51);
      pavement(29.27, 43.3);
      break;
    case 15626:
      body(43.3, 59.1, 16.01, 8.55, 4, 'open', lime, zinc, 'gable', 0, 41.62, 54.04);
      pavement(43.3, 59.1);
      break;
    case 19039:
      body(62.33, 79.7, 15.96, 8.15, 3, 'open', apricot, verdigris, 'hip', 0, 57.32, 77.57, 2.9);
      pavement(62.33, 79.7);
      break;
    case 16378:
      body(0, 17.26, 49.94, 8.8, 4, 'open', lime, zinc, 'hip');
      break;
    case 16377:
      body(0, 50.34, 10.58, 12.09, 8, 'loft', lime, iron, 'hip');
      break;
    case 42586:
      // After July 1918 only parts of the masonry are indicated. The
      // photographs do not give a bay-by-bay chronology of dismantling.
      for (const [a, b, h] of [
        [-71, -59, 4.35],
        [-53, -35, 5.2],
        [-34, -16, 4.43],
        [-11, 1, 3.98],
      ]) {
        body(a, b, 3.6, h, 1, 'ruin', shade(stone, 1.18), iron, 'hip', -34.81);
        for (let x = a; x < b; x += 4.13) {
          const [u, v] = xy(x, -26.67, 0);
          m.box([u, v, 1.48], [0.89, 0.94, 3.61], stone);
          rect(x - 0.64, x + 0.64, -27.3, -26.04);
        }
      }
  }
  if (trading && (id === 16381 || id === 16394)) {
    const u = id === 16381 ? -33 : 36,
      v = -3.87;
    handcart(new Front(m, far, centre, [u - 1.26, v], [u + 1.26, v]), kerb(u) - floor + 0.01);
    rect(u - 1.26, u + 1.26, v - 0.77, v + 0.77);
    rect(u + 1.26, u + 3.46, v - 0.43, v + 0.43);
  }
  return { data: m.data, walls };
}
