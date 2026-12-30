// Local metres, +X towards the square. Sections follow the photo silhouettes.
// A zero radius closes a ring at a single point instead of folding a quad.
const turn = 2 * Math.PI;
const polar = (angle, radius, z) => [radius * Math.cos(angle), radius * Math.sin(angle), z];

function sculpture(id) {
  const vertices = [];
  function face([r, g, blue], a, b, c, d) {
    const color = r | (g << 8) | (blue << 16) | (14 << 24);
    for (const [x, y, z] of d ? [a, b, c, c, d, a] : [a, b, c]) vertices.push(x, y, z, color, id);
  }
  function finish() {
    const result = new Float32Array(vertices);
    const words = new Uint32Array(result.buffer);
    for (let i = 3; i < result.length; i += 5) words[i] = vertices[i];
    return result;
  }
  return { face, finish };
}

function forms(draw, base = 0) {
  function face(color, ...points) {
    draw(color, ...points.map(([x, y, z]) => [x, y, z + base]));
  }
  // [elevation, front radius, lateral radius, front offset, lateral offset]
  function loft(color, sections, count = 10) {
    const point = ([z, rx, ry = rx, x = 0, y = 0], i) => [
      x + rx * Math.cos((turn * i) / count),
      y + ry * Math.sin((turn * i) / count),
      z,
    ];
    for (let j = 1; j < sections.length; j++) {
      const lower = sections[j - 1],
        upper = sections[j];
      for (let i = 0; i < count; i++) {
        const a = point(lower, i),
          b = point(lower, i + 1),
          c = point(upper, i + 1),
          d = point(upper, i);
        if (!lower[1]) face(color, a, c, d);
        else if (!upper[1]) face(color, a, b, c);
        else face(color, a, b, c, d);
      }
    }
  }
  function oval(color, [x, y, z], rx, ry = rx, rz = rx, count = 7) {
    loft(
      color,
      [-1, -0.65, 0, 0.65, 1].map((t) => {
        const a = Math.sqrt(1 - t * t);
        return [z + rz * t, rx * a, ry * a, x, y];
      }),
      count
    );
  }
  // Tapered connecting segments end inside neighbouring joints.
  function link(color, a, b, r, R = r, n = 7) {
    const [u, v, w] = b.map((x, i) => x - a[i]);
    const azimuth = Math.atan2(v, u),
      tilt = Math.atan2(w, Math.hypot(u, v));
    const s = Math.sin(azimuth),
      c = Math.cos(azimuth);
    function ring([x, y, z], radius, i) {
      const [p, q] = polar((turn * i) / n, radius, 0);
      return [x - s * p - c * q * Math.sin(tilt), y + c * p - s * q * Math.sin(tilt), z + q * Math.cos(tilt)];
    }
    for (let i = 0; i < n; i++)
      face(color, ring(a, r, i), ring(a, r, i + 1), ring(b, R, i + 1), ring(b, R, i));
  }
  return { face, loft, oval, link };
}

const bronze = [94, 83, 77],
  shadow = [61, 56, 57],
  edge = [122, 107, 94],
  cloth = [82, 75, 73];

// The dedication is cut into a pale band. Each character has its own flat
// facet. Strokes connect nodes numbered 1–9 in reading order on a 3×3 grid.
function dedication(face) {
  const text = 'ФЕДОРУ ВОЛКОВУ ОСНОВАТЕЛЮ РУССКОГО ТЕАТРА ';
  const glyphs = {
    Ф: '26842 28',
    Е: '3179 46',
    Д: '7239 79',
    О: '26842',
    Р: '71364',
    У: '153 57',
    В: '71354697',
    Л: '7239',
    К: '17 354 59',
    С: '3179',
    Н: '17 46 39',
    А: '729 46',
    Т: '13 28',
    Ю: '17 45 23982',
    Г: '713',
  };
  const n = text.length,
    angle = turn / n;
  for (let i = 0; i < n; i++) {
    // Centre the surname on the front of the drum.
    const theta = (i - 10) * angle;
    const at = (u, v) => [
      0.686 * Math.cos(theta) - u * Math.sin(theta),
      0.686 * Math.sin(theta) + u * Math.cos(theta),
      2.21 - v,
    ];
    const node = (j) => [(((j - 1) % 3) - 1) * 0.037, (Math.floor((j - 1) / 3) - 1) * 0.119];
    for (const path of (glyphs[text[i]] ?? '').split(' ')) {
      for (let k = 1; k < path.length; k++) {
        const [x, y] = node(path[k - 1]),
          [X, Y] = node(path[k]);
        const h = 0.006 / Math.hypot(Y - y, X - x),
          dx = (Y - y) * h,
          dy = (x - X) * h;
        face([145, 106, 82], at(x + dx, y + dy), at(x - dx, y - dy), at(X - dx, Y - dy), at(X + dx, Y + dy));
      }
    }
  }
}

