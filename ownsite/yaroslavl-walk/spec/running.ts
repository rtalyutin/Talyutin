import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { readScene } from '../src/contract.ts';
import { deflection } from '../src/touch.ts';
import { keyboard, start, World } from '../src/world.ts';

const file = new URL('../../public/yaroslavl-walk/scene.json', import.meta.url);
const scene = readScene(JSON.parse(readFileSync(file, 'utf8')));
const forward = keyboard(new Set(['KeyW']));

function distance(world: World) {
  return Math.hypot(world.pose.x - start.x, world.pose.z - start.z);
}

test('switching pace keeps the view and covers 2.16 m walking or 5 m running per second', () => {
  for (const hz of [6, 60]) {
    const world = new World(scene);
    const before = world.pose;
    for (let frame = 0; frame < hz; frame++) world.step(forward, 1 / hz, 'run');
    assert.ok(Math.abs(distance(world) - 5) < 1e-6);
    for (let frame = 0; frame < hz; frame++) world.step(forward, 1 / hz);
    assert.ok(Math.abs(distance(world) - 7.16) < 1e-6);
    assert.equal(world.pose.yaw, before.yaw);
    assert.equal(world.pose.pitch, before.pitch);
  }
});

test('running caps diagonals and mixed inputs, scales the joystick and leaves look speed alone', () => {
  const diagonal = keyboard(new Set(['ArrowUp', 'ArrowRight']));
  const stick = deflection(0, -22.6, 40);
  for (const [axes, expected] of [
    [diagonal, 1],
    [{ ...diagonal, straight: 2 }, 1],
    [{ ...forward, ...stick }, 0.5],
  ] as const) {
    const world = new World(scene);
    world.step(axes, 0.2, 'run');
    assert.ok(Math.abs(distance(world) - expected) < 1e-6);
  }
  const look = keyboard(new Set(['KeyL', 'KeyI']));
  const walking = new World(scene);
  const running = new World(scene);
  walking.step(look, 0.2);
  running.step(look, 0.2, 'run');
  assert.deepEqual(running.pose, walking.pose);
  assert.equal(distance(running), 0);
});

test('even a late running frame stops at a narrow post instead of crossing it', () => {
  const origin = { ...start, yaw: 0 };
  const open = new World(scene, origin);
  open.step(forward, 10, 'run');
  assert.ok(Math.abs(distance(open) - 1.2) < 1e-6);
  const world = new World(
    { ...scene, barriers: [{ id: 1, circle: [start.x, start.z - 0.6, 0.05] }] },
    origin
  );
  world.step(forward, 10, 'run');
  assert.equal(world.limit, 'wall');
  assert.equal(world.obstacle, 1);
  assert.ok(distance(world) > 0 && distance(world) < 0.3);
});
