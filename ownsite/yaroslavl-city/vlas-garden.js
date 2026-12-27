// Local metres. DK project site plan registered on Sobinova, Volkov Square
// and the surveyed north facade. These are schematic paths, not a tree census.
const key = 'green-vlas-new';
const hub = [-409, 162],
  fork = [-415, 162],
  corner = [-477, 165];
export const garden = {
  plots: [
    // The entrance from Volkov Square connects to the perimeter walk.
    [
      'paving',
      [
        [-391, 110],
        [-379, 110],
        [-378, 129],
        [-391, 129],
      ],
    ],
    [
      'paving',
      [
        [-494, 104],
        [-489, 103],
        [-486, 125],
        [-485, 134],
        [-490, 135],
      ],
    ],
    [
      'lawn',
      [
        [-486, 127],
        [-474, 208],
        [-378, 190],
        [-384, 126],
        [-431, 127],
        [-431, 131],
        [-454, 131],
        [-454, 126],
      ],
    ],
    [
      'paving',
      [
        [-398, 156],
        [-382, 156],
        [-380, 177],
        [-398, 176],
      ],
    ],
    [
      'paving',
      Array.from({ length: 24 }, (_, i) => [
        hub[0] + 7 * Math.cos((i * Math.PI) / 12),
        hub[1] + 6 * Math.sin((i * Math.PI) / 12),
      ]),
    ],
    [
      'paving',
      [
        [-458, 124],
        [-384, 124],
        [-383, 129],
        [-429, 130],
        [-430, 135],
        [-456, 135],
      ],
    ],
  ],
  ways: [
    ['paving', 3.6, [[-486, 167], corner, [-448, 164], fork, hub, [-394, 166], [-378, 166]]],
    [
      'paving',
      2.8,
      [[-482, 133], corner, [-471, 203], [-465, 204], [-417, 195], [-406, 192], [-393, 181], [-391, 175]],
    ],
    ['paving', 2.8, [[-475, 210], [-471, 203], fork]],
    [
      'paving',
      2.6,
      [
        [-471, 203],
        [-434, 186],
        [-398, 171],
      ],
    ],
    ['paving', 2.8, [[-482, 133], [-448, 149], fork]],
    ['paving', 2.6, [corner, [-435, 134]]],
    [
      'paving',
      2.7,
      [
        [-462, 129],
        [-422, 142],
        [-399, 151],
        [-387, 158],
      ],
    ],
    ['paving', 2.6, [[-444, 134], [-417, 157], hub]],
    ['paving', 3.1, [hub, [-402, 147], [-397, 128]]],
    [
      'paving',
      2.6,
      [
        [-383, 130],
        [-394, 145],
        [-394, 156],
      ],
    ],
    [
      'paving',
      2.7,
      [
        [-486, 133],
        [-482, 133],
        [-462, 129],
        [-449, 134],
        [-435, 134],
        [-422, 130],
        [-397, 128],
        [-380, 127],
      ],
    ],
    [
      'paving',
      2.6,
      [
        [-398, 170],
        [-384, 188],
      ],
    ],
  ],
};

function clearOfPaths(x, y) {
  for (const [, width, line] of garden.ways)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1],
        dx = line[i][0] - a,
        dy = line[i][1] - b;
      const t = Math.min(1, Math.max(0, ((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy)));
      if (Math.hypot(x - a - dx * t, y - b - dy * t) < width / 2 + 0.68) return false;
    }
  return (x + 409) ** 2 + (y - 162) ** 2 > 65 && !(x >= -399 && y > 155 && y < 177);
}

// Reuse the garden's existing species and furniture. Only render instances
// get private indices. Picking resolves to the corresponding public garden row.
const planting = [
  [-469, 174],
  [-461, 172],
  [-450, 169],
  [-437, 169],
  [-425, 169],
  [-465, 193],
  [-455, 193],
  [-443, 193],
  [-432, 191],
  [-420, 188],
  [-411, 187],
  [-398, 182],
  [-387, 185],
  [-469, 182],
  [-458, 183],
  [-447, 180],
  [-437, 179],
  [-426, 176],
  [-414, 176],
  [-405, 176],
  [-481, 145],
  [-469, 145],
  [-463, 151],
  [-453, 155],
  [-441, 158],
  [-428, 159],
  [-461, 137],
  [-451, 139],
  [-440, 140],
  [-429, 140],
  [-418, 137],
  [-409, 136],
  [-400, 134],
  [-392, 134],
  [-433, 151],
  [-422, 150],
  [-412, 148],
  [-405, 141],
  [-389, 145],
  [-387, 151],
  [-474, 157],
  [-464, 159],
  [-456, 160],
  [-445, 146],
  [-401, 153],
  [-422, 181],
  [-385, 179],
].filter(([x, y]) => clearOfPaths(x, y));

export function vlasLayout(year, gardens, world, place) {
  if (year < 2020 || !gardens.includes(key)) return;
  const { plan, meta, groups } = world;
  const sources = [],
    edits = [],
    copies = new Map();
  function arrange(model, sites) {
    const group = groups.find((g) => g.key === model);
    if (!group) return;
    const original = group.rows.filter((id) => place(id)[6] === key);
    if (!original.length) return;
    const added = [];
    for (const [i, [x, y, yaw]] of sites.entries()) {
      const source = original[i % original.length];
      let id = source;
      if (i >= original.length) {
        id = meta.count + sources.push(source);
        added.push(id);
      }
      edits.push({ id, x, y, yaw, source });
    }
    if (added.length) copies.set(model, added);
  }
  arrange('garden-lime', planting);
  arrange('garden-spruce', [
    [-462, 187],
    [-452, 181],
    [-440, 177],
  ]);
  arrange('park-seat', [
    [-467, 167.2, 0],
    [-430, 160.4, Math.PI],
    [-449, 166.8, 0],
    [-423, 165, 0],
    [-460, 161.6, Math.PI],
  ]);
  arrange('park-light', [
    [-470, 162],
    [-434, 166.1],
    [-453, 161.7],
    [-433, 159.7],
    [-406, 169],
    [-449, 137],
  ]);
  // Three scattered stems sit on the new paths or the edge of the plaza.
  // Limit corrections to the known instances inside this garden.
  for (const [id, model, x, y] of [
    [29838, 'spruce', -477, 140],
    [32975, 'tilia', -396, 134],
    [35146, 'tilia', -402, 167.5],
  ]) {
    if (id <= meta.count && place(id)[0] === model) edits.push({ id, source: id, x, y });
  }
  return {
    count: meta.count + sources.length,
    publicId: (id) => (id > meta.count ? sources[id - meta.count - 1] : id),
    plan: { ...plan, gardens: { ...plan.gardens, [key]: garden } },
    groups: groups.map((g) => (copies.has(g.key) ? { ...g, rows: g.rows.concat(copies.get(g.key)) } : g)),
    apply(p, surface) {
      for (const { id, x, y, yaw, source } of edits) {
        const i = id * 16;
        if (id !== source) p.copyWithin(i, source * 16, source * 16 + 16);
        p[i] = x;
        p[i + 1] = y;
        p[i + 2] = surface.level(x, y);
        if (yaw !== undefined) p[i + 3] = yaw;
        else if (id !== source) p[i + 3] += (id * 2.39996) % (Math.PI * 2);
      }
    },
  };
}