function stylobate({ face, loft }) {
  const granite = [177, 137, 116],
    cap = [191, 156, 135];
  function course(x, y, z, Z, color) {
    const corners = [
      [-x, -y],
      [x, -y],
      [x, y],
      [-x, y],
    ];
    for (let i = 0; i < 4; i++) {
      const a = corners[i],
        b = corners[(i + 1) % 4];
      face(color, [...a, z], [...b, z], [...b, Z], [...a, Z]);
    }
    face(color, ...corners.map((p) => [...p, Z]));
  }
  course(3.3, 4, -0.46, 0.16, granite);
  course(3.1, 3.8, 0.16, 0.31, [140, 108, 93]);
  for (let i = -3; i < 3; i++)
    for (let j = -4; j < 4; j++) {
      const x = i * 1.03,
        y = j * 0.95;
      face(
        (i + j) % 2 ? cap : [187, 150, 130],
        [x, y, 0.314],
        [x + 1.02, y, 0.314],
        [x + 1.02, y + 0.94, 0.314],
        [x, y + 0.94, 0.314]
      );
    }
  loft(
    granite,
    [
      [0.31, 1.5, 2.55, 0, 0.67],
      [0.46, 1.5, 2.55, 0, 0.67],
      [0.46, 0],
    ],
    42
  );
  loft(
    granite,
    [
      [0.46, 0.7],
      [1.14, 0.69],
      [2.07, 0.68],
    ],
    42
  );
  loft(
    [223, 190, 160],
    [
      [2.07, 0.68],
      [2.35, 0.68],
    ],
    42
  );
  dedication(face);
  loft(
    granite,
    [
      [2.35, 0.68],
      [2.53, 0.675],
      [2.53, 0],
    ],
    42
  );
  loft(
    shadow,
    [
      [2.53, 0.62],
      [2.65, 0.605],
      [2.7, 0.565],
      [2.7, 0],
    ],
    32
  );
}

