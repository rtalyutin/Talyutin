import { marketGLSL } from './market-material.ts';
import { gardenFragment, gardenLight, gardenVertex } from './garden-light.ts';
import { glazeGLSL, walkGlaze } from './bukharin/glaze.ts';
import { channelGLSL } from './strelka/channel.ts';
import { groundGLSL, surveyGLSL } from './strelka/material.ts';
import { placementGLSL, finishGLSL, finishInputs } from './strelka/render.ts';
import type { MapName, Pass } from './contract.ts';

export const textureRules: Record<MapName, { repeat: boolean; mips: boolean }> = {
  mineral: { repeat: true, mips: true },
  relief: { repeat: true, mips: true },
  cover: { repeat: false, mips: true },
  herbs: { repeat: false, mips: true },
  grove: { repeat: false, mips: true },
  clouds: { repeat: false, mips: true },
  reflection: { repeat: false, mips: true },
  soil: { repeat: true, mips: true },
  grass: { repeat: true, mips: true },
  walls: { repeat: false, mips: false },
  landlight: { repeat: false, mips: true },
};

// Stages are GLSL ES 3.00, in the same colour space on both rendering paths.
const header = `
precision highp float;
precision highp int;
precision highp sampler2D;
uniform mat4 clip;
uniform vec3 eye;
uniform vec3 sun;
uniform vec3 rightAxis;
uniform vec3 upAxis;
uniform vec3 forwardAxis;
uniform vec4 lightRect;
uniform vec4 covering;
uniform float time;
`;

const attributes = `
layout(location=0) in vec3 point;
layout(location=1) in vec4 normalCode;
layout(location=2) in vec4 tint;
layout(location=3) in vec2 st;
layout(location=4) in vec4 anchor;
layout(location=5) in vec4 stretch;
#if defined(DATED) && !defined(BAKED)
layout(location=6) in vec4 facade;
layout(location=7) in vec4 roof;
#endif
`;
const instance = `
void place(out vec3 p,out vec3 norm,out vec4 paint){
  float c=cos(anchor.w),s=sin(anchor.w);
  mat2 rotate=mat2(c,-s,s,c);
  p=point*stretch.xyz;
  norm=normalCode.xyz/127.;
  paint=vec4(tint.rgb*stretch.w,tint.a);
#if defined(DATED) && !defined(BAKED)
  p.y+=p.x*facade.w;
  norm/=stretch.xyz;
  norm.x-=norm.y*facade.w;
  norm=normalize(norm);
  if(normalCode.w<=7.) paint.rgb*=st.x>.75?roof.rgb:st.x>.25?facade.rgb:vec3(1.);
#endif
  p.xz=rotate*p.xz;
  norm.xz=rotate*norm.xz;
}
`;
const projection = `
// The orthographic volume extends beyond the walk in the sun direction.
// This keeps off-screen occluders and high belfries in the shadow pass.
vec3 lightSpace(vec3 p){
#ifdef BAKED
  vec3 q=p-vec3(620.,18.,196.);
#else
  vec2 pivot=lightRect.xy+.5*lightRect.zw;
  vec3 q=p-vec3(pivot.x,20.,pivot.y);
#endif
  vec3 r=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,r);
#ifdef BAKED
  return vec3(dot(q,r)/680.,dot(q,up)/585.,-dot(q,sun)/790.);
#else
  return vec3(dot(q,r)/213.,dot(q,up)/175.,-dot(q,sun)/320.);
#endif
}
`;
const outputs = `
out vec3 local;
out vec3 n;
out vec4 paint;
out vec2 uv;
flat out int kind;
`;
const vertexWorld =
  instance +
  `
void main(){
  place(local,n,paint);
  kind=int(normalCode.w);
  uv=st;
#ifdef DETAIL
  if(kind==11){
    float wind=sin(time*1.29+point.y*1.55+anchor.x*.65)+.39*sin(point.z*2.7+time*2.8);
    local.xz+=wind*vec2(.044,.018)*smoothstep(.0,5.,point.y);
  }
  if(kind==8 && length(point.xz)<.84){
    float flare=1.-smoothstep(.03,1.67,point.y);
    float groove=sin(atan(point.z,point.x)*7.+.5*sin(point.y*.84));
    local.xz*=1.+flare*(.421+.168*groove)+.055*groove;
  }
#endif
  if(kind==12){
    float d=distance(eye.xz,anchor.xz);
    local.y-=.50*smoothstep(29.,53.,d);
  }
  local+=anchor.xyz;
  gl_Position=clip*vec4(local-eye,1.);
}`;
const vertexSky = `
void main(){
  local=forwardAxis+point.x*rightAxis+point.y*upAxis;
  gl_Position=vec4(point.xy,1.,1.);
}`;

