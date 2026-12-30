// Procedural geometry from Yaroslavl/yar/winter.py. The independent layer
// leaves all public building numbers and historical garden intervals intact.
import { stadiumAngle, stadiumCentre } from '../yaroslavl-walk/src/strelka/medveditsa.ts';

export const season = 2026;

const leafless = new Set([
  'tilia',
  'birch',
  'alder',
  'willow',
  'apple',
  'garden-lime',
  'orchard-apple',
  'shrub',
]);
export function shedsLeaves(model) {
  return leafless.has(model);
}

// The regular trees and road traffic are schematic. Replace only the rows
// within the temporary pedestrian areas, in this epoch's own pose texture.
export function clearEventSpace(positions, place, clearings) {
  for (let id = 1; id * 16 < positions.length; id++) {
    const i = id * 16;
    if (positions[i + 11] > season || positions[i + 15] <= season) continue;
    const x = positions[i],
      y = positions[i + 1];
    if (x < -300 || x > 400 || y < -270 || y > 350) continue;
    const key = place(id)[0];
    if (key !== 'auto' && !leafless.has(key)) continue;
    for (const [cx, cy, c, s, w, h] of clearings) {
      const dx = x - cx,
        dy = y - cy;
      if (Math.abs(dx * c + dy * s) <= w && Math.abs(dy * c - dx * s) <= h) {
        positions[i + 11] = positions[i + 15];
        break;
      }
    }
  }
}

function valid(ok) {
  if (!ok) throw new Error('Invalid December 2026 geometry');
}

export function readDecember(raw) {
  const size = new DataView(raw).getUint32(0, true);
  const plan = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(raw, 4, size)));
  valid(plan.format === 'YDW1' && plan.year === season);
  for (const [rows, width] of [
    [plan.walks, 6],
    [plan.clearings, 6],
    [plan.barriers, 5],
    [plan.pools, 5],
  ]) {
    valid(Array.isArray(rows) && rows.length > 0 && rows.every((row) => row.length === width && row.every(Number.isFinite)));
  }
  valid(plan.walks.length === 4 && plan.walks.every(([, , c, s, length, width]) =>
    Math.abs(c * c + s * s - 1) < 0.0001 && length > 0 && width > 0));
  valid(plan.roads.length > 0 && plan.roads.every((row) => row.length === 4 && row.every(Number.isFinite)));
  let offset = 4 + Math.ceil(size / 4) * 4;
  function take(n) {
    valid(Number.isSafeInteger(n) && n >= 0 && offset + n <= raw.byteLength);
    const bytes = new Uint8Array(raw, offset, n);
    offset += n;
    return bytes;
  }
  const models = plan.models.map(([name, v, f, l, count]) => {
    valid(v > 0 && f > 0 && f % 3 === 0 && count > 0 && [v, f, l, count].every(Number.isInteger));
    const vertices = take(v * 16),
      indices = take(f * 4),
      lights = take(l * 20),
      poses = take(count * 24);
    const ids = new Uint32Array(raw, indices.byteOffset, f);
    valid(ids.every((i) => i < v));
    return { name, vertices, indices, lights, poses, count };
  });
  valid(offset === raw.byteLength);
  return { ...plan, models };
}

// Use the same bare crown for the existing deciduous trees. Preserve
// their individual pose and ID. At long range skip fine twigs.
export function branches(data, height, coarse) {
  const { vertices, indices } = data.models.find((m) => m.name === 'linden');
  const xyz = new Float32Array(vertices.buffer, vertices.byteOffset, vertices.length / 4);
  const corners = new Uint32Array(indices.buffer, indices.byteOffset, indices.length / 4);
  const output = new Float32Array(corners.length * 4);
  const bytes = new Uint8Array(output.buffer);
  let top = 0;
  for (let i = 2; i < xyz.length; i += 4) top = Math.max(top, xyz[i]);
  let cursor = 0;
  for (let i = 0; i < corners.length; i += 3) {
    const a = 4 * corners[i],
      b = 4 * corners[i + 1],
      c = 4 * corners[i + 2];
    if (coarse) {
      const x = xyz[b] - xyz[a],
        y = xyz[b + 1] - xyz[a + 1],
        z = xyz[b + 2] - xyz[a + 2];
      const u = xyz[c] - xyz[a],
        v = xyz[c + 1] - xyz[a + 1],
        w = xyz[c + 2] - xyz[a + 2];
      if (Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) < 0.095) continue;
    }
    for (const k of [a, b, c]) {
      for (let j = 0; j < 3; j++) output[cursor + j] = (xyz[k + j] * height) / top;
      bytes.set([89, 68, 61, 10], 4 * (cursor + 3));
      cursor += 4;
    }
  }
  return output.subarray(0, cursor);
}