function volkov({ loft, oval, link, face }) {
  // Supporting leg and bent knee, ribbons behind the breeches.
  for (const s of [-1, 1]) {
    const knee = s > 0 ? 0.21 : 0;
    loft(
      bronze,
      [
        [0, 0.23, 0.102, 0.08, s * 0.153],
        [0.061, 0.23, 0.102, 0.08, s * 0.153],
        [0.14, 0.154, 0.097, 0.012, s * 0.143],
        [0.24, 0.095, 0.086, -0.047, s * 0.138],
        [0.4, 0.098, 0.091, -0.047, s * 0.157],
        [0.79, 0.155, 0.14, knee * 0.66 - 0.09, s * 0.2],
        [1.01, 0.148, 0.14, knee - 0.054, s * 0.217],
        [1.18, 0.137, 0.146, knee, s * 0.221],
        [1.32, 0.16, 0.154, knee + 0.025, s * 0.227],
        [1.58, 0.177, 0.182, knee * 0.78, s * 0.233],
        [2.03, 0.23, 0.209, knee * 0.17, s * 0.202],
        [2.26, 0.241, 0.213, -0.02, s * 0.178],
        [2.47, 0.197, 0.182, 0, s * 0.164],
        [2.5, 0, 0, 0, s * 0.164],
      ],
      12
    );
    link(shadow, [knee - 0.09, s * 0.333, 1.04], [knee - 0.154, s * 0.345, 0.75], 0.045, 0.024);
    link(edge, [0.132, s * 0.15 - 0.066, 0.137], [0.132, s * 0.15 + 0.066, 0.137], 0.024);
  }
  loft(
    bronze,
    [
      [1.98, 0],
      [2.17, 0.221, 0.33],
      [2.35, 0.25, 0.382],
      [2.62, 0.232, 0.333],
      [2.87, 0.239, 0.362],
      [3.23, 0.284, 0.47],
      [3.34, 0.22, 0.425],
      [3.45, 0.159, 0.182],
      [3.63, 0.123, 0.139],
    ],
    16
  );
  // Open embroidered waistcoat. The two edges break away from the torso.
  for (const s of [-1, 1]) {
    const panel = (a, t) => [
      (0.283 - 0.028 * Math.sin(Math.PI * t)) * Math.cos(a),
      s * (0.422 - 0.058 * Math.sin(Math.PI * t) + 0.04 * t) * Math.sin(a),
      2.334 + 0.872 * t + 0.045 * Math.cos(2 * a),
    ];
    for (let j = 0; j < 4; j++)
      for (let i = 0; i < 9; i++) {
        const a = 0.27 + i * 0.243,
          b = a + 0.243;
        face(cloth, panel(a, j / 4), panel(b, j / 4), panel(b, (j + 1) / 4), panel(a, (j + 1) / 4));
      }
    for (let j = 0; j < 6; j++) {
      const t = j / 6;
      link(edge, panel(0.27, t), panel(0.27, t + 1 / 6), 0.012);
      if (j < 5) oval(edge, panel(0.46, t + 0.065), 0.027, 0.024, 0.03, 5);
    }
    link(edge, [0.18, s * 0.12, 3.37], [0.225, s * 0.31, 3.12], 0.044, 0.061);
  }
  // Drape falls over the left shoulder and across the back.
  loft(cloth, [
    [2.41, 0, 0, -0.132, 0.474],
    [2.48, 0.126, 0.082, -0.13, 0.456],
    [3.05, 0.193, 0.161, -0.102, 0.393],
    [3.38, 0.218, 0.157, -0.033, 0.37],
    [3.48, 0, 0, -0.014, 0.332],
  ]);
  for (let j = 0; j < 3; j++)
    link(shadow, [-0.22 + j * 0.077, 0.503, 2.47], [-0.2 + j * 0.064, 0.49, 3.3], 0.02, 0.033);
  // Opposite hands rest on the shoulders, with the left forearm in front.
  for (const s of [-1, 1]) {
    const elbow = [s > 0 ? 0.357 : 0.262, s * 0.284, s > 0 ? 3.12 : 2.989];
    const wrist = [0.288, -s * 0.278, s > 0 ? 3.278 : 3.34];
    const palm = [0.154, -s * 0.419, s > 0 ? 3.327 : 3.405];
    oval(bronze, [0.016, s * 0.407, 3.259], 0.168, 0.133, 0.155);
    link(bronze, [0.016, s * 0.415, 3.261], elbow, 0.148, 0.131);
    oval(bronze, elbow, 0.138, 0.13, 0.128);
    link(bronze, elbow, wrist, 0.134, 0.085, 10);
    oval(bronze, wrist, 0.085);
    oval(edge, palm, 0.082, 0.074, 0.051);
    link(edge, wrist, palm, 0.082, 0.064);
    for (let j = 0; j < 4; j++)
      link(
        edge,
        [0.087 + 0.032 * j, palm[1], palm[2]],
        [-0.029 + j * 0.043, -s * (0.508 + 0.01 * j), palm[2] - 0.062],
        0.024,
        0.015,
        5
      );
  }
  // Turn the head slightly towards the theatre.
  const head = (x, y, z) => [x * 0.9 - y * 0.436, x * 0.436 + y * 0.9, z];
  loft(
    bronze,
    [
      [3.513, 0, 0, 0.09, 0.041],
      [3.56, 0.154, 0.119, 0.071, 0.031],
      [3.7, 0.201, 0.166, 0.024, 0.01],
      [3.835, 0.199, 0.171, 0.01, 0],
      [3.92, 0.183, 0.162],
      [3.975, 0],
    ],
    14
  );
  oval(shadow, head(-0.071, 0, 3.844), 0.202, 0.214, 0.156, 10);
  oval(cloth, head(0.087, 0, 3.921), 0.17, 0.164, 0.076);
  for (const s of [-1, 1]) {
    oval(cloth, head(-0.103, s * 0.138, 3.738), 0.126, 0.071, 0.137);
    oval(bronze, head(0.013, s * 0.171, 3.718), 0.043, 0.033, 0.067);
    link(shadow, head(0.21, s * 0.031, 3.771), head(0.164, s * 0.137, 3.768), 0.015);
    link(edge, head(0.213, s * 0.009, 3.808), head(0.161, s * 0.121, 3.811), 0.024);
  }
  link(bronze, head(0.248, 0, 3.717), head(0.207, 0, 3.797), 0.037, 0.024);
  oval(edge, head(0.243, 0, 3.712), 0.039, 0.041, 0.029);
  link(shadow, head(0.206, -0.055, 3.64), head(0.206, 0.055, 3.64), 0.009);
}

export function monumentMesh(id) {
  const { face, finish } = sculpture(id);
  stylobate(forms(face));
  volkov(forms(face, 2.7));
  return finish();
}

