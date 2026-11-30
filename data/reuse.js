import { source } from './reuse-source.js';

const make = (slide, component, extras) => ({
  id: 'scene-' + slide, slide, module: 4, moduleTitle: 'Reusing existing knowledge',
  component, ...source[slide], ...extras,
});
const stage = (control, announcement) => ({ control, announcement });

export const reuseScenes = [
  make(18, 'search-moments', {
    moments: [
      ['Initial issue', 'VPN disconnects', 'Search when you understand the issue'],
      ['New circumstances', 'VPN disconnects password change', 'Search again when the facts change'],
      ['Relevant environment', 'VPN Windows 11 saved credentials', 'Search before creating'],
    ],
    steps: [
      stage('Show initial search', 'Search for VPN disconnects'),
      stage('Show refined search', 'Add the password change'),
      stage('Show environment search', 'Add Windows 11 and saved credentials'),
      stage('Review the results', 'A failed search is not proof of a knowledge gap'),
    ],
  }),
  make(19, 'search-workspace', {
    intro: 'Start with the requestor’s words. Add meaningful context. Broaden or refine',
    steps: [],
  }),
  make(20, 'search-live', {
    intro: 'Refine a search as new facts emerge and compare the available articles',
    observations: ['What the initial description returns, including suggested results where available', 'How adding a product or error and changing filters affect results', 'Which clues distinguish similar articles'],
    steps: [
      stage('Show before and after', 'Refine VPN not working to VPN disconnects after password change'),
    ],
    liveDemo: true,
  }),
  make(21, 'applicability', {
    intro: 'Match the issue, environment and resolution. Check confidence, prerequisites and authorization',
    steps: [],
  }),
  make(22, 'apply-knowledge', {
    intro: 'Understand, apply safely, confirm the outcome and review',
    steps: [
      stage('Read the article', 'Review the article and its prerequisites before using it'),
      stage('Use the approved procedure', 'In the exercise, assume the approved procedure was followed. Now verify the outcome'),
    ],
  }),
  make(23, 'link-live', {
    intro: 'Record the knowledge that contributed to the resolution',
    observations: ['How viewing and sharing differ from linking', 'Where to verify the saved association on the ticket', 'How to identify and remove an incorrect link'],
    steps: [
      stage('Show viewing', 'View means read the article'),
      stage('Show sharing', 'Share only knowledge approved for the recipient'),
      stage('Show linking', 'Link the knowledge that contributed to the resolution'),
    ],
    liveDemo: true,
  }),
  make(24, 'reuse-exercise', {
    intro: 'Find the applicable article. Explain your choice. Describe the resolution. Link what you used',
    steps: [],
  }),
];

export const access = {
  id: 'A-T01',
  title: 'Reporting Portal reports unavailable',
  request: 'I can sign in to the fictional Reporting Portal, but when I open the reports page it says ‘Report viewer access not assigned’. I could use it last week.',
  environment: 'Reporting Portal, authenticated account, report viewer access not assigned',
  articles: [
    { id: 'A1', title: 'Reporting Portal shows “Report viewer access not assigned”', issue: 'User signs in successfully but cannot open reports', environment: 'Reporting Portal, missing viewer entitlement', tags: 'reporting portal report viewer access not assigned permission entitlement', confidence: 'Validated', audience: 'Internal', resolution: 'Confirm the exact error and successful sign-in. Follow the approved access-request and authorization procedure. After authorized access is confirmed, ask the requestor to reopen reports and verify' },
    { id: 'A2', title: 'Reporting Portal sign-in fails', issue: 'User cannot authenticate to the portal', environment: 'Reporting Portal at sign-in', tags: 'reporting portal sign-in authentication', confidence: 'Validated', audience: 'Internal', resolution: 'Use the approved authentication support procedure' },
    { id: 'A3', title: 'Reports fail to export to Excel', issue: 'User can open the report but export produces an error', environment: 'Reporting Portal during export', tags: 'reporting portal reports export excel', confidence: 'Not validated', audience: 'Internal', resolution: 'Use approved export troubleshooting guidance' },
  ],
};
