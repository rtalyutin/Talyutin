import type { Heights } from './contract.ts';
import { groundLevel } from './ground.ts';

export const visitorCount = 4;
type Four = [number, number, number, number];
export type Visitor = { origin: Four; motion: Four; left: Four; right: Four };

// Two straight stretches joined tangentially by semicircles. The walkers
// keep their spacing and turn at the same time along concentric arcs.
function loop(distance: number, length: number, r: number, side: number) {
  const corner = Math.PI * r;
  const lap = 2 * (length + corner);
  const a = ((distance % lap) + lap) % lap;
  const radius = r + side;
  if (a < length) return { u: length - a, v: -radius, angle: Math.PI };
  if (a < length + corner) {
    const phi = (a - length) / r;
    return { u: -radius * Math.sin(phi), v: -radius * Math.cos(phi), angle: Math.PI - phi };
  }
  if (a < 2 * length + corner) return { u: a - length - corner, v: radius, angle: 0 };
  const phi = (a - 2 * length - corner) / r;
  return { u: length + radius * Math.sin(phi), v: radius * Math.cos(phi), angle: -phi };
}
function track(index: number, time: number) {
  if (index === 3) {
    const path = loop(time * 1.22 + 27, 43, 1.35, 0);
    return { x: 747 + path.u, z: 385.4 + path.v, heading: Math.PI / 2 - path.angle };
  }
  const reading = index === 2;
  const path = loop(time * 1.115 + 26.65, 43, 1.62, index === 0 ? 0.493 : -0.493);
  const side = reading ? 7.46 : path.u - 5;
  const front = reading ? 1.64 : 5.03 + path.v;
  return {
    x: 746.37275 + 0.53427 * side + 0.845313 * front,
    z: 353.97836 - 0.845313 * side + 0.53427 * front,
    heading: reading ? -0.264 : Math.atan2(0.53427, -0.845313) - path.angle,
  };
}

// Solve a two-bone chain between hip and ankle. The planted foot moves
// backwards at ground speed while the other toe lifts and swings forward.
function leg(t: number, hip: number, cycle: number): Four {
  const time = t % 1;
  const push = 0.53;
  const swing = Math.max(0, (time - push) / (1 - push));
  const lift = Math.sin(swing * Math.PI);
  const reach = cycle * (push * 0.5 - time + swing - Math.sin(swing * 2 * Math.PI) / (2 * Math.PI));
  const down = hip - 0.087 - 0.122 * lift * lift;
  const d = Math.min(0.83, Math.hypot(reach, down));
  const angle = Math.atan2(reach, down);
  const bend = Math.acos(Math.min(1, d / 0.833));
  return [
    angle + bend,
    angle - bend,
    0.39 * lift * Math.cos(swing * Math.PI),
    -0.28 * Math.cos(time * 2 * Math.PI),
  ];
}
export function visitorPose(index: number, time: number, heights: Heights): Visitor {
  const { x, z, heading } = track(index, time);
  const y = groundLevel(heights, x, z);
  if (y === null) throw new Error('Вне рельефа сада.');
  const origin: Four = [x, y, z, heading];
  const scale = [0.935, 1.008, 0.985, 1.038][index];
  if (index === 2) {
    const motion: Four = [
      -0.006 + 0.003 * Math.sin(1.63 * time),
      0.006 * Math.cos(time * 0.73),
      0.061 * Math.sin(time * 0.712),
      scale,
    ];
    return { origin, motion, left: [0.022, -0.032, 0, 0], right: [-0.042, -0.067, 0, 0] };
  }
  const speed = index === 3 ? 1.22 : 1.115;
  const stride = index === 0 ? 1.134 : index === 1 ? 1.279 : 1.341;
  const t = ((time * speed) / stride + index * 0.287) % 1;
  const dy = -0.048 - 0.022 * Math.cos(4 * Math.PI * t);
  const tilt = 0.023 * Math.sin(t * 2 * Math.PI);
  const glance =
    (index === 0 ? 0.21 : index === 1 ? -0.22 : 0) + 0.129 * Math.sin(0.94 * time + index * 0.33);
  return {
    origin,
    motion: [dy, tilt, glance, scale],
    left: leg(t, 0.92 + dy, stride / scale),
    right: leg(t + 0.5, 0.92 + dy, stride / scale),
  };
}

export const jointShader = `
uniform vec4 visitorOrigin;
uniform vec4 motion;
uniform vec4 leftLeg;
uniform vec4 rightLeg;
uniform int actor;
uniform bool casting;
mat2 turn(float a){
  float s=sin(a),c=cos(a);
  return mat2(c,-s,s,c);
}
void articulate(inout vec3 p,inout vec3 normal){
  int part=int(st.x*16.+.5);
  vec4 chain=(part%2==0?leftLeg:rightLeg);
  float balance=motion.y;
  if(part==1){
    mat2 glance=turn(motion.z);
    p.xz=glance*p.xz;
    normal.xz=glance*normal.xz;
    if(actor==2){
      mat2 nod=turn(-.33+.03*sin(time*1.27));
      p.yz=nod*(p.yz-vec2(1.491,0.))+vec2(1.491,0.);
      normal.yz=nod*normal.yz;
    }
  }else if(part>=2 && part<=5){
    mat2 thigh=turn(chain.x);
    mat2 shin=turn(chain.y);
    vec2 knee=vec2(.92,0.)+thigh*vec2(-.412,0.);
    if(part<4){
      mat2 bone=shin*(1.-st.y)+thigh*st.y;
      p.yz=knee+bone*(p.yz-vec2(.508,0.));
      normal.yz=bone*normal.yz;
    }else{
      vec2 ankle=knee+shin*vec2(-.421,0.);
      p.yz=ankle+turn(chain.z)*(p.yz-vec2(.087,0.));
      normal.yz=turn(chain.z)*normal.yz;
    }
  }else if(part==6||part==7){
    mat2 swing=turn(chain.w);
    p.yz=swing*(p.yz-vec2(1.375,0.))+vec2(1.375,0.);
    normal.yz=swing*normal.yz;
  }else if(part==8){
    float hem=1.-smoothstep(.07,.87,p.y);
    float forward=point.x<0.?leftLeg.x:rightLeg.x;
    float fold=hem*(.221*max(0.,sin(forward))+.022*sin(time*6.175+point.x*7.));
    p.z+=fold*smoothstep(-.2,.23,point.z);
    p.y+=hem*(.042+.011*sin(11.*point.x+time*4.));
  }
  p.x+=balance*smoothstep(.04,.94,p.y);
  p.y+=motion.x;
  p*=motion.w;
  p.xz=turn(visitorOrigin.w)*p.xz;
  normal.xz=turn(visitorOrigin.w)*normal.xz;
}
`;
