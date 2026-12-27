// Shared by the two web clients. Only stable codes and public release metadata
// cross the boundary to the independent checker. Never forward the current URL.
export const walkTextureLimit = 4096;
const hints = {
  WEBGL2: 'Нужен WebGL 2. Проверьте аппаратное ускорение браузера.',
  TEXTURE_LIMIT: 'Браузер не поддерживает нужный размер текстуры. Попробуйте другое устройство.',
  CONTEXT_LOST: 'Графический контекст потерян. Дождитесь восстановления и повторите запуск.',
  INSECURE_CONTEXT: 'Откройте сайт через HTTPS.',
  CRYPTO: 'Проверка SHA-256 недоступна. Обновите браузер.',
  GZIP_API: 'Браузер не поддерживает распаковку gzip. Обновите браузер.',
  IMAGE_API: 'Недоступно чтение текстур. Обновите браузер.',
  WEBP_DECODE: 'Не удалось прочитать изображение. Попробуйте другой браузер.',
  ABORT_ANY: 'Браузер не поддерживает AbortSignal.any. Обновите браузер для прогулки.',
  ABORT_TIMEOUT: 'Для смены года нужен AbortSignal.timeout. Обновите браузер.',
  STREAM_API: 'Браузер не поддерживает загрузку данных. Обновите браузер.',
  FETCH: 'Связь прервалась. Проверьте подключение и повторите загрузку.',
  HTTP_404: 'Файл не найден. Передайте отчёт о запуске.',
  HTTP_410: 'Версия изменилась. Обновите страницу. При повторе сохраните отчёт.',
  HTTP_OTHER: 'Сервер не отдал файл. Повторите загрузку позже.',
  SIZE: 'Размер файла не совпал. Передайте отчёт о запуске.',
  HASH: 'Файл не прошёл проверку SHA-256. Передайте отчёт о запуске.',
  GZIP_STREAM: 'Не удалось распаковать файл. Передайте отчёт о запуске.',
  MIME: 'Вместо данных получен другой тип ответа. Передайте отчёт о запуске.',
  TIMEOUT: 'Время загрузки вышло. Повторите загрузку или попробуйте другую сеть.',
  RENDER: 'Не удалось отрисовать сцену. Повторите запуск.',
  DATA: 'Не удалось прочитать данные сцены. Передайте отчёт о запуске.',
};
export const failureCodes = Object.keys(hints);
type Code = keyof typeof hints;
type Phase =
  | 'script'
  | 'capabilities'
  | 'manifest'
  | 'fetch'
  | 'integrity'
  | 'unpack'
  | 'image'
  | 'gpu'
  | 'firstFrame'
  | 'ready';
type Meta = { asset?: string; expectedVersion?: string; status?: number; bytes?: number };
export class LaunchError extends Error {
  code: Code;
  phase: Phase;
  meta: Meta;
  constructor(code: Code, phase: Phase, meta: Meta = {}, message = hints[code]) {
    super(message);
    this.code = code;
    this.phase = phase;
    this.meta = meta;
  }
}
export function asFailure(error: unknown, code: Code, phase: Phase, meta: Meta = {}) {
  if (error instanceof LaunchError) {
    error.meta = { ...meta, ...error.meta };
    return error;
  }
  if (error instanceof Error && error.name === 'TimeoutError') return new LaunchError('TIMEOUT', phase, meta);
  return new LaunchError(code, phase, meta);
}
export function checkResponse(response: Response, asset: string, hash: string) {
  const status = response.status;
  const meta = { asset, status, expectedVersion: hash.slice(0, 16) };
  if (status !== 200)
    throw new LaunchError(
      status === 410 ? 'HTTP_410' : status === 404 ? 'HTTP_404' : 'HTTP_OTHER',
      'fetch',
      meta
    );
  if (!response.body) throw new LaunchError('FETCH', 'fetch', meta);
  if (response.headers.get('content-type')?.includes('text/html'))
    throw new LaunchError('MIME', 'fetch', meta);
  if (/\.(gz|bin)$/.test(asset) && response.headers.has('content-encoding'))
    throw new LaunchError('GZIP_STREAM', 'unpack', meta);
  return response.body;
}
export function capabilities(walk: boolean) {
  const fail = (code: Code) => {
    throw new LaunchError(code, 'capabilities');
  };
  if (!globalThis.isSecureContext) fail('INSECURE_CONTEXT');
  if (!globalThis.crypto?.subtle?.digest) fail('CRYPTO');
  if (!globalThis.DecompressionStream) fail('GZIP_API');
  if (!globalThis.createImageBitmap) fail('IMAGE_API');
  if (
    !globalThis.fetch ||
    !globalThis.AbortSignal?.prototype.throwIfAborted ||
    !Blob.prototype.stream ||
    !Object.hasOwn
  )
    fail('STREAM_API');
  if (walk && !AbortSignal.any) fail('ABORT_ANY');
}
export function launch(route: 'yaroslavl' | 'yaroslavl-walk') {
  const banner = document.getElementById('launch-help');
  const build = banner?.dataset.build ?? null;
  const links = document.querySelectorAll<HTMLAnchorElement>('a[data-check]');
  let start = performance.now(),
    firstFrame = false,
    year: number | null = null,
    restored: boolean | null = null;
  let failed = false;
  document.documentElement.dataset.client = 'started';
  if (banner) {
    delete banner.dataset.problem;
    const button = banner.querySelector('button');
    if (button) button.hidden = true;
    const label = banner.querySelector('span');
    if (label) label.textContent = 'Долго загружается?';
  }
  function record(phase: Phase, error?: LaunchError) {
    const data = error?.meta;
    const event = {
      route,
      build,
      phase,
      code: error?.code ?? null,
      asset: data?.asset ?? null,
      expectedVersion: data?.expectedVersion ?? null,
      status: data?.status ?? null,
      elapsedMs: Math.round(performance.now() - start),
      bytes: data?.bytes ?? null,
      year,
      restored,
      firstFrame,
    };
    for (const a of links) a.href = '/yaroslavl-check#' + encodeURIComponent(JSON.stringify(event));
  }
  record('script');
  return {
    begin(target?: number) {
      start = performance.now();
      firstFrame = false;
      year = target ?? null;
      restored = null;
      if (banner) banner.hidden = false;
      record('capabilities');
    },
    stage(phase: Phase) {
      record(phase);
    },
    scene(target: number, resumed = false) {
      year = target;
      restored = resumed;
      record('fetch');
    },
    ready(target: number) {
      if (firstFrame && year === target && !failed) return;
      failed = false;
      firstFrame = true;
      year = target;
      if (banner) banner.hidden = true;
      record('ready');
    },
    fail(error: LaunchError, target?: number) {
      failed = true;
      if (target !== undefined) year = target;
      record(error.phase, error);
      const asset = error.meta.asset;
      return error.message + ' [' + error.code + (asset ? ' · ' + asset : '') + ']';
    },
  };
}
