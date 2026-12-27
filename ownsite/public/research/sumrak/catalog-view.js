import { creaturesFor } from './content.js';

const roman = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
const experiments = { tour: 'Круг', clocks: 'Двое часов', lab: 'Лаборатория' };
const relations = { present: 'присутствие', visible: 'видимость', claimed: 'высказывание' };
const viewModes = { present: 'личное наблюдение', 'clear-sight': '«ясный взгляд»', account: 'рассказ' };
const kinds = { unique: 'Уникальное существо', group: 'Группа' };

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
  if (relation === 'claimed' && trait.status === 'statement') return range + ' · ' + status(trait);
  return range + ' · ' + relations[relation];
}

function allCreatures({ open }) {
  return button('Все существа', () => open({ type: 'creatures' }));
}

function layerPanel(ctx, node) {
  const { catalog, model, params, open } = ctx;
  const layer = params.N === 7 && catalog?.byLayer.get(node);
  const title = params.N === 7 ? roman[node] + ' слой' : 'Узел ' + node;
  const rate = model.K[node].toFixed(2).replace('.', ',');
  return [
    label('Прогноз модели'),
    heading(node === params.N ? (layer ? 'VII слой · Земля' : 'Земля') : title),
    layer ? paragraph(layer.summary) : null,
    element(
      'div',
      'catalog-block',
      element('strong', 'catalog-tempo', '×' + rate),
      paragraph('За одну земную секунду эталонные часы здесь отсчитают ' + rate + ' с.')
    ),
    layer
      ? group(
          button('Существа', () => open({ type: 'creatures', layers: [node] }), 'btn primary'),
          button('Откуда это известно?', () => open({ type: 'evidence', node }))
        )
      : null,
    !catalog ? note('Справочник недоступен. Часы и расчёты продолжают работать.') : null,
    !layer && catalog ? note('В этой модели узлы не связаны с книжными слоями.') : null,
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
      rowButton(creature.name, kinds[creature.kind], () => open(card))
    );
    if (linked) {
      const badges = links.map((link) => {
        const trait = creature.traits.find((item) => item.id === link.traitId);
        const title = linkText(link, trait);
        const badge = button(title, () => open({ ...card, trait: trait.id }), 'catalog-link');
        badge.setAttribute('aria-description', [creature.name, trait.label].join(' · '));
        return badge;
      });
      entry.append(badges.length ? group(...badges) : note('Нет привязки'));
    }
    list.append(entry);
  }
  return [
    layers?.length ? label((layers.length === 1 ? 'Слой ' : 'Слои ') + numerals(layers)) : null,
    heading((layers?.length ? 'Существа' : 'Все существа') + ' · ' + rows.length),
    layers?.length ? allCreatures(ctx) : null,
    !linked ? note('Сведения из книг относятся к семи слоям. Здесь показан общий список.') : null,
    rows.length ? list : paragraph('В подборке нет существ с такой связью'),
  ];
}

function observation(ctx, item, linkedSources = true) {
  const { measurement: m } = item;
  const subject = ctx.catalog.bySubject.get(item.subjectId).name;
  const subjectScope =
    item.scope === 'all'
      ? 'обобщение на все слои'
      : item.scope === 'unknown'
        ? 'слои неизвестны'
        : (item.relation === 'visible' ? 'видимость через ' : 'проявление на ') +
          numerals(item.manifestLayers);
  const observer = [item.observer, numerals(item.observerLayers), viewModes[item.viewMode]]
    .filter(Boolean)
    .join(' · ');
  const measured =
    m === null
      ? 'Нет измерения'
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
    note('Наблюдатель — ' + observer + '. Область описания — ' + subjectScope + '.'),
    note(measured + '. ' + item.unknown),
    linkedSources ? sourceLinks(ctx, item.sourceIds) : null
  );
}

function evidencePanel(ctx) {
  const entry = ctx.catalog.byLayer.get(ctx.panel.node);
  return [
    label('Свидетельства'),
    heading(roman[entry.id] + ' слой'),
    paragraph(entry.summary),
    sourceLinks(ctx, entry.sourceIds),
    ...entry.observations.map((item) => observation(ctx, item)),
  ];
}

function compareControls({ params, go, close, compare }, creature) {
  if (params.N !== 7) return button('Вернуть семь слоёв', () => go('base'), 'btn primary');
  if (!creature.layerLinks.length) return button('Открыть стенд', close, 'btn primary');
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
    block.append(label('Основание'), sourceLinks(ctx, trait.sourceIds));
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
    const show = button('Основание', () => open({ ...panel, trait: trait.id }));
    show.setAttribute('aria-label', 'Основание · ' + trait.label);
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
    label('Существа · ' + kinds[creature.kind]),
    heading(creature.name),
    paragraph(creature.summary),
    examples.length ? note('Из известных примеров — ' + examples.join(', ')) : null,
    compareControls(ctx, creature),
    ...traits.map((trait) => traitBlock(ctx, creature, trait)),
    element(
      'div',
      'catalog-limits',
      label(creature.unknownLabel ?? 'Что неизвестно'),
      paragraph(creature.unknown)
    ),
    otherScenes.length ? element('h3', '', 'Другие свидетельства') : null,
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
      'В работе S10 измеряли обычную речь. Перенос среднего темпа ' +
        String(calibration.syllablesPerSec).replace('.', ',') +
        ' слога/с на эту сцену — допущение модели.',
    ].join(' ');
  return [
    label(source.id.toUpperCase() + (source.kind === 'paper' ? ' · Исследование' : ' · Роман')),
    heading(source.title),
    paragraph(source.locator),
    group(link),
    calibration
      ? element('div', 'catalog-block', label('Настройка по сцене'), paragraph(calibrationNote))
      : null,
    group(
      ...[...modes].map((mode) =>
        button(mode === 'lab' && calibration ? 'К калибровке в лаборатории' : experiments[mode], () =>
          go(mode)
        )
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
    ...observations.map((item) => observation(ctx, item, false)),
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
