import { anatomy, article } from '../../data/create.js';
import { element, list } from '../elements.js';
import { action } from './search.js';
import { decisionGates } from './improve.js';

export function articleDocument(input = article, fields = [0, 1, 2, 3, 4, 5], choose, selected) {
  const document = element('article', undefined, { class: 'learning-article', 'aria-label': 'Knowledge article' });
  for (const i of fields) {
    const label = anatomy[i][0];
    const value = input[label.toLowerCase()];
    const section = element('section', undefined, { 'data-field': label });
    if (choose) section.append(action(label, () => choose(i, label), { 'aria-pressed': String(i === selected) }));
    else section.append(element('h3', label));
    if (Array.isArray(value)) {
      const items = i === 3 ? element('ol') : list(value);
      if (i === 3) value.forEach(text => items.append(element('li', text)));
      section.append(items);
    } else if (value) section.append(element('p', value));
    document.append(section);
  }
  if (fields.includes(3) && input.caveat) document.append(element('p', input.caveat, { class: 'safety-note' }));
  return document;
}

export function decisionPractice(scene, ui) {
  const state = ui.activity();
  const index = state.index ?? 0;
  const rows = scene.comparison.slice(1);
  const [scenario] = rows[index];
  const view = element('section', undefined, { class: 'classification' });
  view.append(element('p', `Situation ${index + 1} of ${rows.length}`), element('h2', scenario.replace(/[.?!]$/, '')));
  const buttons = element('div', undefined, { class: 'actions' });
  scene.choices.forEach((label, value) => buttons.append(action(label, () => {
    state.choices ??= {};
    state.choices[index] = value;
    ui.update(state, label);
  }, { 'aria-pressed': String(state.choices?.[index] === value) })));
  view.append(buttons);
  if (ui.canDebrief(state, index)) {
    view.append(element('p', scene.choices[scene.answers[index]] + ' / ' + scene.reasons[index], { role: 'status', class: 'feedback' }));
  } else if (ui.presenting || ui.explore && state.choices?.[index] !== undefined) {
    view.append(action(ui.presenting ? 'Reveal debrief' : 'Check decision', () => ui.revealDebrief(index)));
  }
  const navigation = element('div', undefined, { class: 'actions' });
  if (index > 0) navigation.append(action('Previous situation', () => ui.update({ ...state, index: index - 1 }, '', true)));
  if (index < rows.length - 1) navigation.append(action('Next situation', () => ui.update({ ...state, index: index + 1 }, '', true)));
  view.append(navigation, action('Reset decisions', () => ui.update({}, 'Decisions reset', true)));
  return view;
}

export function renderCreate(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model ' + scene.component });
  const state = ui.activity();
  const change = (patch, message) => ui.update({ ...state, ...patch }, message);
  if (scene.component === 'creation-gates') {
    if (step) view.append(decisionGates(ui, [
      ['reusable', 'Reusable discovery'],
      ['covered', 'Already covered', value => step >= 2 && value.reusable === true],
      ['improvable', 'Can existing knowledge be improved', value => step >= 3 && value.reusable === true && value.covered === false],
    ], value => {
      if (value.reusable === false) return 'Complete the ticket without forcing an article';
      if (!value.reusable || step < 2) return '';
      if (value.covered === true) return 'Reuse the applicable article';
      if (value.covered === undefined || step < 3) return '';
      if (value.improvable === true) return 'Improve it within your permissions or flag the verified gap';
      if (value.improvable === false) return 'Create within your permissions when investigation confirms a reusable gap. Investigate further if you are unsure';
      return '';
    }));
  } else if (scene.component === 'creation-practice') {
    view.append(decisionPractice(scene, ui));
  } else if (scene.component === 'capture-timeline') {
    const panes = element('div', undefined, { class: 'workspace-panes' });
    const timeline = element('section');
    timeline.append(element('h2', 'Ticket timeline'));
    const draft = element('section');
    draft.append(element('h2', 'Article draft'));
    const events = scene.events.slice(0, step);
    for (const [stage, observed, field, learned] of events) {
      timeline.append(element('h3', stage), element('p', observed));
      draft.append(element('h3', field), element('p', learned));
    }
    if (events.length) panes.append(timeline, draft);
    view.append(panes);
  } else if (scene.component === 'requestor-comparison') {
    const selected = Math.min(state.selection ?? step - 1, step - 1);
    if (selected >= 0) {
      const pair = scene.comparison[selected + 1];
      const panes = element('div', undefined, { class: 'workspace-panes' });
      pair.forEach((text, i) => {
        const fragment = element('section');
        fragment.append(element('h2', scene.comparison[0][i]), element('p', text),
          action(i ? 'Show cause field' : 'Show issue field', () => change({ field: i }, i ? 'Cause' : 'Issue')));
        panes.append(fragment);
      });
      view.append(panes);
      if (state.field !== undefined) view.append(element('p', state.field ?
        'Cause / Record the technical explanation only after it has been verified' :
        'Issue / Keep the requestor’s words and observable symptoms', { role: 'status' }));
    }
    const controls = element('div', undefined, { class: 'actions' });
    scene.steps.slice(0, step).forEach(({ control }, i) => controls.append(action(control,
      () => change({ selection: i, field: undefined }, control), { 'aria-pressed': String(i === selected) })));
    view.append(controls);
  } else if (scene.component === 'standalone-article') {
    if (step) view.append(articleDocument(article, step >= 2 ? [0, 1, 2, 3] : [0, 1, 2]));
    if (step >= 3) view.append(element('p', 'Colleagues can find, review and improve this article without opening the original ticket'));
  } else if (scene.component === 'anatomy') {
    const selected = state.selection ?? 0;
    const choose = (selection, label) => change({ selection }, label);
    const [label, purpose, good, poor, omit, standard] = anatomy[selected];
    const details = element('section', undefined, { class: 'model-detail' });
    details.append(element('h2', purpose), element('p', good),
      element('h3', 'Example to improve'), element('p', poor), element('p', omit),
      element('h3', 'Content check'), element('p', standard));
    const columns = element('div', undefined, { class: 'anatomy-layout' });
    const fields = element('nav', undefined, { 'aria-label': 'Article fields' });
    anatomy.forEach(([name], i) => fields.append(action(name, () => choose(i, name), { 'aria-pressed': String(i === selected) })));
    columns.append(articleDocument(article, [0, selected].filter((item, i, values) => values.indexOf(item) === i)), details);
    view.append(fields, columns);
  }
  return view;
}
