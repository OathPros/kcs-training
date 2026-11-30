import { source } from './methodology-source.js';

const lesson = (slide, component, scene) => ({
  id: 'scene-' + String(slide).padStart(2, '0'),
  slide, module: 2, moduleTitle: 'The KCS methodology',
  component, ...source[slide], ...scene,
});

export const practices = [
  ['Capture', 'Capture what you discover', 'Record the requestor’s context, symptoms, environment and new findings as you work', 'Capture the exact error message from an incoming ticket'],
  ['Structure', 'Make knowledge reusable', 'Organize information using the article template so someone unfamiliar with the ticket can understand and apply it', 'Separate the issue, environment, resolution and cause'],
  ['Reuse', 'Use what we already know', 'Search early and search often. Evaluate relevant knowledge, apply it and link it to the ticket', 'Find an existing article before repeating an investigation'],
  ['Improve', 'Leave knowledge better', 'Review knowledge whenever you use it. Correct it when confident and authorized, or flag it for someone who can help', 'Add a newly discovered prerequisite to an existing article'],
];

const reveal = (control, announcement) => ({ control, announcement });

export const methodology = [
  lesson(9, 'principles', {
    principles: [
      ['Abundance', 'Sharing increases value', 'Three agents can use the same article on similar tickets and contribute what they learn'],
      ['Create value', 'Outcomes over volume', 'Correct a missing prerequisite so the next agent can use the article'],
      ['Demand driven', 'Respond to real needs', 'Capture a newly verified answer after finding a gap during ticket work'],
      ['Trust', 'Empower demonstrated competency', 'Make a verified correction within your assigned permissions. Flag it when you cannot edit'],
    ],
    steps: ['Abundance', 'Create value', 'Demand driven', 'Trust'].map(label => reveal('Show ' + label.toLowerCase(), label)),
  }),
  lesson(10, 'double-loop', {
    dark: true,
    steps: [
      reveal('Show Solve Loop', 'Resolve individual tickets in the Solve Loop'),
      reveal('Show practices', 'Capture, structure, reuse and improve support individual interactions'),
      reveal('Show shared knowledge', 'The four practices maintain shared knowledge'),
      reveal('Show Evolve Loop', 'Patterns in shared knowledge inform service, process and knowledge improvement'),
      reveal('Show feedback', 'Improvements return to the Solve Loop and help with future tickets'),
    ],
  }),
  lesson(11, 'practices', {
    dark: true, intro: 'Select a practice to explore how it fits into your work',
    steps: [],
  }),
  lesson(12, 'behaviours', {
    intro: 'My VPN keeps disconnecting. It connects, then drops immediately. It keeps asking me to sign in. This started after I changed my network password.',
    behaviours: [
      ['Search early, search often', 'Start with “VPN disconnects”. Refine the search as you learn about repeated sign-in prompts and the password change', 'Search for VPN disconnects, then add repeated sign-in prompts or password change when the first results are too broad'],
      ['Reuse is review', 'Check that the service, device conditions and prerequisites match before applying an article', 'Check whether the article covers an immediate disconnect after connecting and whether the conditions match the requestor’s setup'],
      ['Flag it or fix it', 'Flag the missing approved credential-removal procedure. Include the exact gap so someone can verify it', 'Flag the gap as “The credential-removal step needs a link to the approved procedure”'],
      ['Capture in the moment', 'Record the repeated sign-in prompts and any exact message while investigating', 'Record “Connects, then drops immediately and repeatedly asks me to sign in” while checking the issue'],
      ['Capture the requestor’s context', 'Keep “VPN keeps disconnecting” in the issue field so someone can find it with the same words', 'Use “VPN keeps disconnecting” as the issue description. Record the password change separately as context'],
      ['Sufficient to solve', 'Verify that the article includes the approved procedure and explains how to confirm a stable connection', 'Look for a clear check such as “Reconnect and confirm the VPN stays connected” after the approved procedure'],
      ['Collective ownership', 'Save the verified improvement to shared knowledge within your permissions so others can reuse it', 'If you verify a correction and have permission to edit, update the shared article so the next agent can find it'],
    ],
    steps: [],
  }),
  lesson(13, 'mindset', {
    dark: true,
    intro: 'Share what you know. Use what others know. Improve what can be better',
    revisions: [
      ['Original article', 'Reporting Portal / viewer access missing', 'Reports are unavailable to signed-in users without viewer access'],
      ['First reuse', 'Reporting Portal / viewer access missing', 'An agent finds the article after confirming the requestor can sign in'],
      ['Clarified article', 'Reporting Portal / viewer access missing', 'Alternative symptom added: “Report viewer access not assigned”'],
      ['Future reuse', 'Reporting Portal / viewer access missing', 'The exact message helps another agent find and evaluate the article'],
    ],
    steps: [
      reveal('Show reuse', 'An agent finds and reuses the original article'),
      reveal('Show correction', 'The same article gains the exact error message'),
      reveal('Show future use', 'Another agent finds the improved article using the error text'),
    ],
  }),
];
