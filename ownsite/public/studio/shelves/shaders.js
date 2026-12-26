export const shadowVertex = `#version 300 es
layout(location=0) in vec3 position;
uniform mat4 sun;
void main() { gl_Position = sun * vec4(position,1.); }`;

export const shadowFragment = `#version 300 es
precision highp float;
void main() {}`;

export const vertex = `#version 300 es
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal;
layout(location=2) in vec3 color;
layout(location=3) in float surface;
uniform mat4 camera;
out vec3 p, n, base;
flat out int kind;
void main() {
  p = position;
  n = normal;
  base = color;
  kind = int(surface);
  gl_Position = camera * vec4(position,1.);
}`;

// All patterns are in centimetres on the mesh. The board keeps the same grain
// scale as its cut length changes. The small noise lookup is made locally.
export const fragment = `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 p, n, base;
flat in int kind;
out vec4 outColor;
uniform mat4 sun;
uniform vec3 light, eye;
uniform sampler2D noiseMap;
uniform sampler2DShadow shadowMap;
uniform float span, level;
uniform bool detail, fast;
uniform vec3 props[32];
uniform int propCount;

float grain(vec2 uv) { return texture(noiseMap, (uv+.5)/256.).r - .5; }
float random(vec2 p) { return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715)))); }

float timber(vec3 p) {
  // Longitudinal fibres, curved growth rings and a subtle irregular cut on the end grain.
  float longWave = grain(p.xz*vec2(.045,.15));
  float bend = .27*longWave + .12*grain(p.xy*vec2(.15,.43)) + .07*sin(.35*p.x+.65*p.z);
  float cut = length(vec2((p.z-3.8)*.72,p.y+5.4+bend));
  float ring = cut*2.7 + .28*grain(vec2(.07*p.x,cut)) + .03*p.x;
  float bands = sin(ring*6.28);
  float pixel=fwidth(cut);
  float fine = grain(vec2(p.x*.49,cut*36.)) * (1.-smoothstep(.025,.135,pixel));
  float fibre = grain(vec2(p.x*.07,cut*13.)) * (1.-smoothstep(.085,.28,pixel));
  float wide = grain(vec2(p.x*.04,cut*1.5));
  float stripe = (.035*bands - .095*smoothstep(.72,1.,bands))*(1.-smoothstep(.08,.26,pixel));
  return stripe + .105*fibre + .085*fine + .17*wide + .07*longWave;
}

float shadow(vec3 normal, float diffuse) {
  vec3 q = (sun * vec4(p + normal*.075,1.)).xyz*.5+.5;
  if (max(abs(q.x-.5),abs(q.y-.5))>.48 || diffuse<.001) return 1.;
  q.z-=.00017;
  if (fast) return texture(shadowMap,q);
  float angle = 6.283*random(gl_FragCoord.xy);
  vec2 stepDir = vec2(cos(angle),sin(angle));
  // A larger light source casts a soft shadow on the wall behind the product.
  float penumbra = kind==3 || kind==7 ? 1.55 : .32;
  float sum = 0.;
  for(int i=0;i<16;i++){
    float r = sqrt((float(i)+.5)/16.)*penumbra;
    vec2 shift = stepDir*r/210.;
    float dz = dot(normal,vec3(sun[0][0],sun[1][0],sun[2][0])*shift.x+
      vec3(sun[0][1],sun[1][1],sun[2][1])*shift.y)*55.125/max(diffuse,.12);
    sum+=texture(shadowMap,vec3(q.xy+shift,q.z+clamp(dz,-.004,.004)));
    stepDir=mat2(-.73737,.67549,-.67549,-.73737)*stepDir;
  }
  return sum/16.;
}

float windowLight(vec2 uv){
  // A band of sun through the frame of a tall window.
  uv.x-=.48*uv.y;
  uv.y+=.21*uv.x;
  float aperture = smoothstep(-82.,-56.,uv.x)*(1.-smoothstep(24.,38.,uv.x));
  float bars = smoothstep(0.,6.,abs(uv.x+32.))*smoothstep(-2.,6.,abs(uv.y-37.));
  return .27+.73*aperture*(.35+.65*bars);
}

float contact(vec3 v) {
  // Soft occlusion near the junction of the wall and the board.
  vec3 d=abs(v-vec3(0.,1.,7.25))-vec3(span,1.,7.);
  float dist=length(max(d,vec3(0.)));
  return 1.-.53*exp(-.48*dist)-.18*exp(-.07*dist);
}

float ambientContact() {
  float shade=0.;
  for(int i=0;i<propCount;i++) {
    vec3 v=p-props[2*i];
    if(abs(v.y)>3.) continue;
    vec3 shape=props[2*i+1];
    vec2 d=max(abs(v.xz)-shape.xy,vec2(0.));
    float r=shape.z>0. ? max(0.,length(v.xz/shape.xy)-1.)*shape.x : length(d);
    shade=max(shade,.61*exp(-1.3*r-1.6*abs(v.y)) + .2*exp(-.51*r-.9*abs(v.y)));
  }
  return 1.-shade;
}

void main() {
  vec3 N=normalize(n);
  vec3 V=normalize(eye-p);
  if(dot(N,V)<0.) N=-N;
  float NdotL = max(dot(N,light),0.);
  vec3 c = base;
  float spec=.065;
  float power=24.;
  float micro=grain((p.xy+p.z*vec2(.49,1.))*7.);
  if(kind==1 || kind==8) {
    vec3 local=p;
    local.y-=sign(p.y)*level;
    float g=timber(local);
    c*=1.+g*(kind==8 ? 1.65 : base.r>.95 ? .28 : 1.);
    spec=.14+g*.18; power=34.;
  } else if (kind==2) {
    spec=.39; power=58.;
    c+=.105*pow(1.-abs(dot(N,V)),3.);
    if (detail) {
      vec3 R=reflect(-V,N);
      float strip=pow(max(0.,dot(R,normalize(vec3(.64,.62,-.42)))),11.);
      c+=.22*strip+.036*max(0.,R.y);
    }
  } else if (kind==3) {
    vec2 uv=abs(N.x)>.8?p.zy:abs(N.y)>.8?p.xz:p.xy;
    c*=1.+.041*grain(uv*.25)+.032*grain(uv*.05)+.049*micro;
    spec=.01;
  } else if (kind==4) {
    c*=1.+.12*micro+.052*grain(p.xy*vec2(4.,.7));
    c+=.08*pow(1.-abs(dot(N,V)),3.);
  } else if (kind==5) {
    spec=.32; power=90.;
  } else if(kind==6) {
    c+=vec3(.11,.12,.028)*max(-dot(N,light),0.);
  } else if(kind==7) {
    vec2 uv=vec2(p.x/18.,(p.y+39.)/9.);
    uv.x+=mod(floor(uv.y),2.)*.5;
    c*=1.+.085*grain(floor(uv)+.1);
    vec2 delta=(.5-abs(fract(uv)-.5))*vec2(18.,9.);
    float edge=min(delta.x,delta.y);
    c*=.81+.19*smoothstep(.06,.18,edge);
    c+=.065*(1.-smoothstep(.08,.32,abs(edge-.22)));
    spec=.18; power=45.;
  } else if(kind==9) {
    c*=1.+grain(vec2(p.y*18.,p.x*.1))*.13;
  } else if(kind==11) {
    float row=floor(p.z/18.);
    vec2 uv=vec2(p.x/117.+row*.47,p.z/18.);
    vec2 edge=(.5-abs(fract(uv)-.5))*vec2(117.,18.);
    c*=.77+.23*smoothstep(.02,.2,min(edge.x,edge.y));
    c*=1.+.14*grain(floor(uv))+.08*grain(vec2(.07*p.x,4.*p.z));
    spec=.08;
  } else if(kind==12) {
    vec3 R=reflect(-V,N);
    vec2 frame=vec2(R.x+.64,R.y+.08);
    float pane=(1.-smoothstep(.21,.26,abs(frame.x)))*(1.-smoothstep(.55,.65,abs(frame.y)));
    c=mix(vec3(.58,.51,.46),vec3(.87,.86,.81),smoothstep(-.7,.3,R.y));
    c+=vec3(.24,.25,.29)*pane*smoothstep(.002,.04,abs(frame.x));
    spec=.06;
  }
  float occlusion=1.;
  if ((kind==3 || kind==7) && span>0.) {
    occlusion=contact(p-vec3(0.,level,0.));
    if(level>0.) occlusion*=contact(p+vec3(0.,level,0.));
  } else if(!detail) {
    occlusion-=.16*exp(-abs(p.z)*.62);
    if(!fast) occlusion*=ambientContact();
  }
  float sunLevel=detail ? .82 : windowLight(p.xy-p.z*light.xy/light.z);
  float visibility=shadow(N,NdotL);
  vec3 sky=mix(vec3(.32,.25,.19),vec3(.66,.73,.81),N.y*.5+.5);
  sky+=.065*max(0.,N.z)+.06*max(0.,-N.x);
  float direct = sunLevel*visibility;
  vec3 H=normalize(light+V);
  float specular=spec*pow(max(dot(H,N),0.),power)*visibility;
  specular+=spec*.4*pow(max(dot(N,normalize(vec3(-.92,.1,.38)+V)),0.),power*.52);
  vec3 diffuse=sky*occlusion + vec3(1.09,.92,.72)*direct*NdotL*mix(.55,1.,occlusion);
  vec3 value=c*sqrt(diffuse)+specular*vec3(1.,.945,.84);
  if(kind==10 || kind==12) value=c;
  // Gentle shoulder for white hardware and ceramic highlights.
  value=min(value,.87)+.13*(1.-exp(-max(vec3(0.),value-.87)*7.5));
  outColor=vec4(value+.012*(random(gl_FragCoord.yx)-.5),1.);
}`;
