import { tram } from './volkov-tram.js';
import { details } from './uprava-details.js';
import { gardenStart, fountainStart, monumentStart } from './volkov-history.js';
import { basin } from './vlas-garden.js';

const tau = 2 * Math.PI;
const island = [-326, 147];
const radial = ([x, y], r, t) => [x + r * Math.cos(t), y + r * Math.sin(t)];
const circle = (centre, r) => Array.from({ length: 64 }, (_, i) => radial(centre, r, (i * tau) / 64));
const routeToTheatre = [
  [-353, 30],
  [-355, 84],
  [-360, 119],
  [-358, 150],
  [-350, 172],
  [-339, 189],
  [-343, 204],
  [-354, 239],
  [-359, 257],
];
const crossRoad = [
  [-361, 123],
  [-344, 117],
  [-326, 115],
  [-306, 118],
  [-288, 129],
  [-284, 142],
  [-286, 162],
  [-295, 181],
  [-314, 188],
  [-339, 189],
];
const svobody = [
  [-503, 44],
  [-436, 39],
  [-382, 36],
  [-364, 39],
  [-356, 48],
  [-354, 61],
];

// Axes of the two tram approaches, schematic between photographic anchors.
// Svobody lost its rails in 1949. The through line lasted another 20 years.
export function squarePlan(year, p) {
  if (year < 1820) return;
  const plots = [],
    ways = [],
    barriers = [],
    visits = [],
    seats = [],
    trees = [],
    tracks = [],
    fences = [];
  const cobbles = year >= 1900 && year < 1935;
  const carriage = year >= 1900 && year < 1918;
  const poles = [];
  const crossing = year >= 1985;
  const pavement = year >= 2012 ? 'paving' : 'gravel';
  const after = year >= monumentStart,
    winter = year === 2026;
  const way = (material, width, points) => ways.push([material, width, points]);
  const seat = (x, y, yaw, stone = false) => {
    seats.push([x, y, yaw, stone]);
    const u = 1.45 * Math.cos(yaw),
      v = 1.45 * Math.sin(yaw);
    barriers.push([x - u, y - v, x + u, y + v, 0.28]);
  };
  const fence = (x, y, u, v) => {
    fences.push([x, y, u, v]);
    barriers.push([x, y, u, v, 0.075]);
  };
  const hide = (id) => {
    p[id * 16 + 11] = p[id * 16 + 15];
  };
  // Clear only the typological scatter on the new street and occupied plots.
  // Leave the Y3D1 records untouched for adjoining dates and the film.
  for (const id of [
    11774, 25239, 25242, 25244, 25246, 25247, 25250, 25517, 25519, 25521, 25523, 32633, 32634, 32635, 35779,
    38891, 39282, 39792,
  ])
    hide(id);
  if (year >= 1834 && year < 1980) for (const id of [3986, 27658, 39031, 40360]) hide(id);
  if (year >= 1937) hide(4607);
  const title = year < 1850 ? 'Власьевская площадь' : year < 1938 ? 'Театральная площадь' : 'Площадь Волкова';
  visits.push(['volkov-square', title, -339, 176, 21, -7]);
  // The atlas already has the asphalt streets. Only replace the grassy
  // centre of the old junction before a traffic island existed.
  if (year < 1937) {
    // The pre-war photographs show an unbroken forecourt. Its later
    // circular flowerbed must not be visible as an outline in the paving.
    plots.push([cobbles ? 'square' : 'parade', [...crossRoad, [-350, 172], [-358, 150]]]);
  }
  if (year >= 1900) {
    // Align the promenade to the western pavement, clear of the north portico.
    way(pavement, 4.6, [
      [-379, 106],
      [-379, 137],
      [-377, 161],
      [-375, 189],
      [-377, 197],
    ]);
    if (year >= monumentStart)
      plots.push([
        pavement,
        [
          [-398, 156],
          [-374, 155],
          [-373, 177],
          [-398, 176],
        ],
      ]);
    way(pavement, 4.5, [
      [-341, 192],
      [-320, 187],
      [-297, 182],
      [-282, 177],
    ]);
    way(pavement, 4.1, [
      [-341, 192],
      [-348, 200],
      [-357, 228],
      [-363, 251],
    ]);
    way(pavement, 3.8, [
      [-379, 127],
      [-390, 125],
      [-419, 125],
      [-455, 126],
      [-480, 130],
    ]);
  }
  if (year < gardenStart)
    plots.push([
      'parade',
      [
        [-479, 133],
        [-471, 201],
        [-377, 190],
        [-382, 125],
      ],
    ]);
  if (year >= 1933 && year < 1937)
    plots.push([
      'yard',
      [
        [-452, 46],
        [-450, 100],
        [-383, 100],
        [-382, 45],
      ],
    ]);
  if (year >= 1937) {
    plots.push([
      'gravel',
      [
        [-465, 61],
        [-456, 108],
        [-396, 108],
        [-399, 54],
      ],
    ]);
    way(pavement, 4.8, [
      [-466, 49],
      [-432, 46],
      [-389, 42],
      [-383, 45],
      [-381, 50],
      [-379, 84],
      [-379, 108],
    ]);
    plots.push([
      pavement,
      [
        [-390, 68],
        [-377, 68],
        [-377, 87],
        [-390, 87],
      ],
    ]);
    visits.push([
      'yaroslavl-hotel',
      year < 1941 ? 'Стройка на месте прихода' : 'У портика на площади Волкова',
      -363,
      72,
      -78,
      -13,
    ]);
  }
  if (year >= 1834 && year < 1980) {
    way('gravel', 3.6, [
      [-340, 53],
      [-345, 90],
      [-344, 104],
      [-305, 110],
      [-301, 65],
    ]);
    visits.push(['kokuev', 'Дом у Власьевской башни', -332, 116, 157, -15]);
  }
  if (year >= 1980) {
    plots.push([
      'lawn',
      [
        [-341, 50],
        [-316, 54],
        [-299, 72],
        [-295, 101],
        [-314, 108],
        [-347, 99],
      ],
    ]);
    way('paving', 3.6, [
      [-334, 44],
      [-328, 66],
      [-319, 86],
      [-318, 108],
    ]);
    way('paving', 3.1, [
      [-348, 88],
      [-320, 83],
      [-300, 73],
    ]);
    way('gravel', 2.4, [
      [-339, 53],
      [-341, 95],
      [-304, 99],
      [-303, 79],
    ]);
  }
  if (year >= 1900 && year < 1969) {
    tracks.push(routeToTheatre);
    if (year < 1949) tracks.push(svobody);
    for (const axis of tracks)
      for (let j = 0; j < axis.length; j++) {
        const [x, y] = axis[j];
        if (j && j + 1 < axis.length && Math.hypot(x - axis[j - 1][0], y - axis[j - 1][1]) < 16) continue;
        const [u, v] = axis === svobody ? [x, y + 5.25] : [x - 5.3, y];
        poles.push([u, v, x, y]);
        barriers.push([u, v, u, v, 0.16]);
      }
    if (carriage) barriers.push([-359.29, 130, -358.71, 139, 1.22]);
  }
  // The paths divide the island into four sectors. An early raised roundel
  // appears before the photographs of the enclosed flower garden.
  if (year >= 1937) {
    const paths = year >= 1948;
    plots.push(['gravel', circle(island, 22)], ['lawn', circle(island, 20.8)]);
    if (paths) {
      plots.push(['paving', circle(island, 12.4)]);
      for (let i = 0; i < 4; i++) {
        const a = 0.25 + (i * tau) / 4;
        way('paving', 4.3, [radial(island, 9, a), radial(island, 22.5, a)]);
        for (const offset of [0.49, 1.08]) seat(...radial(island, 12.4, a + offset), a + offset + tau / 4);
        if (year >= 1960)
          for (let j = 0; j < 4; j++) {
            const [x, y] = radial(island, j % 2 ? 15.6 : 17.2, a + 0.29 + j * 0.32);
            const height = Math.min(13.8, 2.4 + (year - 1960) * 0.34) * (0.86 + 0.12 * Math.sin(i + 3 * j));
            trees.push([x, y, height, i * 23 + j + 11]);
            barriers.push([x, y, x, y, 0.21]);
          }
      }
      barriers.push([...island, ...island, 5.25]);
    }
    for (let id = 32480; id <= 32491; id++) hide(id);
  }
  if (year >= gardenStart) {
    hide(25241);
    if (after) hide(39012);
    visits.push([
      'vlas-garden',
      after ? 'Памятник Фёдору Волкову' : 'Еловая аллея Власьевского сада',
      ...(after ? [-377, 174, -123, -7] : [-443, 163, 94, 0]),
    ]);
    if (year < 2012) {
      fence(-477, 136, -475, 162);
      fence(-474, 170, -472, 198);
      fence(-468, 201, -429, 196);
      fence(-421, 195, -385, 192);
      if (!after) {
        fence(-384, 132, -382, 161);
        fence(-382, 171, -381, 187);
      }
      if (year < 1933) {
        fence(-474, 132, -424, 130);
        fence(-416, 130, -388, 128);
      }
      if (year >= fountainStart && !after)
        for (const t of [1.08, 2.09, 4.21, 5.46]) seat(...radial(basin, 7.88, t), t + tau / 4);
    }
    if (after) {
      for (const y of [157.4, 175.1]) for (const x of [-395, -389]) seat(x, y, y > 166 ? Math.PI : 0, true);
    }
  }
  return {
    year,
    carriage,
    poles,
    crossing,
    plots,
    ways,
    visits,
    barriers,
    trees,
    seats,
    fences,
    tracks,
    streets: cobbles ? [routeToTheatre, crossRoad] : [],
    hasDetails: year >= gardenStart,
    winter,
    key: '/volkov' + JSON.stringify([plots, ways, after, year >= 2012]),
  };
}