const fragment = `
in vec3 local;
in vec3 n;
in vec4 paint;
in vec2 uv;
flat in int kind;
out vec4 finalColour;
uniform sampler2D mineralTex;
uniform sampler2D reliefTex;
uniform sampler2D herbsTex;
uniform sampler2D groveTex;
uniform sampler2D coverTex;
uniform sampler2D landlightTex;
uniform sampler2D cloudsTex;
uniform sampler2D soilTex;
uniform sampler2D grassTex;
#ifdef DATED
uniform highp samplerCube reflectionTex;
uniform highp sampler2DShadow wallsTex;
${projection}
float visibility(vec3 p,vec3 norm){
  float front=max(0.,dot(norm,sun));
  vec3 uvw=.5+.5*lightSpace(p+norm*(.045+.104*(1.-front))+sun*.07);
  float limit=max(max(abs(uvw.x-.5),abs(uvw.y-.5)),abs(uvw.z-.5));
  if(limit>=.5)return 1.;
  // Receiver-plane bias for the broader footprint of the north–south walk.
  // A fixed depth offset on horizontal sand produced stripes at low sun angles.
  vec2 stepSize=.55/vec2(textureSize(wallsTex,0));
#if defined(DETAIL) || defined(BAKED)
  // The grazing angle changes with both the hillside and the light.
  // Account for the depth slope across all four bilinear comparisons.
  vec3 right=normalize(vec3(sun.z,0.,-sun.x));
  vec3 up=cross(sun,right);
#ifdef BAKED
  vec2 slope=vec2(dot(norm,right)*1360.,dot(norm,up)*1170.)/(1580.*max(front,.215));
#else
  vec2 slope=vec2(dot(norm,right)*426.,dot(norm,up)*350.)/(640.*max(front,.215));
#endif
  vec2 footprint=stepSize/.55;
  uvw.z-=dot(abs(slope),footprint)*.92;
#else
  uvw.z-=stepSize.y*.43*(1.-front);
#endif
  float s=.25*(texture(wallsTex,uvw+vec3(stepSize,0.))+
    texture(wallsTex,uvw-vec3(stepSize,0.))+
    texture(wallsTex,uvw+vec3(stepSize.x,-stepSize.y,0.))+
    texture(wallsTex,uvw+vec3(-stepSize.x,stepSize.y,0.)));
  return mix(s,1.,smoothstep(.451,.5,limit));
}
#else
uniform sampler2D reflectionTex;
uniform sampler2D wallsTex;
#endif

${gardenLight}
const vec3 warmth=vec3(1.15,.975,.742);
float sat(float v){return clamp(v,0.,1.);}
vec3 sq(vec3 v){return v*v;}
vec3 finishColour(vec3 linearRGB){
  // Shoulder preserves bright limestone details. All effects above it are in linear light.
  vec3 base=max(vec3(.0),linearRGB);
#ifdef DETAIL
  vec3 shoulder=max(base-.61,vec3(0.));
  base+=shoulder/(1.+shoulder*2.52)-shoulder;
  vec3 film=1.062*sqrt(base)-.045;
  return clamp(mix(vec3(dot(film,vec3(.2126,.7152,.0722))),film,1.04),.0,1.);
#else
  vec3 excess=max(base-vec3(.69),vec3(.0));
  base=base-excess+excess/(1.+excess*2.99);
  return clamp(sqrt(base)*1.046-.037,0.,1.);
#endif
}
vec3 haze(vec3 ray){
  float morning=pow(sat(dot(ray,sun)),4.);
  return mix(vec3(.695,.773,.806),vec3(1.04,.881,.692),morning);
}
vec3 air(vec3 color,vec3 ray,float d){
  // Across the Volga the low floodplain is 600–850 m away. Longer visibility
  // keeps the opposite bank distinct, while the city still fades into haze.
  float across=smoothstep(.22,.70,ray.x);
  float low=1.-exp(-mix(.00078,.00051,across)*max(0.,d-10.));
  float mist=smoothstep(435.+175.*across,1130.+300.*across,d);
  return mix(color,haze(ray),mix(low,1.,mist));
}
vec3 sky(vec3 ray){
  float y=sat(ray.y);
  float glare=sat(dot(ray,sun));
#ifdef DETAIL
  // Rotate the HDR sky so its sun coincides with the site's recorded light
  // direction. The elevation mapping pins both horizon and zenith.
  float lon=atan(ray.z,ray.x)-atan(sun.z,sun.x);
  float lat=asin(min(1.,y))*.63661977;
  float l=clamp(asin(sun.y)*.63661977,.05,.95);
  float h=lat+clamp((.421-l)/(l*(1.-l)),-.8,.8)*lat*(1.-lat);
  vec2 dome=vec2(.59937+.15915494*lon,1.-h);
  vec3 radiance=.25*(exp2(5.*textureLod(cloudsTex,dome,0.).rgb)-1.);
  vec3 tone=radiance*vec3(1.92,2.13,2.28);
  float luminance=dot(tone,vec3(.2126,.7152,.0722));
  float over=max(0.,luminance-.59);
  tone*=(luminance-over+over/(1.+1.78*over))/max(.001,luminance);
  tone=mix(tone,vec3(.213,.442,.752),.162*smoothstep(.033,.31,y));
  vec3 light=mix(haze(ray),tone,smoothstep(.0,.125,y));
  return light+warmth*(.46*pow(glare,733.)+3.48*smoothstep(.99987,.999997,glare));
#else
  vec3 horizon=haze(ray);
  vec3 clear=mix(horizon,vec3(.033,.185,.411),1.-exp(-4.15*y));
  clear+=vec3(.28,.164,.067)*pow(glare,9.);
  vec2 cuv=vec2(atan(ray.z,ray.x)*.15915494+.5,asin(y)*.63661977);
  // Avoid the longitude seam in implicit derivatives at the wrap point.
  vec3 cloud=textureLod(cloudsTex,cuv,0.).rgb;
  vec3 pure=mix(vec3(.183,.264,.415),vec3(1.34,1.21,.984),pow(cloud.g,3.8));
  float fade=smoothstep(.01,.13,y);
  clear=mix(clear,vec3(.84,.865,.904),cloud.b*fade);
  clear=mix(clear,pure,cloud.r*fade);
  clear+=vec3(1.72,1.37,.79)*(pow(glare,170.)+.39*pow(glare,22.))*(1.-cloud.r*.79);
  clear+=vec3(4.0,3.8,2.7)*smoothstep(.99989,.99998,glare);
  return clear;
#endif
}
vec3 naturalLight(vec3 norm,vec2 light){
  float halfSky=.5+.5*norm.y;
#ifdef DETAIL
  vec3 diffuse=mix(vec3(.31,.252,.183),vec3(.331,.408,.564),halfSky);
  vec3 bounce=vec3(.068,.056,.031)*(1.-max(0.,norm.y));
  return (diffuse+bounce)*(.07+.93*light.y)+vec3(1.48,1.31,1.03)*max(0.,dot(norm,sun))*light.x;
#else
  vec3 diffuse=mix(vec3(.37,.309,.242),vec3(.318,.444,.627),halfSky);
  float contact=.121+.9*light.y;
  return diffuse*contact+warmth*1.12*max(0.,dot(norm,sun))*light.x;
#endif
}
#ifdef GARDEN
uniform vec4 visitorTile[4];
uniform sampler2D silhouettes;
float movingShadow(vec2 xz){
  float direct=1.;
  for(int i=0;i<4;i++){
    vec2 pos=xz-visitorTile[i].xy;
    vec2 tile=(pos+vec2(0.,2.))*vec2(.25,.2)+.5;
    if(any(greaterThan(abs(tile-.5),vec2(.497))))continue;
    vec2 offset=visitorTile[i].zw+tile*.5;
    const vec2 w=vec2(.0016,0.);
    float shade=.25*(textureLod(silhouettes,offset+w,0.).x+textureLod(silhouettes,offset-w,0.).x+
      textureLod(silhouettes,offset+w.yx,0.).x+textureLod(silhouettes,offset-w.yx,0.).x);
    float contact=exp(-19.*dot(pos,pos));
    direct*=min(1.-.71*contact,.036+.964*shade);
  }
  return direct;
}
#endif
vec3 landLight(vec2 xz){
  vec2 v=(xz-lightRect.xy)/lightRect.zw;
  vec4 light=texture(landlightTex,v);
  vec3 sampleLight=light.rgb;
#if defined(DATED) && !defined(FIXTURE)
  sampleLight.r=visibility(local,normalize(n));
#endif
#ifdef GARDEN
  sampleLight.rg=mix(sampleLight.rg,texture(gardenMap,parkUV(xz)).rg,parkWeight(xz));
  sampleLight.r*=movingShadow(xz);
#endif
#ifdef SOBORNAYA
  sampleLight.r*=light.a;
#endif
  vec2 margin=min(v,vec2(1.)-v)*lightRect.zw;
  return mix(vec3(1.,.865,.0),sampleLight,smoothstep(.0,10.,min(margin.x,margin.y)));
}
`;

