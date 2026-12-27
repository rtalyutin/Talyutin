import { orbitMesh } from './orbit-mesh.js';

export const sobinovaTitle = 'Собинова, 33';
export function sobinovaMatch(query) {
  return /^(?:(?:улица |ул )?собинова (?:д |дом )?33|дудки|dudki|бюро 33|buro 33|дом (?:жилой )?церкви власия)$/.test(
    query
  );
}

// The same relief and openings in the rotating object card. The in-ground
// skirt of the survey shell is hidden at street level in this view too.
export function sobinovaPortrait() {
  return surveyPortrait(sobinovaMesh(sobinovaRow), 119);
}

export function surveyPortrait(raw, angle) {
  const words = new Uint32Array(raw.buffer),
    body = [];
  for (let i = 0; i < raw.length; i += 5) {
    const paint = words[i + 3],
      tag = (paint >>> 24) & 15;
    body.push(
      raw[i],
      raw[i + 1],
      Math.max(-0.036, raw[i + 2]),
      (paint & 255) / 255,
      ((paint >>> 8) & 255) / 255,
      ((paint >>> 16) & 255) / 255,
      tag === 5 || tag === 15 ? 0.62 : 0.064
    );
  }
  return orbitMesh(body, angle);
}

// Sobinova 33. Survey shell axes are local to house-w115478389, not city
// coordinates. Shared by the survey dates from 2020. See docs/yaroslavl-sobinova.md.
export const sobinovaRow = 15389;
export const sobinovaKey = 'house-w115478389';

// NW, SW, SE and NE wall corners of the existing survey model, in metres.
const corners = [
  [-4.42771, 10.39903],
  [-7.22762, -8.70081],
  [4.43236, -10.40093],
  [7.22222, 8.709],
];
const length = 19.31,
  depth = 11.78;
const brick = [233, 121, 77, 12],
  clay = [211, 86, 52, 12],
  edge = [247, 150, 102, 12],
  shade = [138, 56, 35, 12],
  stone = [242, 228, 203, 13],
  frame = [74, 48, 43, 14],
  iron = [59, 60, 66, 14],
  glass = [69, 77, 89, 5],
  metal = [106, 106, 110, 2],
  zinc = [147, 151, 157, 13],
  soffit = [153, 75, 46, 14];
const street = [2.45, 6, 8.29, 10.58, 13.65, 17.52];
const floor = 3.35,
  eaves = 7.84;

