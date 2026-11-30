import { practices } from '../../data/methodology.js';
import { element } from '../elements.js';

function select(ui, selection, current, text, classes = '') {
  const button = element('button', text, {
    'aria-pressed': String(selection === current),
    class: classes,
  });
  button.addEventListener('click', () => ui.update({ selection }, text));
  return button;
}

function explanation(title, text, example) {
  const content = element('section', undefined, { class: 'model-detail', 'aria-label': 'Selection details' });
  content.append(element('h2', title), element('p', text));
  if (example) content.append(element('p', example));
  return content;
}

function radial(view, entries, center, ui, selection, prefix = '') {
  const diagram = element('div', undefined, { class: 'radial' });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 300 300');
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('aria-hidden', 'true');
  const connectors = ['M150 50V150', 'M250 150H150', 'M150 250V150', 'M50 150H150'];
  entries.forEach((entry, i) => {
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', connectors[i]);
    const key = prefix ? prefix + i : i;
    if (selection === key) path.classList.add('active');
    svg.append(path);
    const button = select(ui, key, selection, entry[0], 'spoke spoke-' + i + ' ' + entry[0].toLowerCase());
    diagram.append(button);
  });
  diagram.prepend(svg);
  if (center) diagram.append(element('strong', center, { class: 'radial-centre' }));
  view.append(diagram);
}

export function renderMethodology(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson methodology ' + scene.component });
  const selection = ui.activity().selection;
  if (scene.component === 'principles' || scene.component === 'practices') {
    const isPractice = scene.component === 'practices';
    const entries = isPractice ? practices : scene.principles.slice(0, step);
    const current = selection ?? (isPractice ? 2 : undefined);
    radial(view, entries, isPractice ? 'Solve Loop' : 'Shared knowledge', ui, current);
    if (isPractice) view.append(element('p', 'Use the practices in any order as the ticket requires'));
    if (entries[current]) {
      const [label, headline, text, example] = entries[current];
      view.append(explanation(isPractice ? headline : label, isPractice ? text : headline, isPractice ? example : text));
      if (!isPractice) view.append(select(ui, -1, current, 'Overview'));
    }
    return view;
  }
  if (scene.component === 'double-loop') {
    const evolve = element('section', undefined, { class: 'evolve-loop' });
    const solve = element('section', undefined, { class: 'solve-loop' });
    const entries = [
      ['Solve Loop', 'Individual interactions', 'Resolve a request and maintain the knowledge you use'],
      ['Shared knowledge', 'Knowledge connects both loops', 'A verified clarification on one ticket helps other agents'],
      ['Evolve Loop', 'Organizational learning and improvement', 'Review repeated demand to identify patterns and improve services, processes or articles'],
      ['Feedback', 'Improvements help future tickets', 'Use the improved guidance the next time someone reports a similar issue'],
    ];
    if (step >= 1) solve.append(select(ui, 0, selection, entries[0][0]));
    if (step >= 2) radial(solve, practices, step >= 3 ? 'Shared knowledge' : 'Solve Loop', ui, selection, 'practice-');
    if (step >= 3) solve.append(select(ui, 1, selection, entries[1][0]));
    if (step >= 4) evolve.append(select(ui, 2, selection, entries[2][0]), element('p', entries[2][1]));
    if (step >= 1) evolve.append(solve);
    if (step >= 5) evolve.append(select(ui, 3, selection, entries[3][0]), element('p', entries[3][1]));
    if (step >= 1) view.append(evolve);
    const minimumStep = [1, 3, 4, 5];
    const visibleSelection = typeof selection === 'number' && minimumStep[selection] <= step;
    if (visibleSelection) view.append(explanation(...entries[selection]));
    if (step >= 2 && typeof selection === 'string' && selection.startsWith('practice-')) {
      view.append(explanation(...practices[Number(selection.slice(9))].slice(1)));
    }
    if (visibleSelection || step >= 2 && typeof selection === 'string') view.append(select(ui, -1, selection, 'Overview'));
    return view;
  }
  if (scene.component === 'behaviours') {
    const current = selection ?? 0;
    const index = element('nav', undefined, { class: 'behaviour-index', 'aria-label': 'KCS behaviours' });
    scene.behaviours.forEach(([label], i) => index.append(select(ui, i, current, label)));
    const example = element('div', undefined, { class: 'behaviour-example' });
    const report = element('figure', undefined, { class: 'requestor-report' });
    report.append(element('figcaption', 'Requestor report'), element('blockquote', scene.intro));
    const [label, guidance, application] = scene.behaviours[current];
    const detail = explanation(label, guidance);
    const workedExample = element('div', undefined, { class: 'behaviour-application' });
    workedExample.append(element('h3', 'On this ticket'), element('p', application));
    detail.append(workedExample);
    example.append(report, detail);
    view.append(index, example);
    return view;
  }
  const current = Math.min(selection ?? step, step);
  const timeline = element('div', undefined, { class: 'actions lesson-index' });
  scene.revisions.slice(0, step + 1).forEach(([label], i) => timeline.append(select(ui, i, current, label)));
  const [, title, excerpt] = scene.revisions[current];
  view.append(timeline, explanation(title, excerpt));
  return view;
}
