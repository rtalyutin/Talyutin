import { surveyPortrait } from './sobinova.js';

export const plazaRow = 16271;
export const plazaKey = 'house-w336837167';
export const plazaTitle = 'Волков-Плаза';
export function plazaMatch(query) {
  return /^(?:(?:волков|volkov) ?(?:плаза|plaza)|(?:площадь |пл )?волкова 3)$/.test(query);
}
export function plazaPortrait() {
  return surveyPortrait(plazaMesh(plazaRow), 205);
}

// Survey coordinates in metres. The north elevation runs from the garden
// end (west) to the entrance on Volkov Square (east). See the DK site plan.
export function plazaMesh(id) {
  const vertices = [];
  const shell = [67, 72, 78],
    fascia = [49, 51, 56],
    blade = [118, 112, 104],
    concrete = [185, 183, 174],
    roof = [132, 138, 139],
    pane = [85, 111, 121, 5],
    salon = [149, 139, 113, 15],
    door = [106, 126, 128, 11];
  const quad = (a, b, c, d, paint) => {
    const [r, g, h, tag = 14] = paint;
    for (const [x, y, z] of [a, b, c, c, d, a])
      vertices.push(x, y, z, r | (g << 8) | (h << 16) | ((64 + tag) << 24), id);
  };
  function box(x, X, y, Y, z, Z, paint, top = paint) {
    const a = [x, y, z],
      b = [X, y, z],
      c = [X, Y, z],
      d = [x, Y, z];
    const e = [x, y, Z],
      f = [X, y, Z],
      g = [X, Y, Z],
      h = [x, Y, Z];
    quad(a, b, f, e, paint);
    quad(b, c, g, f, paint);
    quad(c, d, h, g, paint);
    quad(d, a, e, h, paint);
    quad(e, f, g, h, top);
    quad(a, d, c, b, fascia);
  }
  // The footprint narrows where the former hotel returns along the east end.
  box(-32.8, 19.86, -9.24, 8.35, -0.84, 10.15, concrete, roof);
  box(19.86, 32.2, -2.36, 8.35, -0.84, 9.78, shell, roof);
  box(-27, 18, -7, 7.85, 10.15, 12.76, shell, roof);
  box(-31.9, -22.3, -4.75, 7.8, 10.15, 12.28, pane, roof);
  box(-33.05, 32.4, 8.36, 8.85, -0.8, 0.34, fascia);
  // Projecting glazed dining room, with a continuous sheltered ground floor.
  box(-24.4, -5.7, 8.28, 10.62, 3.54, 10.35, fascia, roof);
  function wall(l, r, y, b, t, count, glass) {
    const step = (r - l) / count;
    for (let i = 0; i < count; i++) {
      const x = l + i * step,
        X = x + step;
      quad([X, y, b], [x, y, b], [x, y, t], [X, y, t], glass);
      box(x - 0.034, x + 0.034, y - 0.04, y + 0.081, b, t, fascia);
    }
    for (const z of [b, t]) box(l, r, y - 0.04, y + 0.106, z - 0.065, z + 0.065, fascia);
  }
  wall(-32.86, 32.24, 8.49, 0.33, 3.57, 44, door);
  wall(-32.86, -24.4, 8.53, 3.61, 10.14, 6, pane);
  wall(-23.99, -6.11, 10.645, 4.14, 9.79, 8, salon);
  wall(-5.69, 32.25, 8.52, 3.63, 9.76, 25, pane);
  wall(-31.78, -22.46, 7.84, 10.2, 12.23, 7, pane);
  for (const z of [2.67, 6.85]) {
    box(-32.85, -24.42, 8.5, 8.62, z, z + 0.064, shell);
    box(-5.65, 32.25, 8.5, 8.62, z, z + 0.064, shell);
  }
  // Slim fins stand clear of the glass, with an open bay below the projection.
  for (let i = 0; i <= 105; i++) {
    const x = -32.7 + i * 0.665;
    if (x > -24.5 && x < -5.58) continue;
    const z = x > -5.58 && x < 18 ? 3.55 : 0.28;
    const t = x < 19.7 ? 10.18 : 9.94;
    const y = x > 32.2 ? 9.47 : 9.08;
    box(x - 0.036, x + 0.036, 8.64, y, z, t, blade);
  }
  // Recessed double-height portal on the square.
  box(32.16, 37.04, -2.42, 9.36, 9.85, 10.26, fascia, roof);
  box(32.16, 37.04, -2.49, -2.15, -0.8, 9.87, shell);
  box(32.16, 37.04, 9.07, 9.36, -0.8, 9.88, shell);
  box(32.26, 33.05, -2.12, 9.02, -0.8, 9.85, pane);
  for (let i = 0; i <= 7; i++) {
    const y = -2.09 + 1.58 * i;
    box(33.05, 33.16, y - 0.044, y + 0.044, 0.1, 9.85, blade);
  }
  box(33.07, 33.28, -2.15, 9.04, 2.7, 2.92, fascia);
  box(33.21, 33.28, 1.71, 5.25, 0.04, 2.7, door);
  for (const y of [1.71, 3.48, 5.25]) box(33.28, 33.39, y - 0.058, y + 0.058, 0.02, 2.7, fascia);
  for (const y of [3.26, 3.7]) box(33.39, 33.46, y - 0.025, y + 0.025, 0.73, 1.65, blade);
  box(33.13, 33.21, -2.15, 9.04, 6.72, 6.81, shell);
  for (const z of [3.65, 9.87]) box(-33.16, -32.8, -9.24, 8.85, z, z + 0.26, fascia);
  box(-33.09, -32.84, -9.27, 8.44, -0.84, 3.65, shell);
  box(-33.04, -32.7, 2.14, 8.37, 3.92, 9.87, pane);
  const out = new Float32Array(vertices);
  const words = new Uint32Array(out.buffer);
  for (let i = 3; i < out.length; i += 5) words[i] = vertices[i];
  return out;
}

