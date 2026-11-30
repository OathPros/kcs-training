import { assessment, rubric, scenarios } from '../../data/application.js';
import { element, list } from '../elements.js';
import { articleEditor } from './article-editor.js';
import { action, articleFields, searchWorkspace } from './search.js';
import { demoBriefing } from './tickets.js';
import { decisionPractice } from './create.js';

function taskField(ui, key, label) {
  const input = element('textarea', undefined, { id: 'scenario-' + key, rows: 2 });
  input.value = ui.activity()[key] ?? '';
  input.addEventListener('input', () => ui.keep({ ...ui.activity(), [key]: input.value, submitted: false }));
  const field = element('div');
  field.append(element('label', label, { for: input.id }), input);
  return field;
}

function applications(ui, fixture, assessmentMode) {
  const { workspace, selected, state } = searchWorkspace(ui, fixture, { exercise: true });
  const update = (patch, announcement) => ui.update({ ...ui.activity(), ...patch }, announcement);
  const footer = element('section', undefined, { class: 'scenario-actions' });
  const improvement = fixture.improvement;
  const restricted = fixture.restricted || state.restricted;
  footer.append(taskField(ui, 'reason', 'Applicability and decision rationale'));
  if (improvement) {
    footer.append(element('p', improvement));
    if (!fixture.restricted) footer.append(action(restricted ? 'Use role with edit permission' : 'Use view and feedback role', () =>
      update({ restricted: !restricted, noted: false, confirmed: false, linked: false, closed: false }, 'Training role changed')));
    footer.append(taskField(ui, 'change', restricted ? 'Actionable feedback' : 'Verified revision'));
    footer.append(action(restricted ? 'Save feedback' : 'Save revision', () => {
      if (!ui.activity().change?.trim() || selected?.id !== fixture.correct) {
        update({ notice: 'Select the applicable article and describe the verified improvement or feedback' }, 'Action needs evidence');
        return;
      }
      update({ noted: true, detail: ui.activity().change,
        notice: restricted ? 'Feedback saved for ' + selected.id : 'Revision saved to ' + selected.id }, 'Training action saved');
    }));
    if (state.noted) footer.append(element('p', (restricted ? 'Feedback / ' : 'Saved revision / ') + state.detail));
  }
  if (selected) footer.append(action('Confirm simulated outcome', () => {
    const latest = ui.activity();
    const done = Boolean(latest.attempts?.some(term => term.trim()) && latest.reason?.trim() &&
      selected.id === fixture.correct && (!improvement || latest.noted));
    update({ confirmed: done, applied: done ? selected.id : undefined, linked: done && latest.linked,
      closed: false, submitted: false, notice: done ? fixture.outcome : 'The outcome remains unconfirmed. Review your search, evidence and required knowledge action' }, 'Outcome checked');
  }));
  if (state.confirmed && selected?.id === state.applied && !state.linked) {
    footer.append(action('Link resolution article', () => update({ linked: true, notice: 'Linked ' + state.applied }, 'Article linked')));
  }
  if (state.linked) footer.append(element('p', 'Linked knowledge / ' + state.applied));
  if (state.confirmed && state.linked && !state.closed && !assessmentMode) {
    footer.append(action('Close ticket', () => update({ closed: true, notice: 'Ticket completed in the training workspace' }, 'Ticket closed')));
  }
  if (assessmentMode) footer.append(action('Submit assessment case', () => {
    const latest = ui.activity();
    if (!latest.attempts?.some(term => term.trim()) || !latest.reason?.trim()) {
      update({ notice: 'Record a search and decision rationale before submitting' }, 'Submission incomplete');
    } else {
      update({ submitted: true, notice: 'Case submitted for facilitator review' }, 'Case submitted');
    }
  }, { class: 'primary' }));
  if (state.notice) footer.append(element('p', state.notice, { role: 'status' }));
  footer.append(action('Reset ticket', () => ui.update({}, 'Ticket reset')));
  workspace.append(footer);
  return workspace;
}

