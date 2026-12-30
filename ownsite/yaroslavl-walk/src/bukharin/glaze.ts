import { bristol, crossing } from './parcel.ts';

// Host material codes are different (Y3D1 packs four bits, YW01 uses a
// separate byte). Only the shopfront carries these codes. A single panel
// avoids thousands of small coplanar faces and aliasing at walking distance.
export const atlasGlaze = 14;
export const walkGlaze = 18;

// East, north, up in both views. The observed facing has rectangular tiles
// in staggered courses. Scale, joint widths and colour are illustrative.
export const glazeGLSL = `
vec3 glazedFacing(vec3 p, vec3 base, float facing, float specular){
  vec2 grid = vec2(dot(p.xy,normalize(vec2(${(crossing[0] - bristol[0]).toFixed(3)},${(crossing[1] - bristol[1]).toFixed(3)}))),p.z) / vec2(.20,.10);
  vec2 footprint = fwidth(grid);
  grid.x += .5 * mod(floor(grid.y),2.);
  vec2 edge = abs(fract(grid+.5)-.5);
  vec2 line = 1.-smoothstep(vec2(.006,.013),vec2(.022,.042)+.44*footprint,edge);
  float clarity = 1.-smoothstep(.15,.83,max(footprint.x,footprint.y));
  float joint = max(line.x,line.y)*clarity;
  vec3 seed = fract(floor(grid).xyx * vec3(.1031,.1030,.0973));
  seed += dot(seed,seed.yzx+33.33);
  float kiln = fract((seed.x+seed.y)*seed.z)-.5;
  float sheen = .072*pow(1.-clamp(facing,0.,1.),4.)+.21*specular;
  vec3 enamel = base*(1.+.065*kiln*clarity)+sheen*vec3(.87,.93,1.);
  return mix(enamel,base*.69,joint);
}`;