const stone = `${glazeGLSL}
#if defined(DETAIL) && defined(DATED)
uniform float soot;
#endif
float fineBar(float along,float halfWidth){
  float distanceToEdge=abs(fract(along+.5)-.5);
  float aa=clamp(fwidth(along)*.62,.001,.55);
  return (1.-smoothstep(halfWidth-aa,halfWidth+aa,distanceToEdge))*min(1.,.165/aa);
}
float glazing(vec3 param){
  vec2 p=param.xy;
  float aspect=param.z;
  float root=1.-.5*aspect;
  vec2 arch=vec2(p.x-.5,(p.y-root)/aspect);
  float fan=atan(arch.y,arch.x)*1.2732395;
  float rays=fineBar(fan,.015/max(.098,length(arch)));
  float bars=max(fineBar(4.*p.x,.039),fineBar((p.y-root)*4./aspect,.036));
  float ring=length(vec2(arch.x,max(.0,arch.y)));
  float rim=1.-smoothstep(.017,.036+min(.04,fwidth(ring)),abs(.49-ring));
  return max(rim,p.y>root?rays:bars);
}
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec3 norm=normalize(n);
  if(dot(norm,ray)>.0)norm=-norm;
#ifdef DATED
  // Pale plaster receives diffuse bounce from the square beneath the wall.
  float fill=kind==1||kind==2||kind==9 ? mix(paint.w,sqrt(paint.w),.92) : paint.w;
  vec2 light=vec2(visibility(local,norm),fill);
#else
  vec2 light=uv.x>0.?texture(wallsTex,uv).rg:vec2(uv.y,paint.w);
#endif
  vec3 absn=abs(norm);
  vec2 coord=absn.y>.74?local.xz:vec2(absn.x>absn.z?local.z:local.x,local.y);
  float detail=1.-smoothstep(38.,124.,d);
  vec3 pat=texture(mineralTex,coord*.27).rgb-.5;
  float grain=texture(reliefTex,coord*.84).b-.5;
  float blot=texture(mineralTex,coord*.082).r-.5;
  vec3 pigment=kind==16?vec3(.212,.263,.290):kind==17?vec3(.109,.13,.15):paint.rgb;
  if(kind==1||kind==2){
    float marks=pat.r*.119+blot*.105+grain*.20;
    if(kind==2)marks+=pat.b*.08;
    pigment*=1.+marks*detail;
    pigment*=mix(vec3(.871,.857,.819),vec3(1.),smoothstep(.18,.58,light.g));
  }
  if(kind==9){
    // Brickwork on the exposed walls. Fade joints below a pixel, preserving
    // the average wall colour on small screens and distant silhouettes.
    vec2 course=vec2(dot(local.xz,normalize(norm.zx*vec2(1.,-1.)+vec2(.0001))),local.y)/vec2(.271,.081);
    vec2 footprint=fwidth(course);
    course.x+=.5*mod(floor(course.y),2.);
    vec2 seam=abs(fract(course+.5)-.5);
    vec2 joint=1.-smoothstep(vec2(.016,.043),vec2(.031,.082)+.38*footprint,seam);
    float grainScale=1.-smoothstep(.23,1.05,max(footprint.x,footprint.y));
    float mortar=grainScale*max(joint.x,joint.y)*smoothstep(.1,.45,1.-absn.y);
    float fired=fract(sin(dot(floor(course),vec2(7.23,31.41)))*1847.);
    pigment*=vec3(.861,1.072,1.134)*(1.+(.2*grain+.21*blot+.19*pat.b+(fired-.5)*.136*grainScale)*detail);
    pigment=mix(pigment,vec3(.69,.592,.492),mortar*.58);
  }
  if(kind==3||kind==7||kind==8){
    float wood=texture(mineralTex,coord*vec2(2.42,.19)).r-.5;
    pigment*=1.+(wood*.33+grain*.29+pat.r*.16)*detail;
  }
#ifdef DETAIL
  float surfaceSpec=0.;
#ifdef DATED
  // These are stains on surviving masonry, never a new building footprint.
  if(soot>0. && (kind==1 || kind==2 || kind==9)){
    vec2 wall=vec2(dot(local.xz,vec2(.53427,-.845313)),local.y-20.55);
    float plume=texture(mineralTex,wall*vec2(.48,.088)+pat.rg*.072).g-.5;
    float mark=texture(mineralTex,wall*vec2(.152,.065)+grain*.073).r-.5;
    float streak=texture(mineralTex,wall*vec2(1.742,.267)).b-.5;
    float ash=clamp(.19+.61*smoothstep(2.1,13.,wall.y)+1.08*mark+2.18*plume+.56*streak+.45*blot+.33*grain,0.,1.);
    float edge=1.-smoothstep(.0,.43,wall.y+grain*.19);
    float charred=soot*max(.34*edge,ash*(.53+.42*smoothstep(.1,6.,wall.y)));
    vec3 coal=mix(vec3(.258,.212,.189),vec3(.107,.103,.098),smoothstep(.54,.91,ash));
    pigment=mix(pigment,coal*(.975+.88*pat.r+.67*grain),charred*(kind==2?.765:.898));
    pigment*=mix(vec3(1.),vec3(.77,.74,.72),soot);
    norm=microNormal(local,norm,coord,vec2(grain,pat.r)*soot*.35);
  }
#endif
  if(kind==1||kind==2){
    vec2 wall=coord*.88;
    Surface lime=sampleSurface(wall,vec2(1.,0.));
    float fade=1.-smoothstep(16.,87.,d);
    norm=microNormal(local,norm,wall,lime.slope*(kind==2?.59:.84)*fade);
    pigment*=mix(vec3(1.),lime.colour*vec3(1.51,1.58,1.66),.48*fade);
    float cavity=1.-smoothstep(.06,.68,light.g);
    pigment*=vec3(1.,.992,.972)*(1.-.145*cavity);
    surfaceSpec=gloss(norm,ray,lime.roughness)*light.x;
  }
  if(kind==8||kind==7||kind==3){
    Surface wood=sampleSurface(coord*vec2(1.04,.7),vec2(0.));
    pigment*=mix(vec3(1.),wood.colour*vec3(1.94,2.,2.22),detail*.57);
    if(kind==8){
      norm=microNormal(local,norm,coord,wood.slope*1.37*detail);
      pigment=mix(pigment,wood.colour*vec3(1.02,1.06,1.1),detail*.72);
    }
  }
  if(kind==5){
    pigment*=mix(vec3(.56,.64,.65),vec3(1.),smoothstep(0.,53.,d));
    pigment*=1.+grain*.33+pat.x*.13;
  }
#endif
  vec3 halfVector=normalize(sun-ray);
  float shine=max(dot(norm,halfVector),0.);
  vec3 reflection=reflect(ray,norm);
  float fresnel=pow(1.-sat(dot(-ray,norm)),4.);
  if(kind==${walkGlaze})pigment=glazedFacing(vec3(local.x,-local.z,local.y),pigment,dot(-ray,norm),pow(shine,65.)*light.x);
  vec3 base=sq(pigment);
  vec3 color=base*naturalLight(norm,light)+.025*warmth*light.r*pow(shine,13.);
#ifdef DETAIL
  color+=surfaceSpec*warmth;
#endif
  if(kind==19){
    color=base*vec3(2.35,1.58,1.21);
  }else if(kind==4){
    // Gilding: a dark band below the skyline and a narrow, view-dependent glint.
    float h=reflection.y;
    float variation=.99+.024*sin(atan(norm.x,norm.z)*43.+pat.r)+grain*.069;
    float field=.118+.25*sat(-h*2.5);
    float dome=mix(1.49,.253,smoothstep(-.08,.88,h));
    float env=mix(field,dome,smoothstep(-.095,.099,h+pat.r*.041));
    float glare=pow(max(0.,dot(sun,reflection)),19.);
    vec3 gilding=base*vec3(1.,.79,.49);
    color=mix(gilding,vec3(1.,.83,.56),fresnel*.83)*variation*
      ((.14+.88*light.g)*env+.48*light.r*max(.0,dot(norm,sun))+1.41*glare);
    color+=light.r*warmth*vec3(5.1,4.2,2.1)*pow(shine,163.);
  }else if(kind==6||kind==16||kind==17){
    vec3 r=normalize(reflection+.039*vec3(pat.r,pat.g,blot));
#ifdef DATED
    vec4 probe=textureLod(reflectionTex,r,clamp(log2(d*.066),.8,3.8));
#else
    vec2 sampleAt=vec2(atan(r.z,r.x)*.15915494+.5,asin(clamp(r.y,-1.,1.))*.31830989+.5);
    vec4 probe=textureLod(reflectionTex,sampleAt,clamp(log2(d*.066),1.25,4.1));
    #endif
    vec3 mirrored=mix(sky(r),sq(probe.rgb),probe.a);
    float mask=smoothstep(-.32,.19,r.y)*.65+.35;
    color=base*.58+mirrored*vec3(.77,.87,1.)*(.30+.49*fresnel)*(.34+.68*light.y)*mask+warmth*light.x*pow(shine,113.);
#ifdef DETAIL
    float pane=.5+.5*sin(dot(floor(coord*vec2(2.2,1.43)),vec2(17.92,83.5)));
    vec3 glass=vec3(.062,.074,.071)*(.29+.78*pane);
    vec3 reflected=mix(mirrored,sky(r),.17+.28*sat(r.y+.1));
    float gleam=pow(sat(dot(sun,r)),215.);
    color=glass+reflected*vec3(.89,.95,1.)*(.225+.67*fresnel)*(.49+.51*light.y)*(.74+.26*pane)*mask;
    color+=gleam*warmth*light.x;
#endif
    if(kind==16||kind==17){
      vec3 bar=sq(vec3(.84,.80,.71))*naturalLight(norm,light);
      if(kind==17){color*=.46;bar*=.56;}
      color=mix(color,bar,glazing(paint.rgb));
    }
  }else if(kind==5){
    color*=1.+pat.r*.13;
    color+=vec3(.078,.095,.15)*light.g*(.16+fresnel)+.37*warmth*light.x*pow(shine,55.);
  }
  finalColour=vec4(finishColour(air(color,ray,d)),1.);
}`;

