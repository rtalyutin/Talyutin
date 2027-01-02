import { cityObstacles, walkObstacles } from './studio-strelka-clearance.mjs';
import { atCrossing, span } from '../yaroslavl-walk/src/strelka/crossing.ts';
import { atTikhon } from '../yaroslavl-walk/src/strelka/tikhon.ts';
import { boundaryU } from '../yaroslavl-walk/src/strelka/rectory.ts';
import { atLyceum } from '../yaroslavl-walk/src/strelka/alignment.ts';
import { rows } from '../yaroslavl-walk/src/strelka/plan.ts';
import original from '../yaroslavl-walk/src/strelka/traces.json' with { type: 'json' };
import { descentPath } from '../yaroslavl-walk/src/strelka/trails.ts';

function combined(routes, keys) {
  const points = [...routes[keys[0]]];
  for (const next of keys.slice(1)) {
    const [start, ...rest] = routes[next];
    if (String(start) !== String(points.at(-1))) throw new Error('Unmatched approach ' + next);
    points.push(...rest);
  }
  return points;
}
const connections = [
  ['R01', 'R07', 'R02'],
  ['R03', 'R04', 'R05'],
  ['R08', 'R06'],
];
export const tip = [
  [806, -325],
  ...descentPath,
  [873, -404],
  [901, -464],
  [909, -580],
  [908, -705],
  [928, -835],
  [956.648, -895],
];
export function length(points) {
  let n = 0;
  for (let i = 1; i < points.length; i++) {
    const [x, y] = points[i - 1],
      [u, v] = points[i];
    n += Math.hypot(u - x, v - y);
  }
  return n;
}
export function march(routes, client, saveTrace = false) {
  function run(route, points, reverse, mode, measure) {
    const line = reverse ? points.toReversed() : points;
    const walker = client.start(...line[0], mode);
    const report = {
      route,
      mode,
      reverse,
      radius: client.radius,
      speed: walker.speed,
      steps: 0,
      distance: 0,
      tiers: [],
      stops: [],
      rise: 0,
      drift: 0,
    };
    const gauge = measure ? client.measure() : null;
    const trace = [];
    let last;
    function sample(target) {
      const { x, y, h, tier, reason } = walker.position();
      const miss = Math.hypot(x - target[0], y - target[1]);
      if (!last) report.start = { x, y, h, tier };
      if (last) {
        report.distance += Math.hypot(x - last.x, y - last.y);
        report.rise = Math.max(report.rise, Math.abs(h - last.h));
      }
      if (miss > 1e-5 || reason || !Number.isFinite(h)) {
        report.stops.push({ x, y, h, tier, reason: reason || 'off axis', target });
        return false;
      }
      report.drift = Math.max(report.drift, miss);
      if (report.tiers.at(-1) !== tier) report.tiers.push(tier);
      if (saveTrace) trace.push([x, y, h, tier === 'deck' ? 1 : 0]);
      gauge?.sample(x, y, h, tier);
      last = { x, y, h, tier };
      return true;
    }
    if (!sample(line[0])) return report;
    outer: for (let station = 1; station < line.length; station++) {
      const [a, b] = line[station - 1],
        [c, d] = line[station];
      const dx = c - a,
        dy = d - b,
        L = Math.hypot(dx, dy);
      // A 10 Hz frame is slower than the ordinary input loop and well
      // within each client's time cap. Only shorten the last step at a turn.
      const pace = walker.speed * 0.1;
      const count = Math.ceil(L / pace);
      for (let i = 1; i <= count; i++) {
        const s = Math.min(i * pace, L);
        const dt = (s - (i - 1) * pace) / walker.speed;
        walker.advance(dx / L, dy / L, dt);
        report.steps++;
        if (!sample([a + (dx * s) / L, b + (dy * s) / L])) break outer;
      }
    }
    if (saveTrace) report.trace = trace;
    if (gauge) Object.assign(report, gauge.result());
    report.end = last;
    return report;
  }
  const trials = [],
    links = [],
    controls = [];
  const joins = connections.map((items) => [items.join('+'), combined(routes, items)]);
  for (const mode of ['walk', 'run'])
    for (const reverse of [false, true]) {
      for (const [key, points] of Object.entries(routes)) {
        const trial = run(key, points, reverse, mode, true);
        trials.push(trial);
        // The untouched axes remain independent controls. An obstructed
        // start is a failed control, never a successful nearest-point jump.
        const source = original[key];
        const start = source.at(reverse ? -1 : 0);
        if (!client.open(...start)) {
          controls.push({
            route: key,
            mode,
            reverse,
            distance: 0,
            stops: [{ reason: 'start', target: start }],
          });
        } else {
          const control = run(key, source, reverse, mode, false);
          if (control.stops.length) {
            const { x, y, h, tier } = control.stops[0],
              gauge = client.measure();
            gauge.sample(x, y, h, tier);
            control.obstacle = gauge.result();
          }
          controls.push(control);
        }
      }
      for (const [key, points] of [...joins, ['spit', tip]])
        links.push(run(key, points, reverse, mode, true));
    }
  // Try to push through each obstacle from a free starting point. Keep
  // running at the maximal frame interval so the outer steps hit a corner.
  const [x, y] = routes.R06.at(-1);
  const contact = [
    ['door', routes.R02.at(-1), atLyceum(0, 8)],
    ['water', [x, y], [x + 5, y]],
    ['post', [rows[1].a[0] - 2.2, rows[1].a[1]], rows[1].a],
    ['fence', atTikhon(boundaryU - 2.7, -24), atTikhon(boundaryU + 2, -24)],
    ['rail', atCrossing(0, 10), atCrossing(span.edge + 2, 10.03)],
    ['pier', atCrossing(-span.edge - 2, 0), atCrossing(1, 8)],
  ];
  const blocked = contact.map(([kind, start, target]) => {
    const body = client.start(...start, 'run');
    const [u, v] = [target[0] - start[0], target[1] - start[1]];
    const distance = Math.hypot(u, v);
    let progress = 0,
      reason,
      prior = body.position(),
      obstacle;
    const gauge = client.measure();
    for (let i = 0; i < Math.ceil(distance / (body.speed * client.maxDelta)) + 2; i++) {
      body.advance(u / distance, v / distance, client.maxDelta);
      const next = body.position();
      const change = Math.hypot(next.x - prior.x, next.y - prior.y);
      gauge.sample(next.x, next.y, next.h, next.tier);
      if (!obstacle && (next.reason || change < body.speed * client.maxDelta - 0.00001)) {
        obstacle = gauge.result();
        reason = next.reason || obstacle.object;
      }
      prior = next;
      progress = Math.max(progress, ((next.x - start[0]) * u + (next.y - start[1]) * v) / distance);
    }
    return { kind, reason, obstacle, start, target, distance, progress, end: prior };
  });
  return { trials, links, blocked, controls };
}

