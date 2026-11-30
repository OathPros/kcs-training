import { article } from '../../data/create.js';
import { qualityChecks } from '../../data/article-scenes.js';
import { element, list } from '../elements.js';
import { action } from './search.js';
import { articleDocument } from './create.js';

const openTicket = {
  ...article,
  issue: 'Shared templates load as blank pages. Personal templates display normally',
  environment: 'Example Reports / shared templates only',
};

export function renderGovernance(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model governance ' + scene.component });
  const state = ui.activity();
  const change = (patch, message) => ui.update({ ...state, ...patch }, message);
  const controls = (labels, key, current) => {
    const nav = element('div', undefined, { class: 'actions' });
    labels.forEach((label, i) => nav.append(action(label, () => change({ [key]: i }, label),
      { 'aria-pressed': String(current === i) })));
    return nav;
  };

  if (scene.component === 'maturation') {
    const rows = scene.comparison.slice(1);
    const id = state.selection;
    if (step) {
      const confidence = element('section', undefined, { class: 'confidence-panel' });
      confidence.append(element('h2', 'Article confidence'),
        controls(rows.slice(0, step).map(([label]) => label.replaceAll('**', '')), 'selection', id));
      if (id !== undefined && id < step) {
        confidence.append(element('p', rows[id][1].replaceAll('**', '')), element('p', scene.effects[id]));
      }
      if (step >= 5) confidence.append(element('p', 'Illustrative path / Work in progress → Not validated → Validated. Evidence and permissions determine the starting point and any changes'));
      const audience = element('section', undefined, { class: 'audience-panel' });
      audience.append(element('h2', 'Intended audience'), controls(['Internal', 'Partner', 'External'], 'audience', state.audience ?? 0),
        element('p', 'An audience selection does not publish the article. Use only the audience your role and the article’s content permit'));
      view.append(confidence, audience);
    }
  } else if (scene.component === 'unresolved') {
    const allowed = state.allowed ?? true;
    const verified = step >= 4;
    if (step >= 1) view.append(element('h2', verified ? 'Outcome confirmed' : 'Ticket open'),
      articleDocument({ ...openTicket, resolution: verified
        ? 'The authorized team corrected the training configuration and the requestor confirmed shared templates display correctly'
        : 'Not yet known', caveat: null }, [1, 2, 3]));
    if (step >= 2) {
      view.append(action('Role can capture work in progress', () => change({ allowed: true }, 'Capture permitted'), { 'aria-pressed': String(allowed) }),
        action('Role cannot capture work in progress', () => change({ allowed: false }, 'Capture restricted'), { 'aria-pressed': String(!allowed) }),
        element('p', allowed ? 'Capture an internal work-in-progress record for authorized collaborators' : 'Keep the findings on the ticket and follow the approved handoff route'));
    }
    if (step >= 3) view.append(element('p', 'Share symptoms, environment, searches and findings with the resolving team'));
    if (verified && allowed) view.append(element('p', 'Update the permitted confidence state when the article includes the verified, approved procedure or reference'));
  } else if (scene.component === 'permissions') {
    const rows = scene.comparison.slice(1);
    const selected = state.selection ?? 0;
    view.append(controls(rows.map(([label]) => label), 'selection', selected), element('p', rows[selected][1]));
    view.append(element('h2', 'Training role example'),
      controls(['View and flag', 'Edit verified content'], 'trainingRole', state.trainingRole ?? 0));
    view.append(element('p', state.trainingRole
      ? 'Save a verified correction within assigned edit rights. Publication requires a separate permission'
      : 'Edit is restricted. Send specific feedback or ask an authorized colleague or coach for guidance'));
  } else if (scene.component === 'privacy') {
    const removed = state.removed ?? [];
    const audience = state.audience ?? 0;
    const review = element('div', undefined, { class: 'privacy-review' });
    view.append(controls(['Internal', 'Partner', 'External'], 'audience', audience));
    view.append(element('p', 'Confidence / Validated'));
    scene.markers.forEach(([label, guidance, internalOnly], index) => {
      const row = element('div');
      row.append(element('strong', label), element('p', guidance));
      row.append(action(removed.includes(index) ? 'Restore ' + label : 'Remove ' + label, () => {
        change({ removed: removed.includes(index) ? removed.filter(i => i !== index) : [...removed, index],
          notice: '' }, 'Content review updated');
      }));
      if (internalOnly && !removed.includes(index)) row.append(element('p', 'Internal audience only'));
      review.append(row);
    });
    view.append(review, action('Save reviewed article', () => {
      const risk = scene.markers.some(([, , internalOnly], index) => !removed.includes(index) && (!internalOnly || audience !== 0));
      change({ notice: risk ? 'Review remaining restricted content before saving' : 'Sanitized article saved for the selected audience',
        saved: !risk }, 'Review completed');
    }, { class: 'primary' }),
    action('Flag existing exposure', () => change({ notice: 'Exposure flagged for authorized review in the training workspace' }, 'Flag recorded')));
    if (state.notice) view.append(element('p', state.notice, { role: 'status' }));
  } else {
    const sample = { ...article, title: 'VPN problem', resolution: article.resolution.slice(0, 3), caveat: null };
    const panes = element('div', undefined, { class: 'anatomy-layout' });
    const current = state.field ?? null;
    panes.append(articleDocument(sample, current === null ? [0, 1, 2, 3] : [current]));
    const form = element('section');
    form.append(element('h2', 'Quality checklist'));
    const marks = state.checks ?? {};
    qualityChecks.forEach((text, i) => {
      const row = element('div', undefined, { class: 'check-row' });
      const input = element('input', undefined, { id: 'quality-' + i, type: 'checkbox' });
      input.checked = Boolean(marks[i]);
      input.addEventListener('change', () => {
        change({ checks: { ...marks, [i]: input.checked } }, 'Checklist updated');
        document.getElementById(input.id)?.focus();
      });
      row.append(input, element('label', text, { for: input.id }));
      form.append(row);
    });
    const findings = element('div', undefined, { class: 'actions' });
    findings.append(action('Inspect title', () => change({ field: 0 }, 'Title selected')),
      action('Inspect resolution', () => change({ field: 3 }, 'Resolution selected')),
      action('Review model corrections', () => change({ corrected: true }, 'Corrections shown')));
    form.append(findings);
    if (state.corrected) form.append(list([
      'Use “VPN disconnects after network password change” as the descriptive title',
      'Include the exact approved procedure and how to verify that the connection remains active',
    ]));
    if (Object.values(marks).filter(Boolean).length === qualityChecks.length) {
      form.append(element('p', 'Review complete. Resolve any failing checks before validating', { role: 'status' }));
    }
    form.append(action('Reset review', () => ui.update({}, 'Review reset')));
    panes.append(form);
    view.append(panes);
  }
  return view;
}
