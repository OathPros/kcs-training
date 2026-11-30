import { access } from '../../data/reuse.js';
import { vpn } from '../../data/workflow.js';
import { element, list } from '../elements.js';
import { action, articleFields, searchWorkspace, vpnArticles } from './search.js';
import { demoBriefing } from './tickets.js';

const vpnFixture = { ...vpn, articles: vpnArticles };
const vpnSearch = {
  sample: ['VPN not working', 'VPN disconnects after password change', 'sleep', 'setup'],
  initialQuery: 'VPN not working',
  filter: 'Windows 11',
};

function links(view, fixture, selected, state, ui) {
  const current = state.links ?? [];
  view.append(element('h3', 'Linked knowledge'));
  if (!current.length) view.append(element('p', 'No articles linked'));
  for (const id of current) {
    const article = fixture.articles.find(item => item.id === id);
    view.append(element('p', article.title), action('Remove ' + id + ' link',
      () => ui.update({ ...state, links: current.filter(link => link !== id), submitted: false }, 'Link removed')));
  }
  if (selected && !current.includes(selected.id)) {
    view.append(action('Link article', () => {
      if (!state.confirmed || state.applied !== selected.id) {
        ui.update({ ...state, message: 'Confirm that this article contributed to the resolution before linking' }, 'Article not linked');
        return;
      }
      ui.update({ ...state, links: [...current, selected.id], message: 'Article linked to the ticket' }, 'Article linked');
    }));
  }
}

function reuseExercise(view, ui) {
  const { workspace, selected, state } = searchWorkspace(ui, access, { exercise: true });
  const form = element('form', undefined, { class: 'reuse-exercise-form' });
  const why = element('textarea', undefined, { id: 'reuse-why', rows: 2, required: '' });
  why.value = state.reason ?? '';
  const resolution = element('textarea', undefined, { id: 'reuse-resolution', rows: 2, required: '' });
  resolution.value = state.resolution ?? '';
  for (const [label, field, key] of [['Why this article applies', why, 'reason'], ['Resolution and verification', resolution, 'resolution']]) {
    field.addEventListener('input', () => ui.keep({ ...ui.activity(), [key]: field.value, submitted: false }));
    form.append(element('label', label, { for: field.id }), field);
  }
  if (selected) {
    form.append(action('Verify simulated outcome', () => {
      const applicable = selected.id === 'A1' && Boolean(state.attempts?.some(value => value.trim())) &&
        Boolean(why.value.trim()) && Boolean(resolution.value.trim());
      const message = applicable ? 'Access authorized and restored in the exercise. The requestor can open reports' :
        'The issue remains open. Check the sign-in result, exact error, search and documented plan';
      ui.update({ ...ui.activity(), applied: applicable ? selected.id : '', confirmed: applicable, message, submitted: false }, 'Simulation outcome updated');
    }, { type: 'button' }));
  }
  if (state.message) form.append(element('p', state.message, { role: 'status' }));
  const associations = element('div');
  links(associations, access, selected, state, ui);
  form.append(element('button', 'Submit', { class: 'primary', type: 'submit' }));
  form.addEventListener('submit', event => {
    event.preventDefault();
    const saved = ui.activity();
    const submitted = Boolean(saved.confirmed && saved.links?.includes('A1'));
    ui.update({
      ...saved, submitted,
      message: submitted ? 'Attempt submitted for review' : 'Confirm the outcome and link the article that contributed to it',
    }, 'Submission updated');
  });
  if (state.submitted && ui.explore && !ui.canDebrief(state, 0)) {
    form.append(action('Review attempt', () => ui.revealDebrief(0), { type: 'button' }));
  }
  if (ui.presenting) form.append(action('Reveal debrief', () => ui.revealDebrief(0), { type: 'button' }));
  if (state.submitted && ui.canDebrief(state, 0)) {
    form.append(element('p', 'A1 matches because the requestor is already signed in and the error is about viewer entitlement. Use the approved access route and confirm the report opens before linking. Compare the recorded search, decision and resolution with these steps'));
  }
  workspace.append(associations, form, action('Reset exercise', () => ui.update({}, 'Exercise reset')));
  view.append(workspace);
}

