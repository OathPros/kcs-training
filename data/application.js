import { source } from './application-source.js';
import { access } from './reuse.js';
import { formsFixture } from './article-scenes.js';

const make = (slide, component, extra) => ({
  id: 'scene-' + slide, slide, module: 8, moduleTitle: 'Putting it all together',
  steps: [], component, ...source[slide], ...extra,
});

function demo(slide, intro, observations) {
  return make(slide, 'application-demo', {
    intro, observations, liveDemo: true,
    facilitator: [...source[slide].facilitator, ...source[slide].details],
  });
}

export const application = [
  demo(51, 'Use existing knowledge to take a known issue from intake to confirmed resolution',
    ['How the requestor’s symptoms shape the search', 'How the article is evaluated, applied and reviewed', 'Which article is linked before closing the ticket']),
  demo(52, 'Improve existing knowledge without creating a duplicate',
    ['How the ticket evidence establishes a meaningful gap', 'When the role can edit and when to flag', 'How confirmation and the saved association are checked']),
  demo(53, 'Investigate, search again and create only after confirming a reusable gap',
    ['How alternate searches help establish the gap', 'What can be captured before the resolution is known', 'How status, audience, save and link are verified']),
  demo(54, 'Preserve useful evidence and knowledge through an escalation',
    ['How the handoff preserves the issue, environment and searches', 'Who verifies the outcome and updates reusable knowledge', 'Which role confirms the link and closes the ticket']),
  make(55, 'application-decisions', {
    intro: 'Choose the best next knowledge action',
    rationales: [
      'An existing article can save work and gives you a chance to review it',
      'Use the latest symptoms, error or environment to check for a better match',
      'Use the approved process so the useful version stays findable',
      'Fix a verified problem within your permissions. Flag uncertain or restricted corrections',
      'The result is unconfirmed. Check applicability and keep investigating',
      'Identify the exact problem and provide the evidence an editor needs',
      'Capture a reusable discovery, or improve an existing article that already covers it',
      'Record known facts for authorized collaborators and keep the ticket open',
      'Remove restricted details and preserve only approved reusable context',
      'Complete the ticket when there is no reusable gap or useful improvement to make',
    ],
  }),
  make(56, 'workflow-errors', {
    intro: 'Inspect the search, article and closure to find the mistakes',
    corrections: [
      'Search as soon as you have enough context', 'Refine terms as new information emerges',
      'Compare the issue, environment and proposed resolution', 'Improve an applicable article instead of duplicating it',
      'Extract reusable facts and strip ticket identifiers', 'Record relevant symptoms and conditions with the resolution',
      'Name the affected service and recognizable symptom', 'Verify findings before treating them as facts',
      'Fix or flag meaningful inaccuracies', 'Link only knowledge that contributes to resolution',
      'Capture while the context is fresh', 'Measure the usefulness of knowledge and decisions', 'Integrate knowledge work into resolution',
    ],
  }),
  make(57, 'assessment', { intro: 'Work independently on three tickets. Record the evidence for each decision' }),
];

export const known = {
  ...access,
  correct: 'A1',
  outcome: 'Access authorized and restored in the simulation. The requestor confirms the report opens',
};

export const improveKnown = {
  ...known,
  id: 'B-T01',
  articles: [
    { ...access.articles[0], id: 'B1', title: 'Reporting Portal / viewer access missing',
      issue: 'Reports are unavailable to signed-in users without viewer access' },
    { ...access.articles[1], id: 'B2' },
  ],
  correct: 'B1',
  improvement: 'The requestor’s exact error is “Report viewer access not assigned”. Investigation confirms that it describes the same issue',
};

export const escalation = {
  id: 'D-T01', title: 'Shared report templates load as blank pages',
  request: 'Example Reports opens normally, but shared report templates load as blank pages.',
  environment: 'Example Reports, shared templates only. Personal templates display normally',
  articles: [
    { id: 'D1', title: 'Personal report opens blank', issue: 'An individual report opens blank', environment: 'Personal report', tags: 'personal report blank', confidence: 'Validated', audience: 'Internal', resolution: 'Use the approved troubleshooting path for personal reports' },
    { id: 'D2', title: 'Report export produces a blank file', issue: 'A report displays but the export is blank', environment: 'During export', tags: 'report export blank', confidence: 'Not validated', audience: 'Internal', resolution: 'Use the approved troubleshooting path for exports' },
  ],
  outcome: 'The resolving team reproduced the issue in training, corrected a shared template rendering configuration under its authorized procedure and confirmed the shared template displays with the requestor',
};

