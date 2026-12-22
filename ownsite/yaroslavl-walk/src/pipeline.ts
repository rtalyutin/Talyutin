export function pipeline(
  gl: WebGL2RenderingContext,
  pass: string,
  source: { vertex: string; fragment: string }
) {
  const program = gl.createProgram();
  if (!program) throw new Error('Не удалось создать графическую программу.');
  function stage(type: number, code: string) {
    const sh = gl.createShader(type);
    if (!sh) throw new Error('Не удалось создать шейдер.');
    try {
      gl.shaderSource(sh, `#version 300 es\n${code}`);
      gl.compileShader(sh);
      gl.attachShader(program, sh);
    } finally {
      gl.deleteShader(sh);
    }
  }
  try {
    stage(gl.VERTEX_SHADER, source.vertex);
    stage(gl.FRAGMENT_SHADER, source.fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      const info = gl
        .getAttachedShaders(program)
        ?.map((s) => gl.getShaderInfoLog(s))
        .join('\n');
      const detail = gl.getProgramInfoLog(program);
      throw new Error(`Ошибка WebGL 2 (${pass}). ${info || detail}`);
    }
    return program;
  } catch (error) {
    gl.deleteProgram(program);
    throw error;
  }
}