const floorSource = `
#ifdef BAKED
${channelGLSL}
#endif
// Blend translated patches across a triangular lattice. Use gradients from
// the unbroken coordinates so mip selection stays stable at each cell edge.
vec2 phase(vec2 id){
  vec3 v=fract(id.xyx*vec3(.1031,.1030,.0973));
  v+=dot(v,v.yzx+33.33);
  return fract((v.xx+v.yz)*v.zy);
}
vec3 fieldSample(sampler2D tile,vec2 p,vec3 average){
#ifdef COARSE
  // Keep the near texture resolution. Reduce remote sampling cost on touch devices.
  return texture(tile,p).rgb;
#else
  vec2 grid=mat2(1.,.0,-.57735,1.1547)*p*1.52;
  vec2 base=floor(grid);
  vec2 cell=grid-base;
  bool lower=cell.x+cell.y<=1.;
  vec3 weights=lower?vec3(1.-cell.x-cell.y,cell):vec3(cell.x+cell.y-1.,1.-cell.yx);
  weights=weights*weights;
  weights/=max(dot(weights,vec3(1.)),.001);
  vec2 dx=dFdx(p)*.821;
  vec2 dy=dFdy(p)*.821;
  vec2 u=p+phase(base+(lower?vec2(0.):vec2(1.)));
  vec2 v=p+phase(base+vec2(1.,0.));
  vec2 w=p+phase(base+vec2(0.,1.));
#ifdef SHARED_MIP
  // Isotropic filtering has the same footprint for all three translations.
  // SwiftShader benefits from computing a single level instead of three.
  vec2 size=vec2(textureSize(tile,0));
  float level=.5*log2(max(1.,max(dot(size*dx,size*dx),dot(size*dy,size*dy))));
  vec3 a=textureLod(tile,u,level).rgb;
  vec3 b=textureLod(tile,v,level).rgb;
  vec3 c=textureLod(tile,w,level).rgb;
#else
  vec3 a=textureGrad(tile,u,dx,dy).rgb;
  vec3 b=textureGrad(tile,v,dx,dy).rgb;
  vec3 c=textureGrad(tile,w,dx,dy).rgb;
#endif
  return average+(a*weights.x+b*weights.y+c*weights.z-average)*inversesqrt(dot(weights,weights));
#endif
}
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec2 p=local.xz;
  vec3 flux=landLight(p);
  vec2 field=mat2(.7174,-.6967,.6967,.7174)*p;
  vec2 drift=vec2(textureLod(mineralTex,p*.0068,6.).r,
                   textureLod(mineralTex,field*.0113,6.65).r)-.5;
  vec3 broad=texture(mineralTex,(field+drift*14.)*.0278).rgb-.5;
  vec3 mid=texture(mineralTex,(p+drift*2.7)*.148).rgb-.5;
  vec3 grit=texture(mineralTex,p*.588).rgb-.5;
  vec3 bump=texture(reliefTex,p*.148).rgb-.5;
  vec2 edge=p+(broad.rb+mid.rg+grit.br*.48)*1.72;
  vec3 source=texture(coverTex,(edge-covering.xy)*covering.zw).rgb;
  float meadow=smoothstep(-.005,.105,source.g-source.r+.046*mid.r+.066*grit.b);
  float shore=1.-smoothstep(.05,1.4,local.y);
  float dry=smoothstep(.045,.61,local.y);
  float worn=sat(.50+broad.x+mid.r*1.3);
  float stones=(1.-meadow)*(1.-shore)*(1.-flux.b)*(.73+.27*worn);
  vec3 norm=normalize(n+vec3(bump.x,0.,bump.y)*stones*.71);
  // Perturb the field on two different scales to break up parallel bands
  // at grazing angles without changing the route, the shoreline or the light.
  vec2 groundUV=mat2(.921,.389,-.389,.921)*p+7.5*drift;
  vec3 soil=fieldSample(soilTex,groundUV*.237,vec3(.698,.592,.451));
  soil*=mix(vec3(.942,.926,.867),vec3(1.069,1.105,1.164),worn);
  soil*=1.+.162*broad.r+.13*mid.r+.084*grit.r+.10*grit.b+.127*bump.z;
  soil*=1.+.49*stones*mid.g;
  // The dated cover already distinguishes sand, gravel, paving and asphalt.
  // Bring its hue down to eye level instead of losing it to the soil tile.
  float hard=1.-smoothstep(.055,.218,source.r-source.b);
  vec3 aggregate=source*(1.+.09*mid.g+.11*grit.r+.072*bump.z);
  soil=mix(soil,aggregate,(.46+.42*hard)*(1.-shore));
  vec3 leaf=fieldSample(grassTex,groundUV*.252,vec3(.384,.451,.247));
  leaf=mix(leaf,vec3(.384,.451,.247),.66*smoothstep(29.,90.,d));
  leaf*=mix(vec3(.692,.74,.72),vec3(1.284,1.235,1.18),sat(.40+broad.r+drift.x*.9+.67*mid.r));
  leaf*=1.+.104*grit.r+.125*mid.b+.118*grit.b+.107*bump.z;
#ifdef SOBORNAYA
  vec2 en=vec2(p.x,-p.y);
  vec4 square=squareSample(en);
  float weight=shore<.01?squareWeight(square):0.;
  float footprint=max(length(dFdx(p)),length(dFdy(p)));
  float turf=smoothstep(.04,.93,square.r+.36*grit.b+.16*mid.r);
#endif
#ifdef DETAIL
  // Real-world scale. The broad phase drift is shared by the albedo and tangent-space normals.
  vec2 metric=p+drift*.64;
  Surface gravel=sampleSurface(metric/2.48,vec2(0.,1.));
  Surface lawn=sampleSurface(metric/2.,vec2(1.));
  float close=1.-smoothstep(32.,81.,d);
  float nearPark=0.;
#ifdef GARDEN
  nearPark=parkWeight(p);
  float grass=texture(gardenMap,parkUV(p)).b;
  meadow=mix(meadow,smoothstep(.13,.78,grass+.54*grit.b+.27*mid.r),nearPark);
#endif
  float bank=1.-shore;
  float road=1.-hard*(1.-nearPark);
  vec3 sandTint=gravel.colour*vec3(1.07,1.26,1.48);
  vec3 groundTone=mix(vec3(.978,.995,1.038),vec3(1.06,1.036,.964),worn);
  vec3 wornSoil=sandTint*groundTone*(1.+.22*mid.r+.37*broad.g-.12*broad.r);
  soil=mix(soil,wornSoil,bank*close*road*.89);
  vec3 fieldTone=mix(vec3(.578,.684,.514),vec3(.786,.854,.69),sat(.51+1.94*broad.r+mid.b));
  vec3 wildGrass=lawn.colour*fieldTone*vec3(1.03,1.06,.993)*(1.+mid.r*.23);
  float small=sat(.49+2.35*grit.b-.66*mid.g+drift.x*.67);
  wildGrass*=mix(vec3(.852,.888,.931),vec3(1.20,1.13,1.043),small);
  leaf=mix(leaf,wildGrass,close*.79);
  float grassFraction=meadow;
#ifdef SOBORNAYA
  grassFraction=mix(grassFraction,turf,weight);
  road=mix(road,1.,weight);
#endif
  vec2 bumpDetail=mix(gravel.slope*1.52*road,lawn.slope*.92,grassFraction);
  norm=normalize(norm+vec3(bumpDetail.x,0.,-bumpDetail.y)*bank*close);
  float roughness=mix(gravel.roughness,lawn.roughness,grassFraction);
#endif
  vec3 pigment=mix(soil,leaf,meadow*(1.-shore));
  float sand=(1.-meadow)*(1.-smoothstep(2.6,4.7,local.y))*(1.-smoothstep(.16,.42,flux.b));
  pigment=mix(pigment,vec3(.835,.751,.589)*(1.+.13*broad.r+.11*mid.g+.07*grit.b),sand*.78);
  pigment=mix(pigment,source,smoothstep(23.,165.,d)*.84);
#ifdef SOBORNAYA
  if(weight>0.){
    vec3 surfaceNormal=vec3(norm.x,-norm.z,norm.y);
    squareFinish(en,square,vec3(broad.r,mid.g,grit.b)*1.95,footprint,pigment,surfaceNormal);
    norm=vec3(surfaceNormal.x,surfaceNormal.z,-surfaceNormal.y);
    // Keep the walk's soil, leaf and Ultra normal maps underneath the wear.
    vec3 textureTone=mix(soil/vec3(.682,.592,.456),leaf/vec3(.384,.451,.247),turf);
    pigment*=mix(vec3(1.),clamp(textureTone,vec3(.58),vec3(1.48)),.78*weight);
    meadow=mix(meadow,turf,weight);
  }
#endif
#ifdef BAKED
  pigment=exposedBank(pigment,vec2(p.x,-p.y),local.y,length(n.xz)/max(.2,n.y),vec3(broad.r,mid.g,grit.b));
  dry=mix(dry,1.,tongue(vec2(p.x,-p.y)));
#endif
#ifdef KAZANSKAYA
  marketPaving(vec2(p.x,-p.y),d,mid,grit,pigment,norm);
#endif
  pigment*=.73+.27*dry;
  vec3 result=sq(pigment)*naturalLight(norm,flux.xy);
  result*=1.-.21*meadow*smoothstep(36.,280.,d);
#ifdef DETAIL
  result+=gloss(norm,here/d,roughness)*warmth*flux.x*close*.67;
#else
  result+=vec3(.022,.016,.009)*flux.y*meadow;
 #endif
  result*=1.-.38*smoothstep(390.,655.,d)*meadow;
  result*=1.+(.63*drift.y-.40*drift.x)*meadow*smoothstep(15.,70.,d);
  finalColour=vec4(finishColour(air(result,here/d,d)),1.);
}`;