const marble = [226, 213, 181],
  rim = [241, 230, 204],
  rock = [100, 93, 78];
const water = [86, 138, 143],
  spray = [192, 221, 222],
  iron = [72, 80, 74];

function pool({ loft, link, face }, soviet, dry) {
  loft(
    marble,
    [
      [-0.38, 3.35],
      [0.12, 3.35],
      [0.2, 3.46],
      [0.31, 3.41],
      [0.49, 3.35],
      [0.58, 3.4],
      [0.61, 3.49],
    ],
    48
  );
  loft(
    rim,
    [
      [0.61, 3.49],
      [0.68, 3.55],
      [0.75, 3.55],
      [0.82, 3.49],
      [0.82, 3.18],
      [0.74, 3.1],
      [0.17, 3.1],
    ],
    48
  );
  if (dry)
    loft(
      [159, 148, 133],
      [
        [0.17, 3.1],
        [0.17, 0],
      ],
      48
    );
  else {
    loft(
      water,
      [
        [0.68, 3.1],
        [0.68, 0],
      ],
      48
    );
    for (let i = 0; i < 36; i++) {
      const t = (i * turn) / 36,
        r = 1.16 + 1.6 * Math.abs(Math.sin(i * 2.37));
      face([116, 170, 174], polar(t, r, 0.685), polar(t, r + 0.05, 0.685), polar(t + 0.19, r, 0.685));
    }
  }
  if (soviet) return;
  // Diamond railing with a pair of crossed strips in every bay.
  for (let i = 0; i < 96; i++) {
    const at = (u, z) => polar((turn * (i + u)) / 96, 3.88, z);
    for (const [a, b] of [
      [0, 1],
      [1, 0],
    ])
      face(iron, at(a - 0.037, 0.018), at(a + 0.037, 0.018), at(b + 0.037, 0.54), at(b - 0.037, 0.54));
    link(iron, at(0, 0.54), at(1, 0.54), 0.015, 0.015, 4);
    if (i % 8 === 0) link(iron, at(0, -0.23), at(0, 0.59), 0.028, 0.024, 6);
  }
}

// On the two early cards the upper hand lifts a vessel, the other holds a staff.
function bacchus({ loft, oval, link }, dry) {
  const brass = [162, 139, 92];
  loft(
    rock,
    [
      [0.71, 0.55],
      [1.06, 0.56],
      [1.23, 0.47],
      [1.29, 0],
    ],
    16
  );
  for (let i = 0; i < 12; i++) {
    const t = (i * turn) / 12;
    oval(i % 2 ? edge : rock, polar(t, 0.47, 0.91), 0.164, 0.146, 0.191, 5);
    oval(shadow, polar(t + 0.21, 0.376, 1.176), 0.181, 0.157, 0.114, 5);
  }
  const foot = [-0.035, -0.12, 1.274],
    toe = [0.144, 0.271, 1.281];
  for (const [end, knee, s] of [
    [foot, [-0.026, -0.161, 1.54], -1],
    [toe, [0.164, 0.237, 1.563], 1],
  ]) {
    oval(brass, end, 0.105, 0.05, 0.043);
    oval(marble, knee, 0.069, 0.069, 0.067, 5);
    link(marble, end, knee, 0.041, 0.065);
    link(marble, knee, [0, 0.074 * s, 1.781], 0.07, 0.103);
  }
  loft(
    brass,
    [
      [1.65, 0.151, 0.185],
      [1.78, 0.15, 0.158],
      [1.86, 0.122, 0.126],
    ],
    9
  );
  loft(marble, [
    [1.78, 0.128, 0.144],
    [1.94, 0.102, 0.116, 0, -0.014],
    [2.088, 0.124, 0.193, -0.018, -0.061],
    [2.185, 0.071, 0.06, 0, -0.134],
  ]);
  oval(rim, [0.021, -0.153, 2.24], 0.11, 0.108, 0.131);
  oval(marble, [0.105, -0.086, 2.252], 0.032, 0.027, 0.022, 5);
  oval(rock, [-0.046, -0.18, 2.269], 0.092, 0.128, 0.131);
  link(brass, [0.073, -0.18, 1.26], [0.202, -0.367, 2.12], 0.019);
  oval(marble, [0.109, -0.282, 1.936], 0.056);
  link(marble, [0, -0.203, 2.081], [0.109, -0.282, 1.936], 0.064, 0.051);
  link(marble, [0.109, -0.282, 1.936], [0.17, -0.312, 1.798], 0.052, 0.034);
  const hand = [0.096, 0.013, 2.467],
    elbow = [0.043, 0.243, 2.305];
  link(marble, [0, 0.089, 2.077], elbow, 0.062, 0.051);
  oval(marble, elbow, 0.053);
  link(marble, elbow, hand, 0.052, 0.035);
  oval(brass, hand, 0.085, 0.079, 0.103);
  link(brass, hand, [0.124, -0.075, 2.308], 0.043, 0.024);
  if (!dry)
    for (let i = 0; i < 6; i++) {
      const jet = (t) => polar((i * turn) / 6, 0.34 + 2.25 * t, 1.17 + 2.12 * t - 2.615 * t * t);
      for (let j = 0; j < 8; j++) link(spray, jet(j / 8), jet((j + 1) / 8), 0.017, 0.013, 4);
    }
}