export function squareMesh(layout, level) {
  const vertices = [];
  const face = ([r, g, b, kind = 14], a, v, c, d) => {
    const paint = r | (g << 8) | (b << 16) | (kind << 24);
    for (const [x, y, z] of d ? [a, v, c, c, d, a] : [a, v, c]) vertices.push(x, y, z, paint, 0);
  };
  const kit = { ...details(face), face };
  const iron = [51, 63, 61],
    stone = [194, 172, 147],
    granite = [153, 113, 99],
    snow = [226, 229, 224];
  for (const [x, y, h, seed] of layout.trees) kit.tree(x, y, level(x, y), h, 'spruce', seed, layout.winter);
  for (const [x, y, u, v] of layout.fences) kit.fence(x, y, level(x, y), u, v, level(u, v), 'iron');
  for (const [x, y, yaw, solid] of layout.seats) {
    const { box } = kit.frame(x, y, level(x, y), yaw);
    for (const u of [-1.04, 1.04]) {
      box(u - 0.09, u + 0.09, -0.28, 0.28, -0.25, 0.43, solid ? granite : iron);
      if (!solid) box(u - 0.04, u + 0.04, -0.32, -0.27, 0.24, 0.96, iron);
    }
    if (solid) {
      box(-1.54, 1.54, -0.38, 0.38, 0.36, 0.57, granite, layout.winter ? snow : stone);
    } else {
      const wood = [159, 102, 62, 6];
      for (let j = 0; j < 4; j++) {
        const v = 0.15 * j - 0.29;
        box(-1.51, 1.51, v, v + 0.131, 0.42, 0.49, wood, layout.winter ? snow : wood);
      }
      for (const h of [0.6, 0.78]) box(-1.51, 1.51, -0.27, -0.21, h, h + 0.15, wood);
    }
  }
  // Sample the mesh relief along the rails and garden kerbs. Long horizontal
  // chords would otherwise disappear below the street near the theatre.
  function strip(line, width, h, paint, offset = 0) {
    let last;
    for (let i = 0; i < line.length; i++) {
      const [x, y] = line[i],
        a = line[Math.max(i - 1, 0)],
        b = line[Math.min(i + 1, line.length - 1)];
      const angle = Math.atan2(b[1] - a[1], b[0] - a[0]) + tau / 4;
      const edge = (sign) => {
        const [u, v] = radial([x, y], offset + (sign * width) / 2, angle);
        return [u, v, level(u, v) + h];
      };
      const next = [edge(1), edge(-1)];
      if (last) {
        face(paint, last[0], last[1], next[1], next[0]);
        for (let j = 0; j < 2; j++) {
          const low = ([u, v, z]) => [u, v, z - h - 0.12];
          face(paint, last[j], next[j], low(next[j]), low(last[j]));
        }
      }
      last = next;
    }
  }
  for (const axis of layout.tracks) {
    const points = [axis[0]];
    for (let i = 1; i < axis.length; i++) {
      const [x, y] = axis[i - 1],
        [u, v] = axis[i],
        n = Math.ceil(Math.hypot(u - x, v - y) / 2.8);
      for (let j = 1; j <= n; j++) points.push([x + ((u - x) * j) / n, y + ((v - y) * j) / n]);
    }
    for (const side of [-1, 1]) {
      strip(points, 0.19, 0.036, iron, side * 0.76);
      strip(points, 0.075, 0.057, [143, 136, 119], side * 0.76);
    }
  }
  for (const [x, y, u, v] of layout.poles) {
    const { box } = kit.frame(x, y, level(x, y), Math.atan2(v - y, u - x));
    box(-0.15, 0.15, -0.15, 0.15, -0.27, 0.64, iron);
    box(-0.086, 0.086, -0.086, 0.086, 0.61, 6.74, iron);
    const reach = Math.hypot(x - u, y - v);
    box(-0.15, reach + 0.16, -0.053, 0.053, 5.63, 5.72, iron);
    box(reach - 0.09, reach + 0.09, -0.084, 0.084, 5.51, 5.83, [106, 86, 60]);
  }
  for (const axis of layout.tracks) {
    for (let i = 1; i < axis.length; i++) {
      const [x, y] = axis[i - 1],
        [u, v] = axis[i];
      const length = Math.hypot(x - u, y - v),
        z = level(x, y);
      const { box } = kit.frame(x, y, z, Math.atan2(v - y, u - x), (level(u, v) - z) / length);
      box(0, length, -0.018, 0.018, 5.58, 5.62, iron);
    }
  }
  if (layout.carriage) tram(kit, -359, 134.5, level(-359, 134.5), Math.atan2(31, 2));
  if (layout.crossing) {
    for (const [x, y, angle, n] of [
      [-327, 181, 0.14, 10],
      [-318, 114, 0.16, 9],
      [-364, 177, 1.39, 15],
    ]) {
      const yaw = angle + tau / 4;
      for (let j = 0; j < n; j++) {
        const [u, v] = radial([x, y], (j - (n - 1) / 2) * 1.05, yaw);
        const { box } = kit.frame(u, v, level(u, v), angle);
        box(-2.05, 2.05, -0.25, 0.25, -0.015, 0.036, [210, 206, 182]);
      }
    }
  }
  if (layout.year >= 1937) {
    const ring = circle(island, 22);
    strip([...ring, ring[0]], 0.32, 0.17, stone);
    if (layout.year >= 1948) {
      for (let i = 0; i < 4; i++) {
        const start = (i * tau) / 4 + 0.25;
        const arc = (r, cut) =>
          Array.from({ length: 21 }, (_, j) =>
            radial(island, r, start + cut + (j * (tau / 4 - 2 * cut)) / 20)
          );
        strip(arc(20.3, 0.16), 1.04, 0.76, layout.winter ? snow : [59, 100, 54]);
        strip(arc(13.2, 0.21), 0.24, 0.14, stone);
      }
      const kerb = circle(island, 5.3);
      strip([...kerb, kerb[0]], 0.34, 0.22, granite);
      // A low, radially planted parterre with eight contrasting lobes.
      const centre = level(...island);
      for (let i = 0; i < 96; i++) {
        const bloom = (k) => {
          const a = (k * tau) / 96;
          const petal = 3.22 + 1.19 * Math.cos(a * 8);
          return [0, 1.32, petal, petal + 0.45, 5.2].map((r, j) => {
            const [x, y] = radial(island, r, a);
            return [x, y, level(x, y) + 0.21 + (5.2 - r) * 0.09 + (j === 2 ? 0.05 : 0)];
          });
        };
        const a = bloom(i),
          b = bloom(i + 1);
        const tones = [
          [244, 181, 62],
          [176, 54, 46],
          [247, 216, 129],
          [87, 119, 51],
        ];
        face(layout.winter ? snow : tones[0], [...island, centre + 0.71], a[1], b[1]);
        for (let j = 1; j < 4; j++) face(layout.winter ? snow : tones[j], a[j], a[j + 1], b[j + 1], b[j]);
      }
    }
  }
  const mesh = new Float32Array(vertices);
  const words = new Uint32Array(mesh.buffer);
  for (let i = 3; i < mesh.length; i += 5) words[i] = vertices[i];
  return mesh;
}