export function sobinovaMesh(id, festive = false) {
  const data = [];
  function point(u, v, z, paint) {
    const x = u / length,
      y = v / depth;
    const [a, b, c, d] = corners;
    const xy = (i) => (1 - y) * (a[i] * (1 - x) + b[i] * x) + y * (d[i] * (1 - x) + c[i] * x);
    const [r, g, h, kind = 8] = paint;
    data.push(xy(0), xy(1), z, r | (g << 8) | (h << 16) | (kind << 24), id);
  }
  function quad(a, b, c, d, color) {
    for (const p of [a, b, c, c, d, a]) point(...p, color);
  }
  function triangle(a, b, c, color) {
    for (const p of [a, b, c]) point(...p, color);
  }

  // Each elevation is walked from left to right looking in. Set the openings
  // into the wall so the reveals and the outer arch read even at oblique angles.
  function elevation(side, width, upper, lower) {
    const plane = (a, b, c, d, color) => quad(side(...a), side(...b), side(...c), side(...d), color);
    function panel(l, r, b, t, y, color) {
      if (r > l && t > b) plane([l, y, b], [r, y, b], [r, y, t], [l, y, t], color);
    }
    function trim(l, r, b, t, y, color, back = 0.002) {
      panel(l, r, b, t, y, color);
      plane([l, y, t], [r, y, t], [r, back, t], [l, back, t], color);
      plane([l, back, b], [r, back, b], [r, y, b], [l, y, b], shade);
      for (const x of [l, r]) plane([x, back, b], [x, y, b], [x, y, t], [x, back, t], color);
    }
    const front = width === length && upper === street;
    const door = street.at(-1);
    function storey(axes, high) {
      const b = high ? floor : -0.87,
        t = high ? eaves : floor;
      let last = 0;
      for (const x of axes) {
        const entry = front && !high && x === door;
        const r = entry ? 0.765 : 0.604;
        const l = x - r,
          right = x + r,
          sill = entry ? -0.04 : high ? 4.39 : 0.72;
        const lintel = entry ? 2.76 : high ? 6.47 : 2.38;
        const surround = entry ? frame : stone;
        const spring = (u) => lintel + (entry ? 0 : 0.113 * (1 - u * u));
        panel(last, l, b, t, 0, brick);
        panel(l, right, b, sill, 0, clay);
        last = right;
        for (const j of [l, right]) {
          plane([j, 0, sill], [j, 0.19, sill], [j, 0.19, lintel], [j, 0, lintel], soffit);
          panel(j === l ? j - 0.061 : j, j === l ? j : j + 0.061, sill, lintel, -0.008, surround);
        }
        const steps = entry ? 1 : 6;
        for (let k = 0; k < steps; k++) {
          const a = (2 * k) / steps - 1,
            h = (2 * (k + 1)) / steps - 1;
          const x0 = x + a * r,
            x1 = x + h * r,
            z0 = spring(a),
            z1 = spring(h);
          plane([x0, 0, z0], [x1, 0, z1], [x1, 0, t], [x0, 0, t], brick);
          plane(
            [x0, -0.008, z0],
            [x1, -0.008, z1],
            [x1 + 0.061 * h, -0.008, z1 + 0.086],
            [x0 + 0.061 * a, -0.008, z0 + 0.086],
            surround
          );
          plane([x0, 0, z0], [x1, 0, z1], [x1, 0.19, z1], [x0, 0.19, z0], frame);
          plane([x0, 0.19, sill], [x1, 0.19, sill], [x1, 0.19, z1], [x0, 0.19, z0], entry ? iron : glass);
          plane([x0, 0.157, z0 - 0.085], [x1, 0.157, z1 - 0.085], [x1, 0.157, z1], [x0, 0.157, z0], frame);
        }
        for (const a of [l, x - 0.035, right - 0.07]) panel(a, a + 0.07, sill, lintel, 0.153, frame);
        panel(l, right, lintel - 0.48, lintel - 0.395, 0.149, frame);
        panel(l, right, sill, sill + 0.087, 0.147, frame);
        if (entry) {
          for (const a of [l + 0.085, x + 0.06]) {
            panel(a, a + 0.62, 0.2, 2.2, 0.14, [106, 74, 56, 14]);
            panel(a + 0.049, a + 0.57, 0.95, 2.15, 0.13, [61, 71, 78, 15]);
          }
          for (const a of [x - 0.12, x + 0.085]) panel(a, a + 0.036, 0.86, 1.37, 0.105, [198, 157, 87, 13]);
          trim(l - 0.1, right + 0.1, -0.16, 0.042, -0.21, zinc, 0.2);
        } else {
          trim(l - 0.105, right + 0.105, sill - 0.084, sill, -0.105, high ? edge : shade, 0.2);
          if (high) {
            for (const a of [l - 0.093, right + 0.016])
              trim(a, a + 0.078, sill - 0.45, sill - 0.085, -0.061, clay);
            trim(l, right, sill - 0.25, sill - 0.19, -0.039, edge);
          }
        }
      }
      panel(last, width, b, t, 0, brick);
    }
    storey(lower, false);
    storey(upper, true);

    // Broken rustication on the lower level, raised quoins above. The three
    // central bays are more closely spaced than the outer pair.
    const ends = front ? door - 1.3 : width;
    if (front) {
      trim(0, door - 0.85, 0.04, 0.22, -0.052, shade);
      trim(door + 0.85, width, 0.04, 0.22, -0.052, shade);
    } else trim(0, width, 0.04, 0.22, -0.052, shade);
    if (!lower.length) {
      for (let k = 0; k < 6; k++) {
        const z = 0.757 + k * 0.409;
        panel(0, width, z - 0.062, z + 0.21, -0.014, shade);
        trim(0, width, z, z + 0.361, -0.086, brick);
      }
    }
    if (front) {
      for (let k = 0; k < 6; k++) {
        const z = 0.757 + k * 0.409;
        let i = 0;
        for (const x of street.slice(0, -1).concat([ends + 0.724])) {
          const stop = x - 0.724;
          panel(i, stop, z - 0.059, z + 0.34, -0.014, shade);
          const n = Math.max(1, Math.round((stop - i) / 0.8));
          for (let j = 0; j < n; j++) {
            const left = i + ((stop - i) * j) / n;
            trim(left + 0.019, i + ((stop - i) * (j + 1)) / n - 0.018, z, z + 0.366, -0.089, brick);
          }
          i = x + 0.724;
        }
      }
      for (const x of street.slice(0, -1)) {
        panel(x - 0.724, x + 0.724, 2.591, 3.151, -0.014, shade);
        trim(x - 0.723, x + 0.723, 2.644, 3.166, -0.072, brick);
        trim(x - 0.124, x + 0.124, 2.566, 2.824, -0.102, edge);
      }
      for (const x of [4.29, 11.89, 15.63]) {
        trim(x - 0.135, x + 0.135, 3.66, 7.41, -0.07, shade);
        for (let k = 0; k < 9; k++) {
          const z = 3.69 + k * 0.389;
          const span = k % 2 ? 0.255 : 0.454;
          trim(x - span, x + span, z, z + 0.341, -0.128, brick);
        }
      }
    }
    for (const end of [0, width]) {
      for (let k = 0; k < 9; k++) {
        const z = 3.69 + k * 0.389;
        const s = k % 2 ? 0.55 : 0.84;
        trim(end === 0 ? 0 : end - s, end === 0 ? s : end, z, z + 0.344, -0.081, clay);
      }
    }
    for (const [z, h, y, color] of [
      [3.25, 0.1, -0.073, shade],
      [3.35, 0.16, -0.12, edge],
      [3.51, 0.078, -0.18, clay],
      [3.59, 0.064, -0.103, brick],
      [6.98, 0.075, -0.075, clay],
      [7.37, 0.25, -0.155, shade],
      [7.62, 0.216, -0.275, soffit],
    ]) {
      trim(0, width, z, z + h, y, color);
    }
    // Deep fascia, soffit and sheet edge.
    trim(-0.38, width + 0.38, eaves - 0.1, eaves, -0.38, soffit, -0.29);
    plane(
      [0, 0, eaves - 0.096],
      [width, 0, eaves - 0.096],
      [width + 0.29, -0.29, eaves - 0.096],
      [-0.29, -0.29, eaves - 0.096],
      soffit
    );
  }
  elevation((x, y, z) => [x, y, z], length, street, street);
  elevation((x, y, z) => [length - y, x, z], depth, [1.84, 5.92], [5.92]);
  // Retain a schematic five-bay rear elevation where the survey offers no detail.
  const rear = Array.from({ length: 5 }, (_, k) => ((k + 0.5) * length) / 5);
  elevation((x, y, z) => [length - x, depth - y, z], length, rear, rear);
  elevation((x, y, z) => [y, depth - x, z], depth, [2.22, 5.94, 9.62], []);

  const hip = 5.17,
    ridge = 9.96;
  const a = [-0.38, -0.38, eaves],
    b = [length + 0.38, -0.38, eaves],
    c = [length + 0.38, depth + 0.38, eaves],
    d = [-0.38, depth + 0.38, eaves];
  const left = [hip, depth / 2, ridge],
    right = [length - hip, depth / 2, ridge];
  quad(a, b, right, left, metal);
  triangle(b, c, right, metal);
  quad(c, d, left, right, metal);
  triangle(d, a, left, metal);

  // Folded metal canopy over the southernmost opening. No seasonal signs.
  const door = street.at(-1);
  for (const sign of [-1, 1]) {
    const x = door + 1.11 * sign;
    quad([door, -1.34, 3.21], [x, -1.34, 2.86], [x, 0, 2.86], [door, 0, 3.21], metal);
    quad([door, -1.34, 3.21], [x, -1.34, 2.86], [x, -1.34, 2.79], [door, -1.34, 3.14], iron);
    for (const u of [x - 0.033, x + 0.033]) {
      quad([u, -1.26, 2.825], [u, 0, 2.825], [u, 0, 2.771], [u, -1.26, 2.771], iron);
      quad([u, -0.99, 2.799], [u, 0, 2.14], [u, 0, 2.06], [u, -0.99, 2.719], iron);
    }
  }
  for (const x of [0.108, length - 0.108]) {
    for (let i = 0; i < 6; i++) {
      const p = (k, z) => [
        x + 0.067 * Math.cos((k * Math.PI) / 3),
        -0.199 + 0.067 * Math.sin((k * Math.PI) / 3),
        z,
      ];
      quad(p(i, 0.157), p(i + 1, 0.157), p(i + 1, eaves), p(i, eaves), zinc);
    }
  }
  if (festive) {
    // Tapered pots and dry sprigs between the windows, from the winter series.
    for (const x of [0.85, 4.13, 7.16, 9.44, 12.06, 15.26]) {
      const rim = (i, z, r) => [
        x + r * Math.cos((i * Math.PI) / 4),
        -0.8 + r * Math.sin((i * Math.PI) / 4),
        z,
      ];
      for (let i = 0; i < 8; i++) {
        quad(
          rim(i, -0.13, 0.19),
          rim(i + 1, -0.13, 0.19),
          rim(i + 1, 0.77, 0.28),
          rim(i, 0.77, 0.28),
          [125, 86, 62, 14]
        );
        triangle(rim(i, 0.77, 0.28), rim(i + 1, 0.77, 0.28), [x, -0.8, 0.77], frame);
      }
      for (let j = 0; j < 31; j++) {
        const a = j * 2.4 + x;
        const spread = 0.12 + 0.32 * Math.sin(a * 2.27) ** 2;
        const z = 1.77 - spread + 0.21 * Math.sin(x + j * 4.71);
        const sprig = (t, w) => [
          x + t * spread * Math.cos(a) + w * Math.sin(a),
          -0.8 + t * spread * Math.sin(a) - w * Math.cos(a),
          0.75 + t * (z - 0.75),
        ];
        const leaf = j % 3 ? [49, 74, 59, 14] : [169, 108, 61, 14];
        triangle(sprig(0, -0.03), sprig(0, 0.03), sprig(1, 0), leaf);
        for (const sign of [-1, 1]) triangle(sprig(0.13, 0), sprig(0.55, 0), sprig(0.82, sign * 0.095), leaf);
      }
    }
  }
  const vertices = new Float32Array(data);
  const words = new Uint32Array(vertices.buffer);
  for (let j = 3; j < words.length; j += 5) words[j] = data[j];
  return vertices;
}

