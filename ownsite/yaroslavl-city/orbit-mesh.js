// Adapter for the atlas object viewer (WebGL and canvas fallback). The source
// triangles are in metres, with linear positions and sRGB vertex colours.
export function orbitMesh(body, angle) {
  const min = [Infinity, Infinity, Infinity],
    max = [-Infinity, -Infinity, -Infinity];
  const count = body.length / 7;
  for (let i = 0; i < body.length; i += 7) {
    for (let j = 0; j < 3; j++) {
      min[j] = Math.min(min[j], body[i + j]);
      max[j] = Math.max(max[j], body[i + j]);
    }
  }
  const span = max.map((x, i) => x - min[i]),
    scale = Math.max(...span);
  const vertices = new Float32Array(body.length + 42);
  vertices.set(body);
  for (let i = 0; i < body.length; i += 7)
    for (let j = 0; j < 3; j++) vertices[i + j] = (2 * vertices[i + j] - min[j] - max[j]) / scale;
  let k = body.length;
  for (const [x, y] of [
    [-5, -5],
    [5, -5],
    [5, 5],
    [5, 5],
    [-5, 5],
    [-5, -5],
  ]) {
    vertices.set([x, y, -span[2] / scale - 0.002, 0, 0, 0, -1], k);
    k += 7;
  }
  return { vertices, count, angle };
}
