import type { Point } from './plan.ts';
import { arsenalMargin1911, bridgeCoordinates } from './crossing.ts';
import { bareHollow } from './medveditsa.ts';
import { bankTree, rebuildStand } from './planting.ts';
import { clearApproaches } from './trails.ts';
import { distance } from './field.ts';
import lines from './lines.json' with { type: 'json' };
import size from './dimensions.json' with { type: 'json' };

export const floodplain = lines['Z04-20'].map(([x, y]): Point => [x, y]);
export const lowBankGrade = 0.14;
export const openRim = lowBankGrade * size['T12.02'];
export const meadowExtent = [448, -947, 362, 477] as const;
export function clearMeadow(x: number, y: number) {
  const [a, b, w, h] = meadowExtent;
  return x > a && x < a + w && y > b && y < b + h && distance(floodplain, x, y, true) > -18;
}
// Bound the decision to navigation *positions* in Z12. The commissioned
// edition has other sailboats upstream and in the Kotorosl outside it.
export function openRiver(x: number, y: number) {
  return x >= 380 && x <= 1650 && y >= -1120 && y <= 275;
}

// Match the pose and purpose, never the ID of a different catalogue.
// Temporary scenery for another source view must not block a visitor.
export function withdraw(key: string, x: number, y: number, vessel: boolean) {
  if (vessel) return openRiver(x, y);
  if (clearMeadow(x, y)) return true;
  // Until 1932 the imported atlas uses a generic merchant's house in
  // front of w140954796. In this view the whole parcel has a single mesh.
  if (key === 'merchant' && Math.hypot(x - 374.92691, y + 186.39825) < 0.02) return true;
  if (key === 'gallery-rail' && x >= 310 && x < 550 && y > -120 && y < 153) return true;
  return (
    key === 'garden-bench' && ((x > 710 && y < -116 && y > -420) || (x > 400 && x < 494 && Math.abs(y) < 67))
  );
}

export function bareBank(x: number, y: number, floor: number) {
  return (
    floor <= 0.18 ||
    arsenalMargin1911(...bridgeCoordinates(x, y)) <= 0.26 ||
    // One inherited lime intersects the narrow parapet on Z03-B1.
    (Math.abs(x - 793) < 0.03 && Math.abs(y + 234) < 0.03) ||
    clearApproaches(x, y) ||
    bareHollow(x, y) ||
    rebuildStand(x, y) ||
    !!bankTree(x, y) ||
    clearMeadow(x, y) ||
    (x > 684 && x < 1060 && y < -497 && y > -960) ||
    (x > 706 && x - y * 0.38 > 794 && x < 1010 && y > -510 && floor < 1.6)
  );
}

const beachWidth = size['T03.05'];
const grade = size['T03.04'] * 0.01;
export const channelGLSL = `
float tongue(vec2 p) {
  return smoothstep(676.,753.,p.x)*(1.-smoothstep(1022.,1063.,p.x))
    *smoothstep(422.,510.,-p.y)*(1.-smoothstep(928.,978.,-p.y));
}
float lowMeadow(vec2 p){
  return smoothstep(435.,485.,p.x)*(1.-smoothstep(714.,810.,p.x))
    *smoothstep(454.,520.,-p.y)*(1.-smoothstep(863.,968.,-p.y));
}
vec3 exposedBank(vec3 soil,vec2 p,float h,float slope,vec3 band){
  if(h>=2.4)return soil;
  float spit=tongue(p);
  float lower=lowMeadow(p);
  float border=smoothstep(328.,468.,p.x)*(1.-smoothstep(998.,1120.,p.x))
    *smoothstep(-965.,-827.,p.y)*(1.-smoothstep(24.,85.,p.y));
  float width=mix(max(.04,slope)*${size['T36.01'].toFixed(2)},${(beachWidth * grade).toFixed(4)},spit);
  float water=1.-smoothstep(.75*width,1.25*width,h);
  float grains=1.+band.x*.13+band.y*.09+band.z*.075;
  vec3 sand=vec3(.823,.741,.561)*grains;
  vec3 damp=vec3(.449,.383,.271)*(1.+band.z*.055+band.x*.09);
  float edge=smoothstep(1.7,2.4,h);
  vec3 bottom=mix(sand,damp,water);
  // The Kotorosl uses a different, broken upper margin above the wet strip.
  float rim=${openRim.toFixed(3)};
  float grass=smoothstep(rim-.21,rim+.21,h+band.x*.32+band.y*.22);
  vec3 flood=mix(sand,vec3(.542,.608,.353)*grains,grass);
  soil=mix(soil,flood,lower*smoothstep(.13,.74,h));
  float seam=max(spit,max(lower,border)*.79*(1.-smoothstep(width,width*2.7,h)));
  return mix(soil,bottom,seam*(1.-edge));
}
`;
