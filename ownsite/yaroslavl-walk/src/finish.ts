import type { Allocate } from './garden.ts';
import { pipeline } from './pipeline.ts';
import type { Vec3 } from './contract.ts';
import { type View, fieldOfView, near, far } from './camera.ts';

// Reconstruct eye-space positions from the actual walk projection. Mip-free
// depth samples preserve small creases under the cornices and on the ground.
const vertex = `
out vec2 uv;
void main(){
  uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(uv*2.-1.,0.,1.);
}`;
const fragment = `
precision highp float;
precision highp sampler2D;
in vec2 uv;
out vec4 colour;
uniform sampler2D source;
uniform sampler2D depth;
uniform vec2 pixel;
uniform vec2 halfView;
uniform vec2 planes;
uniform vec3 sunlight;
vec3 scatter(vec3 base){
  vec2 path=sunlight.xy-uv;
  float distanceToSun=length(path*halfView*2.);
  if(sunlight.z<=.0||distanceToSun>1.17)return base;
  float angle=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  const int count=AO_TAPS;
  float shafts=0.;
  for(int i=0;i<count;i++){
    float s=(float(i)+angle)/float(count);
    vec2 p=uv+path*(s*.76);
    float d=textureLod(depth,p,0.).x;
    float clear=smoothstep(.9996,.99999,d);
    shafts+=clear*(1.-s*.67);
  }
  float glow=shafts/float(count);
  glow*=sunlight.z*(1.-smoothstep(.0,1.17,distanceToSun));
  return base+(1.-base)*glow*vec3(.39,.288,.175);
}
vec3 position(vec2 p){
  float d=texture(depth,p).x;
  float z=planes.x*planes.y/(planes.y*(1.-d)+planes.x*d);
  return vec3((p*2.-1.)*halfView,1.)*z;
}
vec3 slope(vec2 p,vec3 centre){
  vec3 a=position(uv+p)-centre,b=centre-position(uv-p);
  return abs(a.z)<abs(b.z)?a:b;
}
float ambient(){
  vec3 centre=position(uv);
  if(centre.z>112.) return 1.;
  vec3 a=slope(vec2(pixel.x,0.),centre),b=slope(vec2(0.,pixel.y),centre);
  vec3 normal=normalize(cross(b,a));
  float scale=2.*pixel.y*halfView.y*centre.z;
  float radius=clamp(1.34/scale,5.,62.);
  const int count=AO_TAPS;
  float sum=0.;
  // Interleave tap directions so a distant post cannot print a
  // second silhouette on the wall behind it.
  float angle=6.2831853*fract(52.982*.99996*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(cos(angle),sin(angle));
  for(int i=0;i<count;i++){
    float s=(float(i)+.5)/float(count);
    vec3 other=position(uv+pixel*dir*(1.55+radius*s*s));
    vec3 ray=other-centre;
    float dist=length(ray);
    float face=max(0.,dot(normal,ray)-.36*scale-.004)/max(.001,dist);
    sum+=max(.0,face-.068)*(1.-smoothstep(.15,1.55,dist));
    dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
  }
  return 1.-min(.364,1.61*sum/float(count))*(1.-smoothstep(68.,112.,centre.z));
}
float lum(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 tap(vec2 d){return texture(source,uv+pixel*d).rgb;}
void main(){
  vec3 centre=tap(vec2(0.));
  vec3 nw=tap(vec2(-1.,1.)),ne=tap(vec2(1.,1.)),sw=tap(vec2(-1.,-1.)),se=tap(vec2(1.,-1.));
  float l=lum(centre);
  float a=lum(nw),b=lum(ne),c=lum(sw),d=lum(se);
  float low=min(l,min(min(a,b),min(c,d))),high=max(l,max(max(a,b),max(c,d)));
  vec3 soft=(nw+ne+sw+se)*.25;
  vec3 rgb=centre;
  if(high-low>max(.048,high*.095)){
    vec2 dir=vec2(c+d-a-b,a+c-b-d);
    float damp=max(.008,.028*(a+b+c+d));
    dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+damp),vec2(-5.),vec2(5.));
    vec3 shortSpan=.5*(tap(dir*.1667)+tap(-dir*.1667));
    vec3 longSpan=.5*shortSpan+.25*(tap(.5*dir)+tap(-.5*dir));
    vec3 edge=(lum(longSpan)<low||lum(longSpan)>high)?shortSpan:longSpan;
    rgb=mix(centre,edge,.79);
  }else{
    rgb+=.19*(centre-soft);
  }
  rgb=scatter(rgb*ambient());
  vec2 axis=uv-.5;
  float vignette=1.-.225*dot(axis,axis);
  float t=smoothstep(.09,.79,lum(rgb));
  rgb=mix(vec3(lum(rgb)),rgb,.878+.086*t);
  rgb*=mix(vec3(.949,1.006,1.057),vec3(1.035,1.008,.984),t)*vignette;
  rgb+=vec3(.011,.013,.018)*(1.-t);
  colour=vec4(rgb,1.);
}`;

