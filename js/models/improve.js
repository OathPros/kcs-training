import { cases, differences } from '../../data/improve.js';
import { access } from '../../data/reuse.js';
import { element } from '../elements.js';
import { action, articleFields } from './search.js';
import { demoBriefing } from './tickets.js';

export function decisionGates(ui, specs, outcome) {
  const state = ui.activity();
  const container = element('div', undefined, { class: 'decision-gates' });
  for (const [key, question, visible] of specs) {
    if (visible && !visible(state)) continue;
    const gate = element('fieldset');
    gate.append(element('legend', question));
    for (const [value, label] of [[true, 'Yes'], [false, 'No']]) {
      gate.append(action(label, () => ui.update({ ...state, [key]: value }, label),
        { 'aria-pressed': String(state[key] === value) }));
    }
    container.append(gate);
  }
  const result = outcome(state);
  if (result) container.append(element('p', result, { class: 'decision-result', role: 'status' }));
  container.append(action('Reset decision', () => ui.update({}, 'Decision reset')));
  return container;
}

export function editOrFlag(ui, assignments = cases, demo = false) {
  const state = ui.activity();
  const index = state.index ?? 0;
  const item = assignments[index];
  const attempt = state.attempts?.[item.id] ?? {};
  const allowed = item.authorized && item.confident;
  const workspace = element('section', undefined, { class: 'improvement-workspace', 'aria-label': 'Training workspace' });
  workspace.append(element('h2', 'Training workspace'));
  const tabs = element('nav', undefined, { 'aria-label': 'Article cases' });
  assignments.forEach(({ name }, i) => tabs.append(action(name, () => ui.update({ ...state, index: i }, name),
    { 'aria-pressed': String(index === i) })));
  workspace.append(tabs);
  const panes = element('div', undefined, { class: 'workspace-panes' });
  const record = element('section');
  record.append(element('h3', item.title), element('p', item.issue), element('p', item.finding));
  const editor = element('section');
  const keep = (patch, announce) => {
    const current = ui.activity();
    const replacements = { ...current.attempts, [item.id]: { ...current.attempts?.[item.id], ...patch } };
    const updated = { ...current, attempts: replacements, submitted: patch.saved === undefined ? false : current.submitted };
    if (announce) ui.update(updated, announce);
    else ui.keep(updated);
  };
  const controls = element('div', undefined, { class: 'actions' });
  controls.append(action('Edit article', () => keep({ action: 'edit', message: '', preview: false }, 'Editing opened'),
    { ...(allowed ? {} : { disabled: '' }), 'aria-pressed': String(attempt.action === 'edit') }));
  controls.append(action('Flag article', () => keep({ action: 'flag', message: '', preview: false }, 'Feedback opened'),
    { 'aria-pressed': String(attempt.action === 'flag') }));
  editor.append(controls);
  if (!allowed) editor.append(element('p', item.authorized
    ? 'Verify the correction before editing. Flag the uncertainty for review'
    : 'Your training role can view the article and submit feedback'));
  if (attempt.action) {
    const edit = attempt.action === 'edit';
    const draft = element('textarea', undefined, { id: 'improvement-draft', rows: 3 });
    draft.value = attempt.draft ?? '';
    draft.addEventListener('input', () => keep({ draft: draft.value, preview: false }));
    const reason = element('textarea', undefined, { id: 'improvement-reason', rows: 2 });
    reason.value = attempt.reason ?? '';
    reason.addEventListener('input', () => keep({ reason: reason.value }));
    editor.append(element('label', edit ? 'Updated issue text' : 'Actionable feedback', { for: draft.id }), draft);
    if (!demo) editor.append(element('label', 'Reason for the action', { for: reason.id }), reason);
    if (attempt.preview) editor.append(element('p', 'Preview: ' + attempt.draft));
    if (edit) editor.append(action('Preview revision', () => {
      const draftText = ui.activity().attempts?.[item.id]?.draft;
      if (draftText?.trim()) keep({ preview: true }, 'Revision previewed');
    }));
    editor.append(action(edit ? 'Save revision' : 'Submit feedback', () => {
      const saved = ui.activity().attempts?.[item.id] ?? {};
      if (!saved.draft?.trim() || !demo && !saved.reason?.trim()) {
        keep({ message: 'Enter the proposed text and the reason for the action' }, 'More detail required');
        return;
      }
      if (edit && (!allowed || !saved.preview)) {
        keep({ message: 'Preview the verified revision before saving' }, 'Revision not saved');
        return;
      }
      keep({ saved: { action: attempt.action, text: saved.draft, reason: saved.reason },
        message: edit ? 'Revision saved to ' + item.id : 'Feedback saved for ' + item.id }, 'Action saved');
    }, { class: 'primary' }));
  }
  if (attempt.message) editor.append(element('p', attempt.message, { role: 'status' }));
  if (attempt.saved?.action === 'edit') {
    record.append(element('h4', 'Saved revision'), element('p', attempt.saved.text));
  }
  if (attempt.saved?.action === 'flag') {
    record.append(element('h4', 'Feedback on this article'), element('p', attempt.saved.text));
  }
  panes.append(record, editor);
  workspace.append(panes);
  if (!demo) {
    workspace.append(action('Submit exercise', () => {
      const submitted = assignments.every(assignment => Boolean(state.attempts?.[assignment.id]?.saved));
      ui.update({ ...state, submitted, notice: submitted ? 'All responses submitted' : 'Save an action and reason for each article' },
        'Submission updated');
    }));
    if (state.notice) workspace.append(element('p', state.notice, { role: 'status' }));
    if (ui.presenting || ui.explore && state.submitted && !ui.canDebrief(state, 0)) {
      workspace.append(action(ui.presenting ? 'Reveal debrief' : 'Review decisions', () => ui.revealDebrief(0)));
    }
    if (state.submitted && ui.canDebrief(state, 0)) {
      const feedback = element('section');
      feedback.append(element('h3', 'Debrief'));
      for (const assignment of assignments) {
        feedback.append(element('h4', assignment.name), element('p', assignment.expected));
        feedback.append(element('p', 'Your response: ' + state.attempts[assignment.id].saved.text));
      }
      workspace.append(feedback);
    }
  }
  workspace.append(action('Reset workspace', () => ui.update({}, 'Workspace reset')));
  return workspace;
}

