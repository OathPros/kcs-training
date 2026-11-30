import { vpn } from '../../data/workflow.js';
import { element } from '../elements.js';

function button(label, handler) {
  const node = element('button', label);
  node.addEventListener('click', handler);
  return node;
}

export function renderWorkspace(ui, fixture = vpn) {
  const state = ui.activity();
  const workspace = element('section', undefined, { class: 'workspace', 'aria-label': 'Training workspace' });
  workspace.append(element('h2', 'Training workspace'));
  const panes = element('div', undefined, { class: 'workspace-panes' });
  const ticket = element('section');
  ticket.append(element('h3', fixture.title), element('p', fixture.request), element('p', fixture.environment));
  if (!state.knowledge) ticket.append(button('Find knowledge', () => ui.update({ ...state, knowledge: true }, 'Knowledge opened')));
  panes.append(ticket);
  if (state.knowledge) {
    const results = element('section');
    results.append(element('h3', 'Knowledge results'));
    fixture.articles.forEach(([title], selected) => {
      results.append(button(title, () => ui.update({ ...state, selected }, 'Article opened')));
    });
    panes.append(results);
  }
  if (state.knowledge && state.selected !== undefined) {
    const [title, issue, confidence, audience] = fixture.articles[state.selected];
    const article = element('section');
    article.append(element('h3', title), element('p', issue), element('p', confidence + ' / ' + audience),
      element('p', 'Viewing an article preserves the ticket and its current state'));
    panes.append(article);
  }
  if (state.knowledge) {
    ticket.append(button('Return to ticket', () => ui.update({ ...state, knowledge: false }, 'Returned to the ticket')));
  }
  workspace.append(panes);
  return workspace;
}
