// Inputs are numbers. q is a fraction. Durations use seconds in the indicated frame.
export const BASE = Object.freeze({ N: 7, q: 0.5, b: 2, k1: 3, pauseSec: 0 });
export const PRESETS = Object.freeze({
  base: BASE,
  shift51: Object.freeze({ ...BASE, q: 0.51 }),
  shift52: Object.freeze({ ...BASE, q: 0.52 }),
  linear: Object.freeze({ ...BASE, b: 1 }),
  six: Object.freeze({ ...BASE, N: 6, q: 0.48 }),
  eight: Object.freeze({ ...BASE, N: 8, q: 0.52 }),
  mid6: Object.freeze({ ...BASE, N: 6 }),
  mid8: Object.freeze({ ...BASE, N: 8 }),
  pause12: Object.freeze({ ...BASE, pauseSec: 12 }),
  extreme: Object.freeze({ ...BASE, N: 8, q: 0.48, k1: 4, pauseSec: 20 }),
  longSignal: BASE, // Only the shared interval changes, independently of the model.
});

export const CALIBRATION = Object.freeze({
  id: 'arina',
  sceneId: 'arina-window',
  sourceIds: Object.freeze(['s08', 's09', 's10']),
  syllables: 386,
  words: 196,
  syllablesPerSec: 5.31,
  earthSecRange: Object.freeze([3, 4]),
  origin: 'Teoriya-Sumraka.pdf, с. 5. Подсчёт реплик и внешний ориентир по темпу речи.',
});

const EPSILON = 1e-9;
const STOP_SEC = 60;

function onGrid(value, min, max, scale) {
  return Number.isFinite(value) && value >= min && value <= max && Number.isInteger(value * scale);
}

export function validate({ N, q, b, k1, pauseSec }) {
  if (!onGrid(N, 6, 8, 1)) throw new RangeError('Число узлов должно быть 6, 7 или 8.');
  if (!onGrid(q, 0.48, 0.52, 100)) throw new RangeError('Шаг к памяти от 48 до 52 % с шагом в 1 п. п.');
  if (!onGrid(b, 1, 2, 10)) throw new RangeError('Степень от 1 до 2 с шагом 0,1.');
  if (!onGrid(k1, 2, 4, 10)) throw new RangeError('Темп на первом узле от 2 до 4 с шагом 0,1.');
  if (!onGrid(pauseSec, 0, 20, 1)) throw new RangeError('Паузы речи от 0 до 20 целых секунд.');
}

// Nodes 0 and N are the same Earth but two distinct absorbing boundaries for p.
function solveChain(N, q) {
  const p = Array(N + 1).fill(0);
  const h = Array(N + 1).fill(0);
  p[N] = 1;
  if (q === 0.5) {
    // The closed form keeps mirrored clocks exactly equal, even before formatting.
    for (let i = 1; i < N; i++) {
      p[i] = i / N;
      h[i] = i * (N - i);
    }
    return { p, h };
  }

  // Thomas algorithm. Eliminate the shared lower diagonal for both right-hand sides.
  const forward = Array(N).fill(0);
  const left = 1 - q;
  for (let i = 1; i < N; i++) {
    const pivot = 1 - left * forward[i - 1];
    forward[i] = q / pivot;
    p[i] = (left * p[i - 1] + (i === N - 1 ? q : 0)) / pivot;
    h[i] = (left * h[i - 1] + 1) / pivot;
  }
  for (let i = N - 2; i > 0; i--) {
    p[i] += forward[i] * p[i + 1];
    h[i] += forward[i] * h[i + 1];
  }
  return { p, h };
}

function colorBoundary(p) {
  if (Math.abs(p[3] - 0.5) <= EPSILON || Math.abs(p[4] - 0.5) <= EPSILON) return 'neutral';
  return p[3] < 0.5 && p[4] > 0.5 ? 'cross' : 'miss';
}

export function solve(params) {
  validate(params);
  const { N, q, b, k1, pauseSec } = params;
  const { p, h } = solveChain(N, q);
  const K = h.map((steps) => k1 ** ((steps / h[1]) ** b));
  const {
    syllables,
    syllablesPerSec,
    earthSecRange: [min, max],
  } = CALIBRATION;
  const speech = (syllables / syllablesPerSec + pauseSec) / K[2];
  const speechDeviation = Math.max(0, min - speech, speech - max);
  if (
    !Number.isInteger(syllables) ||
    syllables <= 0 ||
    !Number.isFinite(syllablesPerSec) ||
    syllablesPerSec <= 0 ||
    !(min >= 0 && max > min) ||
    ![...p, ...h, ...K, speech, min, max].every(Number.isFinite)
  ) {
    throw new RangeError('Проверьте параметры модели и калибровку речи.');
  }
  return {
    N,
    p,
    h,
    K,
    speech,
    speechDeviation,
    speechFits: speechDeviation <= EPSILON,
    color: colorBoundary(p),
  };
}

// Rebuild Earth time from the sole cursor, including any fractional part of a stop.
export function tour({ N, K }, u) {
  if (!Number.isFinite(u) || u < 0 || u > STOP_SEC * (N - 1)) {
    throw new RangeError('Позиция вне маршрута.');
  }
  let earth = 0;
  for (let i = 1; i < N; i++) {
    const elapsed = Math.min(STOP_SEC, Math.max(0, u - (i - 1) * STOP_SEC));
    earth += elapsed / K[i];
  }
  return { earth, local: u, node: u === 0 ? N : Math.floor(u / STOP_SEC) + 1 };
}

export function compare({ N, K }, a, z, earthSec) {
  if (!onGrid(a, 1, N, 1) || !onGrid(z, 1, N, 1) || a === z) {
    throw new RangeError('Выберите два разных узла кольца.');
  }
  if (!onGrid(earthSec, 0.1, 10, 10)) {
    throw new RangeError('Интервал от 0,1 до 10 земных секунд с шагом 0,1.');
  }
  const A = earthSec * K[a];
  const B = earthSec * K[z];
  return { A, B, diff: Math.abs(A - B) };
}
