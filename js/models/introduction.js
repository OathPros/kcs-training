import { element, list } from '../elements.js';
import { renderNetwork } from './network.js';

function action(label, handler, attributes) {
  const button = element('button', label, attributes);
  button.addEventListener('click', handler);
  return button;
}

export function comparisonTable(rows) {
  const table = element('table', undefined, { class: 'comparison' });
  const head = table.createTHead().insertRow();
  for (const title of rows[0]) head.append(element('th', title, { scope: 'col' }));
  const body = table.createTBody();
  for (const pair of rows.slice(1)) {
    const row = body.insertRow();
    for (const text of pair) row.append(element('td', text));
  }
  return table;
}

const block = (title, text) => {
  const section = element('section');
  section.append(element('h2', title));
  if (text) section.append(element('p', text));
  return section;
};

export function renderIntroduction(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson ' + scene.component });
  switch (scene.component) {
    case 'journey':
      scene.groups.slice(0, step).forEach(([heading, milestones]) => {
        const group = block(heading);
        for (const [label, indices, module] of milestones) {
          group.append(action(label, () => ui.panel(label, [element('p', module), list(indices.map(i => scene.details[i]))])));
        }
        view.append(group);
      });
      return view;
    case 'fragmented': {
      const agents = block('Same issue');
      agents.append(list(Array.from({ length: 3 }, (_, i) =>
        `Agent ${i + 1} / ${step >= 2 ? 'Investigates independently' : 'Receives the request'}`)));
      view.append(agents);
      if (step >= 1) {
        const fragments = block('Scattered answers');
        for (const [label, text] of scene.sources) {
          fragments.append(action(label, () => ui.panel(label, [element('p', text)])));
        }
        view.append(fragments);
      }
      return view;
    }
    case 'definition':
      return renderNetwork(step, 'definition');
    case 'benefits': {
      view.append(block('Shared knowledge'));
      const branches = element('div', undefined, { class: 'branches' });
      for (const [label, outcome, indices] of scene.stakeholders.slice(0, step)) {
        const button = action(label, () => ui.panel(label, [list(indices.map(i => scene.details[i]))]));
        button.append(element('span', outcome));
        branches.append(button);
      }
      view.append(branches);
      return view;
    }
    case 'comparison': {
      const groups = [[1], [2, 3, 4], [5, 6], [7, 8]];
      view.append(comparisonTable([scene.comparison[0], ...groups[step].map(i => scene.comparison[i])]));
      view.append(action('All comparisons', () => ui.panel('All comparisons', [comparisonTable(scene.comparison)])));
      return view;
    }
    case 'roles':
      view.append(element('div', 'Knowledge worker', { class: 'role-centre' }));
      if (step >= 1) view.append(block('Consume', 'Search before repeating an investigation and reuse what applies'));
      if (step >= 2) view.append(block('Contribute', 'Improve unclear knowledge and capture new discoveries'));
      if (step >= 3) {
        const boundary = block('Work within your permissions', 'Collaborate with colleagues and KCS coaches');
        boundary.className = 'role-boundary';
        view.append(boundary);
      }
      return view;
    default:
      throw new Error('Unknown introduction component ' + scene.component);
  }
}
