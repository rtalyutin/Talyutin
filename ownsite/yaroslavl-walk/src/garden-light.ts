import { jointShader } from './visitors.ts';

export const barkKind = 0;

/** The three lighting channels are direct sunlight, ambient sky visibility and grass coverage. */
export const gardenLight = `
#ifdef DETAIL
uniform sampler2D surfaceMap;
uniform sampler2D reliefMap;
#ifdef GARDEN
uniform sampler2D gardenMap;
uniform sampler2D botanyMap;
vec2 parkUV(vec2 p){return (p-vec2(704.,276.))/128.;}
float parkWeight(vec2 p){
  vec2 q=abs(parkUV(p)-.5);
  return 1.-smoothstep(.365,.491,max(q.x,q.y));
}
#endif
struct Surface{
  vec3 colour;
  vec2 slope;
  float roughness;
};
Surface sampleSurface(vec2 pos, vec2 tile){
  // Derivatives before wrapping keep the texture footprint continuous on long paths.
  vec2 dx=dFdx(pos)*.5,dy=dFdy(pos)*.5;
  float footprint=clamp(2.*max(length(dx),length(dy)),.001,.13);
  vec2 sampleAt=.5*(tile+clamp(fract(pos),vec2(footprint),vec2(1.-footprint)));
  vec3 colour=textureGrad(surfaceMap,sampleAt,dx,dy).rgb;
  vec3 normal=textureGrad(reliefMap,sampleAt,dx,dy).rgb;
  return Surface(colour,(normal.xy-.5)*2.,normal.b);
}
vec3 microNormal(vec3 p,vec3 norm,vec2 coord,vec2 bump){
  vec3 dpdx=dFdx(p),dpdy=dFdy(p);
  vec3 tx=cross(dpdy,norm),ty=cross(norm,dpdx);
  vec2 s=dFdx(coord),t=dFdy(coord);
  vec3 T=tx*s.x+ty*t.x, B=tx*s.y+ty*t.y;
  float k=inversesqrt(max(1.e-12,max(dot(T,T),dot(B,B))));
  return normalize(norm+(T*bump.x-B*bump.y)*k);
}
// Energy-conserving dielectric lobe with a GGX normal distribution.
float gloss(vec3 N,vec3 ray,float roughness){
  vec3 H=normalize(sun-ray);
  float V=max(dot(N,-ray),.01),L=max(dot(N,sun),0.);
  float a=clamp(roughness,.25,.96); a*=a;
  float a2=a*a;
  float h=max(dot(N,H),0.);
  float t=h*h*(a2-1.)+1.;
  float distribution=a2/max(3.14159*t*t,.0001);
  float visibility=.5/max(.001,L*mix(V,1.,a)+V*mix(L,1.,a));
  float fresnel=.038+.962*pow(1.-clamp(dot(H,sun),.0,1.),5.);
  return min(.48,distribution*visibility*fresnel*L);
}
#endif
`;

