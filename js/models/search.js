import { vpn } from '../../data/workflow.js';
import { element } from '../elements.js';

export const vpnArticles = vpn.articles.map(([title, issue, confidence, audience], i) => ({
  id: 'V' + (i + 1), title, issue, confidence, audience,
  environment: ['Corporate VPN client, Windows 11, saved credentials', 'New device without previous configuration', 'Laptop waking after sleep'][i],
  tags: ['vpn disconnect password change repeated authentication windows 11 credentials', 'vpn install setup new device', 'vpn disconnect sleep resume'][i],
  resolution: [
    'Disconnect the VPN, follow the approved procedure for removing saved VPN credentials, reconnect using current credentials and verify the connection remains active. The exact approved procedure or reference must be available before applying this article.',
    'Consult the approved VPN setup procedure and verify the connection',
    'Follow approved reconnection guidance and verify the connection',
  ][i],
}));

const ignored = new Set(['a', 'to', 'in', 'on', 'after', 'not', 'working', 'the', 'is', 'my']);
const tokens = query => query.toLowerCase().match(/[a-z0-9]+/g)?.filter(word => !ignored.has(word)) ?? [];

export function searchArticles(articles, query, filter = '') {
  const terms = [...new Set(tokens(query))];
  return articles
    .filter(article => !filter || article.environment.toLowerCase().includes(filter.toLowerCase()))
    .map(article => {
      const matches = terms.filter(term => [article.title, article.tags, article.issue, article.environment].some(text =>
        tokens(text).some(word => word === term || term.length > 3 && (word.startsWith(term) || term.startsWith(word)))));
      const score = matches.length;
      return { article, score, matches };
    })
    .filter(result => !terms.length || result.score > 0)
    .sort((a, b) => b.score - a.score);
}

export function action(label, handler, options = {}) {
  const button = element('button', label, options);
  button.addEventListener('click', handler);
  return button;
}

export function articleFields(article) {
  const area = element('section', undefined, { class: 'article-reader' });
  area.append(element('h3', article.title));
  const fields = element('dl');
  for (const [label, text] of [
    ['Issue', article.issue], ['Environment', article.environment], ['Resolution', article.resolution],
    ['Confidence', article.confidence], ['Audience', article.audience],
  ]) fields.append(element('dt', label), element('dd', text));
  area.append(fields);
  return area;
}

export function searchWorkspace(ui, fixture, options = {}) {
  const { sample = [], filter = '', initialQuery = '', exercise = false } = options;
  const articleList = fixture.articles;
  const state = ui.activity();
  const workspace = element('section', undefined, { class: 'search-workspace-panel', 'aria-label': 'Training workspace' });
  workspace.append(element('h2', 'Training workspace'));
  const panes = element('div', undefined, { class: 'workspace-panes' });
  const ticket = element('section');
  ticket.append(element('h3', fixture.title), element('p', fixture.request), element('p', fixture.environment));
  const search = element('section');
  const form = element('form');
  const query = element('input', undefined, { type: 'search', id: 'knowledge-query' });
  query.value = state.query ?? initialQuery;
  form.append(element('label', 'Search knowledge', { for: query.id }), query);
  const active = state.filter ?? '';
  const recordSearch = (value, activeFilter) => {
    const updated = { ...state, query: value, filter: activeFilter, selected: undefined };
    if (exercise) updated.attempts = [...(state.attempts ?? []), value];
    ui.update(updated, 'Search results updated');
    document.getElementById(query.id)?.focus();
  };
  if (filter) {
    const select = element('select', undefined, { id: 'knowledge-filter' });
    select.append(element('option', 'All environments', { value: '' }), element('option', filter, { value: filter }));
    select.value = active;
    select.addEventListener('change', () => recordSearch(query.value, select.value));
    form.append(element('label', 'Environment', { for: select.id }), select);
  }
  form.append(element('button', 'Search', { type: 'submit', class: 'primary' }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    recordSearch(query.value, form.querySelector('select')?.value ?? '');
  });
  search.append(form);
  if (sample.length) {
    const examples = element('div', undefined, { class: 'sample-queries actions' });
    for (const label of sample) examples.append(action(label, () => recordSearch(label, active)));
    search.append(examples);
  }
  search.append(action('Reset search', () => ui.update({ ...state, query: initialQuery, filter: '', selected: undefined }, 'Search reset')));
  const results = searchArticles(articleList, query.value, active);
  if (!results.length) search.append(element('p', 'No results. Try a shorter phrase or use the requestor’s wording', { role: 'status' }));
  else {
    search.append(element('h3', 'Results'));
    for (const { article, matches } of results) {
      const match = action(article.title, () => ui.update({ ...state, selected: article.id }, 'Article opened'), {
        'aria-pressed': String(article.id === state.selected),
      });
      if (matches.length) match.append(element('span', 'Matched ' + matches.join(', ')));
      search.append(match);
    }
  }
  panes.append(ticket, search);
  const selected = articleList.find(article => article.id === state.selected);
  if (selected) panes.append(articleFields(selected));
  workspace.append(panes);
  return { workspace, selected, state };
}
