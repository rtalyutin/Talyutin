import { type Mesh, type Vec, shade, surface } from './geometry.ts';
import { paint } from './structures.ts';
import { type Site, white } from './scenery.ts';

type Outline = [x: number, y: number, width: number, depth: number, radius: number];
const chalk: Vec = [0.948, 0.99, 0.971];
const rubber: Vec = [0.157, 0.499, 0.378];
const ink: Vec = [0.114, 0.291, 0.295];

// Parallel outlines keep lane widths constant through the bends.
// The first and last samples on a semicircle coincide when width == 2r.
function perimeter([x, y, w, d, r]: Outline, z: number, inset = 0): Vec[] {
  const points: Vec[] = [];
  const sides = r > 5 ? 12 : 5;
  for (let corner = 0; corner < 4; corner++) {
    const u = x + (corner === 0 || corner === 3 ? 1 : -1) * (w / 2 - r);
    const v = y + (corner < 2 ? 1 : -1) * (d / 2 - r);
    for (let i = 0; i <= sides; i++) {
      if (i === sides && ((corner % 2 === 1 && d === 2 * r) || (corner % 2 === 0 && w === 2 * r))) continue;
      const t = ((corner + i / sides) * Math.PI) / 2;
      points.push([u + (r - inset) * Math.cos(t), v + (r - inset) * Math.sin(t), z]);
    }
  }
  return points;
}

export function pad(m: Mesh, shape: Outline, z: number, c: Vec) {
  const edge = perimeter(shape, z);
  for (const [i, p] of edge.entries()) m.triangle([shape[0], shape[1], z], edge.at(i - 1)!, p, c);
}
export function line(m: Mesh, shape: Outline, z: number, offset = 0, width = 0.114, c = chalk) {
  const a = perimeter(shape, z, offset),
    b = perimeter(shape, z, offset + width);
  for (const [i, p] of a.entries()) m.quad(a.at(i - 1)!, p, b[i], b.at(i - 1)!, c);
}
export function eave(m: Mesh, shape: Outline, z: number) {
  const edge = perimeter(shape, z - 0.34);
  const lip = perimeter(shape, z + 0.113, -0.119);
  const crown = perimeter(shape, z + 0.32, 0.147);
  for (const [i, p] of edge.entries()) {
    m.triangle([shape[0], shape[1], z - 0.34], p, edge.at(i - 1)!, paint.wood, surface.wood);
    m.quad(edge.at(i - 1)!, p, lip[i], lip.at(i - 1)!, white);
    m.quad(lip.at(i - 1)!, lip[i], crown[i], crown.at(i - 1)!, chalk);
    m.triangle([shape[0], shape[1], z + 0.425], crown.at(i - 1)!, crown[i], shade(white, 0.95));
  }
}

function stripe(m: Mesh, x: number, y: number, width: number, depth: number, z: number) {
  const a = x - width / 2,
    b = x + width / 2,
    c = y - depth / 2,
    d = y + depth / 2;
  m.quad([a, c, z], [b, c, z], [b, d, z], [a, d, z], chalk);
}
function goal(site: Site, x: number, sign: number, width: number) {
  const m = site.mesh,
    h = width > 5 ? 2.45 : 2.08;
  const post = (a: Vec, b: Vec) => m.tube(a, b, 0.068, 0.068, white, surface.iron, 5);
  for (const y of [-width / 2, width / 2]) {
    post([x, y, 0.09], [x, y, h]);
    post([x, y, h], [x + sign * 1.12, y, 0.21]);
    site.block(x, y, 0.23, 0.23);
  }
  post([x, -width / 2, h], [x, width / 2, h]);
  for (let y = -width / 2 + 0.24; y < width / 2; y += 0.32)
    m.tube([x, y, h], [x + sign * 1.12, y, 0.21], 0.015, 0.015, white, surface.matte, 3);
  for (let f = 0.15; f < 1; f += 0.15) {
    const u = x + sign * f * 1.12,
      z = h - (h - 0.21) * f;
    m.tube([u, -width / 2, z], [u, width / 2, z], 0.016, 0.016, white, surface.matte, 3);
  }
}
function pitch(site: Site, x: number, w: number, d: number, posts: boolean) {
  const m = site.mesh;
  const z = 0.326;
  line(m, [x, 0, w, d, 0.18], z);
  line(m, [x, 0, d * 0.343, d * 0.343, d * 0.1715], z);
  stripe(m, x, 0, 0.14, d, z + 0.007);
  for (const s of [-1, 1]) {
    const end = x + s * w * 0.5;
    const inset = w * 0.13;
    for (const t of [-1, 1]) stripe(m, end - (s * inset) / 2, t * d * 0.244, inset, 0.14, z);
    stripe(m, end - s * inset, 0, 0.14, d * 0.49, z);
    pad(m, [end - s * w * 0.081, 0, 0.48, 0.48, 0.24], z, chalk);
    if (posts) goal(site, end, s, d * 0.183);
  }
}