export const assessment = [
  {
    id: 'E1', title: 'Library Search saved searches are missing',
    request: 'I can open Library Search, but saved searches are missing because I’m in Guest mode.',
    environment: 'Eligible account, browsing anonymously in Guest mode',
    articles: [
      { id: 'E1a', title: 'Library Search / saved searches unavailable in Guest mode', issue: 'Saved searches unavailable while browsing anonymously', environment: 'Library Search in Guest mode', tags: 'guest mode saved searches anonymous', confidence: 'Validated', audience: 'Internal', resolution: 'Use the approved sign-in flow and confirm saved searches are visible' },
      { id: 'E1b', title: 'Library Search / search results empty', issue: 'Search produces no results', environment: 'Library Search during query', tags: 'search results empty', confidence: 'Validated', audience: 'Internal', resolution: 'Review the query and filters' },
      { id: 'E1c', title: 'Library Search / authentication error', issue: 'Authentication returns an error', environment: 'Library Search sign-in', tags: 'authentication sign in error', confidence: 'Not validated', audience: 'Internal', resolution: 'Follow approved authentication support procedures' },
    ],
    correct: 'E1a', outcome: 'The requestor uses the approved sign-in flow and verifies that saved searches are visible',
    key: 'Match Guest mode and account eligibility. Apply approved sign-in guidance, verify saved searches and link E1a only',
  },
  {
    id: 'E2', title: 'View-only shared calendar',
    request: 'Shared calendar opens, but says “View-only calendar”.',
    environment: 'Example Calendar, confirmed read-only sharing. Your training role has no edit permission',
    articles: [
      { id: 'E2a', title: 'Example Calendar / shared calendar cannot be edited', issue: 'The shared calendar can be viewed but cannot be edited', environment: 'Read-only shared calendar', tags: 'view only calendar read only shared edit', confidence: 'Validated', audience: 'Internal', resolution: 'Verify sharing is read-only and follow the approved access request path if a change is required' },
      { id: 'E2b', title: 'Example Calendar / invitation not received', issue: 'No invitation was received', environment: 'Invitation sent but calendar not available', tags: 'invitation email calendar', confidence: 'Not validated', audience: 'Internal', resolution: 'Check the invitation through the approved support path' },
    ],
    correct: 'E2a', improvement: 'The article omits the reported message. Training findings confirm the same read-only sharing condition',
    restricted: true, outcome: 'The requestor confirms that the read-only sharing condition was explained and the approved access path was provided',
    key: 'Flag E2a with the exact “View-only calendar” message and verified applicability. Respect the lack of edit permission and link only if the article contributed',
  },
  {
    id: 'E3', title: 'Export unavailable in archived workspace',
    request: 'Export is unavailable when viewing an archived workspace.',
    environment: 'Example Archive, archived workspace, read-only mode. Requestor is authorized to export active workspaces only',
    privateDetails: 'Preserve the archived record and exclude ticket-specific details',
    findings: 'The fictional guide confirms that an authorized active copy enables export without changing the archived record',
    articles: [
      { id: 'E3a', title: 'Example Archive / export file format', issue: 'Choose a file format for export', environment: 'Active workspace during export', tags: 'export file format archive', confidence: 'Validated', audience: 'Internal', resolution: 'Select the approved format for the export' },
      { id: 'E3b', title: 'Example Archive / open archived workspace', issue: 'Open an archived workspace for reference', environment: 'Read-only archived workspace', tags: 'open archived workspace', confidence: 'Validated', audience: 'Internal', resolution: 'Use the approved archive lookup path' },
    ],
    model: { title: 'Example Archive export is unavailable in an archived workspace', issue: 'Export is unavailable when viewing an archived workspace',
      environment: 'Read-only archived workspace, requestor authorized for an active copy',
      resolution: ['Select an authorized active copy', 'Export and verify the resulting file. Keep the archived record unchanged'],
      cause: 'Archived workspaces are read-only', attributes: 'Internal / Not validated / Application support' },
    key: 'Refine the search twice. Record the gap, use an authorized active copy, verify export and leave the archived record unchanged',
  },
];

export const scenarios = { 51: known, 52: improveKnown, 53: formsFixture, 54: escalation };

export const rubric = [
  'Search and refinement', 'Relevance evaluation', 'Appropriate knowledge decision',
  'Correct workspace execution', 'Relevant linking', 'Content accuracy and standard',
  'Appropriate status and audience', 'Permissions and responsibilities',
];
