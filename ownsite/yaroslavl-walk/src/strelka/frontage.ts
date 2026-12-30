import type { Point } from './plan.ts';
import { type Support, support } from './alignment.ts';
import { Mesh, shade, surface, type Vec } from './geometry.ts';
import { paint, project, rectangle, hip, type Registration, type Structure } from './structures.ts';

const { stone, chalk, plaster, panes, iron, wood } = paint;
export const ochre: Vec = [0.88, 0.715, 0.504];
export const biscuit: Vec = [0.847, 0.774, 0.629];
export const coral: Vec = [0.81, 0.577, 0.455];
export const zinc: Vec = [0.349, 0.404, 0.421];
export const verdigris: Vec = [0.237, 0.419, 0.377];
export const bays = (n: number, pitch: number, centre = 0) =>
  Array.from({ length: n }, (_, i) => centre + (i - (n - 1) * 0.5) * pitch);

// A face runs from the observer's left to right with the building behind
// it. Height is measured from the local plinth, depth out towards the street.
export class Face {
  readonly mesh: Mesh;
  readonly at: (x: number, y: number, h: number) => Vec;
  constructor(mesh: Mesh, centre: Point, angle = 0) {
    this.mesh = mesh;
    const c = Math.cos(angle),
      s = Math.sin(angle);
    this.at = (x, d, h) => [centre[0] + x * c + d * s, centre[1] + x * s - d * c, h];
  }
  panel(x: number, d: number, z: number, w: number, h: number, tone: Vec) {
    const u = w / 2,
      v = h / 2,
      p = this.at;
    this.mesh.quad(p(x - u, d, z - v), p(x + u, d, z - v), p(x + u, d, z + v), p(x - u, d, z + v), tone);
  }
  // Sloping returns on projecting architraves also read at glancing angles.
  trim(x: number, z: number, w: number, h: number, d: number, c: Vec) {
    const p = this.at,
      u = w / 2,
      v = h / 2,
      m = this.mesh;
    // A long thin cornice seen edge-on can collapse to a fraction of a
    // pixel. On SwiftShader a single 37 m sliver at the council house
    // wrote a depth in front of the lyceum, 100 m nearer the camera.
    // Split in the facade frame, sharing edges without internal end caps.
    const n = Math.ceil(w / 4);
    for (let i = 0; i < n; i++) {
      const a = x - u + (w * i) / n,
        b = x - u + (w * (i + 1)) / n;
      m.quad(p(a, d, z - v), p(b, d, z - v), p(b, d, z + v), p(a, d, z + v), c);
      m.quad(p(a, d, z + v), p(b, d, z + v), p(b, 0, z + v), p(a, 0, z + v), shade(c, 1.04));
      m.quad(p(a, 0, z - v), p(b, 0, z - v), p(b, d, z - v), p(a, d, z - v), shade(c, 0.74));
    }
    for (const s of [-1, 1]) {
      const a = x + s * u;
      m.quad(p(a, d, z - v * s), p(a, 0, z - v * s), p(a, 0, z + v * s), p(a, d, z + v * s), shade(c, 0.9));
    }
  }
  window(x: number, z: number, w: number, h: number, style: 'arched' | 'square' | 'plain' = 'square') {
    const arch = style === 'arched',
      simple = style === 'plain';
    const rise = arch ? w * 0.48 : 0;
    const top = z + h * 0.5 - rise,
      bottom = z - h * 0.5;
    const field = h - rise;
    const glass = shade(panes, 0.92 + 0.055 * Math.sin(x * 3 + z));
    const frame = simple ? plaster : chalk;
    const offset = simple ? 0.053 : 0.098;
    const p = this.at;
    if (simple) this.panel(x, offset, (top + bottom) / 2, w + 0.185, field + 0.214, frame);
    else this.trim(x, (top + bottom) / 2, w + 0.264, field + 0.22, offset, frame);
    this.panel(x, offset + 0.014, (top + bottom) / 2, w, field, glass);
    if (arch) {
      for (let i = 0; i < 10; i++) {
        const t = (i * Math.PI) / 10,
          q = t + Math.PI / 10;
        const at = (a: number, r: number, d: number) =>
          p(x + w * r * Math.cos(a), d, top + rise * 2 * r * Math.sin(a));
        this.mesh.quad(
          at(t, 0.48, offset + 0.013),
          at(t, 0.619, offset + 0.013),
          at(q, 0.619, offset + 0.013),
          at(q, 0.48, offset + 0.013),
          chalk
        );
        this.mesh.triangle(
          p(x, offset + 0.019, top),
          at(t, 0.5, offset + 0.019),
          at(q, 0.5, offset + 0.019),
          glass
        );
        this.mesh.quad(
          at(t, 0.619, offset + 0.013),
          at(t, 0.619, 0),
          at(q, 0.619, 0),
          at(q, 0.619, offset + 0.013),
          plaster
        );
      }
      this.trim(x, top + rise + 0.09, 0.226, 0.255, 0.188, plaster);
    }
    if (h > 1.3) {
      this.panel(x, offset + 0.034, top - (arch ? 0 : field * 0.31), w, 0.056, plaster);
      this.panel(x, offset + 0.038, z, 0.053, h, shade(plaster, 0.9));
    }
    if (!simple) {
      this.trim(x, bottom - 0.118, w + 0.406, 0.122, 0.199, stone);
      if (!arch) this.trim(x, top + 0.161, w + 0.421, 0.124, 0.168, frame);
    }
  }
  door(x: number, z: number, w: number, h: number) {
    this.trim(x, z + h * 0.5, w + 0.37, h + 0.29, 0.133, chalk);
    this.panel(x, 0.158, z + h * 0.5, w, h, shade(wood, 0.63));
    for (const sign of [-1, 1]) {
      for (let n = 0; n < 3; n++) {
        const v = z + (h * (n + 0.5)) / 3;
        this.panel(x + sign * w * 0.25, 0.179, v, w * 0.38, h * 0.263, wood);
        this.panel(x + sign * w * 0.25, 0.191, v, w * 0.323, h * 0.224, shade(wood, 0.779));
      }
      this.panel(x + sign * w * 0.084, 0.206, z + 1.068, 0.064, 0.151, iron);
    }
  }
  pediment(x: number, z: number, w: number, h: number, c: Vec) {
    const p = this.at,
      m = this.mesh;
    this.trim(x, z, w + 0.289, 0.223, 0.326, chalk);
    m.triangle(p(x - w / 2, 0.132, z), p(x + w / 2, 0.132, z), p(x, 0.132, z + h), c);
    for (const s of [-1, 1]) {
      const a = p(x + w * 0.5 * s, 0.196, z),
        b = p(x, 0.196, z + h);
      m.tube(a, b, 0.146, 0.146, chalk, surface.matte, 6);
      m.tube(
        p(x + w * 0.5 * s, 0.246, z + 0.108),
        p(x, 0.246, z + h + 0.108),
        0.055,
        0.055,
        iron,
        surface.iron,
        5
      );
    }
  }
}

