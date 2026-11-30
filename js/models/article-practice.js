import { article } from '../../data/create.js';
import { qualityChecks } from '../../data/article-scenes.js';
import { element, list } from '../elements.js';
import { articleDocument } from './create.js';
import { articleEditor } from './article-editor.js';
import { action } from './search.js';
import { demoBriefing } from './tickets.js';

export function renderArticlePractice(scene, step, ui) {
  const view = element('div', undefined, { class: 'lesson reuse-model ' + scene.component });
  const state = ui.activity();
  const select = (key, value, label) => ui.update({ ...state, [key]: value }, label);
  const options = (entries, key, current) => {
    const controls = element('div', undefined, { class: 'actions' });
    entries.forEach(([label], i) => controls.append(action(label, () => select(key, i, label),
      { 'aria-pressed': String(current === i) })));
    return controls;
  };
  if (scene.component === 'titles') {
    const rows = scene.comparison.slice(1);
    const focus = state.selection ?? 0;
    const [before, after] = rows[focus];
    const content = element('section', undefined, { class: 'improvement-diff-content' });
    content.append(element('h2', before));
    if (focus === 3 && !state.titleRevealed) {
      content.append(element('p', 'Draft a title that names the request and portal'), action('Compare the source title',
        () => select('titleRevealed', true, 'Source title shown')));
    } else content.append(element('p', after));
    view.append(options(rows, 'selection', focus), content);
  } else if (scene.component === 'issue-field' || scene.component === 'environment-field') {
    const chosen = state.chosen ?? [];
    const displayed = scene.selections.filter(([label, appropriate], i) => appropriate && chosen.includes(i)).map(([label]) => label);
    const controls = element('div', undefined, { class: 'actions' });
    scene.selections.forEach(([label], i) => controls.append(action(label, () => {
      select('chosen', chosen.includes(i) ? chosen.filter(key => key !== i) : [...chosen, i], label);
    }, { 'aria-pressed': String(chosen.includes(i)) })));
    const issue = scene.component === 'issue-field';
    const input = issue ? { ...article, issue: displayed } : { ...article, environment: displayed };
    view.append(controls, articleDocument(input, [issue ? 1 : 2]));
    if (chosen.length) view.append(element('p', chosen.some(i => !scene.selections[i][1])
      ? 'Keep assumptions and unrelated history out of this field'
      : 'These details describe what happened or where it applies'));
    view.append(action('Show source example', () => ui.panel('Source example', [articleDocument(article, [issue ? 1 : 2])])));
  } else if (scene.component === 'resolution-field') {
    view.append(element('p', article.caveat, { class: 'safety-note' }));
    if (step >= 1) view.append(element('p', 'Verify the environment, authorization and applicable procedure first'));
    if (step >= 2) view.append(articleDocument({ ...article, resolution: article.resolution.slice(0, step >= 3 ? 4 : 3), caveat: null }, [3]));
    if (step >= 4) {
      view.append(action('Check the missing step', () => select('checked', true, 'Sufficiency checked')));
      if (state.checked) view.append(element('p', 'Insufficient to solve until the exact approved procedure or link is available', { role: 'status' }));
    }
  } else if (scene.component === 'cause-field') {
    const facts = ['Symptom / VPN disconnects after connecting', 'Hypothesis / Saved credentials may no longer be current',
      'Evidence / The training investigation verified use of previously stored credentials'];
    view.append(list(facts.slice(0, step)));
    if (step >= 4) {
      const verified = state.verified ?? true;
      view.append(
        action('Verified', () => select('verified', true, 'Cause verified'), { 'aria-pressed': String(verified) }),
        action('Not verified', () => select('verified', false, 'Cause unknown'), { 'aria-pressed': String(!verified) }),
        articleDocument({ ...article, cause: verified ? article.cause : 'Unknown. Retain any verified resolution' }, [4]));
    }
  } else if (scene.component === 'quality-standard') {
    const focus = state.selection ?? 0;
    view.append(options(scene.anchors, 'selection', focus), element('p', scene.anchors[focus][1]));
    view.append(action('Open content checklist', () => ui.panel('Content checklist', [list(qualityChecks)])));
  } else if (scene.component === 'article-comparison') {
    if (step) {
      const comparison = element('div', undefined, { class: 'workspace-panes' });
      const unstructured = element('section');
      unstructured.append(element('h2', 'VPN problem'),
        element('p', 'User called about VPN. Had a look and found credentials were wrong. Cleared them and it worked. Similar to previous ticket. All fixed.'));
      const structured = element('section');
      structured.append(articleDocument(article, [[0], [0, 1, 2], [0, 1, 2, 3], [0, 1, 2, 3, 4]][step - 1]));
      comparison.append(unstructured, structured);
      view.append(comparison, action('Read the narrative', () => ui.panel('VPN problem', [...unstructured.cloneNode(true).children])),
        action('Read the structured article', () => ui.panel('Structured article', [articleDocument(article, [0, 1, 2, 3, 4])])));
    }
  } else if (scene.component === 'sufficiency') {
    const selection = state.selection ?? 0;
    const [, sample, assessment] = scene.versions[selection];
    view.append(options(scene.versions, 'selection', selection), element('blockquote', sample), element('p', assessment));
  } else if (scene.component === 'create-live' && (!ui.explore || state.paused)) {
    view.append(demoBriefing(scene, ui));
  } else {
    view.append(articleEditor(ui, undefined, scene.liveDemo));
  }
  return view;
}
