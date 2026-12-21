// Freeze the controls and appearance of experiment v1 across Matrix redesigns.
// Model coordinates: x across the muzzle, y down, z towards the viewer.
const vertices = {
  crown: [0, -69, 12],
  crest: [0, -52, 37],
  browCap: [30, -45, 44],
  poll: [43, -59, 17],
  temple: [74, -36, 16],
  brow: [49, -34, 48],
  bridge: [0, -31, 53],
  browIn: [20, -22, 55],
  outerEye: [65, -24, 37],
  innerEye: [18, -8, 57],
  cheek: [81, -2, 21],
  cheekRidge: [55, 6, 54],
  cheekbone: [70, 8, 44],
  cheekTip: [85, 13, 6],
  ruff: [66, 34, 19],
  jaw: [42, 51, 32],
  jawBack: [23, 60, 20],
  jawMid: [0, 65, 35],
  chin: [0, 55, 65],
  chinWing: [16, 49, 59],
  underlip: [0, 44, 66],
  padInner: [7, 30, 77],
  padFront: [18, 32, 78],
  padLower: [18, 39, 71],
  padEdge: [35, 28, 64],
  padTop: [22, 15, 70],
  padPeak: [17, 25, 80],
  noseTop: [0, 8, 73],
  noseCorner: [12, 13, 77],
  noseTip: [0, 21, 81],
  lip: [0, 35, 72],
  earTip: [73, -111, -6],
  earHeel: [80, -45, -15],
  earRim: [69, -95, 0],
  earRoot: [32, -55, 18],
  earFold: [69, -50, 16],
  earPit: [60, -65, -2],
  back: [0, -45, -47],
  sideBack: [71, -17, -21],
  nape: [45, 39, -24],
  throat: [0, 56, -18],
};
const materials = {
  jade: [
    [11, 34, 33],
    [132, 175, 151],
  ],
  temple: [
    [12, 42, 41],
    [100, 157, 143],
  ],
  ridge: [
    [23, 50, 47],
    [161, 198, 172],
  ],
  pad: [
    [53, 80, 70],
    [204, 222, 184],
  ],
  chin: [
    [47, 73, 63],
    [176, 203, 171],
  ],
  nose: [
    [11, 26, 28],
    [87, 120, 112],
  ],
  ear: [
    [14, 35, 36],
    [72, 120, 113],
  ],
  rim: [
    [39, 67, 60],
    [181, 212, 181],
  ],
};
const panels = {
  jade: [
    'back poll crown',
    'back earRoot poll',
    'back temple sideBack',
    'back sideBack nape',
    'back nape throat',
    'poll earRoot temple',
    'crown poll crest',
    'poll browCap crest',
    'browCap brow bridge',
    'poll temple brow',
    'bridge brow browIn',
    'brow outerEye browIn',
    'browIn outerEye innerEye',
    'browIn innerEye bridge',
    'innerEye cheekRidge padTop',
    'cheekRidge padEdge padTop',
    'cheekRidge ruff padEdge',
    'ruff jaw padEdge',
    'jaw jawBack chinWing',
    'sideBack nape cheekTip',
    'nape ruff cheekTip',
    'nape jawBack ruff',
    'nape throat jawBack',
    'throat jawMid jawBack',
  ],
  ridge: [
    'crest browCap bridge',
    'poll brow browCap',
    'brow temple outerEye',
    'bridge innerEye noseTop',
    'innerEye padTop noseTop',
    'innerEye outerEye cheekRidge',
    'cheek cheekTip cheekbone',
    'cheekbone cheekTip ruff',
    'cheekbone cheekRidge cheek',
    'cheekbone ruff cheekRidge',
  ],
  temple: [
    'earHeel temple sideBack',
    'temple sideBack cheek',
    'temple cheek outerEye',
    'outerEye cheek cheekRidge',
  ],
  ear: ['earTip earHeel earRim', 'earRoot earRim earPit', 'earRim earFold earPit', 'earPit earFold earRoot'],
  rim: ['earTip earRim earRoot', 'earRim earHeel earFold', 'earRoot earFold temple'],
  pad: [
    'noseTop padTop noseCorner',
    'padTop padEdge padPeak',
    'noseCorner padTop padPeak',
    'noseTip noseCorner padPeak',
    'padPeak padEdge padLower',
    'noseTip padPeak padInner',
    'padPeak padFront padInner',
    'padInner padFront lip',
    'lip padFront padLower',
    'padPeak padLower padFront',
    'jaw padLower padEdge',
  ],
  chin: [
    'jaw chinWing padLower',
    'jawBack jawMid chin',
    'jawBack chin chinWing',
    'chinWing chin underlip',
    'chinWing underlip padLower',
    'underlip lip padLower',
  ],
  nose: ['noseTop noseCorner noseTip'],
};
const earWeights = { earTip: 1, earRim: 0.72, earPit: 0.22, earHeel: 0.14 };
const mirrored = ([x, y, z], side) => [side * x, y, z];
function normal(points) {
  const [a, b, c] = points;
  const [ux, uy, uz] = b.map((n, i) => n - a[i]);
  const [vx, vy, vz] = c.map((n, i) => n - a[i]);
  const n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
  const length = Math.hypot(...n) * (n[2] < 0 ? -1 : 1);
  return n.map((value) => value / length);
}
const mesh = [];
for (const side of [-1, 1]) {
  for (const [material, triangles] of Object.entries(panels)) {
    for (const triangle of triangles) {
      const keys = triangle.split(' ');
      const points = keys.map((key) => mirrored(vertices[key], side));
      mesh.push({
        material,
        points,
        weights: keys.map((key) => earWeights[key] || 0),
        side,
        normal: normal(points),
      });
    }
  }
}
const rest = { x: 0, y: 0, eyeX: 0, eyeY: 0, ear: 0 };
const radians = Math.PI / 180;
function cameraFor(pose) {
  const yaw = (-9 + pose.x * 18) * radians,
    pitch = (3 - pose.y * 9) * radians;
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch);
  const roll = (pose.roll || 0) * radians;
  const cr = Math.cos(roll),
    sr = Math.sin(roll);
  function project([x, y, z]) {
    const horizontal = x * cy + z * sy;
    const forward = z * cy - x * sy;
    const vertical = y * cp - forward * sp;
    const depth = forward * cp + y * sp + (pose.lean || 0);
    const scale = (1.82 * 600) / (600 - depth);
    return [
      240 + (horizontal * cr - vertical * sr) * scale,
      244 + (horizontal * sr + vertical * cr) * scale,
      depth,
    ];
  }
  return { project, cy, sy };
}
function shade(material, n, camera) {
  const nx = n[0] * camera.cy + n[2] * camera.sy,
    nz = n[2] * camera.cy - n[0] * camera.sy;
  const key = Math.max(0, -0.54 * nx - 0.61 * n[1] + 0.51 * nz);
  const bounce = 0.12 * Math.max(0, nx + 0.25 * n[1]);
  const glint = Math.pow(Math.max(0, -0.36 * nx - 0.35 * n[1] + 0.86 * nz), 18);
  const value = Math.min(1, 0.055 + 0.78 * key ** 1.7 + 0.18 * glint + bounce);
  const [low, high] = materials[material];
  return 'rgb(' + low.map((v, i) => Math.round(v + (high[i] - v) * value)).join(',') + ')';
}
const pointText = ([x, y]) => x.toFixed(2) + ' ' + y.toFixed(2);
const polygon = (points) => 'M' + points.map(pointText).join('L') + 'Z';
const curve = (points) => 'M' + pointText(points[0]) + 'C' + points.slice(1).map(pointText).join(' ');

