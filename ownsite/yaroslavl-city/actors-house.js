// Rectangular cores from the survey outlines in centre.json.gz. Length, depth
// and bearing of the long wall in local east/north metres. Entrance sides face
// the court. Openings, colours, eaves and pitch are typological estimates.
const cottage = [12.45, 11.72, -14.4];
const cores = new Map([
  [43568, [...cottage, 1]],
  [43567, [...cottage, 3]],
  [43565, [...cottage, 1]],
  [43460, [19.42, 12.27, 75.54, 2]],
  [43566, [...cottage, 3]],
  [43564, [...cottage, 1]],
  [43569, [...cottage, 1]],
  [43579, [12.87, 10.86, 91.6, 3]],
  // The atlas centre includes a shallow projection along the north wall.
  [43426, [20.52, 12.91, 1.79, 0, -0.21]],
]);

function frame(id) {
  const [length, depth, degrees, entrance, offset = 0] = cores.get(id);
  const angle = (degrees * Math.PI) / 180;
  const c = Math.cos(angle),
    s = Math.sin(angle);
  function xy(x, y) {
    return [c * x - s * (y + offset), s * x + c * (y + offset)];
  }
  function ring(out) {
    const x = length / 2 + out,
      y = depth / 2 + out;
    return [xy(-x, -y), xy(x, -y), xy(x, y), xy(-x, y)];
  }
  return { xy, ring, entrance, ridge: (length - depth) / 2 };
}

export function actorsWalls(id) {
  return [frame(id).ring(0)];
}

export function actorsHouse(id) {
  const { xy, ring, entrance, ridge } = frame(id);
  const data = [];
  const plaster = [224, 197, 149],
    trim = [249, 239, 215],
    base = [147, 132, 114];
  const glass = [59, 77, 89, 5],
    door = [105, 72, 49],
    roof = [105, 116, 121, 7];
  function face([r, g, blue, kind = 14], a, b, c, d) {
    const paint = r | (g << 8) | (blue << 16) | (kind << 24);
    for (const p of d ? [a, b, c, c, d, a] : [a, b, c]) data.push(...p, paint, id);
  }

  const eaves = 7.65,
    walls = ring(0),
    rim = ring(0.35);
  const peaks = [-ridge, ridge].map((x) => [...xy(x, 0), eaves + 2.45]);
  const ends = [peaks[0], peaks[1], peaks[1], peaks[0]];
  for (let i = 0; i < 4; i++) {
    const next = (i + 1) % 4;
    const [x, y] = walls[i],
      [X, Y] = walls[next];
    const length = Math.hypot(X - x, Y - y);
    const dx = (X - x) / length,
      dy = (Y - y) / length;
    const at = (u, z, out) => [x + u * dx + out * dy, y + u * dy - out * dx, z];
    const panel = (l, r, b, t, out, paint) =>
      face(paint, at(l, b, out), at(r, b, out), at(r, t, out), at(l, t, out));
    panel(0, length, -0.85, 0.62, 0, base);
    panel(0, length, 0.62, eaves, 0, plaster);
    panel(0, length, 3.91, 4.04, 0.055, trim);
    panel(0, length, eaves - 0.3, eaves, 0.1, trim);
    const bays = length > 16 ? 5 : 3;
    for (let j = 0; j < bays; j++) {
      const u = ((j + 0.5) * length) / bays;
      for (const z of [0, 3.4]) {
        const entry = i === entrance && j === (bays - 1) / 2 && !z;
        const b = entry ? 0 : z + 1.12,
          t = z + 2.98;
        const w = entry ? 0.78 : 0.68;
        panel(u - w - 0.12, u + w + 0.12, b - 0.12, t + 0.14, 0.04, trim);
        panel(u - w, u + w, b, t, 0.06, entry ? door : glass);
        panel(u - 0.035, u + 0.035, b, t, 0.08, entry ? base : trim);
        if (!entry) panel(u - w, u + w, t - 0.57, t - 0.51, 0.08, trim);
      }
    }
    const a = [...rim[i], eaves],
      b = [...rim[next], eaves];
    face(trim, [...walls[i], eaves], [...walls[next], eaves], b, a);
    if (ends[i] === ends[next]) face(roof, a, b, ends[i]);
    else face(roof, a, b, ends[next], ends[i]);
  }
  const result = new Float32Array(data);
  const words = new Uint32Array(result.buffer);
  for (let i = 3; i < data.length; i += 5) words[i] = data[i];
  return result;
}