export function earlyField(site: Site, tennis: boolean) {
  const m = site.mesh;
  pad(m, [0, 0, 115, 43, 11], 0.119, tennis ? [0.528, 0.538, 0.542] : [0.466, 0.467, 0.326]);
  pad(m, [0, 0, 112, 41, 11], 0.16, tennis ? [0.423, 0.444, 0.473] : [0.608, 0.494, 0.362]);
  if (!tennis) {
    for (let i = 0; i < 6; i++)
      pad(
        m,
        [-41 + i * 15.3, 1.3 * Math.sin(i * 2), 25, 31 - i, 7],
        0.18 + i * 0.006,
        shade([0.67, 0.554, 0.408], 0.965 + 0.05 * Math.sin(i * 7))
      );
    pitch(site, 0, 85, 35, true);
    return;
  }
  // The repeated nets and doubles alleys are visible in the 1993 view.
  for (const x of [-36, -12, 12, 36]) {
    pad(m, [x, 0, 22.64, 34, 0.43], 0.2, [0.387, 0.433, 0.404]);
    line(m, [x, 0, 11.02, 23.78, 0.16], 0.287);
    line(m, [x, 0, 8.23, 12.8, 0.16], 0.287);
    for (const dx of [-4.115, 4.115]) stripe(m, x + dx, 0, 0.112, 23.8, 0.292);
    stripe(m, x, 0, 0.12, 12.8, 0.292);
    for (const s of [-1, 1]) {
      m.box([x + s * 6.38, 0, 0.764], [0.095, 0.103, 1.34], ink);
      m.box([x + s * 6.714, 0, 0.453], [0.9, 0.61, 0.41], paint.stone);
    }
    m.box([x, 0, 0.834], [12.72, 0.035, 0.828], shade(ink, 1.157));
    m.box([x, 0, 1.293], [12.88, 0.073, 0.09], white);
    site.block(x, 0, 13, 0.28);
  }
}

// The pre-renovation photo shows worn dark surfacing with a blue-green
// track. Concert equipment and painted festival decorations were temporary.
export function oldTrack(site: Site) {
  const m = site.mesh;
  const outline: Outline = [0, 0, 115.5, 42.6, 20.7];
  pad(m, [0, 0, 116, 43, 11.5], 0.103, [0.501, 0.514, 0.492]);
  pad(m, outline, 0.136, [0.238, 0.377, 0.379]);
  for (let i = 0; i < 5; i++) {
    const colour = shade([0.546, 0.666, 0.643], i % 2 ? 0.825 : 1);
    line(m, outline, 0.178, 0.42 + i * 1.12, 0.081, colour);
  }
  pad(m, [0, 0, 105.5, 32.6, 15.7], 0.19, [0.423, 0.371, 0.352]);
  for (const s of [-1, 1]) {
    pad(m, [s * 34, 0, 28.16, 28.16, 14.08], 0.217, [0.282, 0.412, 0.303]);
    line(m, [s * 34, 0, 27.5, 27.5, 13.75], 0.239, 0, 0.115, [0.726, 0.68, 0.531]);
  }
  pad(m, [0, 0, 46, 26, 0.42], 0.24, [0.294, 0.381, 0.349]);
  pitch(site, 0, 38, 19, false);
}

export function athletics(site: Site) {
  const m = site.mesh;
  pad(m, [0, 0, 116, 43, 11.5], 0.102, [0.599, 0.751, 0.635]);
  const oval: Outline = [-9, 0, 97, 37.6, 18.8];
  pad(m, oval, 0.15, rubber);
  for (let i = 0; i < 5; i++) line(m, oval, 0.245, i * 1.103, 0.097);
  for (const s of [-1, 1])
    for (let i = 0; i < 4; i++) stripe(m, -26 - i, s * (18.25 - 1.1 * i), 0.137, 1.1, 0.257);
  pad(m, [-9, 0, 88.3, 28.9, 14.45], 0.201, [0.172, 0.516, 0.696]);
  pad(m, [-24.9, 0, 49.8, 28.76, 14.38], 0.236, [0.067, 0.628, 0.659]);
  for (const y of [-8, 8]) pad(m, [-36, y, 11.6, 11.6, 5.8], 0.257, [0.156, 0.486, 0.718]);
  pitch(site, -25.5, 36, 19, false);
  pad(m, [12.8, 0, 41, 28.79, 14.395], 0.262, [0.979, 0.73, 0.11]);
  pad(m, [10.1, 0, 18.12, 18.12, 9.06], 0.286, [0.994, 0.662, 0.093]);
  line(m, [10.1, 0, 14.7, 14.7, 7.35], 0.319);
  line(m, [10.1, 0, 12.13, 12.13, 6.065], 0.319);
  // A low circular climbing net, inset from the running lanes.
  const at = (i: number, z: number): Vec => [
    10.1 + Math.cos((i * Math.PI) / 12) * 5.13,
    Math.sin((i * Math.PI) / 12) * 5.13,
    z,
  ];
  for (let i = 0; i < 24; i++) {
    const colour: Vec = [0.065, 0.436, 0.231];
    m.tube(at(i, 3.187), at(i + 1, 3.187), 0.137, 0.137, colour, surface.iron, 6);
    if (i % 4 === 0) {
      const p = at(i, 0.254);
      m.tube(p, at(i, 3.187), 0.131, 0.109, colour, surface.iron, 6);
      site.block(p[0], p[1], 0.28, 0.28);
    }
    if (i % 8 >= 5) continue;
    m.tube(at(i, 0.27), at(i, 3.15), 0.041, 0.041, paint.iron, surface.iron, 4);
    if (i % 8 < 4)
      for (let j = 1; j <= 5; j++)
        m.tube(at(i, 0.26 + j * 0.47), at(i + 1, 0.26 + j * 0.47), 0.038, 0.038, ink, surface.iron, 4);
  }
}
