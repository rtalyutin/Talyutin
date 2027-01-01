import { street } from './kazanskaya/site.ts';

export const paved = (year: number) => year >= 1895 && year <= 1929;
const point = (u: number, v: number) =>
  'vec2(' +
  street(u, v)
    .map((x) => x.toFixed(5))
    .join(',') +
  ')';

// The same 2.56 m fieldstone tile as the atlas, in east/north metres.
// The footpath is separate geometry. Keep the centre of the carriageway
// a little lighter, with a darker drain along the street-side kerb.
export function marketGLSL(atlas = false) {
  return `
float marketDistance(vec2 p,vec2 a,vec2 b){
  vec2 ab=b-a;
  return length(p-a-ab*clamp(dot(p-a,ab)/dot(ab,ab),0.,1.));
}
void marketPaving(vec2 p,float d,vec3 mid,vec3 grit,inout vec3 pigment,inout vec3 normal){
  float across=marketDistance(p,${point(-225, -12.75)},${point(85, -12.75)});
  float exitDistance=marketDistance(p,${point(100, -8)},${point(185, 18)});
  float edge=max(10.3-across,8.25-exitDistance);
  float mask=smoothstep(-.26,.42,edge);
  vec2 uv=(p+.18*mid.rb)/2.56;
  vec4 coat=textureGrad(${atlas ? 'roundStone' : 'groveTex'},uv,dFdx(p)/2.56,dFdy(p)/2.56);
  vec2 slope=(coat.gb*255.-128.)/127.;
  float detail=1.-smoothstep(27.,81.,d);
  float drain=1.-smoothstep(.07,.22+fwidth(edge),abs(edge-.22));
  // The light strip on the old view breaks up in the distance. Use a
  // shift in the colour of the cobbles, without painted marks or rails.
  float width=min(.46,fwidth(across));
  float track=across+.12*mid.r;
  float crown=1.-smoothstep(.09,.42+width,track);
  float verge=1.-smoothstep(.08,.27+width,abs(track-.54));
  float worn=1.-smoothstep(.15,.83+width,abs(abs(across-4.1)-.84+mid.b*.36));
  vec3 stone=mix(vec3(.413,.411,.398),vec3(.564,.488,.394),clamp(coat.a+mid.g,0.,1.));
  stone*=1.+detail*(2.*coat.r-1.)+.18*grit.b+.16*mid.r+.26*crown-.09*verge-.052*worn-.28*drain;
  stone=mix(stone,vec3(.625,.532,.397),.21*smoothstep(-.08,.24,mid.g));
  pigment=mix(pigment,stone,mask);
  normal=normalize(normal-${atlas ? 'vec3(slope,0.)' : 'vec3(slope.x,0.,-slope.y)'}*mask*detail*.91);
}
`;
}
