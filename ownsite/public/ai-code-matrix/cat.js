// Both the server poster and the interactive portrait use this mirrored half-sculpt.
// Model coordinates: x across the muzzle, y down, z towards the viewer.
const vertices = {
  crown:[0,-69,12], crest:[0,-52,37], browCap:[30,-45,44], poll:[43,-59,17], temple:[74,-36,16], brow:[49,-34,48],
  bridge:[0,-31,53], browIn:[20,-22,55], outerEye:[65,-24,37], innerEye:[18,-8,57],
  cheek:[81,-2,21], cheekRidge:[55,6,54], cheekbone:[70,8,44], cheekTip:[85,13,6], ruff:[66,34,19],
  jaw:[42,51,32], jawBack:[23,60,20], jawMid:[0,65,35], chin:[0,55,65],
  chinWing:[16,49,59], underlip:[0,44,66],
  padInner:[7,30,77], padFront:[18,32,78], padLower:[18,39,71], padEdge:[35,28,64], padTop:[22,15,70], padPeak:[17,25,80],
  noseTop:[0,8,73], noseCorner:[12,13,77], noseTip:[0,21,81], lip:[0,35,72],
  earTip:[73,-111,-6], earHeel:[80,-45,-15], earRim:[69,-95,0],
  earRoot:[32,-55,18], earFold:[69,-50,16], earPit:[60,-65,-2],
  back:[0,-45,-47], sideBack:[71,-17,-21], nape:[45,39,-24], throat:[0,56,-18],
};
const materials = {
  jade: [[2,28,23],[66,213,132]],
  temple: [[2,20,17],[34,154,99]],
  ridge: [[4,39,34],[130,255,177]],
  pad: [[10,73,53],[158,255,190]],
  chin: [[5,34,29],[78,205,136]],
  nose: [[2,16,14],[42,112,89]],
  ear: [[2,18,16],[19,107,74]],
  rim: [[12,63,52],[163,255,202]],
};
const panels = {
  jade: [
    'back poll crown','back earRoot poll','back temple sideBack','back sideBack nape','back nape throat',
    'poll earRoot temple','crown poll crest','poll browCap crest','browCap brow bridge','poll temple brow','bridge brow browIn',
    'brow outerEye browIn','browIn outerEye innerEye','browIn innerEye bridge',
    'innerEye cheekRidge padTop','cheekRidge padEdge padTop','cheekRidge ruff padEdge',
    'ruff jaw padEdge','jaw jawBack chinWing','sideBack nape cheekTip','nape ruff cheekTip',
    'nape jawBack ruff','nape throat jawBack','throat jawMid jawBack',
  ],
  ridge: ['crest browCap bridge','poll brow browCap','brow temple outerEye','bridge innerEye noseTop','innerEye padTop noseTop',
    'innerEye outerEye cheekRidge','cheek cheekTip cheekbone','cheekbone cheekTip ruff','cheekbone cheekRidge cheek','cheekbone ruff cheekRidge'],
  temple: ['earHeel earFold temple','earHeel temple sideBack','temple sideBack cheek','temple cheek outerEye','outerEye cheek cheekRidge'],
  ear: ['earTip earHeel earRim','earRoot earRim earPit','earRim earFold earPit','earPit earFold earRoot'],
  rim: ['earTip earRim earRoot','earRim earHeel earFold','earRoot earFold temple'],
  pad: ['noseTop padTop noseCorner','padTop padEdge padPeak','noseCorner padTop padPeak','noseTip noseCorner padPeak',
    'padPeak padEdge padLower','noseTip padPeak padInner','padPeak padFront padInner','padInner padFront lip','lip padFront padLower','padPeak padLower padFront','jaw padLower padEdge'],
  chin: ['jaw chinWing padLower','jawBack jawMid chin','jawBack chin chinWing','chinWing chin underlip',
    'chinWing underlip padLower','underlip lip padLower'],
  nose: ['noseTop noseCorner noseTip'],
};
const earWeights = {earTip:1, earRim:.72, earPit:.22, earHeel:.14};
const mirrored = ([x,y,z], side) => [side*x,y,z];
function normal([a,b,c]) {
  const [ux,uy,uz] = b.map((n,i) => n-a[i]);
  const [vx,vy,vz] = c.map((n,i) => n-a[i]);
  const n = [uy*vz-uz*vy, uz*vx-ux*vz, ux*vy-uy*vx];
  const length = Math.hypot(...n) * (n[2] < 0 ? -1 : 1);
  return n.map(value => value/length);
}
const mesh = [];
for (const side of [-1,1]) {
  for (const [material,triangles] of Object.entries(panels)) {
    for (const triangle of triangles) {
      const keys = triangle.split(' ');
      const points = keys.map(key => mirrored(vertices[key],side));
      mesh.push({material, points, weights:keys.map(key => earWeights[key] || 0), side, normal:normal(points)});
    }
  }
}
const rest = {x:0, y:0, eyeX:0, eyeY:0, ear:0};
const radians = Math.PI / 180;
function cameraFor(pose) {
  const yaw = (-6 + pose.x*16)*radians, pitch = (3 - pose.y*9)*radians;
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
  function project([x,y,z]) {
    const horizontal = x*cy + z*sy;
    const forward = z*cy - x*sy;
    const depth = forward*cp + y*sp;
    const scale = 1.82*600/(600-depth);
    return [240 + horizontal*scale, 244 + (y*cp-forward*sp)*scale, depth];
  }
  return {project,cy,sy};
}
function shade(material,n,camera) {
  const nx = n[0]*camera.cy+n[2]*camera.sy, nz = n[2]*camera.cy-n[0]*camera.sy;
  const key = Math.max(0, -.54*nx-.61*n[1]+.51*nz);
  const bounce = .26*Math.max(0,nx-.28*n[1])**3;
  const glint = Math.pow(Math.max(0,-.36*nx-.35*n[1]+.86*nz),18);
  const value = Math.min(1,.012+.84*key**2+.23*glint+bounce);
  const [low,high] = materials[material];
  return 'rgb('+low.map((v,i) => Math.round(v+(high[i]-v)*value)).join(',')+')';
}
const pointText = ([x,y]) => x.toFixed(2)+' '+y.toFixed(2);
const polygon = points => 'M'+points.map(pointText).join('L')+'Z';
const curve = points => 'M'+pointText(points[0])+'C'+points.slice(1).map(pointText).join(' ');