// Restricted by public row and the replacement's material tags in the
// December colour pass. Use metres along the wall, not screen-space noise.
// Keep the snow and window illumination of the regular winter material.
export const sobinovaFinish = `
vec3 parishFinish(vec3 rgb, vec3 p, vec3 n, vec3 v, int kind) {
  vec2 along=vec2(-.145,-.98943);
  vec2 across=vec2(.98943,-.145);
  bool longFace=abs(dot(n.xy,across))>abs(dot(n.xy,along));
  float x=dot(p.xy,longFace?along:across);
  float exposure=.68+.32*max(0.,dot(n,vec3(-.91,.09,.4)));
  if(kind==12) {
    vec2 st=vec2(x/.277,p.z/.081);
    vec2 footprint=max(fwidth(st),vec2(.002));
    st.x+=.5*mod(floor(st.y),2.);
    vec2 edge=.5-abs(fract(st)-.5);
    vec2 joint=1.-smoothstep(vec2(.006,.017),vec2(.025,.069)+footprint*.44,edge);
    float relief=1.-smoothstep(.41,1.13,footprint.y);
    float value=.918+.147*hash(floor(st))+.213*max(joint.x,joint.y);
    float wear=.96+.09*noiseAt(vec2(x*.84,p.z*1.7));
    rgb*=mix(1.,value,relief)*wear*(1.20+.89*exposure);
    rgb*=.75+.25*smoothstep(.04,.69,p.z);
    rgb*=1.-.18*smoothstep(6.6,7.66,p.z);
  }else if(kind==13) rgb*=1.60+1.15*exposure;
  else if(kind==14) rgb*=1.34+.42*exposure;
  else if(kind==15) rgb+=sky(reflect(-v,n))*.52;
  else if(kind==5) rgb=mix(rgb,rgb*vec3(.92,.815,.687),.72);
  else if(kind==2&&p.z>7.8){
    float u=x/.62,px=fwidth(u);
    float seam=1.-smoothstep(.008,.029+px*.5,abs(fract(u)-.5));
    rgb*=1.-.24*seam*(1.-smoothstep(.11,.42,px));
  }
  // A curtain of warm lights across the street front, stopping over the entrance.
  vec2 rel=p.xy-vec2(-4.42771,10.39903);
  float u=dot(rel,along),d=dot(rel,across);
  vec2 pixel=max(fwidth(vec2(u,p.z)),vec2(.0001));
  if(d<.23&&d>-.31&&u>.04&&u<19.27&&p.z>.29&&p.z<7.61&&
     (p.z>3.18||abs(u-17.52)>1.24)&&abs(dot(n.xy,across))>.63){
    float col=floor(u/.172);
    float phase=hash(vec2(col,.89));
    float z=(p.z+phase*.28)/(.168+.041*phase);
    vec2 bulb=vec2(col,floor(z));
    float power=hash(bulb+.391);
    float offset=.5+.21*sin(p.z*1.41+phase*25.)+.36*(phase-.5);
    vec2 q=vec2((fract(u/.172)-offset)*.172,(fract(z)-.5+.23*(power-.5))*.188);
    float width=max(pixel.x,pixel.y);
    float radius=.016+.01*power;
    float filterWidth=clamp(width,.004,.119);
    float fade=1.-smoothstep(.064,.196,width);
    float core=1.-smoothstep(max(.0,radius-.39*filterWidth),radius+.58*filterWidth,length(q));
    float glow=exp(-dot(q,q)*493.);
    float cable=1.-smoothstep(.0008,.003+.42*filterWidth,abs(q.x));
    rgb*=1.-.24*cable*fade;
    vec3 gold=vec3(1.,.616,.203);
    float lit=step(.16,power)*(.61+power*.69);
    rgb+=gold*(.114+.111*phase)*(.84+.16*fade);
    rgb+=fade*lit*(gold*.54*glow+vec3(1.23,1.04,.81)*core*min(1.,.041/width));
  }
  return rgb;
}
`;
