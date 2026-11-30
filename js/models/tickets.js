import { vpn, workflow } from '../../data/workflow.js';
import { element, list } from '../elements.js';
import { renderWorkspace } from './workspace.js';

function button(label, handler, attributes) {
  const control = element('button', label, attributes);
  control.addEventListener('click', handler);
  return control;
}

export function workflowDiagram(step, select) {
  const flow = element('div', undefined, { class: 'ticket-flow', 'aria-label': 'Ticket handling workflow' });
  const phases = [
    { title: 'Intake and search', start: 0, end: 3 },
    { title: 'Knowledge decision', start: 3, end: 6 },
    { title: 'Resolve and close', start: 6, end: 9 },
  ];
  const visible = [0, 2, 4, 6, 7, 9][step];
  for (const { title, start, end } of phases) {
    if (start >= visible) break;
    const phase = element('section', undefined, { class: 'workflow-phase' });
    phase.append(element('h2', title));
    const path = element('ol', undefined, { class: 'workflow-path' });
    const makeItem = ([label, explanation]) => {
      const item = element('li');
      item.append(button(label, () => select(label, explanation)));
      return item;
    };
    if (start === 3) {
      const decision = makeItem(workflow[start]);
      if (visible >= end) {
        const outcomes = element('ul', undefined, { class: 'workflow-outcomes' });
        outcomes.append(...workflow.slice(start + 1, end).map(makeItem));
        decision.append(outcomes);
      }
      path.append(decision);
    } else {
      path.append(...workflow.slice(start, Math.min(end, visible)).map(makeItem));
    }
    phase.append(path);
    if (start === 3 && step >= 3) {
      phase.append(element('p', 'Return to Search when new findings change the issue', { class: 'return-path' }));
    }
    flow.append(phase);
  }
  return flow;
}

export function demoBriefing(scene, ui) {
  const view = element('section', undefined, { class: 'demo-brief' });
  view.append(element('h2', 'What to observe'), list(scene.observations));
  const paused = ui.activity().paused;
  if (paused) view.append(element('p', 'Live demonstration in progress. Return here to resume the course', { role: 'status' }));
  view.append(button(paused ? 'Resume course' : 'Pause for live demonstration',
    () => ui.update({ ...ui.activity(), paused: !paused }, paused ? 'Course resumed' : 'Course paused'),
    { class: 'primary' }));
  return view;
}

const originalContext = 'VPN disconnects immediately after connecting on Windows 11 following a password change.';

export function renderTicketScene(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson tickets ' + scene.component });
  const state = ui.activity();
  if (scene.component === 'workflow') {
    view.append(workflowDiagram(step, (label, text) => ui.panel(label, [element('p', text)])));
  } else if (scene.component === 'orientation') {
    view.append(ui.explore && !state.paused ? renderWorkspace(ui) : demoBriefing(scene, ui));
  } else if (scene.component === 'issue-context') {
    view.append(element('blockquote', 'VPN not working'));
    if (step >= 3) view.append(element('blockquote', originalContext));
    const questions = element('div', undefined, { class: 'actions' });
    for (const [label, question, answer] of scene.context.slice(0, step)) {
      questions.append(button(label, () => ui.panel(label, [element('h3', question), element('p', answer)])));
    }
    view.append(questions);
  } else if (scene.component === 'extract') {
    const sideBySide = element('div', undefined, { class: 'workspace-panes' });
    const ticket = element('section');
    ticket.append(element('h2', 'Ticket'), element('p', vpn.request));
    const article = element('section');
    article.append(element('h2', 'Article'), element('p', 'VPN disconnects immediately after connecting on Windows 11'));
    sideBySide.append(ticket, article);
    view.append(sideBySide);
    if (step) {
      const responses = ['Keep in ticket', 'Reuse in article', 'Both if relevant'];
      const fields = element('div', undefined, { class: 'extract-list' });
      for (const [i, [label, text, answer]] of scene.fields.entries()) {
        const row = element('div');
        const select = element('select', undefined, { id: 'extract-' + i });
        row.append(element('label', label, { for: select.id }), element('p', text));
        select.append(element('option', 'Choose a destination', { value: '' }));
        responses.forEach((name, value) => select.append(element('option', name, { value })));
        select.value = state.fields?.[i] ?? '';
        select.addEventListener('change', () => {
          state.fields ??= {};
          state.fields[i] = select.value;
          ui.update(state, label + ' classification saved');
          view.ownerDocument.getElementById(select.id)?.focus();
        });
        row.append(select);
        if (ui.canDebrief(state, 0)) row.append(element('p', responses[answer]));
        fields.append(row);
      }
      view.append(fields);
      if (ui.presenting || ui.explore && Object.values(state.fields ?? {}).filter(Boolean).length === scene.fields.length) {
        view.append(button(ui.presenting ? 'Reveal debrief' : 'Check classifications', () => ui.revealDebrief(0)));
      }
    }
  }
  return view;
}