function escalated(ui, fixture) {
  const { workspace, state } = searchWorkspace(ui, fixture, { exercise: true,
    sample: ['shared report blank', 'template blank', 'shared template'] });
  const update = (patch, message) => ui.update({ ...ui.activity(), ...patch }, message);
  const section = element('section', undefined, { class: 'scenario-actions' });
  section.append(element('h3', state.closed ? 'Ticket closed' : 'Ticket open'));
  section.append(element('p', state.handed ? 'Assigned owner / Resolving team' : 'Assigned owner / Frontline team'));
  if (!state.handed) {
    section.append(taskField(ui, 'packet', 'Handoff evidence'));
    section.append(action('Hand off to the resolving team', () => {
      const latest = ui.activity();
      if (!latest.packet?.trim() || !latest.attempts?.some(term => term.trim())) {
        update({ notice: 'Record findings and search evidence before handoff' }, 'Handoff incomplete');
        return;
      }
      update({ handed: true, notice: 'The resolving team received the symptoms, environment, searches and findings' }, 'Handoff recorded');
    }));
  } else {
    section.append(element('p', state.packet));
    if (!state.confirmed) section.append(action('Review resolving team response', () => update({ confirmed: true,
      notice: fixture.outcome }, 'Team response verified')));
    if (state.confirmed) {
      section.append(element('p', fixture.outcome), taskField(ui, 'draft', 'Reusable handoff findings'));
      section.append(element('p', 'The confirmed outcome can be recorded. An article needs the approved procedure or reference before it is sufficient to solve'));
      if (!state.drafted) section.append(action('Save internal knowledge draft', () => {
        if (ui.activity().draft?.trim()) update({ drafted: true, notice: 'Internal draft saved for the resolving team' }, 'Draft saved');
      }));
      if (state.drafted) {
        const record = {
          id: 'D-R01', title: 'Shared template rendering restored',
          issue: 'Only shared report templates load blank', environment: fixture.environment,
          confidence: 'Verified outcome / Internal handoff record', audience: 'Internal',
          resolution: 'The resolving team corrected the shared template rendering configuration under its authorized procedure. The requestor confirmed shared templates display correctly. Request the approved technical procedure from the resolving team before reusing these findings as resolution instructions',
        };
        const details = element('details');
        details.append(element('summary', 'Read the resolving team record'), articleFields(record));
        section.append(details);
        if (!state.linked) section.append(action('Associate verified resolution record', () => update(
          { linked: true, linkedId: record.id, notice: 'Resolving team record associated. The draft still needs the approved procedure or reference' }, 'Record associated')));
        else section.append(element('p', 'Associated record / ' + state.linkedId));
      }
      if (state.linked && !state.closed) section.append(action('Close as assigned owner', () => update(
        { closed: true, notice: 'Resolving team closed the confirmed ticket' }, 'Ticket closed')));
    }
  }
  if (state.notice) section.append(element('p', state.notice, { role: 'status' }));
  section.append(action('Reset ticket', () => ui.update({}, 'Ticket reset')));
  workspace.append(section);
  return workspace;
}