const bounds = [-320, -320, 768, 704];
const district = [-2560, -1728, 4608, 4608];
function lightMap(gl, pools, paint, models) {
  const box = models ? bounds : district;
  const density = models ? 2 : 1 / 3;
  const canvas = document.createElement('canvas');
  canvas.width = box[2] * density;
  canvas.height = box[3] * density;
  const g = canvas.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, canvas.width, canvas.height);
  g.setTransform(density, 0, 0, density, -box[0] * density, -box[1] * density);
  g.globalCompositeOperation = 'lighter';
  for (const [x, y, r, rgb, strength] of pools) {
    const gradient = g.createRadialGradient(x, y, 0, x, y, r);
    const color = (rgb & 0xffffff).toString(16).padStart(6, '0');
    for (const [t, f] of [
      [0, 1],
      [0.2, 0.84],
      [0.52, 0.38],
      [0.8, 0.072],
      [1, 0],
    ]) {
      gradient.addColorStop(
        t,
        '#' +
          color +
          Math.round(strength * f * 255)
            .toString(16)
            .padStart(2, '0')
      );
    }
    g.fillStyle = gradient;
    g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  // The alpha plane stores soft contact shadows. Baking them once also
  // anchors small objects when the directional shadow map is zoomed out.
  if (models) {
    g.globalCompositeOperation = 'destination-out';
    const radii = {
      coat: 0.41,
      parka: 0.41,
      scarf: 0.41,
      child: 0.41,
      bench: 1.55,
      fir: 1.03,
      hut: 3.6,
      spruce: 5,
      curtain: 2.1,
      orb: 1,
      lamp: 0.44,
      wreath: 0.44,
      spiral: 0.44,
      planter: 0.93,
      blueFir: 0.93,
      firebird: 1.77,
      wallet: 1.21,
      pupils: 0.76,
      romance: 0.92,
      scales: 0.67,
      kuchumov: 0.67,
      grand: 1.56,
      singer: 1.1,
      tub: 0.69,
      bush: 0.69,
      recitalLamp: 0.37,
      fiveLamp: 0.47,
      snowBranch: 0.74,
      rosette: 0.99,
      laceBird: 0.99,
      ballerinas: 2.92,
      slats: 0.76,
      evergreen: 1.91,
      bicycle: 0.59,
      chamber: 0.37,
      rhythm: 0.44,
      folk: 0.37,
      scarfman: 0.43,
      cat: 0.51,
      linden: 0.64,
      digits: 1.42,
    };
    for (const { name, poses } of models) {
      const size = radii[name];
      if (!size) continue;
      const p = new Float32Array(poses.buffer, poses.byteOffset, poses.byteLength / 4);
      for (let i = 0; i < p.length; i += 6) {
        const radius = p[i + 5] * size;
        g.save();
        g.translate(p[i], p[i + 1]);
        g.rotate(name === 'digits' ? Math.atan2(p[i + 4], p[i + 3]) + Math.PI / 2 : -0.43);
        if (name === 'digits') g.scale(3.9, 0.83);
        else if (size < 1.3) {
          g.scale(1.7, 0.89);
          g.translate(radius * 0.56, 0);
        }
        const r = radius * 1.52;
        const shade = g.createRadialGradient(0, 0, 0, 0, 0, r);
        shade.addColorStop(0, 'rgba(0,0,0,.68)');
        shade.addColorStop(0.43, 'rgba(0,0,0,.40)');
        shade.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = shade;
        g.fillRect(-r, -r, r * 2, r * 2);
        g.restore();
      }
    }
  }
  const tex = paint(gl, canvas);
  canvas.width = canvas.height = 1;
  return tex;
}

