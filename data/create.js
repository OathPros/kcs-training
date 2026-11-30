import { source } from './create-source.js';

export const step = (control, announcement) => ({ control, announcement });
export const createScene = (slide, component, content) => ({
  id: 'scene-' + slide, slide, module: 6, moduleTitle: 'Capturing and structuring new knowledge',
  steps: [], component, ...source[slide], ...content,
});

export const article = {
  title: 'VPN disconnects after network password change',
  issue: ['VPN disconnects immediately after connecting.', 'Repeated authentication prompts.', 'Issue began after a password change.'],
  environment: ['Corporate VPN client.', 'Windows 11.', 'Saved authentication credentials.'],
  resolution: ['Disconnect the VPN.', 'Follow the approved procedure for removing saved VPN credentials.', 'Reconnect using the current credentials.', 'Confirm that the connection remains active.'],
  cause: 'The VPN client was attempting to authenticate using previously stored credentials.',
  attributes: 'Internal audience / Not validated / Access and connectivity',
  caveat: 'The exact approved credential-removal procedure or a link to it is required before this example is sufficient to solve',
};

export const anatomy = [
  ['Title', 'Find the right article', 'Name the service and observable issue in terms people search for', 'VPN issue', 'Exclude names, ticket numbers and details that do not help people find the article', 'Use a concise, recognizable symptom or question'],
  ['Issue', 'Recognize what the requestor experiences', 'Capture symptoms, questions, relevant error text and alternative wording', 'Credentials are out of date', 'Exclude assumed causes and unrelated ticket history', 'Write observations that make sense without the original ticket'],
  ['Environment', 'Match the conditions', 'Identify the affected service, version or configuration that changes the answer', 'The requestor sits at desk 42', 'Exclude details that do not affect applicability', 'Include only the conditions someone needs to decide whether to use the article'],
  ['Resolution', 'Apply and verify the answer', 'State prerequisites, list verified steps in order and explain how to check the outcome', 'Clear the credentials and try again', 'Exclude unverified or unauthorized instructions', 'Include the exact approved procedure or reference and a clear verification step'],
  ['Cause', 'Explain verified findings', 'Include a verified cause when known and relevant', 'Probably a network issue', 'Keep theories out of the cause field', 'A known resolution can still be useful when the cause is unknown'],
  ['Attributes', 'Record confidence and intended audience', 'Record confidence, audience, classification and useful search terms', 'Validated, so publish it everywhere', 'Treat audience and publication separately from confidence', 'Select permitted values. Check audience before sharing'],
];

export const createScenes = [
  createScene(30, 'creation-gates', {
    intro: 'Search before creating. Keep reusable facts and remove restricted information',
    steps: [
      step('Show reusable discovery', 'Start with a discovery that could help another agent'),
      step('Check existing knowledge', 'Look for applicable knowledge before creating'),
      step('Check whether it can improve', 'Improve existing knowledge when it can cover the verified finding'),
    ],
  }),
  createScene(31, 'creation-practice', {
    intro: 'Compare the problem, applicable environment and verified resolution',
    choices: ['Reuse', 'Improve', 'Consider creating', 'Create', 'Flag', 'Reuse or reference'],
    answers: [0, 1, 1, 1, 2, 3, 4, 5],
    reasons: [
      'Apply what already solves the issue and link it if it contributes to resolution',
      'Keep the article and add the verified step within your permissions',
      'Add wording requestors use so the same article can be found',
      'Add the verified environment to the existing solution',
      'Check applicability and search again. A distinct resolution may justify a separate article',
      'Create within your permissions when a reusable gap remains',
      'Describe the exact problem so someone with edit permission can correct it',
      'Use the maintained source under the applicable content standard',
    ],
  }),
  createScene(32, 'capture-timeline', {
    intro: 'Capture useful details as they emerge',
    events: [
      ['Request', 'My VPN keeps disconnecting', 'Issue', 'VPN disconnects immediately after connecting'],
      ['Search', 'VPN disconnects password change', 'Issue', 'Disconnect began after password change'],
      ['Finding', 'Windows 11 with saved VPN credentials', 'Environment', 'Corporate VPN client on Windows 11, saved VPN authentication credentials'],
      ['Colleague input', 'A colleague points to the approved credential-removal procedure', 'Resolution', 'Verify the applicable procedure before recording an answer'],
      ['Confirmed outcome', 'Connection remains active after the approved procedure in the training case', 'Resolution', 'Use the approved procedure, then confirm the connection remains active'],
    ],
    steps: [
      step('Capture requestor wording', 'Capture the initial issue'),
      step('Record the search', 'Preserve useful search language'),
      step('Add investigated facts', 'Record the relevant environment'),
      step('Capture colleague input', 'Check the procedure that the colleague identified'),
      step('Record confirmed outcome', 'Confirm the result before recording the resolution'),
    ],
  }),
  createScene(33, 'requestor-comparison', {
    intro: 'Put observations in Issue and verified technical findings in Cause',
    steps: ['Email', 'Screen', 'Report', 'VPN'].map(label => step('Show ' + label.toLowerCase() + ' example', label + ' comparison shown')),
  }),
  createScene(34, 'standalone-article', {
    intro: 'A shared resource that can evolve through reuse',
    steps: [
      step('Show issue and context', 'The article preserves the symptoms and relevant conditions'),
      step('Show the resolution', 'The article preserves a usable answer and verification'),
      step('Show shared ownership', 'Shared knowledge can be reviewed and improved as it is reused'),
    ],
  }),
  createScene(35, 'anatomy', { intro: 'Select a field to see what it contributes to a reusable article' }),
];
