// Tree skeletons are in metres. Only the crown envelopes come from Y3D1.
// A scaffold is shared by every mesh level, including the distant silhouettes.
const pi = Math.PI,
  tau = 2 * pi;
const golden = 2.39996323;

export const variations = 3;

export function sample(id) {
  let n = Math.imul(id ^ (id >>> 16), 0x45d9f3b);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

export function random(seed) {
  let n = seed | 0;
  return () => {
    n ^= n << 13;
    n ^= n >>> 17;
    n ^= n << 5;
    return (n >>> 0) / 4294967296;
  };
}

const add = (p, q) => p.map((v, i) => v + q[i]);
const mul = (p, n) => p.map((v) => v * n);
const lerp = (p, q, f) => p.map((v, i) => v + (q[i] - v) * f);
const diff = (p, q) => p.map((v, i) => v - q[i]);
const cross = ([a, b, c], [x, y, z]) => [b * z - c * y, c * x - a * z, a * y - b * x];
const unit = (p) => mul(p, 1 / Math.max(0.0001, Math.hypot(...p)));
const polar = (a, r, z) => [Math.cos(a) * r, Math.sin(a) * r, z];
const up = [0, 0, 1];

// Reference height, spread radius, height of first fork, radius at breast
// height and number of primary branches. These are types, not survey data.
export const forms = {
  thicket: [2.65, 1.72, 0.082, 0.043, 7],
  fruit: [7.5, 3.45, 0.135, 0.158, 9],
  round: [13.34, 5.25, 0.222, 0.244, 12],
  slender: [18, 3.85, 0.28, 0.166, 12],
  hanging: [14, 6.2, 0.17, 0.217, 10],
  spire: [15, 4.0, 0.085, 0.187, 9],
  open: [18, 4.2, 0.51, 0.196, 6],
};

// Keys are those of the bundled assets. The same typology can fit multiple
// envelopes. Preserve age, position, orientation and per-row colour at draw time.
export const species = new Map([
  ['shrub', ['thicket', 2.05, 0.328, 0.433, 0.181]],
  ['garden-bush', ['thicket', 1.75, 0.339, 0.453, 0.19]],
  ['apple', ['fruit', 3.78, 0.401, 0.498, 0.196]],
  ['orchard-apple', ['fruit', 3.53, 0.424, 0.507, 0.181]],
  ['tilia', ['round', 5.66, 0.389, 0.503, 0.182]],
  ['garden-lime', ['round', 5.08, 0.4, 0.51, 0.19]],
  ['quay-lime', ['round', 5.86, 0.36, 0.49, 0.174]],
  ['alder', ['round', 4.27, 0.314, 0.444, 0.18]],
  ['birch', ['slender', 3.92, 0.467, 0.552, 0.212]],
  ['willow', ['hanging', 6.25, 0.426, 0.535, 0.269]],
  ['pine', ['open', 4.44, 0.323, 0.433, 0.242]],
  ['spruce', ['spire', 4.25, 0.258, 0.385, 0.205]],
  ['garden-spruce', ['spire', 3.62, 0.282, 0.399, 0.225]],
]);

export function skeleton(name, variation) {
  const [h, r, startFork, stock, count] = forms[name];
  const rand = random(83409 + variation * 2307 + name.charCodeAt(0) * 161);
  const between = (a, b) => a + (b - a) * rand();
  const droop = name === 'hanging',
    narrow = name === 'slender';
  const spruce = name === 'spire',
    pine = name === 'open';
  const fruit = name === 'fruit',
    thicket = name === 'thicket';
  const base = startFork * (0.85 + 0.13 * variation);
  const girth = stock * (0.94 + 0.087 * variation);
  const branch = [],
    shoots = [];
  function line(points, radii, order) {
    branch.push({ points, radii, order });
  }
  // Each terminal twig bears a fan of sprays. Offsets are attached to the
  // same stem at every distance. Do not consume this random stream in LOD code.
  function bud(p, a, width, lift, bend) {
    const sprays = [];
    const n = spruce ? 4 : 6;
    for (let i = 0; i < n; i++) {
      const flank = i % 2 === 0 ? 1 : -1;
      const spread = i === 0 ? 0 : flank * between(0.44, 1.69) * (1 + i * 0.08);
      const pitch = lift + (i === 0 ? 0.1 : between(-0.89, 0.74));
      const dist = width * between(0.66, 1.14) * (i > 3 ? 0.78 : 1);
      const forward = polar(a + spread, Math.cos(pitch) * dist, Math.sin(pitch) * dist);
      const right = polar(a + spread + pi / 2, 1, 0);
      const roll = i === 0 ? between(-0.28, 0.28) : flank * between(0.15, 1.12);
      const across = add(mul(right, Math.cos(roll)), mul(unit(cross(forward, right)), Math.sin(roll)));
      sprays.push({
        forward,
        across: mul(across, dist * between(0.455, 0.689)),
        bend: dist * (bend + between(0.08, 0.31)),
        tile: rand() > 0.5 ? 1 : 0,
        gain: between(0.8, 1.15),
      });
    }
    shoots.push({ p, sprays });
  }

  const yaw = between(0, tau),
    lean = between(0.07, 0.22) * r * (spruce ? 0.38 : 1);
  const axis = (z) => {
    const t = Math.max(0, z / h);
    return add(
      polar(yaw, lean * t, z),
      polar(yaw + 1.97, r * (fruit ? 0.096 : 0.057) * Math.sin(9 * t + variation) * Math.min(1, t * 3.9), 0)
    );
  };
  const radius = (t) => girth * Math.pow(Math.max(0.001, 1 - t), 0.76);
  const leader = spruce ? 0.995 : pine ? 0.891 : name === 'fruit' ? 0.665 : 0.823;
  const nodes = [-0.62, 0, 0.11, Math.min(0.44, 0.76 * base * h), base * h];
  for (let j = 1; j <= 7; j++) nodes.push(h * (base + ((leader - base) * j) / 7));
  // Snap branch origins to the actual centreline of the tapering leader.
  // A mathematical curve alone can leave daylight at the last thin forks.
  const trunk = nodes.map(axis);
  const origin = (z) => {
    const i = nodes.findIndex((height) => height >= z);
    if (i < 1) return i < 0 ? trunk.at(-1) : trunk[0];
    return lerp(trunk[i - 1], trunk[i], (z - nodes[i - 1]) / (nodes[i] - nodes[i - 1]));
  };
  line(
    trunk,
    nodes.map((z, i) => (i < 4 ? girth * [1.39, 1.57, 1.3, 1.065][i] : radius(z / h / leader))),
    0
  );
  for (let i = 0; i < 6; i++) {
    const a = yaw + i * golden,
      d = girth * between(1.8, 2.45);
    line(
      [
        add(axis(0.23), polar(a, girth * 0.54, between(0.04, 0.27))),
        polar(a, d * 0.53, 0.09),
        polar(a, d, -0.1),
      ],
      [girth * 0.53, girth * 0.43, 0.014],
      1
    );
  }

  if (spruce || pine) {
    // The conical form retains lower whorls. The open form has a long bare
    // trunk and irregular rising scaffolds at its crown.
    for (let j = 0; j < count; j++) {
      const t = j / count;
      const arms = spruce ? 6 : 5;
      for (let i = 0; i < arms; i++) {
        const z = h * (base + (leader - base) * t) + between(-0.023, 0.023) * h;
        const a = yaw + golden * j + (tau * i) / arms + between(-0.24, 0.24);
        const reach = r * between(0.61, 0.87) * (spruce ? 1 - 0.89 * t : 0.96 - 0.42 * t * t);
        const stem = origin(z),
          rise = h * (spruce ? -0.006 - 0.031 * Math.min(1, t * 5) + 0.055 * t : between(0.05, 0.115));
        const elbow = add(stem, polar(a - 0.12, reach * 0.48, rise * 0.47 - (spruce ? 0.31 : 0.12)));
        const end = add(stem, polar(a, reach, rise));
        line([stem, elbow, end], [0.063 * (1 - 0.64 * t), 0.031, 0.006], 2);
        const d = r * (spruce ? 0.36 : 0.426) * (1 - 0.57 * t);
        bud(lerp(elbow, end, 0.43), a, d, spruce ? 0.14 : 0.53, spruce ? 0.23 : 0.04);
        if (t < 0.87) bud(elbow, a + between(-0.6, 0.6), d * 0.93, spruce ? -0.24 : 0.24, 0.16);
      }
    }
    bud(origin(h * (leader - 0.046)), yaw, r * 0.24, 1.34, 0);
  } else {
    for (let j = 0; j < count; j++) {
      const t = j / (count - 1),
        a = yaw + golden * j + between(-0.37, 0.37);
      const start = h * (base + t * (leader - base) * 0.94);
      const z =
        h *
        (base +
          (thicket ? 0.24 : 0.182) +
          t * (0.896 - base - (thicket ? 0.24 : 0.182)) +
          between(-0.057, 0.057));
      const reach = r * between(0.615, 0.8) * (1 - (fruit ? 0.61 : 0.81) * Math.pow(t, fruit ? 2.85 : 3.45));
      const root = origin(start),
        tip = add(axis(z), polar(a, reach, 0));
      const curve = between(-0.184, 0.184) * reach;
      const knuckle = add(
        lerp(root, tip, 0.29),
        polar(a + pi / 2, curve * 0.68, between(-0.052, 0.168) * reach)
      );
      const elbow = add(lerp(root, tip, 0.62), polar(a + pi / 2, curve, between(-0.12, 0.16) * reach));
      // Branch collars widen locally, without ever overtaking the leader.
      const thick = Math.min(
        girth * between(0.46, 0.663) * (1 - 0.57 * t),
        0.775 * radius(start / h / leader)
      );
      line([root, knuckle, elbow, tip], [thick, thick * 0.77, thick * 0.46, 0.016], 2);
      const size = r * (narrow ? 0.443 : fruit ? 0.371 : 0.34) * between(0.86, 1.15);
      // The upper shoots seek light. Loaded outer limbs hang off the
      // scaffold, leaving open windows between successive tiers.
      const pitch = droop ? -0.81 : narrow ? -0.18 : t * 0.65 - 0.02;
      bud(tip, a, size, pitch, droop ? 0.39 : 0.1);
      for (let side = 0; side < 4; side++) {
        const at = side === 0 ? knuckle : side === 1 ? elbow : lerp(elbow, tip, side === 2 ? 0.39 : 0.74);
        const angle = a + (side % 2 ? 1 : -1) * between(0.63, 1.38);
        const vertical = h * (side < 2 ? between(0.069, 0.157) : between(-0.028, 0.086)) * (1 - 0.53 * t);
        const end = add(at, polar(angle, r * between(0.17, 0.319) * (1 - 0.46 * t), vertical));
        const knot = add(lerp(at, end, 0.49), polar(angle + 0.93, size * 0.097, between(-0.115, 0.116)));
        line([at, knot, end], [thick * (side < 2 ? 0.47 : 0.27), thick * 0.177, 0.008], 3);
        bud(end, angle, size * between(0.77, 1.17), pitch + between(-0.51, 0.42), droop ? 0.47 : 0.13);
        if (side % 2 === 0 || (!thicket && side === 1)) {
          const fork = add(knot, polar(a - 0.44, size * 0.534, size * 0.21));
          line([knot, fork], [0.022, 0.007], 4);
          bud(fork, a - 0.44, size * 0.84, pitch + 0.39, 0.13);
        }
      }
    }
  }
  return { name, h, r, branch, shoots, spruce, pine, narrow, droop, thicket };
}

// Three levels of solid timber. Ring transport keeps the grain continuous
// around a bend instead of rotating the bark independently per segment.
export function treeMesh(tree, level) {
  const { h, r, narrow, spruce, pine, droop, branch, shoots } = tree;
  const vertices = [],
    indices = [];
  function vertex(p, n, u, v, tile, ao, wind) {
    const index = vertices.length / 11;
    vertices.push(...p, ...n, u, v, tile, ao, wind);
    return index;
  }
  function quad(a, b, c, d) {
    indices.push(a, b, c, b, d, c);
  }
  function pipe({ points, radii, order }) {
    const sides = [
      [11, 5, 6, 4, 3],
      [8, 0, 4, 3, 0],
      [5, 0, 3, 0, 0],
      [3, 0, 0, 0, 0],
    ][level][order];
    if (!sides) return;
    if (level === 0 && (order === 0 || order === 2 || order === 3)) {
      // Round the knees of the main limbs, retaining their junctions.
      const arc = [],
        sizes = [];
      for (let i = 0; i < points.length; i++) {
        if (i > 0 && i + 1 < points.length && (order !== 0 || i > 2)) {
          for (const f of [-0.23, 0, 0.23]) {
            const j = f > 0 ? i + 1 : i - 1;
            const midpoint = lerp(points[i - 1], points[i + 1], 0.5);
            const delta = diff(midpoint, points[i]);
            const round = Math.min(0.139, (0.68 * radii[i]) / Math.max(0.001, Math.hypot(...delta)));
            arc.push(f === 0 ? add(points[i], mul(delta, round)) : lerp(points[i], points[j], Math.abs(f)));
            sizes.push(
              f === 0 ? radii[i] * (order === 0 ? 1.029 : 1.103) : radii[i] * 0.77 + radii[j] * 0.23
            );
          }
        } else {
          arc.push(points[i]);
          sizes.push(radii[i]);
          if (i === 0 && order === 2) {
            arc.push(lerp(points[0], points[1], 0.16));
            sizes.push(radii[0] * 1.073);
          }
        }
      }
      points = arc;
      radii = sizes;
    }
    const steps = points
      .map((_, i) => i)
      .filter(
        (i) =>
          level === 0 ||
          i === 0 ||
          i === points.length - 1 ||
          (order === 0 ? i === 3 || (i >= 4 && (i - 4) % level === 0) : level === 1 && i === 2)
      );
    let across,
      previous,
      along = 0;
    const repeats = Math.max(1, Math.round((tau * radii[0]) / 1.25));
    for (const [j, i] of steps.entries()) {
      const direction = unit(
        diff(points[steps[Math.min(j + 1, steps.length - 1)]], points[steps[Math.max(0, j - 1)]])
      );
      if (!across) across = Math.abs(direction[2]) > 0.85 ? [0, 1, 0] : up;
      const front = unit(cross(direction, across));
      across = unit(cross(front, direction));
      if (j) along += Math.hypot(...diff(points[i], points[steps[j - 1]]));
      const start = vertices.length / 11;
      for (let k = 0; k <= sides; k++) {
        const a = (tau * k) / sides;
        const normal = add(mul(across, Math.cos(a)), mul(front, Math.sin(a)));
        const flare =
          order === 0
            ? 1 +
              (0.036 + 0.127 * Math.max(0, 1 - Math.abs(points[i][2]) * 1.67)) * Math.sin(a * 5 + i * 0.27)
            : 1;
        const p = add(points[i], mul(normal, radii[i] * flare));
        // The accreted collar follows the surface of the leader at the join.
        // Approach the normal of the limb as its wood separates from the trunk.
        let n = normal;
        if (order === 2 && along < radii[0] * 3.4) {
          const radial = unit([p[0] - points[0][0], p[1] - points[0][1], 0]);
          const t = Math.min(1, Math.max(0, (along / radii[0] - 0.88) / 2.52));
          n = unit(lerp(radial, normal, 0.12 + 0.88 * t * t * (3 - 2 * t)));
        }
        vertex(
          p,
          n,
          (repeats * k) / sides,
          along * 0.532,
          narrow ? 1 : 0,
          0.79 + 0.17 * Math.min(1, Math.max(0, p[2])),
          0
        );
        if (j && k) quad(previous + k - 1, previous + k, start + k - 1, start + k);
      }
      previous = start;
    }
  }
  function spray(p, forward, across, bend, tile, gain, folded) {
    // The leaves curve down off the terminal branch. Normals follow the
    // crown volume; planar normals would reveal each group as a rigid card.
    const end = add(add(p, forward), [0, 0, -bend]);
    const corner = (q, u, v, flex) => {
      // The lowest boughs flatten towards the ground rather than piercing it.
      if (q[2] < 0.45) q = [q[0], q[1], 0.05 + 0.4 * Math.exp((q[2] - 0.45) / 0.4)];
      const z = q[2] / h,
        side = [q[0] / r, q[1] / r, (z - 0.58) * 2.43];
      const n = unit(add(side, [0, 0, 0.19]));
      const sky = Math.min(1, Math.max(0, 0.19 + z * 0.52 + Math.hypot(...side) * 0.36));
      return vertex(q, n, u, v, tile, gain * (0.46 + 0.63 * sky), flex);
    };
    const foot = mul(across, 0.78);
    const a = corner(diff(p, foot), 0, 0, 0),
      b = corner(add(p, foot), 1, 0, 0);
    const c = corner(diff(end, across), 0, 1, 1),
      d = corner(add(end, across), 1, 1, 1);
    if (folded) {
      const mid = add(lerp(p, end, 0.52), [0, 0, bend * 0.54]);
      const m = corner(diff(mid, across), 0, 0.52, 0.42),
        n = corner(add(mid, across), 1, 0.52, 0.42);
      quad(a, b, m, n);
      quad(m, n, c, d);
    } else quad(a, b, c, d);
  }
  const tile = spruce || pine ? 5 : droop ? 4 : narrow ? 3 : 2;
  // Only sub-pixel twigs are replaced by preprojected crowns. The overhead
  // slice keeps the silhouette in plan view as well as on the horizon.
  if (level === 4) {
    const top = spruce ? 0.27 : pine ? 0.72 : 0.62;
    for (let i = 0; i < 2; i++) {
      const width = polar((i * pi) / 2, r * 1.32, 0);
      const foot = [0, 0, -0.03 * h];
      const apex = [0, 0, h * 1.13];
      const v = (pos, u, w) =>
        vertex(
          pos,
          unit([pos[0] / r, pos[1] / r, w * 1.5 - 0.45]),
          u,
          w,
          7 + Object.keys(forms).indexOf(tree.name),
          0.91,
          0
        );
      quad(
        v(diff(foot, width), 0, 0),
        v(add(foot, width), 1, 0),
        v(diff(apex, width), 0, 1),
        v(add(apex, width), 1, 1)
      );
    }
    const cap = (x, y) =>
      vertex([2 * r * x, 2 * r * y, h * top], unit([x, y, 0.45]), x + 0.5, y + 0.5, 6, 0.98, 0);
    quad(cap(-0.5, -0.5), cap(0.5, -0.5), cap(-0.5, 0.5), cap(0.5, 0.5));
  }
  if (level < 4)
    for (const path of branch) {
      pipe(path);
      // Keep the silhouette of primary limbs beneath coarse foliage. A triangle
      // running from the fork to the tuft is sufficient at this pixel size.
      if ((level === 3 && path.order === 2) || (level === 2 && path.order === 3)) {
        const root = path.points[0],
          tip = path.points.at(-1);
        const radial = unit(diff(tip, root)),
          w = mul(unit(cross(radial, up)), path.radii[0]);
        const foot = vertex(add(root, w), up, 0, 0, 0, 1, 0);
        vertex(diff(root, w), up, 1, 0, 0, 1, 0);
        vertex(tip, up, 0.5, 1, 0, 1, 0);
        vertex(add(root, [0, 0, path.radii[0]]), w, 0, 0, 0, 1, 0);
        vertex(diff(root, [0, 0, path.radii[0]]), w, 1, 0, 0, 1, 0);
        indices.push(foot, foot + 1, foot + 2, foot + 3, foot + 4, foot + 2);
      }
      if (level !== 3 || path.order !== 2) continue;
      const p = path.points.at(-1);
      const a = Math.atan2(p[1], p[0]);
      const d = (spruce ? 0.429 : pine ? 0.53 : 0.637) * r * (spruce ? 1 - (0.62 * p[2]) / h : 1);
      const q = add(p, polar(a, -d * 0.485, -d * 0.65));
      spray(q, polar(a, d * 0.58, d * 1.53), polar(a + pi / 2, d, 0), 0, 6, 0.94, false);
      spray(
        add(q, polar(a, -d * 0.5, d * 0.8)),
        polar(a, d * 1.81, d * 0.12),
        polar(a + pi / 2, d * 0.91, d * 0.38),
        0.14,
        6,
        0.91,
        false
      );
      if (!spruce && !pine) {
        spray(
          add(q, polar(a + 1.1, d * 0.46, 0.31 * d)),
          polar(a + 0.41, d * 0.88, d * 1.12),
          polar(a - 0.46, d * 0.87, 0),
          0.22,
          6,
          1,
          false
        );
        spray(
          add(q, polar(a - 0.92, d * 0.54, d * 0.63)),
          polar(a - 1.4, 0.91 * d, 0.57 * d),
          polar(a - 0.27, d * 0.83, -0.3 * d),
          0,
          6,
          0.95,
          false
        );
      }
    }
  for (let i = 0; level < 3 && i < shoots.length; i++) {
    const { p, sprays } = shoots[i];
    const count = level === 2 ? 3 : level === 1 ? Math.min(5, sprays.length) : sprays.length;
    for (let j = 0; j < count; j++) {
      const { forward, across, bend, gain, tile: alt } = sprays[j];
      const length = level === 2 ? 1.079 : level === 1 ? 1.037 : 1;
      spray(
        p,
        mul(forward, length),
        mul(across, level === 2 ? 1.32 : length),
        bend,
        tile === 2 ? tile + alt : tile,
        gain,
        level === 0 && j < 4
      );
    }
  }
  // The interleaved stream is 28 bytes per vertex. Keep twig cutout and trunk
  // in one indexed batch. Enforce the unsigned-short index range on construction.
  const count = vertices.length / 11;
  if (count > 65535) throw new RangeError('Oversized tree mesh');
  const data = new Float32Array(count * 7);
  const bytes = new Int8Array(data.buffer);
  for (let i = 0; i < count; i++) {
    const k = i * 11,
      b = i * 28;
    for (let axis = 0; axis < 3; axis++) {
      data[7 * i + axis] = vertices[k + axis];
      bytes[b + 12 + axis] = Math.round(vertices[k + 3 + axis] * 127);
    }
    bytes[b + 15] = Math.round(vertices[k + 10] * 127);
    data[7 * i + 4] = vertices[k + 6];
    data[7 * i + 5] = vertices[k + 7];
    bytes[b + 24] = vertices[k + 8];
    bytes[b + 25] = Math.min(255, Math.round(vertices[k + 9] * 192));
  }
  return { data, indices: new Uint16Array(indices) };
}
