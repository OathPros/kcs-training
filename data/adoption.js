import { source } from './adoption-source.js';

const make = (slide, component, extra) => ({
  id: 'scene-' + slide, slide, module: 9, moduleTitle: 'Go-live expectations and ongoing adoption',
  steps: [], component, ...source[slide], ...extra,
});
const step = (control, announcement) => ({ control, announcement });

export const deskAid = [
  ['Understand and search', [
    'Understand the requestor’s issue and environment.',
    'Search for existing knowledge early.',
    'Refine the search as new information emerges.',
  ]],
  ['Reuse, improve or create', [
    'Evaluate and reuse applicable knowledge.',
    'Fix or flag knowledge that needs improvement.',
    'Capture new knowledge when a gap exists.',
  ]],
  ['Before completing the ticket', [
    'Confirm the resolution.',
    'Verify the article meets the content standard, if created or changed.',
    'Verify the relevant knowledge is linked.',
    'Complete the ticket.',
  ]],
];

export const adoption = [
  make(58, 'starting-today', {
    intro: 'Follow the content standard and work within your assigned permissions',
    sequence: [
      ['Search early', 'Use the tool in everyday ticket work. Refine your search as you investigate'],
      ['Reuse and link what applies', 'Evaluate applicability, confirm the resolution and link what contributed'],
      ['Fix, flag or capture', 'Review what you use. Improve verified issues within your permissions, flag gaps and capture new knowledge when it adds value'],
    ],
    steps: [
      step('Show search', 'Search early and throughout the investigation'),
      step('Show reuse and linking', 'Reuse and link knowledge that applies'),
      step('Show improvement and capture', 'Fix, flag or capture based on what you learn'),
    ],
  }),
  make(59, 'rollout', {
    intro: 'Useful knowledge grows through daily ticket work',
    steps: [
      step('Show early gaps', 'Coverage starts limited'),
      step('Show contributions and coaching', 'Agents capture findings and receive coaching'),
      step('Show growing reuse', 'Useful articles are reviewed and reused over time'),
    ],
  }),
  make(60, 'measures', {
    intro: 'Behaviours inform coaching. Outcomes show whether service improves',
    measures: [
      ['Knowledge behaviours', ['Appropriate knowledge reuse', 'Accurate linking', 'Alignment with the content standard', 'Appropriate improvement and creation decisions', 'Adherence to the integrated workflow']],
      ['Operational outcomes', ['Reduced repetitive investigation', 'Improved resolution efficiency', 'Improved consistency of service', 'Reduced time to proficiency', 'Increased availability of useful knowledge', 'Improved requestor experience']],
    ],
    steps: [
      step('Show behaviours', 'Observe how people search, reuse, link and contribute'),
      step('Show outcomes', 'Review changes in the quality and consistency of service'),
      step('Connect them', 'Use behaviour indicators in coaching and examine service outcomes separately'),
    ],
  }),
  make(61, 'coaching', {
    support: [
      ['Knowledge decision', 'KCS coach', 'Bring the requestor context, what you searched and the decision you are weighing'],
      ['Create an article', 'KCS coach', 'Bring the verified facts, proposed title, applicable environment and resolution'],
      ['Article quality', 'Competency development', 'Bring the article, the quality checks and one example of a decision to review'],
      ['Tool problem', 'Tool support', 'Describe the task, expected behaviour and what happened. Remove restricted information'],
      ['Standard suggestion', 'Content standard feedback', 'Identify the requirement, give a sanitized example and explain what clarification would help'],
    ],
  }),
  make(62, 'faq', { intro: 'Choose a question, or ask your own' }),
  make(63, 'desk-aid', {}),
  make(64, 'closing', {
    dark: true,
    steps: [
      step('Show reuse', 'Reuse what exists'),
      step('Show improvement', 'Improve what can be better'),
      step('Show capture', 'Capture what is new'),
    ],
  }),
];
