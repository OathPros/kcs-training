import { formsFixture, qualityChecks } from '../../data/article-scenes.js';
import { element, list } from '../elements.js';
import { action, searchWorkspace } from './search.js';
import { articleDocument } from './create.js';

const forbidden = /Taylor Example|desk\s*42|10:15|C-T01|password\s*[:=]|token\s*[:=]/i;

export function articleEditor(ui, fixture = formsFixture, demo = false, options = {}) {
  const { workspace, state } = searchWorkspace(ui, {
    ...fixture, articles: [...fixture.articles, ...(ui.activity().saved ? [ui.activity().saved] : [])],
  }, { exercise: true, sample: options.assessment ? [] : ['Example Forms submit unavailable', 'shared draft submit', 'preview submit'] });
  const update = (patch, message) => ui.update({ ...ui.activity(), ...patch }, message);
  const editor = element('section', undefined, { class: 'article-editor' });
  editor.append(element('p', fixture.privateDetails));
  const searches = new Set((state.attempts ?? []).map(term => term.trim().toLowerCase()).filter(Boolean));
  if (searches.size >= (options.requiredSearches ?? 1)) {
    editor.append(action('Record a knowledge gap', () => update({ gap: true }, 'Knowledge gap recorded')));
  }
  if (state.gap) {
    if (options.close && !state.investigated) {
      editor.append(action(state.workInProgress ? 'Work in progress saved' : 'Save work-in-progress findings',
        () => update({ workInProgress: true }, 'Issue and environment saved for internal review'),
        state.workInProgress ? { disabled: '' } : {}));
      editor.append(action('Review investigation findings', () => update({
        investigated: true, searchCountAtInvestigation: (state.attempts ?? []).length,
      }, 'Investigation findings available')));
    }
    if (!options.close || state.investigated) editor.append(element('p', fixture.findings));
    const researched = !options.close || state.investigated &&
      (state.attempts ?? []).slice(state.searchCountAtInvestigation).some(term => term.trim());
    if (researched) editor.append(action('Open article editor', () => update({ editing: true }, 'Editor opened')));
    else if (state.investigated) editor.append(element('p', 'Search again with the verified findings before creating an article'));
  }
  if (state.editing) {
    const fields = [
      ['Title', 'title'], ['Issue', 'issue'], ['Environment', 'environment'], ['Resolution', 'resolution'], ['Cause if known', 'cause'],
    ];
    const form = element('form');
    form.addEventListener('submit', event => event.preventDefault());
    for (const [label, key] of fields) {
      const field = element(key === 'title' ? 'input' : 'textarea', undefined, { id: 'editor-' + key, rows: 2 });
      field.value = state.draft?.[key] ?? '';
      field.addEventListener('input', () => {
        const current = ui.activity();
        ui.keep({ ...current, draft: { ...current.draft, [key]: field.value }, preview: false, submitted: false });
      });
      form.append(element('label', label, { for: field.id }), field);
    }
    const settings = [
      ['Confidence', 'confidence', ['Not validated']],
      ['Audience', 'audience', ['Internal']],
      ['Classification', 'classification', ['Application support']],
    ];
    for (const [label, key, options] of settings) {
      const field = element('select', undefined, { id: 'editor-' + key });
      field.append(element('option', 'Select ' + label.toLowerCase(), { value: '' }),
        ...options.map(text => element('option', text, { value: text })));
      field.value = state.draft?.[key] ?? '';
      field.addEventListener('change', () => {
        const current = ui.activity();
        ui.keep({ ...current, draft: { ...current.draft, [key]: field.value }, preview: false, submitted: false });
      });
      form.append(element('label', label, { for: field.id }), field);
    }
    const tags = element('input', undefined, { id: 'editor-tags' });
    tags.value = state.draft?.tags ?? '';
    tags.addEventListener('input', () => {
      const current = ui.activity();
      ui.keep({ ...current, draft: { ...current.draft, tags: tags.value }, preview: false, submitted: false });
    });
    form.append(element('label', 'Search terms', { for: tags.id }), tags);
    if (options.assessment) {
      const rationale = element('textarea', undefined, { id: 'editor-rationale', rows: 2 });
      rationale.value = state.reason ?? '';
      rationale.addEventListener('input', () => ui.keep({ ...ui.activity(), reason: rationale.value, submitted: false }));
      form.append(element('label', 'Why existing knowledge does not apply', { for: rationale.id }), rationale);
    }
    const checklist = element('details');
    checklist.append(element('summary', 'Article quality checklist'), list(qualityChecks));
    form.append(checklist);
    form.append(action('Preview article', () => {
      const draft = ui.activity().draft ?? {};
      if (['title', 'issue', 'environment', 'resolution', 'confidence', 'audience', 'classification', 'tags'].some(key => !draft[key]?.trim())) {
        update({ notice: 'Complete all fields except Cause, which is optional when unknown', preview: false }, 'Fields incomplete');
      } else if (Object.values(draft).some(value => forbidden.test(value))) {
        update({ notice: 'Remove ticket-specific or restricted information before saving', preview: false }, 'Privacy review required');
      } else {
        update({ notice: '', preview: true }, 'Article previewed');
      }
    }, { type: 'button' }));
    if (state.preview) {
      form.append(articleDocument({
        ...state.draft, attributes: [state.draft.confidence, state.draft.audience, state.draft.classification, state.draft.tags].join(' / '),
      }));
      form.append(action('Save article', () => {
        const latest = ui.activity();
        if (!latest.preview) return;
        const saved = { ...latest.draft, id: fixture.id + '-KB1' };
        update({ saved, preview: false, editing: false, linked: false, notice: 'Article saved to training knowledge' }, 'Article saved');
      }, { type: 'button', class: 'primary' }));
    }
    editor.append(form);
  }
  if (state.saved) {
    editor.append(element('h3', 'Saved article'), element('p', state.saved.title));
    editor.append(action('Find saved article', () => update({
      query: state.saved.title, selected: state.saved.id, notice: 'Saved article found in knowledge',
    }, 'Saved article opened')));
    if (!state.linked) editor.append(action('Link saved article', () => update({ linked: true, notice: 'Article linked to ' + fixture.id }, 'Article linked')));
    else editor.append(element('p', 'Linked to ' + fixture.id));
  }
  if (state.linked && options.close && !state.closed) {
    editor.append(action('Close ticket', () => update({ closed: true, notice: 'Ticket completed in the training workspace' }, 'Ticket closed')));
  }
  if (state.notice) editor.append(element('p', state.notice, { role: 'status' }));
  if (state.linked && !demo) {
    editor.append(action('Submit article', () => {
      if (options.assessment && !ui.activity().reason?.trim()) {
        update({ notice: 'Record why existing knowledge does not apply before submitting' }, 'Rationale required');
        return;
      }
      update({ submitted: true, notice: 'The article is ready for review' }, 'Exercise submitted');
    }));
    if (ui.explore && state.submitted && !ui.canDebrief(state, 0)) {
      editor.append(action('Review model article', () => ui.revealDebrief(0)));
    }
  }
  if (ui.presenting && !demo) editor.append(action('Reveal debrief', () => ui.revealDebrief(0)));
  if (!demo && ui.canDebrief(state, 0)) {
    editor.append(element('h3', 'Model article'), articleDocument(fixture.model));
    editor.append(element('p', 'Compare findability, applicability, verified steps, audience and privacy. Your facilitator reviews the accuracy and usability of your wording'));
  }
  editor.append(action('Reset workspace', () => ui.update({}, 'Workspace reset')));
  workspace.append(editor);
  return workspace;
}
