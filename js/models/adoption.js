import { deskAid } from '../../data/adoption.js';
import { faq } from '../../data/faq.js';
import { element, list } from '../elements.js';
import { action } from './search.js';
import { renderNetwork } from './network.js';

const categories = [
  ['Workload', [2, 3]],
  ['Knowledge decisions', [0, 1, 4, 6, 7, 8, 9]],
  ['Permissions and accountability', [5, 10, 11, 12]],
];

export function faqView() {
  const view = element('section');
  const input = element('input', undefined, { type: 'search', id: 'faq-search' });
  const results = element('div');
  const reset = action('Clear FAQ search', () => { input.value = ''; update(); input.focus(); });
  function update() {
    results.replaceChildren();
    const query = input.value.trim().toLowerCase();
    for (const [category, indices] of categories) {
      const matches = indices.filter(i => faq[i].some(text => text.toLowerCase().includes(query)));
      if (!matches.length) continue;
      const group = element('section');
      group.append(element('h2', category));
      for (const i of matches) {
        const disclosure = element('details', undefined, { name: 'course-faq' });
        disclosure.append(element('summary', faq[i][0]), element('p', faq[i][1]));
        group.append(disclosure);
      }
      results.append(group);
    }
    if (!results.childElementCount) results.append(element('p', 'No matching questions', { role: 'status' }));
  }
  input.addEventListener('input', update);
  view.append(element('label', 'Search FAQ', { for: input.id }), input, reset, results);
  update();
  return view;
}

export function deskAidView(ui) {
  const view = element('div', undefined, { class: 'desk-aid-sheet' });
  const state = ui?.activity() ?? {};
  const saved = state.checks ?? {};
  let index = 0;
  for (const [title, items] of deskAid) {
    const section = element('section');
    section.append(element('h2', title));
    items.forEach(text => {
      const i = index++;
      if (ui) {
        const row = element('div', undefined, { class: 'check-row' });
        const input = element('input', undefined, { type: 'checkbox', id: 'desk-aid-' + i });
        input.checked = Boolean(saved[i]);
        input.addEventListener('change', () => ui.keep({ ...ui.activity(), checks: { ...ui.activity().checks, [i]: input.checked } }));
        row.append(input, element('label', text, { for: input.id }));
        section.append(row);
      } else section.append(element('p', text));
    });
    view.append(section);
  }
  return view;
}

export function renderAdoption(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model adoption ' + scene.component });
  const state = ui.activity();
  const change = (patch, message) => ui.update({ ...state, ...patch }, message);
  if (scene.component === 'starting-today') {
    const sequence = element('ol', undefined, { class: 'search-sequence' });
    for (const [title, explanation] of scene.sequence.slice(0, step)) {
      const row = element('li');
      row.append(element('strong', title), element('p', explanation));
      sequence.append(row);
    }
    view.append(sequence, action('Check permissions', () => ui.panel('Check permissions', [list([
      'When your training role can edit and the change is verified, save the improvement and check the revision',
      'When the role can only view and flag, describe the gap and give the evidence to an authorized reviewer',
      'Check that the audience and publication permissions allow sharing',
      'Ask a coach about unfamiliar decisions. Share workflow and tool feedback through the approved route',
    ])])));
  } else if (scene.component === 'rollout') {
    view.append(element('div', undefined, { class: 'rollout-copy' }));
    const labels = ['Coverage starts limited', 'Coaching helps people capture and refine useful knowledge', 'Benefits develop as more articles become usable and findable'];
    view.firstChild.append(...labels.slice(0, step).map(label => element('p', label)));
    if (step) view.append(renderNetwork(step, 'rollout'));
    if (step >= 1) view.append(action('No results', () => ui.panel('No results', [
      element('p', 'Refine your search with a symptom, exact error or relevant environment. If a reusable gap remains, capture what you know within your permissions'),
    ])));
    if (step >= 2) view.append(action('More time initially', () => ui.panel('Learning the workflow', [
      element('p', 'It takes time to learn the practices and build coverage. Ask for coaching and share recurring workflow problems or tool feedback'),
    ])));
  } else if (scene.component === 'measures') {
    const columns = element('div', undefined, { class: 'anatomy-layout' });
    for (const [title, items] of scene.measures.slice(0, step)) {
      const section = element('section');
      section.append(element('h2', title), list(items));
      columns.append(section);
    }
    view.append(columns);
    if (step >= 3) view.append(action('More articles', () => ui.panel('Look for useful outcomes', [list([
      'A relevant link shows when knowledge contributes to resolution',
      'An irrelevant link inflates volume and makes it harder to learn what works',
      'Coach the quality of decisions and check service outcomes. Avoid individual volume quotas',
    ])])));
  } else if (scene.component === 'coaching') {
    const nav = element('div', undefined, { class: 'actions' });
    const current = state.current ?? 0;
    scene.support.forEach(([title], i) => nav.append(action(title, () => change({ current: i }, title),
      { 'aria-pressed': String(i === current) })));
    view.append(nav, element('h2', scene.support[current][1]), element('p', scene.support[current][2]));
  } else if (scene.component === 'faq') {
    view.append(faqView());
  } else if (scene.component === 'desk-aid') {
    view.append(deskAidView(ui),
      action('Reset checklist', () => ui.update({}, 'Checklist reset')),
      action('Print or save as PDF', () => window.print(), { class: 'primary' }));
  } else {
    const actions = ['Reuse what exists', 'Improve what can be better', 'Capture what is new'];
    if (step) view.append(list(actions.slice(0, step)));
    if (step >= 3) view.append(renderNetwork(3, 'closing'),
      element('p', 'Solve for today. Capture for tomorrow. Improve for everyone.'),
      action('Open desk aid', () => ui.go('scene-63')));
  }
  return view;
}
