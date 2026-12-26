import { add, cross, dot, scale, unit, stride } from './mesh.js';
import { bracketMesh, kitMesh } from './model.js';
import { roomMesh, decorMesh } from './rooms.js';
import { vertex, fragment, shadowVertex, shadowFragment } from './shaders.js';

const sun = unit([-0.87, 1.08, 0.94]);
const up = [0, 1, 0];
const shadowSize = 2048;

function matrix(rows) {
  return new Float32Array(rows[0].flatMap((_, i) => rows.map((row) => row[i])));
}

function lightSpace() {
  const x = unit(cross(up, sun));
  const y = cross(sun, x);
  return matrix([
    [...scale(x, 1 / 105), 0],
    [...scale(y, 1 / 105), 0],
    [...scale(sun, -1 / 200), 0],
    [0, 0, 0, 1],
  ]);
}

export function perspective({ yaw, pitch, zoom, detail, closeup, thumbnail }, item, aspect) {
  const focus = [0, thumbnail ? -42 : closeup ? 3.35 : detail ? 1.8 : 1, 7.25];
  const normal = [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)];
  const right = unit(cross(up, normal)),
    top = cross(normal, right);
  const width = thumbnail
    ? 128
    : closeup
      ? Math.max(20, 16 * aspect)
      : detail
        ? Math.max(item.lengthMm / 10 + 26, (item.pack === 2 ? 65 : 44) * aspect)
        : Math.max(94, 77 * aspect);
  const distance = detail ? width * 1.72 : Math.min(190, width * 1.72);
  const eye = add(focus, scale(normal, distance));
  const near = distance * 0.1,
    far = distance * 5;
  const weight = (2 * distance * zoom) / width;
  const x = scale(right, weight),
    y = scale(top, weight * aspect),
    z = scale(normal, -(far + near) / (far - near));
  const camera = matrix([
    [...x, -dot(x, eye)],
    [...y, -dot(y, eye)],
    [...z, -dot(z, eye) - (2 * far * near) / (far - near)],
    [...scale(normal, -1), dot(normal, eye)],
  ]);
  return {
    camera,
    eye,
    project(point) {
      const w = dot(normal, eye) - dot(normal, point);
      return [
        0.5 + (0.5 * (dot(x, point) - dot(x, eye))) / w,
        0.5 - (0.5 * (dot(y, point) - dot(y, eye))) / w,
      ];
    },
  };
}

function program(gl, vs, fs) {
  const result = gl.createProgram();
  for (const [kind, source] of [
    [gl.VERTEX_SHADER, vs],
    [gl.FRAGMENT_SHADER, fs],
  ]) {
    const shader = gl.createShader(kind);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
    gl.attachShader(result, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(result);
  if (!gl.getProgramParameter(result, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(result));
  return result;
}

function buffers(gl, { vertices, indices, footprints }) {
  const vao = gl.createVertexArray();
  const vertexBuffer = gl.createBuffer(),
    indexBuffer = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);
  for (let i = 0; i < 4; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, i === 3 ? 1 : 3, gl.FLOAT, false, stride * 4, i * 12);
  }
  gl.bindVertexArray(null);
  return {
    footprints,
    draw() {
      gl.bindVertexArray(vao);
      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_INT, 0);
    },
    dispose() {
      gl.deleteVertexArray(vao);
      gl.deleteBuffer(vertexBuffer);
      gl.deleteBuffer(indexBuffer);
    },
  };
}

function texture(gl, unit) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
}

function lighting(gl) {
  let seed = 127;
  const noise = Uint8Array.from({ length: 256 * 256 }, () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed >>> 24;
  });
  texture(gl, 0);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 256, 256, 0, gl.RED, gl.UNSIGNED_BYTE, noise);
  texture(gl, 1);
  gl.texImage2D(
    gl.TEXTURE_2D,
    0,
    gl.DEPTH_COMPONENT24,
    shadowSize,
    shadowSize,
    0,
    gl.DEPTH_COMPONENT,
    gl.UNSIGNED_INT,
    null
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE);
  const depth = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, depth);
  const map = gl.getParameter(gl.TEXTURE_BINDING_2D);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, map, 0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('Shadow buffer');
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  return depth;
}

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', {
    antialias: true,
    preserveDrawingBuffer: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;
  const scene = program(gl, vertex, fragment);
  const shadows = program(gl, shadowVertex, shadowFragment);
  const light = lightSpace(),
    depth = lighting(gl);
  const location = (name) => gl.getUniformLocation(scene, name);
  gl.enable(gl.DEPTH_TEST);
  gl.useProgram(shadows);
  gl.uniformMatrix4fv(gl.getUniformLocation(shadows, 'sun'), false, light);
  gl.useProgram(scene);
  gl.uniformMatrix4fv(location('sun'), false, light);
  gl.uniform3fv(location('light'), sun);
  gl.uniform1i(location('noiseMap'), 0);
  gl.uniform1i(location('shadowMap'), 1);
  const batches = new Map();
  let dirty = true;

  // Room, objects and kit have independent lifetimes. Orbiting never rebuilds geometry.
  function layer(name, key, build) {
    const old = batches.get(name);
    if ((old?.key ?? null) === key) return;
    old?.dispose();
    if (key === null) batches.delete(name);
    else batches.set(name, { key, ...buffers(gl, build()) });
    dirty = true;
  }
  function drawAll() {
    for (const batch of batches.values()) batch.draw();
  }
  return function render(item, view, fast = false) {
    if (gl.isContextLost()) throw Error('Context lost');
    const { room, detail, decor, closeup, thumbnail } = view;
    layer('room', detail ? null : room, () => roomMesh(room));
    const kitKey = closeup ? item.bracket + item.hardware : item.id + detail;
    layer('kit', thumbnail ? null : kitKey, () =>
      closeup ? bracketMesh(item) : kitMesh(item, detail ? 3 : 0)
    );
    layer('decor', thumbnail || detail || !decor ? null : room + item.pack + item.lengthMm, () =>
      decorMesh(room, item)
    );
    if (dirty) {
      const contacts = new Float32Array(16 * 6);
      let n = 0;
      for (const batch of batches.values()) {
        contacts.set(batch.footprints, n);
        n += batch.footprints.length;
      }
      gl.uniform3fv(location('props[0]'), contacts);
      gl.uniform1i(location('propCount'), n / 6);
      gl.useProgram(shadows);
      gl.bindFramebuffer(gl.FRAMEBUFFER, depth);
      gl.viewport(0, 0, shadowSize, shadowSize);
      gl.clear(gl.DEPTH_BUFFER_BIT);
      drawAll();
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      dirty = false;
    }
    const { camera, eye, project } = perspective(view, item, canvas.width / canvas.height);
    gl.useProgram(scene);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniformMatrix4fv(location('camera'), false, camera);
    gl.uniform3fv(location('eye'), eye);
    gl.uniform1f(location('span'), thumbnail ? 0 : item.lengthMm / 20);
    gl.uniform1f(location('level'), item.pack === 2 ? 14 : 0);
    gl.uniform1i(location('detail'), detail);
    gl.uniform1i(location('fast'), fast);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    drawAll();
    return project;
  };
}