const cutout = `
void main(){
#ifdef SOBORNAYA
  if(kind==12 && squareSample(vec2(local.x,-local.z)).a>.25)discard;
#endif
#ifdef GARDEN
  if(kind==12&&parkWeight(local.xz)>.51&&local.z>312.&&local.z<392.) discard;
#endif
  vec4 texel=kind==13?texture(groveTex,uv):texture(herbsTex,uv);
  if(texel.a<(kind==12?.39:.36))discard;
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec3 pigment=paint.rgb;
  vec3 color;
  if(kind==13){
    color=sq(texel.rgb*pigment)*1.08;
  }else if(kind==11){
    float lambert=dot(n,sun);
    float through=pow(sat(dot(ray,sun)),3.);
    vec3 lighting=vec3(.34,.403,.411)*(.82+.43*n.y)+warmth*(.15+max(.0,lambert)*.91);
    lighting+=vec3(.95,.88,.33)*through*.67;
    pigment*=mix(texel.rrr,texel.rgb,.47)*vec3(1.48,1.40,1.53);
#ifdef DETAIL
    float canopyTone=texture(mineralTex,local.xz*.19+local.y*.064).g;
    lighting*=.67+canopyTone*.85;
    pigment*=vec3(1.04,1.01,.923);
#endif
    color=sq(pigment)*lighting;
  }else{
    vec2 flux=landLight(local.xz).rg;
    float top=sat(2.*(1.-uv.y));
    pigment*=texel.rgb*1.56;
    float flower=smoothstep(.69,.78,texel.b);
    pigment=mix(pigment,texel.rgb,flower);
    color=sq(pigment)*naturalLight(vec3(0.,1.,0.),flux)*(.53+top*.91);
  }
  finalColour=vec4(finishColour(air(color,ray,d)),1.);
}`;

