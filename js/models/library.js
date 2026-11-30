import { article } from '../../data/create.js';
import { qualityChecks, formsFixture } from '../../data/article-scenes.js';
import { cases } from '../../data/improve.js';
import { access } from '../../data/reuse.js';
import { vpn, workflow } from '../../data/workflow.js';
import { escalation, rubric } from '../../data/application.js';
import { methodologyLinks, coachingGuide, escalationGuide } from '../../data/references.js';
import { action } from './search.js';
import { articleDocument } from './create.js';
import { deskAidView, faqView } from './adoption.js';
import { element, list } from '../elements.js';

function notes(heading, content) {
  const section = element('section');
  section.append(element('h3', heading), ...content);
  return section;
}

export function libraryView(scenes, showResource) {
  const resources = [
    ['KCS quick-reference guide', () => [list([
      'Search early and refine as you learn the requestor’s context',
      'Apply relevant knowledge, confirm the result and link only what contributed',
      'Fix a verified issue when authorized. Flag uncertainty or restricted edits with evidence',
      'Capture reusable knowledge when a gap remains. Use the article template and check audience',
    ]), deskAidView()]],
    ['Ticket workflow diagram', () => {
      const order = element('ol');
      const stages = [...workflow];
      stages.splice(4, 2, ['Decide how to proceed', 'Reuse and review applicable knowledge, or investigate and re-search']);
      for (const [name, purpose] of stages) {
        const node = element('li');
        node.append(element('strong', name), element('p', purpose));
        if (name === 'Decide how to proceed') {
          node.append(list(workflow.slice(4, 6).map(([branch, explanation]) => branch + ' / ' + explanation)));
        }
        order.append(node);
      }
      return [order];
    }],
    ['Reuse improve or create decision tree', () => [list([
      'Matches the issue, environment and resolution / Reuse and review',
      'Known resolution with a useful correction / Fix when confident and authorized. Otherwise flag',
      'No match after refined search and investigation / Create within permissions if the gap is reusable',
      'Outcome still unknown / Continue investigating or escalate. Capture work in progress when permitted',
      'Restricted or ticket-only information / Exclude, generalize or use its authorized record',
    ])]],
    ['Content standard learning checklist', () => scenes.find(scene => scene.slide === 41).anchors
      .map(([title, description]) => notes(title, [element('p', description)]))],
    ['Quality checklist', () => [list(qualityChecks)]],
    ['Article template', () => [list([
      'Title / Name the affected service and recognizable issue or question',
      'Issue / Record symptoms, relevant requestor words and exact errors',
      'Environment / State the conditions that determine applicability',
      'Resolution / State prerequisites, ordered verified steps and confirmation',
      'Cause / Record verified findings where relevant and known',
      'Attributes / Record confidence, audience, classification and useful search terms',
    ])]],
    ['Good and poor article examples', () => [
      notes('VPN problem', [element('p', 'User called about VPN. Had a look and found credentials were wrong. Cleared them and it worked. Similar to previous ticket. All fixed.')]),
      articleDocument(article, [0, 1, 2, 3, 4]),
    ]],
    ['Live demonstration observation guide', () => scenes.filter(scene => scene.liveDemo)
      .map(scene => notes(scene.headline, [element('p', scene.intro), list(scene.observations)]))],
    ['Practice ticket pack', () => [
      ...[vpn, access, formsFixture, escalation].map(fixture => notes(fixture.title, [
        element('p', fixture.request), element('p', fixture.environment),
        list(fixture.articles.map(item => Array.isArray(item) ? item[0] : item.title)),
      ])),
      ...cases.map(fixture => notes(fixture.title, [element('p', fixture.issue), element('p', fixture.finding)])),
    ]],
    ['Competency checklist', () => [
      element('p', 'Use Demonstrated, Needs coaching, Not observed or N/A for each criterion. Review actual decisions and evidence'),
      list(rubric),
    ]],
    ['Coaching guide', () => [list(coachingGuide)]],
    ['Go-live FAQ', () => [faqView()]],
    ['Support and escalation guide', () => [list(escalationGuide)]],
    ['Methodology references', () => {
      const links = element('ul');
      for (const [label, href] of methodologyLinks) {
        const li = element('li');
        li.append(element('a', label, { href }));
        links.append(li);
      }
      return [links];
    }],
  ];
  const view = element('div', undefined, { class: 'library-index' });
  resources.forEach(([title, render]) => view.append(action(title, () => showResource(title, render()))));
  return view;
}
