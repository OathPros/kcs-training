import { source } from './improve-source.js';

const make = (slide, component, extras) => ({
  id: 'scene-' + slide, slide, module: 5, moduleTitle: 'Improving existing knowledge',
  component, ...source[slide], ...extras,
});

export const cases = [
  {
    name: 'Missing common error', id: 'B1', title: 'Reporting Portal / viewer access missing',
    issue: 'Reports are unavailable to signed-in users without viewer access',
    finding: 'The ticket shows “Report viewer access not assigned”. Investigation confirms the same symptom and resolution route',
    authorized: true, confident: true,
    expected: 'Add “Report viewer access not assigned” as an alternative symptom. Keep the environment and approved access route unchanged',
  },
  {
    name: 'Suspected incorrect instruction', id: 'B2', title: 'Reporting Portal / export fails',
    issue: 'Use the previous export option',
    finding: 'The option was not visible. You can edit the article, but the correct replacement is unknown',
    authorized: true, confident: false,
    expected: 'Flag the exact outdated instruction and explain that the current approved export procedure needs verification',
  },
  {
    name: 'No editing permission', id: 'B3', title: 'Reporting Portal / report viewer access not assigned',
    issue: 'Open the report once access is restored',
    finding: 'Access authorization must be confirmed before restoration. Your role can view and submit feedback',
    authorized: false, confident: true,
    expected: 'Flag the missing prerequisite and propose confirming approved access authorization before restoration',
  },
];

export const differences = [
  ['Add the exact error', 'Reports are unavailable to signed-in users without viewer access', 'Alternative symptom: “Report viewer access not assigned”'],
  ['Include requestor wording', 'Viewer entitlement unavailable', 'Reports won’t open after sign-in'],
  ['Clarify an instruction', 'Check access', 'Confirm approved access authorization'],
  ['Check outdated navigation', 'Use the previous export option', 'Flag the missing option and ask for the approved procedure to be verified'],
  ['Add a prerequisite', 'Restore viewer access', 'Confirm approved access authorization before restoration'],
  ['Describe the environment', 'Reporting Portal', 'Reporting Portal, user already signed in'],
  ['Correct a verified error', 'User cannot authenticate', 'User authenticates but cannot view reports'],
  ['Add a diagnostic step', 'Confirm where the issue occurs', 'Confirm whether the reports page or sign-in page fails'],
  ['Remove irrelevant history', 'As per yesterday’s ticket, reports are unavailable', 'Signed-in user cannot open reports'],
  ['Make the title findable', 'Access issue', 'Reporting Portal shows “Report viewer access not assigned”'],
];

export const improveScenes = [
  make(25, 'article-review', {
    intro: 'Does it work? Does it make sense? Could the next agent use it?',
    lenses: [
      ['Accuracy', 'Verify that the exact error and the observed sign-in result are correct'],
      ['Clarity', 'Use terms that let another agent distinguish sign-in from viewer entitlement'],
      ['Context', 'Include the Reporting Portal and note that the requestor can sign in'],
      ['Completeness', 'Include approved authorization and verification steps'],
      ['Currency', 'Check that the approved access-request route is still current'],
      ['Findability', 'Use the exact message and product name'],
      ['Reuse', 'Check that someone can recognize the case and verify an outcome without the original ticket'],
    ],
    steps: [],
  }),
  make(26, 'fix-flag', { steps: [] }),
  make(27, 'improvement-diff', {
    intro: 'Improve findability, applicability and usability. Correct verified errors',
    steps: [],
  }),
  make(28, 'improve-live', {
    intro: 'Make a verified improvement within your permissions or submit actionable feedback',
    observations: ['Which fields the role can edit', 'How to verify the saved revision or version history', 'Which details make a flag actionable and where the feedback goes'],
    steps: [],
    liveDemo: true,
  }),
  make(29, 'improve-exercise', {
    intro: 'For each article, choose a permitted action, explain your decision and verify that it saved',
    steps: [],
  }),
];