const river = `
uniform sampler2D mirrorTex;
uniform bool hasMirror;
void main(){
  vec3 here=local-eye;
  float d=length(here);
  vec3 ray=here/d;
  vec2 p=local.xz;
  vec2 course=mat2(.792,.611,-.611,.792)*p;
  vec2 wind=textureLod(mineralTex,course*.009+time*vec2(.0013,-.0017),4.).rb-.5;
  float level=clamp(log2(.076*d),.89,5.6);
  vec2 ripple=textureLod(reliefTex,course*vec2(.027,.071)+wind*.015+time*vec2(.012,.009),level*.63).rg-.5;
  vec2 swell=textureLod(mineralTex,p*vec2(.029,.067)+time*vec2(.006,-.007),level).rb-.5;
  vec2 q=(.26*ripple+.17*swell)*(.89+wind.x*1.12);
  vec2 slope=q*mix(.98,.33,smoothstep(34.,250.,d));
  vec3 norm=normalize(vec3(slope.x,1.,slope.y));
  vec3 reflected=reflect(ray,norm);
  float f=pow(1.-sat(-dot(norm,ray)),4.);
  vec3 incoming=sky(reflected);
  if(hasMirror){
    vec4 projected=clip*vec4(here,1.);
    vec2 sampleAt=.5+.5*projected.xy/projected.w;
    // The alpha channel represents coverage, with black outside the silhouettes.
    vec4 boat=textureLod(mirrorTex,sampleAt+q*vec2(.09,.27),0.);
    vec2 margin=min(sampleAt,vec2(1.)-sampleAt);
    float amount=.76*smoothstep(.0,.02,min(margin.x,margin.y));
    incoming=incoming*(1.-amount*boat.a)+boat.rgb*amount;
  }
#ifdef DETAIL
  vec3 deepWater=mix(vec3(.031,.084,.093),vec3(.068,.135,.11),sat(.42+wind.x+.73*swell.y));
  // Shallow thermals, capillary ripples and the changing width of the sun trail.
  float bands=texture(mineralTex,course*vec2(.0023,.044)+time*.00091).g;
  vec3 water=mix(deepWater,min(incoming,vec3(2.4)),.149+.553*f);
  water*=.83+.31*bands;
  water+=vec3(1.2,1.04,.8)*pow(sat(dot(reflected,sun)),78.)*max(0.,2.8*bands-1.42);
#else
  vec3 water=mix(vec3(.037,.125,.150),incoming,.115+.53*f);
#endif
  water*=.98+.11*swell.x+.14*wind.x;
#ifdef BAKED
  water=mix(water,vec3(.039,.108,.125),.37);
  water+=vec3(.38,.327,.293)*pow(sat(dot(reflected,sun)),149.);
#else
  water+=vec3(2.9,2.36,1.77)*pow(sat(dot(reflected,sun)),299.);
#endif
  finalColour=vec4(finishColour(air(water,ray,d)),1.);
}`;

