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

// The exporter also bakes the very same grain and relief into the glTF material.
export const timberShader = `float grain(vec2 uv) { return texture(noiseMap, (uv+.5)/256.).r - .5; }
float soft(vec2 uv) {
  vec2 w = fract(uv);
  return grain(floor(uv)+w*w*(3.-2.*w));
}

// A branch through the board displaces the annual rings and has its own
// darker heartwood and bark line. All distances are physical, in centimetres.
vec2 branch(vec2 xy, float r) {
  vec2 v=xy/r;
  float d=length(v*vec2(.65,1.))+.16*soft(v*2.7)+.035*grain(v*16.);
  float heart=1.-smoothstep(.65,.94,d);
  float bark=1.-smoothstep(.01,.14,abs(d-.88));
  return vec2(exp(-d*d*.29)*r, (1.+.21*sin(d*29.)+.28*soft(v*10.))*heart+.73*bark);
}

// Return sRGB colour and relief (in cm). Evaluate the same solid wood at
// the two ends, both faces and around the curved edges, without planar seams.
vec4 timber(vec3 p, vec3 tint, int finish) {
  vec2 point = p.xz + (p.y-1.)*vec2(.67,-.29);
  vec2 knot = branch(point-vec2(-10.2,9.7),.64)
            + branch(point-vec2(23.8,4.7),.47)
            + branch(point-vec2(-18.7,12.67),.27);
  vec2 centre=vec2(7.4+.021*p.x+.48*sin(p.x*.109), -6.8+.022*p.x-.36*cos(p.x*.19));
  vec2 trunk=(p.zy-centre)*vec2(.83,1.);
  float flow=soft(p.xz*vec2(.14,.43))+.33*soft(p.xy*vec2(.37,1.4));
  float radius=length(trunk)+.13*flow-.96*knot.x;
  radius+=.062*soft(vec2(radius*2.,p.x*.22))+.011*grain(p.zy*8.+p.x*.5);
  float age=radius*3.22+.42*soft(vec2(radius*1.5,.04*p.x))+.23*sin(4.1*radius);
  float fade=1.-smoothstep(.26,.86,fwidth(age));
  float wave=sin(age*6.28318);
  float latewood=mix(.28,smoothstep(.15,.98,wave),fade);
  float line=mix(.1,smoothstep(.89,.998,wave),fade);

  // Lighter spring wood, long fibres, short ray flecks and small open pores.
  float along=radius+.013*soft(vec2(p.x*1.1,radius*6.));
  float micro=1.-smoothstep(.028,.12,fwidth(along));
  float streak=grain(vec2(p.x*.14,along*17.));
  float fibre=grain(vec2(p.x*.67,along*48.));
  float pores=smoothstep(.21,.45,grain(vec2(p.x*3.5,along*56.)));
  float rays=grain(vec2(p.x*7.,along*19.));
  float broad=soft(vec2(p.x*.055,radius*1.05));
  float flecks=(.16*fibre-.105*pores+.06*rays)*micro;
  float value=.059-.114*latewood-.052*line+.055*flow+.21*broad+
              .145*streak*(.32+.68*fade)+flecks-.29*knot.y;
  vec3 gain=finish==8 ? vec3(1.47,1.67,1.53) :
            tint.r>.9 ? vec3(.44,.49,.55) : vec3(.86,1.03,1.32);
  if(finish==8) value+=.082*streak+.032*soft(vec2(.12*p.x,along*7.));
  float relief=.00195*latewood+.0028*line+.0026*streak+
               micro*(.0032*fibre-.003*pores)-.006*knot.y;
  return vec4(tint*clamp(vec3(1.)+gain*value,.27,1.85),relief);
}
`;