export const gardenVertex =
  jointShader +
  `
void main(){
  place(local,n,paint);
  kind=int(normalCode.w);
  uv=st;
  if(kind>=16){
    // Gulls bank through the turn and alternate short beats and glides.
    float a=anchor.w+time*.182;
    vec2 arc=vec2(34.*cos(a),41.*sin(a));
    vec2 velocity=vec2(-34.*sin(a),41.*cos(a));
    float heading=atan(velocity.x,velocity.y);
    local=point*stretch.xyz;
    n=normalCode.xyz/127.;
    if(kind==17){
      float phase=time*(15.8+1.6*stretch.x)+anchor.w*5.7;
      float burst=smoothstep(.15,.83,cos(a*3.47+anchor.y));
      float flap=sin(phase-.76*st.x-.24*st.y)*burst;
      mat2 beat=turn(sign(point.x)*(.035+.61*flap-.19*st.x));
      local.xy=beat*local.xy;
      n.xy=beat*n.xy;
    }
    mat2 bank=turn(-.15+.09*sin(a*3.));
    local.xy=bank*local.xy;
    n.xy=bank*n.xy;
    local.xz=turn(heading)*local.xz;
    n.xz=turn(heading)*n.xz;
    local+=anchor.xyz+vec3(arc.x,1.34*sin(a*1.35),arc.y);
    gl_Position=clip*vec4(local-eye,1.);
    return;
  }
  if(kind>=10){
    articulate(local,n);
    if(casting){
      // Project each moving silhouette into its own 4 by 5 metre sun tile.
      vec2 shadow=local.xz-local.y*sun.xz/sun.y;
      gl_Position=vec4((shadow+vec2(0.,2.))*vec2(.5,.4),0.,1.);
    }else{
      local+=visitorOrigin.xyz;
      gl_Position=clip*vec4(local-eye,1.);
    }
    return;
  }
  float d=distance(eye.xz,anchor.xz);
  if(kind==1||kind==2||kind==3||kind==4){
    vec2 p=local.xz+anchor.xz;
    float wave=.70*sin(p.x*1.6+p.y*.63+time*1.4)+.30*sin(p.y*3.1-p.x*2.7+time*2.65);
    float tip=kind==1?1.-st.y*2.:max(local.y,0.);
    local.xz+=wave*tip*(kind==1?.058:.24)*vec2(.88,.47);
  }
  if(kind>=2 && kind<=6){
    float limit=kind==2?14.:kind==3?36.:kind==4?22.:kind==5?13.:17.;
#ifdef COARSE
    limit*=.68;
#endif
    float near=1.-smoothstep(limit*.61,limit,d);
    if(kind==2){
      local.xz+=point.xz*.59;
      near*=1.24;
    }
    if(kind==3) near*=.46+.47*smoothstep(3.,10.,d);
    local.y=local.y*near-max(0.,1.-near)*.025;
  }
  local+=anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`;