const mirror = {
  vertex: `${header + attributes + instance}
 out vec3 tintMirror;
 out float height;
 void main(){
   vec3 norm,pos;
   vec4 pigment;
   place(pos,norm,pigment);
   pos+=anchor.xyz;
   height=pos.y;
   tintMirror=pigment.rgb*pigment.rgb*(.28+max(.0,dot(norm,sun))*.8);
   gl_Position=clip*vec4(pos*vec3(1.,-1.,1.)-eye,1.);
 }`,
  fragment: `${header}
 in vec3 tintMirror;
 in float height;
 out vec4 colour;
 void main(){
   if(height<.0)discard;
   colour=vec4(tintMirror,1.);
 }`,
};
export function gardenShader(coarse: boolean) {
  const flags = '#define DETAIL\n#define GARDEN\n' + (coarse ? '#define COARSE\n' : '');
  return {
    vertex: flags + header + attributes + instance + outputs + gardenVertex,
    fragment: flags + header + fragment + gardenFragment,
  };
}
export function squareShader(detail: boolean, relit = false) {
  const flags =
    (detail ? '#define DETAIL\n' : '') + (relit ? '#define DATED\n#define FIXTURE\n#define BAKED\n' : '');
  return {
    vertex:
      header +
      placementGLSL +
      finishGLSL +
      `
    void main(){
      prepareDetail();
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      gl_Position=clip*vec4(p-eye,1.);
    }`,
    fragment:
      flags +
      header +
      fragment +
      finishInputs +
      `
    void main(){
      vec3 p=vec3(localPosition.x,localPosition.z,-localPosition.y);
      vec3 normal=normalize(vec3(localNormal.x,localNormal.z,-localNormal.y));
      vec3 delta=p-eye;
      vec2 light=landLight(p.xz).rg;
#ifdef DATED
      light.x=visibility(p,normal);
#endif
      vec3 rgb=sq(substance())*naturalLight(normal,light);
      vec3 coat=localPosition.x>1060. ? distantTone(finishColour(rgb),length(delta)):
        finishColour(air(rgb,normalize(delta),length(delta)));
      finalColour=vec4(coat,1.);
    }`,
  };
}
export function shader(
  pass: Pass | 'mirror',
  softwareSampling: boolean,
  dated = false,
  coarse = false,
  detail = false,
  park = false,
  square = false,
  baked = false,
  market = false
) {
  const street = market && pass === 'land';
  const survey = square && (pass === 'land' || pass === 'meadow');
  const define =
    (baked ? '#define BAKED\n' : '') +
    (street ? '#define KAZANSKAYA\n' : '') +
    (survey ? '#define SOBORNAYA\n' : '') +
    (detail ? '#define DETAIL\n' : '') +
    (park ? '#define GARDEN\n' : '') +
    (dated ? '#define DATED\n' : '') +
    (coarse ? '#define COARSE\n' : '');
  if (pass === 'mirror') return { ...mirror, vertex: define + mirror.vertex };
  const main = {
    masonry: stone,
    land: floorSource,
    grove: cutout,
    meadow: cutout,
    water: river,
    sky: 'void main(){finalColour=vec4(finishColour(sky(normalize(local))),1.);}',
  };
  return {
    vertex: define + header + attributes + outputs + (pass === 'sky' ? vertexSky : vertexWorld),
    fragment:
      define +
      header +
      fragment +
      (street ? marketGLSL() : '') +
      (survey ? (pass === 'land' ? groundGLSL : surveyGLSL) : '') +
      (softwareSampling && pass === 'land' ? '\n#define SHARED_MIP\n' : '') +
      main[pass],
  };
}

