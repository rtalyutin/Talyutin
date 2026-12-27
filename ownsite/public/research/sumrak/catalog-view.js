import { creaturesFor } from './content.js';
import { compact } from './dial.js';
import { minuteAt } from './journey.js';

const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const experiments = { tour: 'В Сумрак', clocks: 'Сравнить часы', lab: 'Проверить по книгам' };
const relations = { present: 'Встречается на', visible: 'Видно с', claimed: 'Описано для' };
const viewModes = {
  present: 'видит сам',
  'clear-sight': 'использует «ясный взгляд»',
  account: 'рассказ',
};
const kinds = { unique: 'Отдельное существо', group: 'Вид существ' };

const numerals = (ids) => ids.map((n) => roman[n]).join(', ');
const status = (item) =>
  item.status === 'scene'
    ? 'Событие в книге'
    : item.speaker === 'Антон'
      ? 'Слова Антона'
      : 'Высказывание · ' + item.speaker;

// Append editorial strings as text. Only validated source URLs become external links.
function element(tag, style, ...children) {
  const node = document.createElement(tag);
  node.className = style;
  node.append(...children.filter((item) => item !== undefined && item !== null));
  return node;
}

const paragraph = (text) => element('p', '', text);
const note = (text) => element('p', 'catalog-note', text);
const label = (text) => element('p', 'catalog-label', text);
const heading = (text) => element('h2', '', text);
const group = (...items) => element('div', 'catalog-group', ...items);