function bendEar(point,side,weight,pose) {
  const tilt = Math.max(0,pose.ear*side) * weight;
  return tilt ? [point[0]+side*8*tilt,point[1]+4*tilt,point[2]-9*tilt] : point;
}

function sculpt(pose,camera) {
  return mesh.map(face => {
    const projected = face.points.map((point,index) =>
      camera.project(bendEar(point, face.side, face.weights[index], pose)));
    const depth = projected.reduce((sum,p) => sum+p[2],0);
    return {d:polygon(projected),depth,fill:shade(face.material,face.normal,camera)};
  }).sort((a,b) => a.depth-b.depth);
}

// Inlays sit on the surface. The pupil moves in the sloping plane of each eye.
function inlays(pose,camera) {
  const paths = [];
  for (const side of [-1,1]) {
    const project = p => camera.project(mirrored(p,side));
    const patch = (points,fill,attributes) => paths.push({d:polygon(points.map(project)),fill,...attributes});
    const line = (points,stroke,width) => paths.push({d:curve(points.map(project)),fill:'none',stroke,width});
    const eyeSurface = (x,y) => [x,y,63-(x-18)*.45-(y+9)*.09];
    // Keep fine seams and glints pinned to the projected vertices as the ears turn.
    const vertex = name => camera.project(bendEar(mirrored(vertices[name],side),side,earWeights[name] || 0,pose));
    for (const names of [
      ['earRoot','earTip','earHeel','temple','cheek','cheekTip','ruff','jaw','jawBack','jawMid'],
      ['earTip','earFold','temple','outerEye','cheekbone','ruff'],
      ['poll','crown','crest','browCap','brow','outerEye'],
      ['browIn','bridge','innerEye','cheekRidge','padEdge','jaw'],
      ['chin','chinWing','padLower','padFront','lip'],
    ]) {
      paths.push({d:'M'+names.map(name => pointText(vertex(name))).join('L'),fill:'none',stroke:'#76ffc89c',width:.62});
    }
    for (const name of ['earTip','earFold','temple','browCap','cheekRidge','cheekTip','padEdge','jaw','poll','chinWing']) {
      const [x,y] = vertex(name);
      const size = name === 'earTip' || name === 'cheekTip' ? 1.8 : 1.12;
      paths.push({d:polygon([[x-size,y],[x,y-size],[x+size,y],[x,y+size]]),fill:'#aaffcc'});
    }
    const eye = (points,fill,attributes) => patch(points.map(([x,y]) => {
      const mid = -15-(x-40)*.32;
      return eyeSurface(x,y+(mid-y)*(pose.blink || 0)*.98);
    }),fill,attributes);
    const id = side < 0 ? 'iris-left' : 'iris-right';
    eye([[7,-30],[35,-43],[75,-41],[75,2],[32,10],[7,7]],'url(#bloom)');
    eye([[15,-9],[21,-21],[34,-29],[51,-31],[66,-27],[62,-14],[50,-6],[35,-2],[23,-3]],'#011b14');
    eye([[19,-10],[25,-18],[38,-25],[52,-26],[62,-24],[56,-15],[46,-9],[33,-5],[24,-6]],
      'url(#iris)',{iris:id,stroke:'#ccff8a',width:.65});
    const inside = {clip:id};
    const px = 40+side*pose.eyeX*6.8, py = -15+pose.eyeY*2.7;
    eye([[px,py-10.7],[px+2.3,py-3.2],[px+2.6,py+.7],[px,py+10.2],[px-2.7,py+2],[px-2.5,py-2.2]],'#021a11',inside);
    eye([[px-5,py-5],[px-1.6,py-6.3],[px+.3,py-4.1],[px-3.4,py-2.3]],'#fff',inside);
    line([[20,-21,55],[33,-34,52],[48,-36,48],[65,-30,36]],'#8fffb2',.95);
    line([[21,-6,60],[31,0,54],[49,-4,49],[60,-18,41]],'#72fda8',.8);
    patch([[52,-45,34],[62,-40,28],[58,-35,37],[49,-39,42]],'url(#engraving)');
    // Matrix engravings on the temple and outer cheek.
    patch([[60,9,47],[82,13,9],[65,32,20],[52,28,43]],'url(#engraving)');
    line([[62,3,48],[67,0,42],[72,-3,34],[77,-3,29]],'#8dffc7',.70);
    line([[65,6,43],[70,4,36],[73,2,31],[77,1,27]],'#66eea2',.54);
    patch([[0,8,74],[12,12,78],[10,16,80],[0,21,82]],'#04211c');
    patch([[0,9,75],[10.6,12.4,79],[6,13.5,80],[0,12,80]],'#65bd94');
    patch([[5.8,15,80],[9.9,14.2,79],[8.8,16.3,80],[6,17,80]],'#010e0b');
    line([[0,21,82],[0,27,79],[0,32,75],[0,35,73]],'#0a3b2b',1);
    line([[0,35,73],[6,40,72],[15,42,70],[23,36,68]],'#052e20',1.45);
    for (const [x,y,z] of [[14,24,80],[21,25,78],[27,27,74],[18,30,77],[24,32,74]]) {
      patch([[x-1,y,z],[x,y-.7,z],[x+1.1,y,z],[x,y+.9,z]],'#0b5138');
    }
    for (const [x,y,z,dy,len] of [[21,25,78,-13,116],[27,27,74,-2,123],[24,32,74,9,114],[18,30,77,22,97]]) {
      line([[x,y,z],[x+19,y-5,z+1],[len-22,y+dy*.52-4,49],[len,y+dy,27]],'#86ffbdc4',.82);
    }
  }
  return paths;
}
const defs = `<defs>
<radialGradient id="bloom">
  <stop stop-color="#9aff4a" stop-opacity=".85"/><stop offset="1" stop-color="#58ff67" stop-opacity="0"/>
</radialGradient>
<radialGradient id="iris" cx=".48" cy=".54" r=".6">
  <stop stop-color="#f2ffb3"/><stop offset=".52" stop-color="#b3ff4a"/><stop offset=".82" stop-color="#58f03f"/><stop offset="1" stop-color="#2aa73d"/>
</radialGradient>
<pattern id="engraving" width="14" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)">
  <path d="M1 2h2v3H1z M6 2v3 M9 5l2-3" fill="none" stroke="#77fdb4" stroke-width=".7" opacity=".54"/>
</pattern>
</defs>`;
function portrait(pose) {
  const camera = cameraFor(pose);
  return [...sculpt(pose,camera),...inlays(pose,camera)];
}
function markup(face) {
  const stroke = face.stroke || (face.depth !== undefined ? '#74ffba50' : 'none');
  const attributes = face.iris ? ' id="'+face.iris+'"' : face.clip ? ' clip-path="url(#clip-'+face.clip+')"' : '';
  return '<path'+attributes+' d="'+face.d+'" fill="'+face.fill+'" stroke="'+stroke+'" stroke-width="'+(face.width || .5)+'" stroke-linecap="round" stroke-linejoin="round"/>';
}
export function catPoster() {
  return '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="410" viewBox="0 0 480 410" aria-hidden="true">'+defs+
    '<defs><clipPath id="clip-iris-left"><use href="#iris-left"/></clipPath><clipPath id="clip-iris-right"><use href="#iris-right"/></clipPath></defs><g>'+portrait(rest).map(markup).join('')+'</g></svg>';
}
export function createMatrixCat(host) {
  const svg = new DOMParser().parseFromString(catPoster(),'image/svg+xml').documentElement;
  const nodes = Array.from(svg.lastElementChild.children);
  const glyph = document.createElementNS(svg.namespaceURI,'text');
  glyph.setAttribute('class','matrix-prey');
  glyph.setAttribute('opacity','0');
  svg.append(glyph);
  svg.classList.add('matrix-portrait');
  host.append(svg);
  host.classList.add('volume-ready');
  function render(pose) {
    portrait(pose).forEach((face,index) => {
      const node = nodes[index];
      node.setAttribute('d',face.d);
      if (face.depth !== undefined) {
        node.setAttribute('fill',face.fill);
      }
    });
    if (pose.glyph) {
      glyph.setAttribute('x',pose.glyph.x);
      glyph.setAttribute('y',pose.glyph.y);
      glyph.setAttribute('opacity',pose.glyph.opacity);
      if (glyph.textContent !== pose.glyph.char) glyph.textContent = pose.glyph.char;
    } else glyph.setAttribute('opacity','0');
  }
  return {render,neutral:() => render(rest),dispose() { svg.remove(); host.classList.remove('volume-ready'); }};
}