/** One shared vertex transform for direct light, reflection capture and the player's view. */
export function captureShader(depth: boolean, baked = false) {
  return {
    vertex:
      '#define DATED\n' +
      (baked ? '#define BAKED\n' : '') +
      header +
      attributes +
      instance +
      outputs +
      projection +
      `
uniform int face;
void main(){
  place(local,n,paint);
  local+=anchor.xyz;
  uv=st;
  kind=int(normalCode.w);
  ${
    depth
      ? 'gl_Position=vec4(lightSpace(local),1.);'
      : `
  vec3 q=local-eye;
  vec3 p=face==0?vec3(-q.z,-q.y,q.x):
         face==1?vec3(q.z,-q.y,-q.x):
         face==2?vec3(q.x,q.z,q.y):
         face==3?vec3(q.x,-q.z,-q.y):
         face==4?vec3(q.x,-q.y,q.z):vec3(-q.x,-q.y,-q.z);
  gl_Position=vec4(p.xy,p.z*1.00066-.20,p.z);`
  }
}
`,
    fragment:
      header +
      `
in vec3 local;
in vec3 n;
in vec4 paint;
in vec2 uv;
flat in int kind;
uniform sampler2D groveTex;
uniform sampler2D herbsTex;
uniform sampler2D coverTex;
uniform bool terrain;
out vec4 colour;
void main(){
  vec3 tex=paint.rgb;
  if(kind==11 || kind==13){
    vec4 leaf=kind==13?texture(groveTex,uv):texture(herbsTex,uv);
    if(leaf.a<.36)discard;
    tex*=leaf.rgb;
  }
  ${
    depth
      ? 'colour=vec4(0.);'
      : `
  if(terrain)tex=texture(coverTex,(local.xz-covering.xy)*covering.zw).rgb;
  if(kind==16||kind==17)tex=vec3(.21,.26,.29);
  colour=vec4(tex*(.61+.45*max(0.,dot(sun,normalize(n)))),1.);`
  }
}
`,
  };
}