export const plazaFinish = `
vec3 plazaLight(vec3 tint,vec3 p,vec3 v,vec3 n,int kind,float c,float lit,bool dark){
  vec3 r=reflect(-v,n);
  float grazing=pow(max(0.,1.-abs(dot(n,v))),3.);
  vec3 base=tint*(.61+.62*c*lit);
  if(dark)base=tint*(.3+.16*max(0.,n.z));
  if(kind==14){
    if(december&&n.z>.8)base+=vec3(.22,.25,.29);
    return base+.085*grazing;
  }
  float u=abs(n.x)>.7?p.y:p.x;
  vec3 reflection=sky(r)*(.46+.54*grazing);
  float warmth=kind==15?1.:kind==11?.47:.19;
  float zone=.53+.47*hash(vec2(floor(u/3.6),floor(p.z/4.)));
  float band=exp(-abs(p.z-9.48)*4.)+.64*exp(-abs(p.z-3.18)*5.);
  float slats=1.-.24*smoothstep(.33,.51,abs(fract(u*.72)-.5));
  slats*=.71+.29*smoothstep(.0,.06,abs(p.z-6.64));
  vec3 inside=vec3(1.,.643,.302)*warmth*(.5+.54*zone+.43*band)*slats;
  if(dark)return reflection*(december?1.:.18)+inside*(1.-.48*grazing)+base*.42;
  // Approximate sky above the tree line, with slight pane-to-pane variation.
  float panel=hash(vec2(floor(u/1.49),step(3.62,p.z)));
  float horizon=.18+.06*noiseAt(vec2(u*.58,2.1))+.051*(panel-.5);
  float openSky=smoothstep(horizon-.064,horizon+.14,r.z);
  vec3 reflected=mix(vec3(.18,.255,.24),sky(r)*vec3(.69,.86,.97),openSky);
  reflected*=.91+.14*panel;
  return mix(base*.62+inside*.32,reflected,.56+.32*grazing);
}
`;
