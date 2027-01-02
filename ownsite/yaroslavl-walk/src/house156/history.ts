import { destruction, firstView, standing } from './site.ts';

const captions = {
  before: 'Для этого времени дом с погребом здесь не показан.',
  predecessor:
    'На этом месте археологи нашли следы более ранней постройки № 180. Когда её сменил дом с погребом, неизвестно.',
  first: 'Возможный облик дома. 1225 год выбран условно. Точный год постройки неизвестен.',
  standing: 'Так мог выглядеть дом с погребом до разорения Ярославля в 1238 году.',
  destroyed:
    'В 1238 году дом был разрушен при разорении Ярославля. Позднее в его погребе захоронили погибших.',
  later: 'Дом погиб в 1238 году. В карточке можно посмотреть его предполагаемый облик до разрушения.',
};

// 1210 marks the first mention of the earlier structure in the atlas, not its construction.
function stateFor(year: number): keyof typeof captions {
  if (year < 1210) return 'before';
  if (year < firstView) return 'predecessor';
  if (year === firstView) return 'first';
  if (year < destruction) return 'standing';
  return year === destruction ? 'destroyed' : 'later';
}

/** Pass a calendar slice selected by the caller, including slices without a model. */
export function houseHistory(year: number) {
  const state = stateFor(year);
  return { state, standing: standing(year), caption: captions[state] };
}

export const aftermath =
  'Как выглядел участок после разрушения дома, неизвестно. Точную дату захоронения установить не удалось.';

export const dating = [
  'Котлован дома с погребом прорезал котлован более ранней постройки № 180. Так археологи узнали, какая из них появилась первой. На рисунке в научной статье для двух нижних венцов дома № 156 указаны 1223 и 1225 годы. В тексте статьи стоит № 56, вероятно, из-за опечатки.',
  'В более раннем исследовании четыре дубовых образца из нижних венцов не удалось датировать. Пока неизвестно, те ли это брёвна, для которых на рисунке приведены даты. Поэтому 1225 год мы выбрали для первого показа дома условно.',
] as const;