function fishGroup({ loft, oval, link, face }, dry) {
  const copper = [93, 103, 92],
    patina = [69, 82, 74];
  loft(
    rock,
    [
      [0.7, 0.82],
      [0.91, 0.79],
      [0.935, 0],
    ],
    15
  );
  for (let i = 0; i < 12; i++) oval(rock, polar((turn * i) / 12, 0.758, 0.78), 0.151, 0.143, 0.139, 5);
  // Two figures leaning away from each other as they hold up a fish.
  for (const s of [-1, 1]) {
    const point = (x, y, z) => [x * s, y * s, z + (s > 0 ? 0 : (z - 0.936) * 0.04)];
    for (const foot of [-1, 1]) {
      const ankle = point(foot * 0.112, 0.438 + foot * 0.178, 0.936);
      const knee = point(foot * 0.109, 0.36 + foot * 0.188, 1.294);
      oval(copper, ankle, 0.065, 0.103, 0.041);
      oval(copper, knee, 0.08, 0.079, 0.082, 6);
      link(copper, ankle, knee, 0.042, 0.078);
      link(copper, knee, point(foot * 0.071, 0.36, 1.644), 0.077, 0.098);
    }
    const hip = point(0, 0.36, 1.635),
      shoulder = point(0, 0.5, 2.038);
    link(copper, hip, shoulder, 0.122, 0.151, 10);
    oval(patina, hip, 0.175, 0.131, 0.134);
    oval(copper, shoulder, 0.153, 0.148, 0.088);
    link(copper, shoulder, point(0, 0.55, 2.24), 0.091, 0.056);
    oval(copper, point(0, 0.533, 2.265), 0.117, 0.124, 0.143);
    oval(patina, point(0, 0.562, 2.318), 0.132, 0.12, 0.111);
    oval(copper, point(0, 0.419, 2.26), 0.027, 0.03, 0.031, 5);
    for (const side of [-1, 1]) {
      const arm = point(0.134 * side, 0.492, 2.052);
      const elbow = point(0.174 * side, 0.271, 2.128 - 0.073 * s + 0.039 * side);
      const hand = point(0.059 * side, 0.045, 2.219 - 0.156 * s + 0.055 * side);
      oval(copper, arm, 0.073);
      link(copper, arm, elbow, 0.073, 0.056);
      link(copper, elbow, hand, 0.057, 0.035);
      oval(copper, elbow, 0.058, 0.058, 0.058, 5);
      oval(copper, hand, 0.049);
    }
  }
  loft(patina, [
    [1.961, 0.052, 0.091, 0, -0.038],
    [2.075, 0.036],
    [2.277, 0.092, 0.103, 0, 0.049],
    [2.416, 0.089, 0.088],
    [2.52, 0.046, 0.047, 0, -0.097],
    [2.52, 0, 0, 0, -0.097],
  ]);
  for (const s of [-1, 1]) {
    face(patina, [0, 0, 2.09], [s * 0.104, -0.144, 1.964], [0, -0.032, 1.98]);
    oval(edge, [s * 0.071, -0.04, 2.421], 0.018, 0.018, 0.018, 5);
  }
  if (!dry) {
    const stream = (t) => [0, -0.096 - 2.55 * t, 2.515 + 4.62 * t - 6.46 * t * t];
    for (let j = 0; j < 16; j++) link(spray, stream(j / 16), stream((j + 1) / 16), 0.023, 0.018, 6);
  }
}

export function fountainMesh(id, soviet = false, dry = false) {
  const { face, finish } = sculpture(id);
  const model = forms(face);
  pool(model, soviet, dry);
  model.loft(
    rock,
    [
      [0.17, 0.612],
      [0.728, 0.612],
      [0.728, 0],
    ],
    24
  );
  if (soviet) fishGroup(model, dry);
  else bacchus(model, dry);
  return finish();
}
