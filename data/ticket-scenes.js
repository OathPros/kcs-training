import { source } from './ticket-source.js';

const make = (slide, component, extras) => ({
  id: 'scene-' + slide, slide, module: 3, moduleTitle: 'KCS in our ticketing workflow',
  component, ...source[slide], ...extras,
});
const stage = (control, announcement) => ({ control, announcement });

export const ticketScenes = [
  make(14, 'workflow', {
    steps: [
      stage('Show intake', 'Receive the ticket and capture the issue'),
      stage('Show search', 'Search early and evaluate relevant knowledge'),
      stage('Show both branches', 'Apply knowledge and fix or flag, or investigate and search again'),
      stage('Show confirmation', 'Confirm the resolution after either branch'),
      stage('Show link and close', 'Link relevant resolution knowledge and complete the ticket'),
    ],
  }),
  make(15, 'orientation', {
    intro: 'Find knowledge from a ticket, inspect an article and return to your work',
    observations: ['Where knowledge opens from the ticket', 'How to read article status, audience and available actions', 'How to return to the ticket with your work intact'],
    steps: [],
    liveDemo: true,
  }),
  make(16, 'issue-context', {
    context: [
      ['Symptom', 'What happens', 'VPN disconnects immediately after connecting'],
      ['Environment', 'On what system', 'Windows 11'],
      ['Circumstance', 'What changed', 'Following a password change'],
    ],
    steps: [
      stage('Show the symptom', 'The VPN disconnects immediately after connecting'),
      stage('Show the environment', 'The requestor uses Windows 11'),
      stage('Show what changed', 'The disconnect began after a password change'),
    ],
  }),
  make(17, 'extract', {
    fields: [
      ['Symptoms', 'VPN disconnects immediately after connecting', 2],
      ['Environment', 'Corporate VPN client on Windows 11', 2],
      ['Resolution', 'The article must include the approved credential-removal procedure and verification', 2],
      ['Identity', 'Taylor Example', 0],
      ['Timestamp', 'Initial contact at 10:15', 0],
      ['Communications', 'Requestor and agent follow-up messages', 0],
    ],
    steps: [stage('Show the reusable context', 'Classify each detail by where it belongs')],
  }),
];
