import { capePhase, capeReading, parkNote } from './strelka/cape.ts';
import { aftermath, houseHistory } from './house156/history.ts';
import { houseName } from './house156/site.ts';
import { featured, type Highlight, type Manifest, type Place, type Year } from './contract.ts';
import type { Limit } from './ground.ts';
import type { World } from './world.ts';

/** Editorial names are separate from visibility, placement and collision data. */
export const chapters: Record<Highlight, { title: string; landmark: string; story: string; route: string }> =
  {
    1911: {
      title: 'Старый собор и лицей',
      landmark: 'Демидовский лицей',
      story:
        'У старого Успенского собора стоит отдельная колокольня. С юго-востока площадь замыкает Демидовский юридический лицей. В июле 1918 года он выгорел. На снимках 1925 года ещё видны стены. Точная дата окончания разборки неизвестна.',
      route:
        'Обойдите лицей со стороны сада. Идите на север вдоль ограды мимо Митрополичьих палат. У Ильинско-Тихоновской церкви вы увидите кирпичный дом причта.',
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
        'Пройдите вдоль южного фасада нового храма. С восточной стороны открывается вид на Волгу. Севернее храма стоят Митрополичьи палаты.',
    },
  };

export function caption(place: Place) {
  if (place.landmark?.key === 'foundation') return 'Стройплощадка';
  if (place.landmark) return 'Успенский собор';
  if (place.chambers) return 'Место собора';
  return 'Рубленый город';
}

/** Names and location changes come from the selected slice of the catalogue. */
export function chapterFor(manifest: Manifest, year: Year) {
  if (featured(year)) return chapters[year];
  const place = manifest.calendar[year];
  const landmark = caption(place);
  const phase = capePhase(year);
  if (phase && phase !== 'college') {
    const [title, story] = {
      fire: [
        'После июльского пожара',
        'Лицей выгорел. За портиком видны пустые проёмы. Пострадали также колокольня и западная стена Успенского собора.',
      ],
      works: [
        'Разборка лицея',
        'У высокой стены появились подпорки. Один и тот же снимок разборки датируют 1919 и 1929 годами. Начало работ в модели условно.',
      ],
      remains: [
        'У остатков лицея',
        'На фотографии Ивана Лазарева, датированной 1925 годом, рабочие ещё разбирают кладку. На плане двора рядом с собором видны колокольня и деревянные службы.',
      ],
      cleared: [
        'После расчистки',
        'Лицей и колокольня уже не показаны. Завершение разборки лицея относят к 1924 или 1929 году. Точная дата и ход расчистки неизвестны.',
      ],
      field: [
        'На месте собора',
        capeReading(year, 'green-lawn')?.note ??
          'После сноса собора в 1937 году площадь открылась к рекам. До благоустройства здесь условно показаны грунтовые тропы.',
      ],
      park: ['Сквер к ноябрю 1944 года', parkNote],
    }[phase];
    const route =
      year < 1929
        ? 'Обойдите лицей с юга. От набережной пройдите к колокольне и загляните во двор дома звонарей.'
        : 'Пройдите от бывшей Соборной площади к ограде над Волгой. В разрыве ограды начинается спуск к воде.';
    return { title, landmark, story, route };
  }
  const title = place.landmark?.name ?? landmark;
  const sentence = (name: string) =>
    name.startsWith('Успенский') ? name : name.replace(/^./u, (c) => c.toLocaleLowerCase('ru'));
  const bell = place.belfry ? ` Рядом стоит ${sentence(place.belfry.name)}.` : '';
  let story = place.landmark
    ? `В центре участка — ${sentence(title)}.${bell}`
    : 'Деревянные постройки стоят на высоком берегу. Пройдите в сторону Волги и оглянитесь на город.';
  if (!place.landmark) {
    const next = manifest.years.find((n) => n > year && manifest.calendar[n].landmark);
    if (place.chambers)
      story =
        'На месте прежнего храма открытое пространство. К северу от него сохранились Митрополичьи палаты.';
    const future = next && manifest.calendar[next].landmark;
    if (future) story += ` В ${next} году в реконструкции появится ${sentence(future.name)}.`;
  }
  const house = houseHistory(year);
  if (house.standing)
    return {
      title,
      landmark: houseName,
      story: `${story} К северо-западу от собора показан дом 10 × 12 м с погребом в середине. Размер сруба погреба — 6 × 6 м. ${house.caption} Положение дома, высота стен и форма крыши приблизительны.`,
      route:
        'На карте выберите «Дом с погребом на Стрелке». Подойдите к углу сруба и рассмотрите камни под венцами. Смените год на 1238-й, когда дом погиб.',
    };
  if (house.state === 'destroyed')
    story += ` К северо-западу от собора, на Волжской набережной, 1, археологи нашли остатки дома с погребом. ${house.caption} ${aftermath}`;
  const route = place.chambers
    ? 'Найдите к северу от площади Митрополичьи палаты. К востоку от них открывается вид на Волгу.'
    : 'Пройдите на восток к высокому берегу Волги. На карте север всегда сверху, стрелка показывает направление взгляда.';
  return { title, landmark, story, route };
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
  const foot = world.ground.safe(x, z, world.onBridge ? 'deck' : 'ground');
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
export function yearOption(year: Highlight, shortcut: number, photo: string) {
  return `<button type="button" class="era" data-year="${year}" aria-pressed="false" aria-keyshortcuts="${shortcut}">
    <img alt="" width="104" height="65" src="data:image/webp;base64,${photo}">
    <span><strong>${year}</strong><small>${chapters[year].title}</small></span>
    <i aria-hidden="true"></i>
  </button>`;
}