export const gardenFragment = `
uniform bool casting;
uniform int actor;
uniform vec4 visitorOrigin;
void main(){
  if(casting){
    finalColour=vec4(0.,0.,0.,1.);
    return;
  }
  vec3 delta=local-eye;
  float dist=length(delta);
  vec3 ray=delta/dist;
  vec3 norm=normalize(n);
  vec3 tintRGB=paint.rgb;
  if(kind==1||kind==3||kind==6){
    vec4 spray=texture(botanyMap,uv);
    if(spray.a<(kind==3?.29:mix(.51,.43,smoothstep(6.,50.,dist)))) discard;
    tintRGB*=spray.rgb/max(spray.a,.17);
  }
  vec3 c;
  if(kind==${barkKind}){
    vec2 coord=uv*vec2(2.,20.);
    coord.x+=.028*sin(coord.y*5.87+coord.x*4.)+.009*cos(coord.y*14.);
    Surface bark=sampleSurface(coord,vec2(0.));
    vec3 surface=microNormal(local,norm,coord,bark.slope*1.37);
    float fleck=texture(mineralTex,local.xz*.052+local.y*.115).g;
    float shade=paint.w*smoothstep(.27,.83,.44+.69*fleck);
    shade*=.64+smoothstep(.41,.70,fleck)*.68;
    vec3 alb=bark.colour*tintRGB*vec3(1.08,1.071,1.03);
    float lichen=smoothstep(.57,.74,texture(mineralTex,local.xy*.78+local.zy*.53).r);
    alb=mix(alb,vec3(.52,.501,.34),lichen*.36);
    vec2 lit=vec2(shade,.91*paint.w);
    c=sq(alb)*naturalLight(surface,lit)+.34*shade*gloss(surface,ray,bark.roughness)*warmth;
  }else if(kind==1){
    float back=pow(sat(dot(ray,sun)),3.);
    float edge=sat(.5+.5*norm.y);
    float lambert=max(0.,dot(norm,sun));
    float vis=clamp(paint.w*(1.+.21*sin(local.x*3.1+local.y*.8)),.13,1.04);
    vec3 skylight=vec3(.188,.223,.275)*(.55+.55*edge)*(.37+.70*vis);
    vec3 through=vec3(1.34,1.13,.53)*(.19+.64*back);
    vec3 sunlit=(vec3(1.32,1.14,.79)*lambert+through)*vis*vis;
    vec3 pigment=tintRGB*vec3(.92,.887,.944);
    c=sq(pigment)*(skylight+sunlit);
    c+=warmth*.035*vis*vis*pow(sat(dot(norm,normalize(sun-ray))),17.);
  }else if(kind>=16){
    float wing=kind==17?max(dot(norm,sun),0.):.0;
    c=sq(tintRGB)*(naturalLight(norm,vec2(.88,.96))+wing*.27);
  }else if(kind>=10){
    if(dot(norm,ray)>.0) norm=-norm;
    vec2 flux=texture(gardenMap,parkUV(visitorOrigin.xz)).rg;
    float height=local.y-visitorOrigin.y;
    float skyFill=smoothstep(.15,1.56,height);
    flux.y=mix(.81,1.,skyFill)*mix(.64,1.,flux.y)*paint.w;
    flux.x*=paint.w;
    vec3 surface=tintRGB;
    if(actor==3 && kind==10) surface*=vec3(.39,.46,.54);
    if(kind==11) surface*=vec3(1.,.992,.98);
    float sheen=pow(max(0.,1.-abs(dot(ray,norm))),3.);
    vec3 fill=naturalLight(norm,flux);
    if(kind==10) fill+=.29*sheen*vec3(.76,.815,.9);
    if(kind==11) fill+=.11*vec3(.99,.74,.51);
    if(kind==14) fill*=1.+.039*sin(339.*height);
    c=sq(surface)*fill;
    if(kind==12||kind==13)c+=gloss(norm,ray,kind==13?.323:.46)*warmth*flux.x;
  }else if(kind>=7){
    float facing=dot(ray,norm);
    if(facing>.0) norm=-norm;
    vec2 coord=abs(norm.y)>.75?local.xz:vec2(abs(norm.x)>abs(norm.z)?local.z:local.x,local.y);
    Surface lime=sampleSurface(coord*.88,vec2(1.,.0));
    vec3 surface=microNormal(local,norm,coord,lime.slope*.58);
    float vis=paint.w;
    vec2 light=vec2(vis,vis);
    vec3 pigment=tintRGB*mix(vec3(1.),lime.colour*vec3(1.51,1.58,1.66),.42);
    c=sq(pigment)*naturalLight(surface,light);
    if(kind==8) c+=warmth*gloss(norm,ray,.35)*vis;
    if(kind==9){
      vec3 r=reflect(ray,norm);
      c=.041+min(sky(r),vec3(1.3))*(.21+.53*pow(1.-abs(facing),3.));
    }
  }else{
    vec2 flux=texture(gardenMap,parkUV(local.xz)).rg;
    float tip=kind==2?uv.x:kind==3?2.-2.*uv.y:.42;
    vec3 light=naturalLight(norm,flux);
    if(kind==2||kind==3){
      tintRGB=kind==2?tintRGB*vec3(1.23,1.12,1.42):mix(tintRGB*vec3(1.36,1.29,1.51),vec3(.336,.38,.222),.66);
      float shift=.5+.5*sin(local.z*1.7+local.x*1.27+sin(local.x*2.5)+sin(local.z*2.2));
      vec3 hue=mix(vec3(.94,1.,1.02),vec3(1.12,1.011,.92),shift);
      tintRGB=mix(tintRGB*.97,vec3(.47,.524,.27),kind==2?.39:.35)*hue;
      float scatter=pow(sat(dot(ray,sun)),3.);
      light+=vec3(.34,.32,.13)*flux.x*tip*(.4+scatter);
      light*=mix(.903,1.23,tip);
      light+=vec3(.122,.139,.054)*flux.x*tip;
    }
    c=sq(tintRGB)*light;
  }
  finalColour=vec4(finishColour(air(c,ray,dist)),1.);
}`;