// Shared by the buildings, snow and winter fittings. Zero beyond the light map.
export const lighting = `
uniform sampler2D lamps, streets;
vec4 localLight(vec2 p){
  vec2 uv=(p-vec2(${bounds[0]}.,${bounds[1]}.))/vec2(${bounds[2]}.,${bounds[3]}.);
  return texture(lamps,clamp(uv,vec2(.002),vec2(.998)));
}
vec3 roadLight(vec2 p){
  vec2 uv=(p-vec2(${district[0]}.,${district[1]}.))/vec2(${district[2]}.,${district[3]}.);
  return texture(streets,clamp(uv,vec2(.004),vec2(.996))).rgb;
}
// The floodlights illuminate the playing surface and the lower banks.
// The edge of the light must rotate with the surveyed long axis.
vec2 sportsFrame(vec2 p){
  vec2 axis=vec2(${Math.cos(stadiumAngle)},${Math.sin(stadiumAngle)});
  vec2 d=p-vec2(${stadiumCentre.join(',')});
  return abs(vec2(dot(d,axis),dot(d,vec2(-axis.y,axis.x))));
}
float floodlights(vec2 p){
  vec2 local=sportsFrame(p);
  vec2 corner=max(vec2(0.),local-vec2(46.5,10.5));
  float falloff=1.-smoothstep(11.,34.,length(corner));
  float lamps=length(vec2(min(abs(local.x-38.),abs(local.x-14.)),local.y-19.));
  return falloff*(.6+.35*(1.-smoothstep(0.,19.,lamps)));
}
vec3 spill(vec2 p){
  return min(vec3(1.),localLight(p).rgb+roadLight(p)*.83+floodlights(p)*vec3(.69,.78,.9));
}
uniform vec4 cinemaAxis, merchantAxis, walkExtents, musicAxis, laneAxis;
uniform vec2 musicExtent, laneExtent, globes[3];
vec2 walkSpace(vec2 p,vec4 axis){
  vec2 d=p-axis.xy;
  return vec2(dot(d,axis.zw),dot(d,vec2(-axis.w,axis.z)));
}
// A projected film strip follows the relief even on the sloping approach to
// the gate. There is no floating decal or geometry in the picking pass.
vec3 paving(vec3 rgb,vec2 p,vec2 extents,bool cinema,float dist){
  if(p.x<0.||p.x>extents.x||abs(p.y)>extents.y) return rgb;
  float fade=(1.-smoothstep(extents.y-.5,extents.y,abs(p.y))) *
    smoothstep(0.,6.,min(p.x,extents.x-p.x));
  float detail=1.-smoothstep(20.,88.,dist);
  if(detail>.001 && !moving){
    vec2 grid=p/vec2(.62,.44);
    grid.x+=.5*mod(floor(grid.y),2.);
    vec2 edge=abs(fract(grid)-.5);
    float joint=smoothstep(.462,.5,max(edge.x,edge.y));
    vec2 diagonals=abs(fract((p.x+vec2(-p.y,p.y))/6.4)-.5);
    float band=1.-smoothstep(.007,.023,min(diagonals.x,diagonals.y));
    float worn=1.-smoothstep(3.,6.,abs(p.y));
    rgb*=1.+fade*detail*(.108*(hash(floor(grid))-.5)-.091*joint+.116*band-.159*worn);
  }
  if(!cinema) return rgb;
  // Three lit frames with the two rows of sprocket holes left unlit.
  float k=floor((p.x-14.)/41.);
  float u=mod(p.x-14.,41.)-20.5;
  float v=p.y+1.16*cos(3.14159265*k);
  vec2 q=vec2(u+.135*v,v-.135*u);
  vec2 b=abs(q);
  if(b.x>6.||b.y>3.5) return rgb;
  float soft=clamp(.015+dist*.00075,.023,.14);
  float box=(1.-smoothstep(3.63-soft,3.63+soft,b.x))*(1.-smoothstep(1.69-soft,1.69+soft,b.y));
  float seam=smoothstep(1.087-soft,1.087+soft,abs(mod(q.x+1.21,2.42)-1.21));
  float frame=(1.-seam)*(1.-smoothstep(1.20-soft,1.20+soft,b.y));
  float hole=1.-smoothstep(.112-soft,.112+soft,abs(b.y-1.446));
  hole*=1.-smoothstep(.164-soft,.164+soft,abs(mod(q.x+.242,.484)-.242));
  float stripe=smoothstep(1.258-soft,1.258+soft,b.y)*(1.-hole);
  float lit=box*max(frame,stripe);
  vec2 d=max(vec2(0.),b-vec2(3.42,1.54));
  float bloom=exp(-dot(d,d)*1.95);
  vec3 glow=rgb+vec3(.153,.046,.006)*bloom;
  float dust=1.-.14*hash(floor(p*16.));
  return mix(glow,vec3(.889,.446,.016)*dust+rgb*vec3(.39,.331,.197),.93*lit);
}
// The narrow third walk has two linear drains, grey stone diamonds and
// a dark cleared path near the concert hall. Follow both bends at the ends.
vec3 musicPaving(vec3 rgb,vec2 q,float dist){
  if(q.x<0.||q.x>musicExtent.x||abs(q.y)>musicExtent.y+3.) return rgb;
  q.y-=2.64*(1.-smoothstep(0.,35.,q.x))+2.77*smoothstep(musicExtent.x-10.,musicExtent.x,q.x);
  float across=abs(q.y);
  float fade=(1.-smoothstep(musicExtent.y-.73,musicExtent.y,across))*
    smoothstep(0.,5.,min(q.x,musicExtent.x-q.x));
  float side=smoothstep(2.62,2.77,across);
  float track=1.-smoothstep(1.71,2.34,across);
  vec3 stone=rgb*mix(vec3(.717,.733,.753),vec3(.633,.655,.702),side);
  if(!moving&&dist<95.){
    float fall=1.-smoothstep(52.,95.,dist);
    vec2 grid=q/mix(vec2(.435,.422),vec2(.332,.157),side);
    grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 f=abs(fract(grid)-.5);
    float joint=smoothstep(.45,.5,max(f.x,f.y));
    vec2 d=abs(fract((q.x+vec2(q.y,-q.y))/5.37)-.5);
    float bands=(1.-smoothstep(.012,.036,min(d.x,d.y)))*(1.-side);
    float drain=1.-smoothstep(.046,.1,abs(across-2.67));
    stone*=1.+fall*(.11*(hash(floor(grid))-.5)-.103*joint-.23*bands-
       (.51+.145*sin(q.x*111.))*drain);
    float speck=hash(floor(q*22.));
    float flurry=noiseAt(q*.874)+.39*speck;
    float edge=smoothstep(.74,1.05,flurry+.22*side-.2*track);
    stone+=fall*edge*vec3(.141,.143,.147);
  }
  return mix(rgb,stone,fade*(1.-smoothstep(82.,148.,dist)));
}
// Granite courses and snow caught in the joints of the lane and forecourt.
// The pattern from the cut-metal globes is projected from the actual lamps.
vec3 squareStone(vec3 rgb,vec2 p,vec2 q,float dist,bool lane){
  float across=abs(q.y);
  vec2 inside=lane ? vec2(min(q.x-3.,laneExtent.x-q.x),laneExtent.y-across) :
    vec2(27.6-abs(q.x-101.2),min(-8.1-q.y,q.y+70.));
  float amount=min(inside.x,inside.y);
  if(amount<=0.) return rgb;
  float side=lane?smoothstep(3.57,3.83,across):0.;
  float joint=lane?abs(across-3.74):abs(mod(q.x-82.6,9.3)-4.65);
  vec3 colour=rgb*mix(vec3(.641,.666,.689),vec3(.78,.771,.77),side);
  if(!moving&&dist<88.){
    float fall=1.-smoothstep(42.,88.,dist);
    vec2 grid=q/(lane?vec2(.55,.36):vec2(.84,.507));
    grid.x+=mod(floor(grid.y),2.)*.5;
    vec2 f=abs(fract(grid)-.5);
    float grain=hash(floor(grid))*.075-.037;
    float rime=noiseAt(p*.56)+.28*hash(floor(p*22.));
    colour+=fall*(grain-.101*smoothstep(.453,.5,max(f.x,f.y))
      +.151*smoothstep(.63,1.08,rime+.107*side));
    colour*=1.-fall*.45*(1.-smoothstep(.043,.069,joint));
    if(lane&&q.y<.46&&dist<30.){
      for(int i=0;i<3;i++){
        vec2 d=p-globes[i];
        float r=length(d);
        if(r<3.12&&r>.22){
          float a=atan(d.y,d.x);
          float lace=abs(sin(14.*atan(r)+sin(8.*a)*2.))+abs(cos(8.*a+sin(7.*r)));
          colour+=vec3(.37,.259,.095)*(1.-smoothstep(.68,1.45,lace))
            *(1.-smoothstep(1.13,3.12,r))*(1.-smoothstep(17.,30.,dist));
        }
      }
    }
  }
  return mix(rgb,colour,smoothstep(0.,2.8,amount)*(1.-smoothstep(94.,177.,dist)));
}
vec3 snow(vec3 p,vec3 paint,float shadow,float dist){
  vec4 station=localLight(p.xy);
  vec3 light=min(vec3(1.04),station.rgb+roadLight(p.xy)+floodlights(p.xy)*vec3(.72,.89,1.08));
  float patches=.0;
  if(!moving&&dist<210.){
    patches=(noiseAt(p.xy*.73)-.5)*.064+(noiseAt(p.xy*4.05)-.5)*.058+
      (hash(floor(p.xy*38.))-.5)*.085;
    patches*=1.-smoothstep(45.,210.,dist);
  }
  float road=clamp((paint.r-paint.g)*3.+.16,0.,1.);
  vec3 base=vec3(.116,.157,.223)+paint*.19+shadow*.078-road*.056;
  float paths=smoothstep(.04,.17,paint.g-paint.r);
  base*=1.-paths*.19;
  vec3 rgb=base+light*vec3(.751,.648,.529)+patches*(.43+.75*light.r);
  if(dist<200. && p.x<150. && p.x> -100. && p.y> -270. && p.y<235.){
    rgb=paving(rgb,walkSpace(p.xy,cinemaAxis),walkExtents.xy,true,dist);
    rgb=paving(rgb,walkSpace(p.xy,merchantAxis),walkExtents.zw,false,dist);
  }
  if(dist<148.&&p.x< -49.&&p.x> -255.&&p.y>119.&&p.y<227.)
    rgb=musicPaving(rgb,walkSpace(p.xy,musicAxis),dist);
  if(dist<177.&&p.x> -153.&&p.x< -46.&&p.y> -45.&&p.y<94.)
    rgb=squareStone(rgb,p.xy,walkSpace(p.xy,laneAxis),dist,true);
  if(dist<177.&&p.x>35.&&p.x<145.&&p.y>16.&&p.y<121.)
    rgb=squareStone(rgb,p.xy,walkSpace(p.xy,merchantAxis),dist,false);
  return rgb*station.a;
}
// Bay centres, pitch, cornice height and wall offset from the existing houses.
// The surveyed arcades of the old market are already modelled in relief.
vec4 shopBays(vec2 q,bool cinema){
  if(cinema){
    if(q.y<0.){
      if(q.x>25.75&&q.x<48.7) return vec4(27.665,3.83,5.62,-9.998);
      return vec4(0.);
    }
    if(q.x>=22.65&&q.x<57.3) return vec4(24.523,3.858,4.91,9.607);
    if(q.x>=115.7&&q.x<139.7) return vec4(117.717,3.994,6.01,9.588);
    if(q.x>=139.7&&q.x<197.65) return vec4(141.56,3.867,6.01,9.608);
    if(q.x>=197.65&&q.x<248.5) return vec4(199.655,3.905,6.01,9.663);
  }else if(q.y<0.&&q.x>=204.9&&q.x<296.2){
    return vec4(206.829,3.802,6.01,-11.51);
  }else if(q.y>0.&&q.x>=216.1&&q.x<252.1){
    return vec4(218.126,3.998,6.01,11.58);
  }
  return vec4(0.);
}
vec3 festiveFront(vec3 rgb,vec2 q,float z,float light,int kind,float dist,bool cinema,vec3 view){
  vec3 warm=vec3(1.,.762,.486);
  float soft=clamp(dist*.0016,.016,.105);
  vec4 bays=shopBays(q,cinema);
  float cornice=bays.z>0.?bays.z:6.01;
  float cove=abs(z-cornice+.245);
  float eaves=exp(-cove*2.83)+.65*(1.-smoothstep(.018,.021+soft,cove));
  bool arcade=bays.y>0.&&(cinema||q.y<0.);
  // The existing sills, surrounds and glass have a small separation. Project
  // all three back to the same wall plane before drawing the arched glazing.
  if(arcade&&z<cornice*.5){
    vec2 axis=cinema?cinemaAxis.zw:merchantAxis.zw;
    float slope=cinema?.0015:.00134;
    float dx=dot(view.xy,axis);
    float dy=dot(view.xy,vec2(-axis.y,axis.x))-slope*dx;
    if(abs(dy)>.045){
      float t=clamp((bays.w+slope*q.x-q.y)/dy,-.72,.72);
      q.x+=dx*t;
      z+=view.z*t;
    }
  }
  bool displayWall=kind==3||kind==0;
  if(displayWall){
    vec3 stucco=vec3(1.,.947,.872);
    if(cinema){
      if(q.y<0.&&q.x>25.75&&q.x<48.7) stucco=vec3(.951,.46,.32);
      if(q.y>0.&&q.x>115.7&&q.x<197.65) stucco=vec3(1.,.732,.692);
      if(q.y>0.&&q.x>197.65) stucco=vec3(1.,.81,.477);
      if(q.y>0.&&q.x>79.7&&q.x<104.3) stucco=vec3(.579,.906,.867);
    }else if(bays.y>0.) stucco=vec3(1.,.87,.61);
    if(kind==3) rgb*=stucco;
    rgb+=warm*((cinema?.125:.295)*eaves+(cinema?.078:.154)*(.5+.5*light));
  }
  if(bays.y==0.) return rgb;
  float x=abs(mod(q.x-bays.x+bays.y*.5,bays.y)-bays.y*.5);
  float divider=abs(z-cornice*.5-.05);
  if(displayWall){
    float rib=bays.y*.5-x;
    float edge=1.-smoothstep(.104,.129+soft,rib);
    rgb+=vec3(.18,.192,.208)*(edge+1.-smoothstep(.041,.062+soft,divider));
    rgb+=warm*(cinema?.099:.201)*exp(-divider*4.);
    if(!cinema){
      float strip=exp(-rib*3.)+.31*(1.-smoothstep(.012,.036+soft,rib));
      rgb+=warm*strip*(.12+.162*smoothstep(.7,3.4,z))*smoothstep(.42,.9,z);
    }
  }
  if(arcade&&z<cornice*.5&&z>.25&&(displayWall||kind==11)){
    // Glazing, fanlight and pale reveals across both the plaster and the panes.
    float head=cornice*.5-1.461;
    float r=length(vec2(x,max(0.,z-head)));
    float rail=abs(z-head);
    float glass=1.-smoothstep(1.194-soft,1.194+soft,r);
    float trim=1.-smoothstep(1.372-soft,1.372+soft,r);
    float mullion=min(min(x,abs(x-.808)),rail);
    float border=1.-smoothstep(.018,.039+soft,min(mullion,abs(r-1.13)));
    float t=hash(vec2(floor((q.x-bays.x)/bays.y+.5),bays.x));
    vec3 shop=mix(vec3(.066,.113,.154),warm*.49,smoothstep(.24,.91,t));
    shop+=warm*(.071+.058*light+.015*cos(26.*x))*(1.-smoothstep(1.,1.24,r));
    if(!moving&&dist<60.){
      vec2 bulbCoord=vec2(12.8*x,8.4*z);
      vec2 delta=fract(bulbCoord)-.5;
      float sparkle=hash(floor(bulbCoord)+bays.xx);
      shop+=warm*exp(-dot(delta,delta)*24.)*smoothstep(.81,1.,sparkle)*.68*(1.-smoothstep(26.,60.,dist));
    }
    shop=mix(shop,vec3(.101,.082,.062),border*.95);
    vec3 stone=vec3(.77,.745,.69)*(.54+.5*light);
    stone+=vec3(.178)*exp(-abs(r-1.311)*51.);
    rgb=mix(rgb,mix(stone,shop,glass),trim*smoothstep(.254,.371,z));
  }
  return rgb;
}
// Paired wall washers and the continuous lit cornice of the concert wing.
vec3 concertWing(vec3 rgb,vec2 q,float z,float light,int kind,float detail,vec2 pane){
  if(q.x<5.||q.x>musicExtent.x-10.||abs(q.y)>musicExtent.y+2.42||abs(q.y)<3.89) return rgb;
  float u=q.x-34.95;
  bool hall=q.y<0.&&u>=14.9&&u<=111.2;
  bool ochre=q.y>0.&&u>=24.9&&u<46.7;
  bool cream=q.y>0.&&u>61.&&u<92.3;
  bool candy=q.y>0.&&u>123.39&&u<145.3;
  float top=cream||candy?11.27:6.013;
  if(ochre) top=6.45;
  float soft=clamp(length(eye.xy-musicAxis.xy)*.00007,.019,.052);
  float lip=abs(z-top+.15);
  float strip=exp(-5.3*lip)+(1.-smoothstep(.033,.039+soft,lip));
  if(kind==5||kind==11){
    if(kind==11&&(hall||ochre)){
      vec2 inset=abs(pane-.5);
      float lip=max(inset.x-.314,inset.y-.396);
      vec3 stone=vec3(.69,.613,.50)*(.51+.34*light);
      vec3 recess=stone*(.76+.18*pane.x+.18*(1.-pane.y));
      recess+=.156*(1.-smoothstep(.007,.018,abs(lip-.034)));
      rgb=mix(rgb*(hall?.73:.97),recess,detail*smoothstep(-.006,.006,lip));
    }
    return rgb;
  }
  if(hall||ochre||cream||candy){
    vec3 stucco=candy?vec3(.941,.693,.592):cream?vec3(.95,.906,.827):vec3(.95,.722,.413);
    vec3 wash=stucco*(.32+.41*light);
    if(hall){
      float bay=u<66.185?3.662:3.745;
      float x=(fract((u-(u<66.185?14.91:66.181))/bay+.5)-.5)*bay;
      float h=abs(z-3.11);
      float width=.077+.227*h;
      float beam=exp(-x*x/(width*width))*(1.-smoothstep(.47,3.25,h));
      wash+=vec3(.59,.558,.481)*beam;
      float bar=abs(z-3.02);
      wash+=vec3(.29,.284,.227)*(1.-smoothstep(.012,.061,bar));
      wash=mix(wash,vec3(.254,.198,.181),1.-smoothstep(.24,.325,z));
    }
    if(kind==3||kind==0||kind==10)
      rgb=mix(rgb,wash,(ochre?.955:.80)*detail*(1.-smoothstep(top,top+.08,z)));
  }
  return rgb+detail*strip*(hall?vec3(.72,.74,.762):vec3(.317,.244,.191));
}
// Raking light under the eaves and individual bricks on the two red
// churches. The chapel's lamps illuminate the arches from below.
vec3 brickLighting(vec3 rgb,vec3 p,vec3 local,vec3 n,vec3 tint,int kind,float shadow,bool chapel){
  float z=local.z;
  float facing=clamp(.53+.37*dot(n,normalize(vec3(-.69,.34,.64)))+.15*shadow,.18,1.);
  float side=abs(n.z);
  float nearest=length(eye-p);
  float detail=1.-smoothstep(8.,47.,nearest);
  float lintel=chapel?min(abs(z-5.77),abs(z-9.73)):min(abs(z-10.15),abs(z-15.31));
  float pool=exp(-lintel*1.72)+.57*exp(-abs(z-2.46)*1.61);
  float wash=.38+.49*facing+.36*pool;
  if(kind==8){
    float u=local.x+local.y;
    float row=z/.087;
    float brick=u/.274+.5*mod(floor(row),2.);
    float mortar=min(.274*abs(fract(brick)-.5),.087*abs(fract(row)-.5));
    vec3 fired=vec3(.559,.273,.187)*wash*(chapel?1.14:.97);
    float up=exp(-abs(z-1.11)*.65)*smoothstep(.88,1.,cos(u*2.35));
    fired+=vec3(.28,.183,.095)*up;
    if(!moving&&detail>.001){
      fired*=1.+detail*(hash(floor(vec2(brick,row)))-.5)*.216;
      fired+=detail*vec3(.093,.116,.13)*(1.-smoothstep(.002,.012,mortar))*(1.-side);
    }
    return fired+vec3(.154,.091,.028)*pool;
  }
  if(kind==0&&tint.r>.79&&tint.b>.76)
    return vec3(.83,.773,.685)*(.36+.51*facing+.448*pool+.111*side);
  if(kind==4) return vec3(.925,.643,.213)*(.44+.42*facing+.34*max(0.,n.z));
  if(kind==2||kind==7) return mix(rgb,vec3(.263,.31,.327)*(.66+.72*facing),.48);
  if(kind==5||kind==11) return mix(rgb,vec3(.06,.099,.149),.73);
  return rgb*.82;
}
vec3 nightBuilding(vec3 p,vec3 local,vec3 n,vec3 v,vec3 base,int kind,int id,float shadow,vec2 pane,bool landmark){
  vec3 light=spill(p.xy);
  float height=max(local.z,0.);
  float groundFade=1.-smoothstep(4.,17.,height);
  float vertical=.6+.4*max(n.z,0.);
  vec3 bounce=vec3(.284,.343,.464)*(.72+.28*shadow)*vertical;
  vec3 lit=light*vec3(.69,.628,.59)*(.34+.66*groundFade);
  float cap=smoothstep(.57,.84,n.z);
  bool roof=kind==2||(kind==7&&cap>.5);
  vec3 rgb=base*(bounce+lit);
  if(roof){
    vec3 sheet=vec3(.26,.318,.424)+light*vec3(.38,.31,.25)*.59;
    sheet*=.94+.08*max(0.,dot(n,sun));
    rgb=mix(rgb,sheet*(.75+.25*shadow),cap*.92);
  }
  float detail=1.-smoothstep(68.,190.,length(eye-p));
  if(landmark){
    float facing=.48+.31*max(0.,dot(n,normalize(vec3(-.72,-.3,-.6))))+.21*max(0.,dot(n,v));
    rgb+=base*vec3(.82,.657,.49)*facing*(roof?.18:1.);
  }
  if(!moving&&kind==3&&detail>0.&&abs(n.z)<.28){
    float streak=noiseAt(p.xy*1.26);
    rgb*=.92+.135*streak+.052*hash(floor(p.xy*53.)+floor(p.z*41.));
    float ledge=1.-smoothstep(.032,.096,abs(mod(height+.27,3.54)-.54));
    rgb+=ledge*vec3(.108,.105,.115)*detail;
    rgb*=.70+.30*smoothstep(.28,.65,height);
    if(light.r>.125&&height>2.66&&height<3.84){
      float tangent=dot(p.xy,normalize(vec2(-n.y,n.x)));
      float scallop=3.31+.118*cos(tangent*2.);
      float stripe=abs(height-scallop);
      float y=abs(fract(tangent*4.5)-.5);
      float chain=exp(-stripe*12.)*.37+(1.-smoothstep(.02,.081,stripe))*(1.-smoothstep(.072,.39,y));
      rgb+=mix(vec3(.24,.59,1.),vec3(1.,.737,.342),step(.28,hash(vec2(float(id),.11))))*chain*detail;
    }
  }
  if(kind==5||kind==11){
    float on=hash(vec2(float(id)+floor(height*.305),floor((p.x+p.y)*.112)));
    vec3 warm=on>.89?vec3(.552,.731,.901):vec3(1.,.739,.461);
    vec3 glass=on>.49?warm*(.36+on*.58):vec3(.076,.124,.198);
    rgb=mix(glass,sky(reflect(-v,n)),.19);
    if(kind==11&&detail>0.){
      vec2 edge=min(pane,1.-pane);
      vec2 divider=abs(pane-vec2(.5,.67));
      float a=clamp(max(fwidth(pane.x),fwidth(pane.y)),.001,.10);
      float width=min(min(edge.x,edge.y)*.45,min(divider.x,divider.y));
      float frame=1.-smoothstep(.012-a*.5,.014+a*.5,width);
      float shade=.68+.28*pane.y+.04*sin(pane.x*13.);
      rgb=mix(rgb,mix(rgb*shade,vec3(.163,.19,.228)+light*.21,frame),detail);
      if(height<3.72){
        vec2 dotCoord=vec2(fract(14.*pane.x),fract(9.*pane.y))-.5;
        float border=1.-smoothstep(.043,.118,min(edge.x,edge.y));
        rgb+=vec3(1.,.827,.58)*border*(.14+.7*exp(-dot(dotCoord,dotCoord)*27.))*detail;
      }
    }
  }
  if(kind==4) rgb+=vec3(.54,.359,.104)*(.65+.35*n.z);
  if(kind==1) rgb*=.46;
  if(kind==10) rgb=rgb*.7+vec3(.034,.024,.021);
  if(kind==3&&detail>0.&&p.x> -124.&&p.x< -94.&&p.y>8.&&p.y<53.){
    // Keep the windows of w45014996. Only its street face has a pink
    // upper storey and a dark shopfront beneath the illuminated cornice.
    vec2 lane=walkSpace(p.xy,laneAxis);
    if(lane.x>45.42&&lane.x<81.81&&abs(lane.y+7.37)<.21&&abs(dot(n.xy,laneAxis.zw))<.08){
      float x=mod(lane.x-45.462,4.0336)-2.0168;
      float wash=.51+light.r*.49+.118*exp(-x*x*.77);
      vec3 rose=vec3(.82,.561,.519)*wash;
      vec3 stone=vec3(.257,.234,.235)*wash;
      vec3 wall=mix(stone,rose,smoothstep(3.,3.12,height));
      rgb=mix(rgb,wall,detail*.93);
    }
  }
  if(!landmark&&detail>0.&&abs(n.z)<.2&&height<12.&&p.x< -49.&&p.x> -255.&&p.y>119.&&p.y<227.){
    vec2 music=walkSpace(p.xy,musicAxis);
    if(abs(dot(n.xy,musicAxis.zw))<.2) rgb=concertWing(rgb,music,height,light.r,kind,detail,pane);
    // Brick gable behind the piano. Limit the wash to the two faces on the garden.
    vec2 brick=music-vec2(38.99,7.93);
    vec2 wall=vec2(dot(brick,vec2(.851,.525)),dot(brick,vec2(-.525,.851)));
    if((kind==3||kind==0)&&min(abs(wall.x),abs(wall.y))<.14&&
       min(wall.x,wall.y)>-.09&&wall.x<6.12&&wall.y<7.94){
      vec3 fired=vec3(.71,.313,.191)*(.34+.56*light.r);
      if(!moving){
        float row=height/.083;
        float along=(wall.x+wall.y)/.26+.5*mod(floor(row),2.);
        float mortar=min(abs(fract(along)-.5)*.26,abs(fract(row)-.5)*.083);
        fired+=.07*(1.-smoothstep(.002,.011,mortar))*(1.-smoothstep(6.,22.,length(eye-p)));
      }
      rgb=mix(rgb,fired,.85*detail);
    }
  }
  if(!landmark&&detail>0.&&abs(n.z)<.2&&height<12.&&p.x<160.&&p.x> -100.&&abs(p.y)<270.){
    vec2 a=walkSpace(p.xy,cinemaAxis);
    vec2 b=walkSpace(p.xy,merchantAxis);
    bool cinema=a.x>5.&&a.x<walkExtents.x&&abs(abs(a.y)-10.)<1.22&&abs(dot(n.xy,cinemaAxis.zw))<.2;
    bool merchants=b.x>5.&&b.x<walkExtents.z&&abs(abs(b.y)-11.66)<1.261&&abs(dot(n.xy,merchantAxis.zw))<.2;
    if(cinema||merchants){
      rgb=mix(rgb,festiveFront(rgb,cinema?a:b,height,light.r,kind,length(eye-p),cinema,v),detail);
    }
  }
  return rgb;
}
`;