export class House {
  readonly m = new Mesh();
  readonly walls: Point[][] = [];
  readonly centre: Point;
  readonly angle: number;
  readonly floor: number;
  readonly world: (x: number, y: number) => Point;
  readonly registration: Registration;
  constructor(registration: Registration, level: Support, angle: number, centre = registration.source) {
    this.registration = registration;
    this.centre = centre;
    this.angle = angle;
    this.floor = support(level, centre);
    this.world = project(centre, angle);
  }
  finish(): Structure {
    return {
      ...this.registration,
      centre: this.centre,
      angle: this.angle,
      floor: this.floor,
      walls: this.walls,
      data: this.m.data,
    };
  }
  wall(x: number, y: number, w: number, d: number) {
    this.walls.push(rectangle(this.world(x, y), this.angle, w, d));
  }
  body(x: number, y: number, w: number, d: number, h: number, c: Vec) {
    this.wall(x, y, w + 0.222, d + 0.222);
    const m = this.m;
    m.box([x, y, -0.235], [w + 0.143, d + 0.143, 1.65], stone);
    m.box([x, y, 0.602], [w + 0.221, d + 0.221, 0.182], shade(stone, 1.14));
    m.box([x, y, h * 0.5 + 0.207], [w, d, h - 0.563], c);
    m.box([x, y, h - 0.294], [w + 0.235, d + 0.235, 0.192], shade(chalk, 0.92));
    m.box([x, y, h - 0.113], [w + 0.452, d + 0.452, 0.198], chalk);
    m.box([x, y, h - 0.511], [w + 0.135, d + 0.135, 0.074], plaster);
    return new Face(m, [x, y - d / 2]);
  }
  ridge(x: number, y: number, w: number, d: number, eaves: number, rise: number, c: Vec, stacks: number) {
    hip(this.m, [x, y, eaves + 0.071], w + 0.764, d + 0.746, rise - 0.071, c);
    const span = Math.max(w, d);
    for (const u of bays(stacks, Math.min(span / Math.max(stacks, 1), span * 0.52)))
      this.chimney(x + (w >= d ? u : w * 0.14), y + (w >= d ? d * 0.14 : u), eaves + rise);
  }
  yard(x: number, y: number, width: number, rows: number[], n: number, door?: number) {
    const back = new Face(this.m, [x, y], Math.PI);
    for (const [i, u] of bays(n, width / (n + 0.385)).entries()) {
      if (i === door) back.door(u, 0.092, 1.457, 2.38);
      for (const [j, z] of rows.entries()) {
        if (i === door && !j) continue;
        back.window(u, z, j === 0 ? 1.023 : 1.101, j === 0 ? 1.537 : 1.804, 'plain');
      }
    }
    if (rows.length > 1) back.trim(0, (rows[1] + rows[0]) * 0.5, width + 0.064, 0.128, 0.116, plaster);
    return back;
  }
  chimney(x: number, y: number, z: number) {
    this.m.box([x, y, z - 0.524], [0.742, 0.638, 2.489], shade(stone, 0.91));
    this.m.box([x, y, z + 0.695], [0.871, 0.758, 0.154], plaster);
    this.m.box([x, y, z + 0.827], [0.813, 0.713, 0.136], iron, surface.iron);
  }
  returns(x: number, y: number, w: number, d: number, rows: number[], n: number) {
    for (const sign of [-1, 1]) {
      const side = new Face(this.m, [x + (sign * w) / 2, y], (sign * Math.PI) / 2);
      for (const z of rows) for (const u of bays(n, d / (n + 0.5))) side.window(u, z, 1.044, 1.648, 'plain');
    }
    const back = new Face(this.m, [x, y + d / 2], Math.PI);
    const count = Math.floor(w / 3.035);
    for (const z of rows)
      for (const u of bays(count, w / (count + 0.33))) back.window(u, z, 1.107, 1.706, 'plain');
  }
  gate(x: number, y: number, width: number, h: number, across = false) {
    const m = this.m;
    const at = (u: number, v: number, z: number): Vec => (across ? [x + v, y + u, z] : [x + u, y + v, z]);
    const size = (u: number, v: number, w: number): Vec => (across ? [v, u, w] : [u, v, w]);
    this.wall(x, y, across ? 0.414 : width, across ? width : 0.414);
    const n = Math.ceil(width / 0.199);
    for (let i = 0; i < n; i++)
      m.box(
        at(width * ((i + 0.5) / n - 0.5), 0, h * 0.5 - 0.133),
        size(width / n - 0.008, 0.105, h + 0.27),
        shade(wood, 0.882 + 0.067 * Math.sin(i * 1.832)),
        surface.wood
      );
    for (const s of [-1, 1]) {
      const u = s * (width * 0.5 - 0.103);
      m.box(at(u, 0, h * 0.5 - 0.055), size(0.215, 0.273, h + 0.605), shade(wood, 0.65), surface.wood);
      m.box(at(u, 0, h + 0.197), size(0.317, 0.375, 0.138), iron, surface.iron);
      m.box(at(0, s * 0.081, h * 0.65), size(width, 0.066, 0.136), shade(wood, 0.73), surface.wood);
    }
  }
}