export function throughAtlas(routes, environment, saveTrace = false) {
  const { streets, place, footSpeed, clearance } = environment;
  const [epoch] = streets.epochs;
  if (!epoch?.summer || streets.epochs.length !== 1) throw Error('Missing 1911 scene');
  return march(
    routes,
    {
      radius: clearance,
      maxDelta: 0.12,
      open: (x, y) => streets.walkable(x, y),
      measure: cityObstacles(streets, place, clearance),
      start(x, y, mode) {
        const view = { x, y, heading: 0, mode, tilt: 0, distance: 60 };
        if (!streets.find(view) || Math.hypot(view.x - x, view.y - y) > 1e-6)
          throw Error('Relocated ' + [x, y]);
        const speed = footSpeed(view);
        return {
          speed,
          position() {
            return {
              x: view.x,
              y: view.y,
              h: streets.floor(epoch, view.x, view.y, view.tier),
              tier: view.tier,
              reason: streets.walkable(view.x, view.y, 0, view.tier) ? null : 'blocked',
            };
          },
          advance(dx, dy, dt) {
            view.heading = (Math.atan2(dx, dy) * 180) / Math.PI;
            streets.move(view, 0, speed * dt);
          },
        };
      },
    },
    saveTrace
  );
}
export function throughWalk(routes, environment, saveTrace = false) {
  const { World, scene, pace, runPace, maxDelta, radius, eyeHeight, level } = environment;
  return march(
    routes,
    {
      radius,
      maxDelta,
      open: (x, y) => Boolean(environment.ground.safe(x, -y)),
      measure: walkObstacles(scene, radius, level),
      start(x, y, mode) {
        const body = new World(scene, { x, z: -y, yaw: 0, pitch: 0 });
        return {
          speed: mode === 'run' ? runPace : pace,
          position() {
            const { x, y, z } = body.pose;
            return {
              x,
              y: -z,
              h: y - eyeHeight,
              tier: body.onBridge ? 'deck' : 'ground',
              reason: body.limit && [body.limit, body.obstacle].filter(Boolean).join(' '),
            };
          },
          advance(dx, dy, dt) {
            body.look(Math.atan2(dx, dy) - body.pose.yaw, 0);
            body.step({ straight: 1, side: 0, turn: 0, tilt: 0 }, dt, mode);
          },
        };
      },
    },
    saveTrace
  );
}