function sculpt(pose, camera) {
  return mesh
    .map((face) => {
      const ear = Math.max(0, pose.ear * face.side);
      const projected = face.points.map((point, index) => {
        const tilt = ear * face.weights[index];
        return camera.project(
          tilt ? [point[0] + face.side * 8 * tilt, point[1] + 4 * tilt, point[2] - 9 * tilt] : point
        );
      });
      const depth = projected.reduce((sum, p) => sum + p[2], 0);
      return { d: polygon(projected), depth, fill: shade(face.material, face.normal, camera) };
    })
    .sort((a, b) => a.depth - b.depth);
}

// Inlays sit on the surface. The pupil moves in the sloping plane of each eye.
function inlays(pose, camera) {
  const paths = [];
  for (const side of [-1, 1]) {
    const project = (p) => camera.project(mirrored(p, side));
    const patch = (points, fill, attributes) =>
      paths.push({ d: polygon(points.map(project)), fill, ...attributes });
    const line = (points, stroke, width) =>
      paths.push({ d: curve(points.map(project)), fill: 'none', stroke, width });
    const eyeSurface = (x, y) => [x, y, 63 - (x - 18) * 0.45 - (y + 9) * 0.09];
    // Both lids meet on a curved seam. The pupil stays on the eyeball behind the iris clip.
    const eye = (points, fill, attributes) => {
      if (attributes?.iris && pose.blink >= 0.97) {
        paths.push({ d: 'M0 0Z', fill, ...attributes });
        return;
      }
      patch(
        points.map(([x, y]) => {
          if (!pose.blink || attributes?.clip) return eyeSurface(x, y);
          const seam = -8 - (x - 16) * 0.31 + 4 * Math.sin(((x - 16) * Math.PI) / 50);
          const closed = pose.blink * (attributes?.iris ? 1 : 0.91);
          return eyeSurface(x, y + (seam - y) * closed);
        }),
        fill,
        attributes
      );
    };
    const id = side < 0 ? 'iris-left' : 'iris-right';
    eye(
      [
        [16, -9],
        [22, -20],
        [36, -27],
        [51, -29],
        [66, -26],
        [61, -15],
        [50, -7],
        [35, -3],
        [23, -4],
      ],
      '#0b2422'
    );
    eye(
      [
        [20, -9],
        [26, -17],
        [39, -23],
        [53, -25],
        [61, -24],
        [55, -16],
        [45, -10],
        [32, -6],
        [24, -6],
      ],
      'url(#iris)',
      { iris: id }
    );
    const inside = { clip: id };
    const px = 40 + side * pose.eyeX * 6.8,
      py = -15 + pose.eyeY * 2.7;
    const width = pose.pupil ?? 1;
    eye(
      [
        [px, py - 6.9],
        [px + 2.3 * width, py - 3.2],
        [px + 2.5 * width, py + 0.7],
        [px, py + 7.4],
        [px - 2.5 * width, py + 2],
        [px - 2.3 * width, py - 2.2],
      ],
      '#0b2520',
      inside
    );
    eye(
      [
        [px - 4, py - 4],
        [px - 1.5, py - 5.3],
        [px - 0.3, py - 4],
        [px - 3, py - 2.5],
      ],
      '#f7ffdb',
      inside
    );
    line(
      [
        [20, -21, 55],
        [33, -34, 52],
        [48, -36, 48],
        [65, -30, 36],
      ],
      '#9ebda6',
      0.88
    );
    line(
      [
        [21, -6, 60],
        [31, -1, 54],
        [49, -6, 49],
        [60, -18, 41],
      ],
      '#85a58c',
      0.78
    );
    patch(
      [
        [52, -45, 34],
        [62, -40, 28],
        [58, -35, 37],
        [49, -39, 42],
      ],
      'url(#engraving)'
    );
    // Small cut lines follow the temple; keep the muzzle and the eyes free of texture.
    line(
      [
        [62, 3, 48],
        [67, 0, 42],
        [72, -3, 34],
        [77, -3, 29],
      ],
      '#799e8e',
      0.7
    );
    line(
      [
        [65, 6, 43],
        [70, 4, 36],
        [73, 2, 31],
        [77, 1, 27],
      ],
      '#6a9183',
      0.54
    );
    patch(
      [
        [0, 8, 74],
        [12, 12, 78],
        [10, 16, 80],
        [0, 21, 82],
      ],
      '#29413f'
    );
    patch(
      [
        [0, 9, 75],
        [10.6, 12.4, 79],
        [6, 13.5, 80],
        [0, 12, 80],
      ],
      '#829b88'
    );
    patch(
      [
        [5.8, 15, 80],
        [9.9, 14.2, 79],
        [8.8, 16.3, 80],
        [6, 17, 80],
      ],
      '#102422'
    );
    line(
      [
        [0, 21, 82],
        [0, 27, 79],
        [0, 32, 75],
        [0, 35, 73],
      ],
      '#273d36',
      1
    );
    line(
      [
        [0, 35, 73],
        [6, 40, 72],
        [15, 42, 70],
        [23, 36, 68],
      ],
      '#29473e',
      1.45
    );
    for (const [x, y, z] of [
      [14, 24, 80],
      [21, 25, 78],
      [27, 27, 74],
      [18, 30, 77],
      [24, 32, 74],
    ]) {
      patch(
        [
          [x - 1, y, z],
          [x, y - 0.7, z],
          [x + 1.1, y, z],
          [x, y + 0.9, z],
        ],
        '#486657'
      );
    }
    for (const [x, y, z, dy, len] of [
      [21, 25, 78, -13, 116],
      [27, 27, 74, -2, 123],
      [24, 32, 74, 9, 114],
      [18, 30, 77, 22, 97],
    ]) {
      line(
        [
          [x, y, z],
          [x + 19, y - 5, z + 1],
          [len - 22, y + dy * 0.52 - 4, 49],
          [len, y + dy, 27],
        ],
        '#a5c9ac',
        0.66
      );
    }
  }
  return paths;
}
const defs = `<defs>
<radialGradient id="iris" cx=".48" cy=".36" r=".76">
  <stop stop-color="#defa72"/><stop offset=".58" stop-color="#bfe959"/><stop offset=".9" stop-color="#79ac50"/><stop offset="1" stop-color="#578d4b"/>
</radialGradient>
<pattern id="engraving" width="14" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
  <path d="M1 2h2v3H1z M6 2v3 M9 5l2-3" fill="none" stroke="#b6dbb3" stroke-width=".6" opacity=".48"/>
</pattern>
</defs>`;
function portrait(pose) {
  const camera = cameraFor(pose);
  return [...sculpt(pose, camera), ...inlays(pose, camera)];
}
function markup(face) {
  const stroke = face.stroke || (face.depth !== undefined ? face.fill : 'none');
  const attributes = face.iris
    ? ' id="' + face.iris + '"'
    : face.clip
      ? ' clip-path="url(#clip-' + face.clip + ')"'
      : '';
  return (
    '<path' +
    attributes +
    ' d="' +
    face.d +
    '" fill="' +
    face.fill +
    '" stroke="' +
    stroke +
    '" stroke-width="' +
    (face.width || 0.5) +
    '" stroke-linecap="round" stroke-linejoin="round"/>'
  );
}
function catPoster() {
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="410" viewBox="0 0 480 410" aria-hidden="true">' +
    defs +
    '<defs><clipPath id="clip-iris-left"><use href="#iris-left"/></clipPath><clipPath id="clip-iris-right"><use href="#iris-right"/></clipPath></defs><g>' +
    portrait(rest).map(markup).join('') +
    '</g></svg>'
  );
}
export function createLabCat(host) {
  const svg = new DOMParser().parseFromString(catPoster(), 'image/svg+xml').documentElement;
  const nodes = Array.from(svg.lastElementChild.children);
  const glyph = document.createElementNS(svg.namespaceURI, 'text');
  glyph.setAttribute('class', 'matrix-prey');
  glyph.setAttribute('opacity', '0');
  svg.append(glyph);
  svg.classList.add('matrix-portrait');
  host.append(svg);
  host.classList.add('volume-ready');
  function render(pose) {
    portrait(pose).forEach((face, index) => {
      const node = nodes[index];
      node.setAttribute('d', face.d);
      if (face.depth !== undefined) {
        node.setAttribute('fill', face.fill);
        node.setAttribute('stroke', face.fill);
      }
    });
    if (pose.glyph) {
      glyph.setAttribute('x', pose.glyph.x);
      glyph.setAttribute('y', pose.glyph.y);
      glyph.setAttribute('opacity', pose.glyph.opacity);
      if (glyph.textContent !== pose.glyph.char) glyph.textContent = pose.glyph.char;
    } else glyph.setAttribute('opacity', '0');
  }
  return {
    render,
    neutral: () => render(rest),
    dispose() {
      svg.remove();
      host.classList.remove('volume-ready');
    },
  };
}