/** Reuse one colour/depth pair and release it if the enhanced visit is discarded. */
export function finishPass(gl: WebGL2RenderingContext, allocate: Allocate, coarse: boolean) {
  const program = allocate(
    pipeline(gl, 'finish', { vertex, fragment: '#define AO_TAPS ' + (coarse ? 6 : 14) + '\n' + fragment }),
    (p) => gl.deleteProgram(p)
  );
  const frame = allocate(gl.createFramebuffer(), (f) => gl.deleteFramebuffer(f));
  const vao = allocate(gl.createVertexArray(), (v) => gl.deleteVertexArray(v));
  const texture = (filter: number) => {
    const tex = allocate(gl.createTexture(), (t) => gl.deleteTexture(t));
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  };
  const colour = texture(gl.LINEAR),
    depth = texture(gl.NEAREST);
  const loc = (name: string) => gl.getUniformLocation(program, name);
  gl.useProgram(program);
  gl.uniform1i(loc('source'), 0);
  gl.uniform1i(loc('depth'), 1);
  gl.uniform2f(loc('planes'), near, far);
  const sunlight = loc('sunlight');
  const pixel = loc('pixel'),
    half = loc('halfView');
  let width = 0,
    height = 0;
  return {
    prepare() {
      const w = gl.drawingBufferWidth,
        h = gl.drawingBufferHeight;
      if (w === width && h === height) return frame;
      const t = gl.TEXTURE_2D;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, frame);
      gl.bindTexture(t, colour);
      gl.texImage2D(t, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t, colour, 0);
      gl.bindTexture(t, depth);
      gl.texImage2D(t, 0, gl.DEPTH_COMPONENT24, w, h, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, t, depth, 0);
      const ready = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      if (!ready) throw new Error('Видеопамяти для режима «Ультра» недостаточно.');
      const lens = Math.tan((fieldOfView * Math.PI) / 360);
      gl.useProgram(program);
      gl.uniform2f(half, (lens * w) / h, lens);
      gl.uniform2f(pixel, 1 / w, 1 / h);
      width = w;
      height = h;
      return frame;
    },
    draw(view: View, sun: Vec3) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.disable(gl.DEPTH_TEST);
      gl.disable(gl.CULL_FACE);
      gl.useProgram(program);
      const m = view.clip;
      const project = (i: number) => m[i] * sun[0] + m[i + 4] * sun[1] + m[i + 8] * sun[2];
      const z = project(3);
      if (z > 0.27) {
        const x = 0.5 + (0.5 * project(0)) / z,
          y = 0.5 + (0.5 * project(1)) / z;
        const fade = Math.max(0, Math.min(1, (0.665 - Math.max(Math.abs(x - 0.5), Math.abs(y - 0.5))) * 5.5));
        gl.uniform3f(sunlight, x, y, fade);
      } else gl.uniform3f(sunlight, 0, 0, 0);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, colour);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, depth);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.enable(gl.DEPTH_TEST);
    },
  };
}