export function renderImprove(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model ' + scene.component });
  const state = ui.activity();
  const change = (patch, message) => ui.update({ ...state, ...patch }, message);
  if (scene.component === 'article-review') {
    const article = { ...access.articles[0] };
    if (state.gap) article.resolution = 'Restore viewer access, then ask the requestor to reopen the report';
    view.append(action('No meaningful change', () => change({ gap: false }, 'Complete article'),
      { 'aria-pressed': String(!state.gap) }),
    action('Missing prerequisite', () => change({ gap: true }, 'Gap shown'),
      { 'aria-pressed': String(Boolean(state.gap)) }));
    const controls = element('div', undefined, { class: 'actions' });
    scene.lenses.forEach(([label, text], lens) => controls.append(action(label, () => {
      change({ lens }, label);
    }, { 'aria-pressed': String(state.lens === lens) })));
    view.append(articleFields(article), controls);
    if (state.lens !== undefined) view.append(element('p', scene.lenses[state.lens][1]));
    view.append(element('p', state.gap
      ? 'Decide whether you can confidently add the missing authorization prerequisite or need to flag it'
      : 'This article has the necessary context and verification. Reuse it without an edit'));
  } else if (scene.component === 'fix-flag') {
    view.append(element('p', 'The Reporting Portal article omits an error message seen during ticket work'));
    view.append(decisionGates(ui, [['confident', 'Confident in the correction'], ['authorized', 'Authorized to edit']],
      value => {
        if (value.confident === undefined || value.authorized === undefined) return '';
        return value.confident && value.authorized
          ? 'Fix it. Make the verified correction, save it and confirm the revision'
          : 'Flag it. Identify the exact gap and give the evidence a reviewer needs. Keep the existing article';
      }));
    view.append(element('p', 'Escalate high-risk content promptly through the approved route', { class: 'safety-note' }));
  } else if (scene.component === 'improvement-diff') {
    const selected = state.selection ?? 0;
    const navigation = element('div', undefined, { class: 'actions' });
    differences.forEach(([label], i) => navigation.append(action(label, () => change({ selection: i }, label),
      { 'aria-pressed': String(selected === i) })));
    const [title, before, after] = differences[selected];
    const diff = element('section', undefined, { class: 'improvement-diff-content' });
    const versions = element('div', undefined, { class: 'revision-versions' });
    for (const [label, text] of [['Before', before], ['Proposed change', after]]) {
      const version = element('section');
      version.append(element('h3', label), element('p', text));
      versions.append(version);
    }
    diff.append(element('h2', title), versions);
    view.append(diff, navigation);
  } else if (scene.component === 'improve-live') {
    view.append(ui.explore && !state.paused ? editOrFlag(ui, cases.slice(0, 2), true) : demoBriefing(scene, ui));
  } else {
    view.append(editOrFlag(ui));
  }
  return view;
}