function button(text, action, style = 'text-btn') {
  const node = element('button', style, text);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function sourceLinks({ catalog, open }, ids) {
  return group(
    ...ids.map((id) => {
      const source = catalog.bySource.get(id);
      return button(
        id.toUpperCase() + ' · ' + source.title,
        () => open({ type: 'source', source: id }),
        'catalog-link'
      );
    })
  );
}

function rowButton(title, subtitle, action) {
  const arrow = element('span', 'catalog-arrow', '›');
  arrow.setAttribute('aria-hidden', 'true');
  return button(
    element(
      'span',
      'catalog-row',
      element('span', '', element('strong', '', title), element('span', 'catalog-type', subtitle)),
      arrow
    ),
    action,
    'catalog-row-button'
  );
}

function linkText({ layers, relation }, trait) {
  const range = new Set(layers).size === 7 ? 'I–VII' : numerals(layers);
  if (relation === 'claimed' && trait.status === 'statement')
    return status(trait) + ' · ' + (range === 'I–VII' ? 'все слои' : range);
  const suffix = relation === 'visible' ? ' слоя' : relation === 'present' ? ' слое' : ' слоя';
  return relations[relation] + ' ' + range + (layers.length === 1 ? suffix : '');
}

function allCreatures({ open }) {
  return button('Все существа', () => open({ type: 'creatures' }));
}

function layerPanel(ctx, node) {
  const { catalog, model, params, open } = ctx;
  const layer = params.N === 7 && catalog?.byLayer.get(node);
  const title = params.N === 7 ? roman[node] + ' слой' : 'Узел ' + node;
  const rate = compact(model.K[node]);
  return [
    layer ? label('Из «Дозоров»') : null,
    heading(node === params.N ? (layer ? 'VII слой · Земля' : 'Земля') : title),
    layer ? paragraph(layer.summary) : null,
    element(
      'div',
      'catalog-block',
      label('По нашему расчёту'),
      element('strong', 'catalog-tempo', node === params.N ? 'Обычное время' : 'Ваша минута здесь'),
      paragraph(
        node === params.N
          ? 'Вы рядом с другом. У вас обоих за минуту проходит 60 секунд.'
          : 'Пока вы проживёте минуту, у друга пройдёт ' + minuteAt(model, node) + '.'
      ),
      note('×' + rate + ' означает ' + rate + ' с на ваших часах за одну секунду в мире людей.')
    ),
    layer
      ? group(
          button('Существа', () => open({ type: 'creatures', layers: [node] }), 'btn primary'),
          button('Откуда это известно?', () => open({ type: 'evidence', node }))
        )
      : null,
    !catalog ? note('Справочник недоступен. Часы и расчёты продолжают работать.') : null,
    !layer && catalog
      ? note('Здесь мы поменяли число точек на круге. События из книг относятся к исходным семи слоям.')
      : null,
    !layer && catalog ? allCreatures(ctx) : null,
  ];
}

function creaturesPanel(ctx) {
  const { catalog, open, params, panel } = ctx;
  const linked = params.N === 7;
  const layers = linked ? panel.layers : undefined;
  const rows = creaturesFor(catalog, layers);
  const list = element('ul', 'catalog-list');
  for (const { creature, links } of rows) {
    const card = { type: 'creature', creature: creature.id, layers };
    const entry = element(
      'li',
      '',
      rowButton(creature.name, creature.summary, () => open(card))
    );
    if (linked) {
      const badges = links.map((link) => {
        const trait = creature.traits.find((item) => item.id === link.traitId);
        const title = linkText(link, trait);
        const badge = button(title, () => open({ ...card, trait: trait.id }), 'catalog-link');
        badge.setAttribute('aria-description', [creature.name, trait.label].join(' · '));
        return badge;
      });
      entry.append(badges.length ? group(...badges) : note('Неизвестно, на каком слое обитает'));
    }
    list.append(entry);
  }
  return [
    layers?.length ? label((layers.length === 1 ? 'Слой ' : 'Слои ') + numerals(layers)) : null,
    heading((layers?.length ? 'Существа' : 'Все существа') + ' · ' + rows.length),
    layers?.length ? allCreatures(ctx) : null,
    !linked
      ? note('Сведения из книг относятся к семи слоям. Здесь показан общий список.')
      : note('«Видно с I слоя» значит, что там был наблюдатель. Само существо могло быть на другом слое.'),
    rows.length ? list : paragraph('Для этого слоя в справочнике пока нет примеров.'),
  ];
}

function observation(ctx, item, linkedSources = true) {
  const { measurement: m } = item;
  const subject = ctx.catalog.bySubject.get(item.subjectId).name;
  const subjectScope =
    item.scope === 'all'
      ? 'Речь обо всех слоях.'
      : item.scope === 'unknown'
        ? 'Слой не указан.'
        : (item.relation === 'visible' ? 'Сквозь какие слои видно — ' : 'Где это происходит — ') +
          numerals(item.manifestLayers) +
          '.';
  const observer = [
    item.observer,
    numerals(item.observerLayers),
    item.status === 'statement' && item.viewMode === 'present' ? 'мнение героя' : viewModes[item.viewMode],
  ]
    .filter(Boolean)
    .join(' · ');
  const measured =
    m === null
      ? null
      : [
          m.process,
          m.value + ' ± ' + m.uncertainty + ' ' + m.unit,
          m.frame,
          m.sourceIds.join(', ').toUpperCase(),
        ].join(' · ');
  return element(
    'section',
    'catalog-observation',
    label(
      [subject, status(item), item.relation === 'estimate' ? 'оценка' : null].filter(Boolean).join(' · ')
    ),
    paragraph(item.summary),
    note(observer + '. ' + subjectScope),
    measured === null ? null : note(measured),
    note(item.unknown),
    linkedSources ? sourceLinks(ctx, item.sourceIds) : null
  );
}

function evidencePanel(ctx) {
  const entry = ctx.catalog.byLayer.get(ctx.panel.node);
  return [
    label('Что описано в книгах'),
    heading(roman[entry.id] + ' слой'),
    paragraph(entry.summary),
    sourceLinks(ctx, entry.sourceIds),
    ...entry.observations.map((item) => observation(ctx, item)),
  ];
}

function compareControls({ params, go, close, compare }, creature) {
  if (params.N !== 7) return button('Вернуть семь слоёв', () => go('base'), 'btn primary');
  if (!creature.layerLinks.length) return button('Вернуться к часам', close, 'btn primary');
  const present = new Set(
    creature.layerLinks
      .filter((link) => link.relation === 'present')
      .flatMap((link) => link.layers)
      .filter((node) => node !== 7)
  );
  if (present.size === 1) {
    const [node] = present;
    return group(
      button('Сравнить часы', () => compare(node), 'btn primary'),
      note('Земля и ' + roman[node] + ' слой')
    );
  }
  const options = present.size ? [...present] : [1, 2, 3, 4, 5, 6];
  const select = element('select', 'catalog-choice');
  select.setAttribute('aria-label', 'Слой для сравнения с Землёй');
  if (!present.size) select.add(new Option('Выберите слой', ''));
  for (const node of options) select.add(new Option(roman[node] + ' слой', String(node)));
  const start = button('Сравнить часы', () => compare(Number(select.value)), 'btn primary');
  start.disabled = !select.value;
  select.addEventListener('change', () => {
    start.disabled = !select.value;
  });
  return element('div', '', note('Какой слой сравнить с Землёй?'), group(select, start));
}

function traitBlock(ctx, creature, trait) {
  const { params, panel, open, catalog } = ctx;
  const expanded = trait.id === panel.trait;
  const links = creature.layerLinks.filter((link) => link.traitId === trait.id);
  const details = [];
  if (params.N !== 7 || trait.status === 'scene' || !links.some((link) => link.relation === 'claimed'))
    details.push(status(trait));
  if (params.N === 7) details.push(...links.map((link) => linkText(link, trait)));
  if (trait.conflictGroup) {
    const versions = creature.traits.filter((item) => item.conflictGroup === trait.conflictGroup);
    details.push('Версия ' + (versions.indexOf(trait) + 1) + ' из ' + versions.length);
  }
  const block = element(
    'section',
    'catalog-block',
    label(details.join(' · ')),
    element('h3', '', trait.label),
    paragraph(trait.value)
  );
  if (expanded) {
    block.append(label('Где об этом сказано'), sourceLinks(ctx, trait.sourceIds));
    for (const id of trait.evidenceIds) {
      const item = catalog.byObservation.get(id);
      block.append(
        observation(
          ctx,
          item,
          item.sourceIds.some((source) => !trait.sourceIds.includes(source))
        )
      );
    }
  } else {
    const show = button('Откуда это известно?', () => open({ ...panel, trait: trait.id }));
    show.setAttribute('aria-label', 'Откуда это известно? · ' + trait.label);
    block.append(show);
  }
  return block;
}

function creaturePanel(ctx) {
  const { catalog, panel } = ctx;
  const creature = catalog.byCreature.get(panel.creature);
  if (!creature) return creaturesPanel(ctx);
  const examples = creature.exampleSubjectIds.map((id) => catalog.bySubject.get(id).name);
  const evidence = new Set(creature.traits.flatMap((trait) => trait.evidenceIds));
  const otherScenes = creature.observations.filter((item) => !evidence.has(item.id));
  const selected = creature.traits.find((trait) => trait.id === panel.trait);
  const traits = selected
    ? [selected, ...creature.traits.filter((item) => item !== selected)]
    : creature.traits;
  return [
    label(kinds[creature.kind]),
    heading(creature.name),
    selected ? null : paragraph(creature.summary),
    examples.length ? note('В книгах встречается ' + examples.join(', ')) : null,
    compareControls(ctx, creature),
    ...traits.map((trait) => traitBlock(ctx, creature, trait)),
    element(
      'div',
      'catalog-limits',
      label(creature.unknownLabel ?? 'Что неизвестно'),
      paragraph(creature.unknown)
    ),
    otherScenes.length ? element('h3', '', 'Другие эпизоды') : null,
    ...otherScenes.map((item) => observation(ctx, item)),
    allCreatures(ctx),
  ];
}

function sourcesPanel({ catalog, open }) {
  return [
    heading('Источники · ' + catalog.sources.length),
    note('Откройте запись, чтобы увидеть эпизод и связанные с ним наблюдения. Возможны спойлеры.'),
    element(
      'ul',
      'catalog-list',
      ...catalog.sources.map((source) =>
        element(
          'li',
          '',
          rowButton(source.id.toUpperCase() + ' · ' + source.title, source.locator, () =>
            open({ type: 'source', source: source.id })
          )
        )
      )
    ),
  ];
}

function sourcePanel(ctx) {
  const { catalog, panel, go, open, params } = ctx;
  const source = catalog.bySource.get(panel.source);
  if (!source) return sourcesPanel(ctx);
  const { calibration, observations, traits } = source;
  const featured = observations.find((item) => item.id === panel.highlight);
  const otherCreatures = [...source.creatures].filter(
    (entry) => !traits.some((item) => item.creature === entry)
  );
  const link = element('a', 'catalog-link', 'Открыть текст в новой вкладке');
  link.href = source.url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const modes = new Set(observations.flatMap((item) => item.experimentIds));
  if (calibration) modes.add('lab');
  if (traits.length) modes.add('clocks');
  const calibrationNote =
    calibration &&
    [
      'Для разговора с Ариной в разборе текста насчитали ' + calibration.syllables + ' слогов.',
      'За основу мы взяли обычную речь из исследования S10. Скорость ' +
        String(calibration.syllablesPerSec).replace('.', ',') +
        ' слога в секунду для этой сцены — наше предположение.',
    ].join(' ');
  return [
    label(source.id.toUpperCase() + (source.kind === 'paper' ? ' · Исследование' : ' · Роман')),
    heading(source.title),
    paragraph(source.locator),
    featured ? observation(ctx, featured, false) : null,
    group(link),
    calibration
      ? element('div', 'catalog-block', label('Как мы оценили время'), paragraph(calibrationNote))
      : null,
    group(
      ...[...modes].map((mode) =>
        button(mode === 'lab' && calibration ? 'К разговору с Ариной' : experiments[mode], () => go(mode))
      )
    ),
    params.N === 7 && source.layers.length
      ? group(
          ...source.layers.map((node) =>
            button(roman[node] + ' слой', () => open({ type: 'layer', node }), 'catalog-link')
          )
        )
      : null,
    traits.length || otherCreatures.length ? label('Связанные существа') : null,
    traits.length || otherCreatures.length
      ? group(
          ...traits.map(({ creature, trait }) =>
            button(
              creature.name + ' · ' + trait.label,
              () =>
                open({
                  type: 'creature',
                  creature: creature.id,
                  trait: trait.id,
                }),
              'catalog-link'
            )
          ),
          ...otherCreatures.map((item) =>
            button(item.name, () => open({ type: 'creature', creature: item.id }), 'catalog-link')
          )
        )
      : null,
    ...observations.filter((item) => item !== featured).map((item) => observation(ctx, item, false)),
  ];
}

export function renderCatalog(rootElement, ctx) {
  const { catalog, panel, params } = ctx;
  let content;
  if (panel.type === 'layer') content = layerPanel(ctx, panel.node);
  else if (!catalog)
    content = [heading('Справочник недоступен'), paragraph('Часы и расчёты продолжают работать.')];
  else if (panel.type === 'creature') content = creaturePanel(ctx);
  else if (panel.type === 'creatures') content = creaturesPanel(ctx);
  else if (panel.type === 'source') content = sourcePanel(ctx);
  else if (panel.type === 'evidence' && params.N === 7) content = evidencePanel(ctx);
  else content = sourcesPanel(ctx);
  rootElement.replaceChildren(element('div', 'catalog', ...content));
}