const placeVertex = `
layout(location=0) in vec3 point;
layout(location=1) in vec4 paint;
layout(location=2) in vec3 origin;
layout(location=3) in vec3 transform;
vec3 vertex() {
  vec2 axis=transform.xy;
  return origin+vec3(mat2(axis, -axis.y, axis.x)*point.xy,point.z)*transform.z;
}
`;

const solidVertex = `
flat out vec4 pigment;
out vec3 local;
out vec3 world;
void main(){
  local=point;
  world=vertex();
  pigment=paint;
  gl_Position=project(world);
}
`;
const solidFragment = `
flat in vec4 pigment;
in vec3 local;
in vec3 world;
uniform int finish;
uniform bool picking;
uniform int feature;
out vec4 color;
float line(float dist,float width){
  float a=max(.003,fwidth(dist));
  return 1.-smoothstep(width-a,width+a,abs(dist));
}
void main(){
  if(picking){
    color=vec4(vec3(feature&255,(feature>>8)&255,(feature>>16)&255)/255.,1.);
    return;
  }
  int kind=int(pigment.a);
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  vec3 v=normalize(eye-world);
  vec3 lampsHere=spill(world.xy);
  vec3 rgb=pigment.rgb/255.;
  if(kind==2){
    bool rink=finish==1;
    vec2 p=local.xy;
    vec2 q=abs(p);
    float grain=(noiseAt(world.xy*2.)-.5)*.025+(noiseAt(world.xy*.27)-.5)*.05;
    float rim=max(q.y-22.,q.x-7.);
    float edge=rink?1.-smoothstep(3.,8.,rim):.45;
    rgb=vec3(.688,.826,.869)+grain+edge*.06+.065*lampsHere;
    rgb+=.045*pow(max(0.,dot(v,normalize(vec3(-.2,.3,1.)))),12.);
    if(rink){
      float ring=line(length(p)-4.5,.074);
      float ends=line(length(q-vec2(6.7,20.)) - 3.9,.063);
      float red=max(max(ends,line(q.y-26.,.055)),line(p.y,.128));
      rgb=mix(rgb,vec3(.33,.56,.71),.30*max(ring,line(q.y-8.3,.14)));
      rgb=mix(rgb,vec3(.74,.37,.38),.28*red);
    }
  }else if(kind!=1){
    float direct=.63+.30*max(0.,dot(n,normalize(vec3(-.35,-.61,.71))));
    vec3 light=vec3(.405,.491,.631)+lampsHere*vec3(.795,.69,.50);
    rgb*=direct*light;
    if(finish==2&&kind==0){
      // The four projectors on the lintel spread up the central panel.
      float h=local.z-3.49;
      if(h>0.&&h<4.2&&abs(local.x)<3.403&&local.y>-.4){
        float offset=mod(local.x,1.68)-.84;
        float beam=offset/(.093+.186*h);
        rgb+=vec3(.49,.421,.299)*exp(-beam*beam)*exp(-.235*h);
      }
      rgb+=vec3(.157,.136,.11)*smoothstep(6.6,8.2,local.z);
    }
    if(finish==3){
      float grain=noiseAt(world.xy*10.)+.65*hash(floor(world.xy*66.))-.825;
      rgb*=vec3(1.,.943,.897)*(.87+.22*grain+.13*smoothstep(0.,.11,local.z));
    }
    if(kind==3){
      float glint=pow(max(0.,dot(reflect(-v,n),vec3(.37,-.43,.822))),12.);
      rgb+=vec3(.83,.71,.45)*glint+.06*pow(1.-abs(dot(n,v)),3.);
    }
  }
  color=vec4(mist(rgb,world),1.);
}
`;
const bulbVertex = `
layout(location=4) in float diameter;
uniform float height;
out vec4 glow;
void main(){
  vec3 p=vertex();
  vec3 delta = eye-p;
  float reach = length(delta);
  gl_Position=project(p+normalize(delta)*min(.18,diameter*.16));
  float width=abs(diameter)*height*transform.z/(2.*lens.y*max(gl_Position.w,.1));
  float brightness=min(1.,width*.94)*(1.-smoothstep(750.,2550.,reach));
  if(diameter<0.){
    brightness=smoothstep(52.,123.,eye.z)*(1.-smoothstep(1850.,3900.,reach));
    width=clamp(width,2.8,14.);
  }
  gl_PointSize=clamp(width,2.4,222.);
  glow=vec4(paint.rgb/255.,paint.a/255.*brightness);
}
`;
const bulbFragment = `
in vec4 glow;
out vec4 color;
void main(){
  vec2 p=gl_PointCoord*2.-1.;
  float r=dot(p,p);
  float falloff=(exp(-r*5.)*.17+exp(-r*36.)*.51+exp(-r*135.)*.87)*(1.-smoothstep(.66,1.,r));
  color=vec4(glow.rgb*glow.a*falloff,0.);
}
`;