export function renderReuse(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model ' + scene.component });
  const state = ui.activity();
  const change = (patch, message) => ui.update({ ...state, ...patch }, message);
  if (scene.component === 'search-moments') {
    const sequence = element('ol', undefined, { class: 'search-sequence' });
    for (const [label, query, instruction] of scene.moments.slice(0, step)) {
      const row = element('li');
      row.append(element('strong', label), element('p', instruction), element('code', query));
      sequence.append(row);
    }
    view.append(sequence);
    if (step >= 4) view.append(element('p', 'Refine the search after a failed attempt before deciding there is a knowledge gap'));
  } else if (scene.component === 'search-workspace' || (scene.component === 'search-live' && ui.explore && !state.paused)) {
    view.append(searchWorkspace(ui, vpnFixture, vpnSearch).workspace);
  } else if (scene.component === 'search-live') {
    if (step) view.append(element('p', 'VPN not working → VPN disconnects after password change', { class: 'search-pair' }));
    view.append(demoBriefing(scene, ui));
  } else if (scene.component === 'applicability') {
    const panes = element('div', undefined, { class: 'workspace-panes' });
    const request = element('section');
    request.append(element('h2', 'Requestor context'), element('p', vpn.request), element('p', vpn.environment));
    panes.append(request);
    for (const article of [vpnArticles[1], vpnArticles[0]]) {
      const column = articleFields(article);
      column.append(action('Evaluate ' + article.id, () => change({ selected: article.id, review: false }, 'Article selected'),
        { 'aria-pressed': String(state.selected === article.id) }));
      panes.append(column);
    }
    view.append(panes);
    if (state.selected) {
      const conditions = element('div', undefined, { class: 'actions' });
      const fields = ['Issue', 'Environment', 'Prerequisites', 'Resolution', 'Confidence'];
      fields.forEach((label, i) => conditions.append(action(label, () => change({ condition: i }, label),
        { 'aria-pressed': String(state.condition === i) })));
      view.append(conditions, action('Review applicability', () => change({ review: true }, 'Applicability reviewed')));
      const match = state.selected === 'V1';
      const check = [
        match ? 'Immediate disconnect and repeated authentication match' : 'First-time setup differs from an immediate disconnect',
        match ? 'Windows 11 and saved credentials match the investigated context' : 'The requestor already has a configured VPN client',
        match ? 'Locate the approved credential-removal procedure before acting' : 'The device must need first-time setup',
        match ? 'The article addresses previously saved credentials' : 'Setup guidance does not address the observed symptoms',
        'Confidence does not remove the need to verify applicability, prerequisites and authorization',
      ];
      if (state.condition !== undefined) view.append(element('p', check[state.condition], { role: 'status' }));
      if (state.review) view.append(element('p', match
        ? 'V1 aligns with the ticket. The exact approved procedure is still required before it can be used'
        : 'The higher-ranked setup article does not apply. Compare issue and environment again', { role: 'status' }));
    }
  } else if (scene.component === 'apply-knowledge') {
    view.append(element('p', 'The approved credential-removal procedure is required before applying this article', { class: 'safety-note' }));
    if (step >= 1) view.append(action('Read VPN article', () => ui.panel(vpnArticles[0].title, [articleFields(vpnArticles[0])])));
    if (step >= 2) {
      view.append(element('p', 'In this walkthrough, assume the approved procedure was followed. Choose the simulated response'));
      for (const outcome of ['Resolved', 'Not resolved']) {
        view.append(action(outcome, () => change({ outcome }, outcome), { 'aria-pressed': String(state.outcome === outcome) }));
      }
      if (state.outcome) view.append(element('p', state.outcome === 'Resolved'
        ? 'Review the article and record the contribution to resolution. Keep internal knowledge within the permitted audience'
        : 'Keep the ticket open. Continue investigating and search again with any new findings', { role: 'status' }));
    }
  } else if (scene.component === 'link-live') {
    if (ui.explore && !state.paused) {
      const initial = { ...state, confirmed: true, applied: 'V1', links: state.links ?? ['V2'] };
      const selected = vpnArticles.find(article => article.id === initial.selected);
      view.append(element('h2', 'Training workspace'));
      for (const article of vpnArticles.slice(0, 2)) view.append(action('View ' + article.id, () =>
        ui.update({ ...initial, selected: article.id }, 'Article viewed')));
      if (selected) view.append(articleFields(selected), element('p', 'The article audience is internal'));
      links(view, vpnFixture, selected, initial, ui);
      if (state.message) view.append(element('p', state.message, { role: 'status' }));
    } else {
      const movements = ['View / read knowledge', 'Share / send appropriate knowledge', 'Link / record the contribution to resolution'];
      if (step) view.append(list(movements.slice(0, step)));
      view.append(demoBriefing(scene, ui));
    }
  } else {
    reuseExercise(view, ui);
  }
  return view;
}