function assessmentView(ui) {
  const state = ui.activity();
  const index = state.case ?? 0;
  const fixture = assessment[index];
  const view = element('section', undefined, { class: 'assessment' });
  const tabs = element('nav', undefined, { 'aria-label': 'Assessment cases' });
  const labels = ['A / Find evaluate reuse and link', 'B / Improve or flag', 'C / Identify a gap and create'];
  labels.forEach((label, i) => tabs.append(action(label, () => ui.update({ ...state, case: i }, label),
    { 'aria-pressed': String(i === index) })));
  const record = () => ui.activity().entries?.[fixture.id] ?? {};
  const set = (value, announcement) => {
    const current = ui.activity();
    const next = { ...current, entries: { ...current.entries, [fixture.id]: value } };
    if (announcement) ui.update(next, announcement);
    else ui.keep(next);
  };
  const caseUi = { ...ui, explore: false, presenting: false, activity: record, update: (value, announcement) => set(value, announcement || 'Assessment updated'), keep: set,
    canDebrief: () => false };
  view.append(tabs, element('p', `${Object.values(state.entries ?? {}).filter(item => item.submitted).length} of 3 cases submitted`));
  view.append(index === 2 ? articleEditor(caseUi, fixture, false, { requiredSearches: 2, assessment: true })
    : applications(caseUi, fixture, true));
  if (ui.presenting) view.append(action('Reveal debrief', () => ui.revealDebrief(index)));
  if (ui.canDebrief(state, index)) view.append(element('h2', 'Case review'), element('p', fixture.key));
  if (ui.presenting) {
    const review = element('section');
    const entry = record();
    review.append(element('h2', 'Assessment evidence'));
    if (entry.attempts?.length) review.append(element('h3', 'Search attempts'), list(entry.attempts));
    if (entry.reason) review.append(element('p', entry.reason));
    if (entry.detail) review.append(element('p', entry.detail));
    if (entry.saved) review.append(element('p', entry.saved.title + ' / ' + entry.saved.resolution));
    if (entry.linked) review.append(element('p', 'Linked knowledge / ' + (entry.applied ?? entry.saved?.id)));
    rubric.forEach((label, i) => {
      const select = element('select', undefined, { id: 'rubric-' + i });
      for (const option of ['Not observed', 'Demonstrated', 'Needs coaching', 'N/A']) select.append(element('option', option));
      select.value = entry.ratings?.[i] ?? 'Not observed';
      select.addEventListener('change', () => set({ ...record(), ratings: { ...record().ratings, [i]: select.value } }));
      const line = element('div');
      line.append(element('label', label, { for: select.id }), select);
      review.append(line);
    });
    view.append(review);
  }
  return view;
}

export function renderApplication(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model ' + scene.component });
  const state = ui.activity();
  if (scene.component === 'application-demo') {
    if (!ui.explore || state.paused) view.append(demoBriefing(scene, ui));
    else if (scene.slide === 53) view.append(articleEditor(ui, scenarios[53], true, { requiredSearches: 2, close: true }));
    else if (scene.slide === 54) view.append(escalated(ui, scenarios[54]));
    else view.append(applications(ui, scenarios[scene.slide], false));
  } else if (scene.component === 'assessment') {
    view.append(assessmentView(ui));
  } else if (scene.component === 'application-decisions') {
    const original = scene.comparison.slice(1);
    const choices = ['Search', 'Refine search', 'Report duplicate', 'Fix or flag', 'Keep investigating', 'Send feedback',
      'Capture or improve', 'Capture work in progress', 'Remove or generalize', 'Complete the ticket'];
    view.append(decisionPractice({ ...scene, choices, answers: choices.map((_, i) => i), reasons: scene.rationales.map(
      (text, i) => original[i][1] + ' ' + text) }, ui));
  } else {
    const nav = element('div', undefined, { class: 'actions' });
    ['Search', 'Article', 'Closure'].forEach((name, group) => nav.append(action(name, () =>
      ui.update({ ...state, group, marker: undefined }, name), { 'aria-pressed': String((state.group ?? 0) === group) })));
    const corrected = Boolean(state.corrected);
    nav.append(action(corrected ? 'Show flawed workflow' : 'Show corrected workflow', () =>
      ui.update({ ...state, corrected: !corrected }, 'Workflow changed')));
    view.append(nav);
    const groups = [[0, 1, 2], [3, 4, 5, 6, 7, 8], [9, 10, 11, 12]];
    const markers = element('ul');
    for (const i of groups[state.group ?? 0]) {
      const entry = element('li');
      entry.append(action(corrected ? scene.corrections[i] : scene.details[i], () => ui.update({ ...state, marker: i }, 'Correction selected')));
      if (state.marker === i && !corrected) entry.append(element('p', scene.corrections[i]));
      markers.append(entry);
    }
    view.append(markers);
  }
  return view;
}
