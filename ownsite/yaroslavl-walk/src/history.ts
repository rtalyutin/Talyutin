import type { Scene, Year } from './contract.ts';
import type { Limit } from './ground.ts';
import type { World } from './world.ts';

/** Editorial names are separate from visibility, placement and collision data. */
export const chapters: Record<Year, { title: string; landmark: string; story: string; route: string }> = {
  1911: {
    title: 'Старый собор и колокольня',
    landmark: 'Успенский собор',
    story:
      'Две постройки отмечают Стрелку у слияния Волги и Которосли. Слева от старого Успенского собора стоит отдельная колокольня. Собор разрушили в 1937 году.',
    route:
      'От колокольни пройдите вдоль южной стены собора. За углом поверните на север, к Митрополичьим палатам. Справа, за склоном, видна Волга.',
  },
  1962: {
    title: 'Парк на месте собора',
    landmark: 'Парк на Стрелке',
    story:
      'На месте снесённого собора разбили парк. В 1962 году здесь уже нет ни собора, ни колокольни. Очертания берега изменились после подъёма уровня Волги. Расположение отдельных деревьев и дорожек воссоздано приблизительно.',
    route:
      'Идите к открытой площадке в центре парка. Здесь стоял старый собор. Поверните на восток, чтобы увидеть изменившийся берег Волги.',
  },
  2026: {
    title: 'Новый Успенский собор',
    landmark: 'Новый собор',
    story:
      'Новый Успенский собор открыли в 2010 году, к тысячелетию Ярославля. Он заметно крупнее прежнего храма. Смените год, чтобы сравнить силуэты и положение стен с одной точки.',
    route:
      'Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. На севере, у границы участка, стоят Митрополичьи палаты.',
  },
};

export function sceneLabel(scene: Scene) {
  // The text on the plan follows the exported footprints, including the detached belfry.
  const ids = new Set(scene.barriers.map((b) => b.id));
  return { old: ids.has(41777), modern: ids.has(41778), bell: ids.has(7958) };
}

/** A nearest landing can face a wall. Suggest one tested step without rotating the camera. */
export function relocation(reason: NonNullable<Limit>, world: World) {
  const text =
    reason === 'water'
      ? 'Берег изменился. Вы на ближайшем сухом месте.'
      : reason === 'wall'
        ? 'На пути препятствие. Вы на ближайшем свободном месте.'
        : 'Рельеф изменился. Вы на ближайшем безопасном участке.';
  const { x, z, yaw } = world.pose;
  const foot = world.ground.safe(x, z);
  if (!foot) return text;
  const directions = [
    [0, 'вперёд (W)'],
    [1, 'вправо (D)'],
    [-1, 'влево (A)'],
    [2, 'назад (S)'],
  ] as const;
  for (const [quarter, label] of directions) {
    const heading = yaw + (quarter * Math.PI) / 2;
    const dx = Math.sin(heading) * 1.6,
      dz = -Math.cos(heading) * 1.6;
    const target = world.ground.move(foot, dx, dz);
    if (Math.hypot(target.x - x - dx, target.z - z - dz) < 1e-6) return `${text} Можно пройти ${label}.`;
  }
  return text;
}

/** Both the website and the portable build embed the same real camera previews. */
export function yearOption(year: Year, shortcut: number, photo: string) {
  return `<button type="button" class="era" data-year="${year}" aria-pressed="false" aria-keyshortcuts="${shortcut}">
    <img alt="" width="104" height="65" src="data:image/webp;base64,${photo}">
    <span><strong>${year}</strong><small>${chapters[year].title}</small></span>
    <i aria-hidden="true"></i>
  </button>`;
}