export const fragment = (fast) => `#version 300 es
precision highp float;
precision highp sampler2DShadow;
in vec3 p, n, base;
flat in int kind;
out vec4 outColor;
uniform mat4 sun;
uniform vec3 light, eye;
uniform sampler2D noiseMap;
uniform sampler2DShadow shadowMap;
uniform float span, level, shadowSpan;
uniform bool detail, closeup;
const bool fast = ${fast};
uniform vec3 props[32];
uniform int propCount;

${timberShader}
float random(vec2 p) { return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715)))); }

// Surface gradient bump mapping is independent of UV charts and tangents.
vec3 bump(vec3 n, float h) {
  vec3 dx=dFdx(p),dy=dFdy(p);
  vec3 u=cross(dy,n),v=cross(n,dx);
  float det=dot(dx,u);
  vec3 grad=dFdx(h)*u+dFdy(h)*v;
  return normalize(n-sign(det)*grad/max(abs(det),1e-8));
}

float shadow(vec3 normal, float diffuse) {
  float bias=shadowSpan/2048.;
  vec3 q = (sun * vec4(p + normal*bias*.66,1.)).xyz*.5+.5;
  if (max(abs(q.x-.5),abs(q.y-.5))>.48 || diffuse<.001) return 1.;
  q.z-=bias*.0013;
  if (fast) return texture(shadowMap,q);
  float angle = 6.283*random(gl_FragCoord.xy);
  vec2 stepDir = vec2(cos(angle),sin(angle));
  float penumbra = kind==3 || kind==7 ? 1.55 : closeup ? .059 : detail ? .17 : .32;
  float sum = 0.;
  vec2 slope = vec2(dot(normal,vec3(sun[0][0],sun[1][0],sun[2][0])),
    dot(normal,vec3(sun[0][1],sun[1][1],sun[2][1])))*shadowSpan*shadowSpan/800./max(diffuse,.12);
  for(int i=0;i<16;i++){
    float r = sqrt((float(i)+.5)/16.)*penumbra;
    vec2 shift = stepDir*r/shadowSpan;
    sum+=texture(shadowMap,vec3(q.xy+shift,q.z+clamp(dot(slope,shift),-.004,.004)));
    stepDir=mat2(-.73737,.67549,-.67549,-.73737)*stepDir;
  }
  return sum/16.;
}

// Studio window, ceiling diffuser and narrow rim light in reflection space.
vec3 studio(vec3 R) {
  vec3 env=mix(vec3(.092,.074,.061),vec3(.29,.34,.4),smoothstep(-.44,.76,R.y));
  float strip=exp(-19.*abs(R.y-.33*R.x+.05))*smoothstep(-.15,.42,R.z);
  float box=smoothstep(.74,.988,dot(R,normalize(vec3(-.84,.39,-.32))));
  float rim=smoothstep(.87,.996,dot(R,normalize(vec3(.64,.62,-.42))));
  float roof=smoothstep(.72,.963,R.y);
  return env+vec3(.83,.9,1.)*(strip*.62+box*.78+roof*.48)+vec3(1.,.88,.75)*rim;
}

float steelContact(vec3 normal) {
  vec3 d=vec3(closeup?1.14-p.x:span+.11+(detail?3.:0.)-abs(p.x),
    p.y+.15-sign(p.y)*level,p.z-.25);
  float front=max(0.,d.x-.09);
  float top=max(d.y-.145,0.);
  float occ=0.;
  if (d.x>=.045 && d.y>0. && d.z>-.12){
    occ=.35*(1.-abs(normal.x))*exp(-5.*front)
      +.36*(1.-abs(normal.y))*exp(-3.2*top)
      +.24*(1.-abs(normal.z))*exp(-3.*abs(d.z));
  }
  if(kind==2) {
    float gap=abs(d.z+.025);
    float screw=length(d.xy-vec2(1.22,5.72));
    occ+=.54*exp(-16.*(gap+abs(screw-.36)));
    float head=min(abs(d.z-2.4),abs(d.z-11.9));
    occ+=.54*exp(-16.*(abs(d.y+.065)+abs(length(vec2(head,d.x-1.22))-.36)));
  }
  return 1.-min(.7,occ);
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
  vec3 face=N;
  vec3 c = base;
  float spec=.065;
  float power=24.;
  float micro=grain((p.xy+p.z*vec2(.49,1.))*7.);
  float rough=.5;
  float glaze=0.;
  float AO=1.;
  bool steel=kind==2 || kind==13 || kind==14;
  bool plank=kind==1 || kind==8;
  if(plank) {
    vec3 local=p;
    local.y-=sign(p.y)*level;
    vec4 wood=timber(local,base,kind);
    float endgrain=smoothstep(.35,.99,abs(N.x));
    c=wood.rgb*mix(vec3(1.),vec3(.87,.83,.8),endgrain);
    if(!fast) N=bump(N,wood.a*.94);
    spec=.099-wood.a*6.;
    power=46.;
    glaze=.07;
    if(!detail) {
      vec2 d=max(vec2(span-abs(p.x),local.y-1.23),vec2(0.));
      AO-=.31*exp(-length(d)*4.3);
    }
  } else if (steel) {
    vec2 sampleAt=(p.xy+vec2(.73,.45)*p.z);
    float grit=grain(sampleAt*26.)*.73+grain(sampleAt*46.)*.38;
    float coverage=1.-smoothstep(.032,.16,length(fwidth(p)));
    float peel=grain(sampleAt*8.)*.51+grit;
    float paint=coverage*peel;
    if(!fast) N=bump(N,paint*(kind==13 ? .002 : .0038));
    c*=1.+paint*.074;
    rough=(kind==13 ? .28 : .46)+paint*.11;
    power=92.-rough*75.;
    spec=kind==14?.045:.26;
    AO=kind==14?.63:steelContact(face);
    glaze=kind==14?.02:kind==13?.53:.35;
  } else if (kind==3) {
    vec2 uv=abs(N.x)>.8?p.zy:abs(N.y)>.8?p.xz:p.xy;
    c*=1.+.041*grain(uv*.25)+.032*grain(uv*.05)+.049*micro;
    spec=.01;
  } else if (fast && kind==4) {
    c*=1.+.11*micro;
  } else if (kind==4) {
    vec2 st=(p.xy+p.z*vec2(.29,.83))*vec2(41.,39.);
    float weave=sin(st.x)*cos(st.y)*(1.-smoothstep(1.7,5.,length(fwidth(st))));
    c*=1.+.14*micro+.064*grain(p.xy*vec2(4.,.7))+.1*weave;
    c+=.08*pow(1.-abs(dot(N,V)),3.);
    if(!fast) N=bump(N,.009*micro+.0025*weave);
  } else if (fast && (kind==5 || kind==16)) {
    c+=.026;
  } else if (kind==5 || kind==16) {
    float cloud=grain(p.xy*1.3+p.z*.66);
    float speck=grain((p.xy-p.z*.47)*11.);
    float grit=smoothstep(.29,.49,speck+.21*cloud);
    float grooves=sin(28.*p.y+cloud*.62);
    float porous=kind==16 ? 1. : .31;
    c*=1.+porous*(.046*micro+.036*cloud-.23*grit+.015*grooves);
    if(!fast) N=bump(N,porous*(.006*speck+.002*grooves-.011*grit));
    spec=.18; power=94.; glaze=.145;
  } else if(kind==6) {
    c*=1.+.09*micro+.105*grain(p.xy*.68);
    c+=vec3(.14,.16,.031)*max(-dot(N,light),0.);
    glaze=.04; spec=.18; power=53.;
  } else if(fast && kind==15) {
    c*=1.+.12*grain(vec2(p.x*.08,p.z*1.1+p.y));
  } else if(kind==15) {
    float bend=soft(p.xz*vec2(.1,.45));
    float cut=.81*p.z+.54*p.y+.24*bend;
    c*=1.+.22*grain(vec2(p.x*.08,cut))+.128*grain(vec2(.2*p.x,cut*11.))+.046*bend;
    spec=.095;
  } else if(kind==17) {
    c*=1.+.14*micro;
    if(!fast) N=bump(N,.029*micro);
    glaze=.047;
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
  float NdotL = max(dot(N,light),0.);
  float sunLevel=detail ? .72 : windowLight(p.xy-p.z*light.xy/light.z);
  float visibility=shadow(face,max(dot(face,light),0.));
  vec3 sky=mix(vec3(.32,.25,.19),vec3(.66,.73,.81),N.y*.5+.5);
  sky+=.065*max(0.,N.z)+.06*max(0.,-N.x);
  float direct = sunLevel*visibility;
  vec3 H=normalize(light+V);
  float specular=spec*pow(max(dot(H,N),0.),power)*visibility;
  specular+=spec*.4*pow(max(dot(N,normalize(vec3(-.92,.1,.38)+V)),0.),power*.52);
  vec3 diffuse=sky*occlusion + vec3(1.09,.92,.72)*direct*NdotL*mix(.55,1.,occlusion);
  if(steel) {
    float falloff=.69+.31*smoothstep(-.8,7.6,p.y-sign(p.y)*level+.16*p.z);
    diffuse*=mix(.67,.87,falloff)*falloff;
  }
  vec3 value=c*sqrt(diffuse*AO)+specular*vec3(1.,.945,.84)*AO;
  if(glaze>0.){
    vec3 R=reflect(-V,N);
    float grazing=pow(max(0.,1.-abs(dot(N,V))),3.);
    vec3 env=studio(R);
    float strength=glaze*(.8+1.57*grazing);
    if(steel) strength*=(1.34-rough)*(.97-.48*base.r);
    value+=strength*env*occlusion*AO;
  }
  if(kind==10 || kind==12) value=c;
  float shoulder=steel || plank || kind==5 || kind==16 ? .773 : .87;
  value=min(value,shoulder)+(1.-shoulder)*(1.-exp(-max(vec3(0.),value-shoulder)/(1.-shoulder)));
  outColor=vec4(value+.012*(random(gl_FragCoord.yx)-.5),1.);
}`;