// One vertex buffer per template, reused across the streets. Keep picking
// numbers in a reserved range outside the public building catalogue.
export const winterPick = 0xff0000;

// Hitting the small gaps in the sheet metal should still select the globe.
// Only the ID pass uses this shell. Other opaque objects still win on depth.
function globeShell() {
  const points = [];
  function p(i, j) {
    const a = i * Math.PI / 10;
    const b = j * Math.PI / 10;
    const r = .926 * Math.sin(b);
    return [r * Math.cos(a), r * Math.sin(a), 1.014 - .926 * Math.cos(b), 0];
  }
  for (let i = 0; i < 20; i++) {
    for (let j = 0; j < 10; j++) {
      const a = p(i, j), b = p(i + 1, j), c = p(i + 1, j + 1), d = p(i, j + 1);
      if (j) points.push(...a, ...b, ...c);
      if (j < 9) points.push(...c, ...d, ...a);
    }
  }
  return new Float32Array(points);
}

export class WinterLayer {
  buffers = [];
  arrays = [];
  batches = [];
  constructor(gl, data, { Pipeline, header, lens, air, paint, winterModels = [] }) {
    this.gl = gl;
    const [cinema, merchants, music, lane] = data.walks;
    this.laneAxis = lane.slice(0, 4);
    this.laneExtent = lane.slice(4);
    this.globes = [];
    for (const { name, poses } of data.models) {
      if (name !== 'laceBird' && name !== 'rosette') continue;
      const points = new Float32Array(poses.buffer, poses.byteOffset, poses.length / 4);
      for (let i = 0; i < points.length; i += 6) this.globes.push(points[i], points[i + 1]);
    }
    valid(this.globes.length === 6);
    this.musicAxis = music.slice(0, 4);
    this.musicExtent = music.slice(4);
    this.cinemaAxis = cinema.slice(0, 4);
    this.merchantAxis = merchants.slice(0, 4);
    this.walkExtents = [...cinema.slice(4), ...merchants.slice(4)];
    const vertex = header + lens + placeVertex;
    try {
      this.map = lightMap(gl, data.pools, paint, data.models);
      const points = new ArrayBuffer(data.roads.length * 20);
      const colors = new Uint8Array(points);
      const coords = new Float32Array(points);
      const pools = data.roads.map(([x, y, z, lum], i) => {
        coords.set([x, y, z + 4.4, -8 * lum], i * 5);
        const cool = i % 9 === 1;
        colors.set(cool ? [184, 216, 255, 190] : [255, 192, 116, 206], i * 20 + 16);
        return [x, y, 18 + lum * 13, cool ? 0xc0e2ff : 0xffcb94, 0.41 * lum];
      });
      this.roads = lightMap(gl, pools, paint);
      this.roadPoints = this.array(colors, this.buffer(new Float32Array([0, 0, 0, 1, 0, 1])), true);
      this.roadCount = data.roads.length;
      gl.bindVertexArray(null);
      this.solid = new Pipeline(gl, vertex + solidVertex, header + lens + air + lighting + solidFragment);
      this.stars = new Pipeline(gl, vertex + bulbVertex, header + bulbFragment);
      for (const model of data.models) {
        const { name, count, vertices, indices, lights, poses } = model;
        const instances = this.buffer(poses);
        const mesh = this.array(vertices, instances, false);
        this.buffer(indices, gl.ELEMENT_ARRAY_BUFFER);
        const points = lights.length ? this.array(lights, instances, true) : null;
        const globe = name === 'laceBird' || name === 'rosette';
        const shell = globe ? globeShell() : null;
        const xyz = new Float32Array(vertices.buffer, vertices.byteOffset, vertices.length / 4);
        let radius = 0;
        for (let i = 0; i < xyz.length; i += 4)
          radius = Math.max(radius, Math.hypot(xyz[i], xyz[i + 1], xyz[i + 2]));
        this.batches.push({
          name,
          // Special finishes for the rink, uplights and ploughed snow.
          finish: name === 'ice' ? 1 : name === 'hall' ? 2 : name === 'slope' ? 3 : 0,
          // A separate pick code for each public close-up, one shared code
          // for ordinary decorations. No public object number is consumed.
          feature: winterPick + 1 + winterModels.indexOf(globe ? 'laceBird' : name),
          shell: shell && { mesh: this.array(shell, instances, false), count: shell.length / 4 },
          count,
          radius,
          instances,
          poses: new Float32Array(poses.buffer, poses.byteOffset, poses.length / 4),
          visible: new Float32Array(count * 6),
          mesh,
          points,
          faces: indices.length / 4,
          bulbs: lights.length / 20,
        });
        gl.bindVertexArray(null);
      }
    } catch (e) {
      this.dispose();
      throw e;
    }
  }
  buffer(data, target = this.gl.ARRAY_BUFFER) {
    const gl = this.gl;
    const b = gl.createBuffer();
    valid(b);
    this.buffers.push(b);
    gl.bindBuffer(target, b);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return b;
  }
  array(bytes, instances, bulbs) {
    const gl = this.gl;
    const vao = gl.createVertexArray();
    valid(vao);
    this.arrays.push(vao);
    gl.bindVertexArray(vao);
    this.buffer(bytes);
    const attr = (k, n, type, stride, offset) => {
      gl.enableVertexAttribArray(k);
      gl.vertexAttribPointer(k, n, type, false, stride, offset);
    };
    attr(0, 3, gl.FLOAT, bulbs ? 20 : 16, 0);
    attr(1, 4, gl.UNSIGNED_BYTE, bulbs ? 20 : 16, bulbs ? 16 : 12);
    if (bulbs) attr(4, 1, gl.FLOAT, 20, 12);
    gl.bindBuffer(gl.ARRAY_BUFFER, instances);
    attr(2, 3, gl.FLOAT, 24, 0);
    attr(3, 3, gl.FLOAT, 24, 12);
    gl.vertexAttribDivisor(2, 1);
    gl.vertexAttribDivisor(3, 1);
    return vao;
  }
  // Only upload visible poses. A walking camera on Strelka should not pay
  // for the hundreds of thousands of triangles on the other side of town.
  cull(frame, depth, moving) {
    const gl = this.gl;
    const focal = gl.drawingBufferHeight / (2 * frame.vertical);
    for (const batch of this.batches) {
      const { poses, visible, radius } = batch;
      let end = 0;
      for (let i = 0; i < poses.length; i += 6) {
        const r = (radius + 1) * poses[i + 5];
        const d = depth(frame, poses[i], poses[i + 1], poses[i + 2], r);
        if (!Number.isFinite(d) || (r * focal) / d < (moving ? 2.2 : 0.67)) continue;
        visible.set(poses.subarray(i, i + 6), end);
        end += 6;
      }
      batch.count = end / 6;
      if (end) {
        gl.bindBuffer(gl.ARRAY_BUFFER, batch.instances);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, visible, 0, end);
      }
    }
  }
  draw(frame, picking, depth, moving) {
    const { gl, solid, stars } = this;
    if (!picking) this.cull(frame, depth, moving);
    solid.use(frame, [0, 0, 0], 1);
    solid.sampler('lamps', 5, this.map);
    solid.sampler('streets', 6, this.roads);
    gl.uniform1i(solid.at('december'), 1);
    gl.uniform1i(solid.at('picking'), Number(picking));
    for (const batch of this.batches) {
      if (!batch.count) continue;
      gl.uniform1i(solid.at('finish'), batch.finish);
      gl.uniform1i(solid.at('feature'), batch.feature);
      gl.bindVertexArray(batch.mesh);
      gl.drawElementsInstanced(gl.TRIANGLES, batch.faces, gl.UNSIGNED_INT, 0, batch.count);
      if (picking && batch.shell) {
        gl.bindVertexArray(batch.shell.mesh);
        gl.drawArraysInstanced(gl.TRIANGLES, 0, batch.shell.count, batch.count);
      }
    }
    if (!picking) {
      stars.use(frame, [0, 0, 0], 1);
      gl.uniform1f(stars.at('height'), gl.drawingBufferHeight);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);
      for (const batch of this.batches)
        if (batch.count && batch.points) {
          gl.bindVertexArray(batch.points);
          gl.drawArraysInstanced(gl.POINTS, 0, batch.bulbs, batch.count);
        }
      if (frame.eye[2] > 52) {
        gl.bindVertexArray(this.roadPoints);
        gl.drawArraysInstanced(gl.POINTS, 0, this.roadCount, 1);
      }
      gl.disable(gl.BLEND);
      gl.depthMask(true);
    }
    gl.bindVertexArray(null);
  }
  dispose() {
    const gl = this.gl;
    for (const a of this.arrays) gl.deleteVertexArray(a);
    for (const b of this.buffers) gl.deleteBuffer(b);
    if (this.map) gl.deleteTexture(this.map);
    if (this.roads) gl.deleteTexture(this.roads);
    if (this.solid) gl.deleteProgram(this.solid.program);
    if (this.stars) gl.deleteProgram(this.stars.program);
  }
}
