import { source } from './article-source.js';

const stage = (control, announcement) => ({ control, announcement });
const make = (slide, component, extra) => ({
  id: 'scene-' + slide, slide, module: 6, moduleTitle: 'Capturing and structuring new knowledge',
  steps: [], component, ...source[slide], ...extra,
});

export const qualityChecks = [
  'Is the title descriptive?',
  'Is the issue understandable?',
  'Is the requestor’s context captured?',
  'Is the environment relevant and sufficient?',
  'Is the resolution accurate and actionable?',
  'Is the cause included where appropriate and known?',
  'Is the article appropriately formatted?',
  'Is the correct status selected?',
  'Is the audience appropriate?',
  'Has sensitive information been removed?',
  'Have I avoided unnecessary duplication?',
  'Could another knowledge worker successfully reuse this?',
];

export const formsFixture = {
  id: 'C-T01',
  title: 'Example Forms Submit is unavailable',
  request: 'When I open a shared Example Forms draft in Preview mode, Submit is unavailable. I need to send the form.',
  environment: 'Example Forms web application, shared draft, Preview mode, edit entitlement confirmed',
  privateDetails: 'Ticket notes: Taylor Example, desk 42, follow-up at 10:15',
  findings: 'The simulated application guide confirms that Preview mode is read-only. On a training draft, switching the mode selector to Edit makes Submit available. The sample submission shows confirmation',
  articles: [
    { id: 'C1', title: 'Example Forms / request editing access', issue: 'The user lacks edit access', environment: 'Example Forms shared draft without edit entitlement', tags: 'example forms shared draft edit entitlement', confidence: 'Validated', audience: 'Internal', resolution: 'Use the approved editing access request route' },
    { id: 'C2', title: 'Example Forms / submitted form confirmation missing', issue: 'Submit succeeded but confirmation is not visible', environment: 'Example Forms after submission', tags: 'example forms submit confirmation', confidence: 'Not validated', audience: 'Internal', resolution: 'Check the submission record using approved guidance' },
  ],
  model: {
    title: 'Example Forms / Submit is unavailable in Preview mode',
    issue: 'Submit is unavailable when opening a shared draft; the requestor needs to submit the form',
    environment: 'Example Forms web application, shared draft, Preview mode, existing edit entitlement',
    resolution: ['Confirm approved edit access. Follow the approved access process if needed', 'Switch the fictional mode selector from Preview to Edit', 'Confirm Submit is available', 'Submit the simulated sample draft and verify the confirmation'],
    cause: 'Preview mode is read-only in the fictional application',
    attributes: 'Internal / Not validated / Application support / Example Forms, Submit unavailable, Preview mode',
  },
};

export const articleScenes = [
  make(36, 'titles', { intro: 'Name the service and symptom so the next agent can find the article' }),
  make(37, 'issue-field', {
    selections: [
      ['VPN disconnects immediately after connecting', true],
      ['Exact error from the requestor', true],
      ['The VPN server is probably failing', false],
      ['The agent called back at 10:15', false],
    ],
  }),
  make(38, 'environment-field', {
    selections: [
      ['Corporate VPN client', true], ['Windows 11', true], ['Saved VPN authentication credentials', true],
      ['Desk location', false], ['Desktop wallpaper', false],
    ],
  }),
  make(39, 'resolution-field', {
    intro: 'Use approved procedures and distinguish workarounds from permanent resolutions',
    steps: [
      stage('Show prerequisites', 'Check that the context and permissions match'),
      stage('Show the sequence', 'Use numbered, actionable instructions'),
      stage('Show verification', 'Confirm that the connection remains active'),
      stage('Check sufficiency', 'The exact approved credential-removal procedure or link is still required'),
    ],
  }),
  make(40, 'cause-field', {
    steps: [
      stage('Show symptom', 'The VPN disconnects immediately after connecting'),
      stage('Show hypothesis', 'Saved credentials may no longer be current'),
      stage('Show evidence', 'The investigation verifies that the client used stored credentials'),
      stage('Show cause field', 'Record the verified finding or leave the cause unknown'),
    ],
  }),
  make(41, 'quality-standard', {
    intro: 'Findable, applicable, actionable and safe. Use the approved content standard',
    anchors: [
      ['Findable', 'Use required fields, clear naming, consistent terms and a title that identifies the service and symptom'],
      ['Applicable', 'Record relevant versions and prerequisites. Use accessible screenshots, attachments and references only when they clarify applicability'],
      ['Actionable', 'Use numbered steps, clear formatting and enough verified detail to solve. Explain unfamiliar acronyms and make links descriptive'],
      ['Safe', 'Review metadata, intended audience, privacy and required checks before reusing or sharing'],
    ],
  }),
  make(42, 'article-comparison', {
    intro: 'Structure makes knowledge reusable',
    steps: ['Title', 'Issue and environment', 'Resolution', 'Cause'].map(label => stage('Show ' + label.toLowerCase(), label)),
  }),
  make(43, 'sufficiency', {
    intro: 'Enough context, verified actions and a clear outcome',
    versions: [
      ['Sparse', 'VPN problem. Cleared them and it worked.', 'Another agent cannot identify the applicable conditions, verified procedure or outcome'],
      ['Sufficient when verified', 'Document the applicable Windows 11 context. Include the exact approved procedure or reference and verify the connection remains active.', 'A known cause is optional when the resolution is verified. The approved procedure is necessary'],
      ['Excessive', 'User called twice, then sent another email about the VPN. We discussed the workstation, the ticket history and a similar ticket from last week.', 'Keep ticket history in the ticket. Put the useful context and verified steps where another agent can find them'],
    ],
  }),
  make(44, 'create-live', {
    intro: 'Create a reusable article after confirming a gap, then verify the association',
    observations: ['How the presenter rules out existing articles', 'Which fields, metadata, audience and status the role can save', 'How to find the saved article and verify the ticket link'],
    facilitator: [...source[44].facilitator, ...source[44].details],
    liveDemo: true,
  }),
  make(45, 'create-exercise', {
    intro: 'Search first. Extract reusable facts. Create a structured article. Review, save and link',
  }),
];
