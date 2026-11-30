import { introduction } from "./introduction.js";
import { methodology } from "./methodology.js";
import { ticketScenes } from "./ticket-scenes.js";
import { reuseScenes } from "./reuse.js";
import { improveScenes } from "./improve.js";
import { createScenes } from "./create.js";
import { articleScenes } from "./article-scenes.js";
import { governance } from "./governance.js";
import { application } from "./application.js";
import { adoption } from "./adoption.js";

export const scenes = [{
  id: 'scene-01',
  slide: 1,
  module: 1,
  moduleTitle: 'Introduction to KCS',
  sourceTitle: 'Welcome to KCS',
  headline: 'Solve today, help the next person',
  durationMinutes: 2,
  objective: 'Understand the purpose of the training and why it changes daily work',
  type: 'Opening',
  component: 'network',
  dark: true,
  intro: 'A new way of working with knowledge in our ticketing environment',
  topic: 'Knowledge-Centered Service (KCS)',
  steps: [
    { control: 'Resolve the ticket', announcement: 'The agent resolves the requestor’s ticket' },
    { control: 'Capture the article', announcement: 'The agent captures a reusable article in shared knowledge' },
    { control: 'Show reuse', announcement: 'Three other agents reuse the article. Search, reuse, improve, capture' },
  ],
  details: [
    'Introduction to Knowledge-Centered Service (KCS).',
    'Our new approach to managing and sharing knowledge.',
    'Introduction to the new knowledge tool within our ticketing environment.',
    'What is changing in our day-to-day work.',
    'Why every knowledge worker has a role.',
    'What agents will be able to do by the end of the session.',
  ],
  facilitator: [
    'Introduce Knowledge-Centered Service and the new knowledge tool together. Explain what changes in day-to-day ticket work',
    'Resolve the ticket first, then capture what the next agent can reuse. Point out how each person contributes to shared knowledge',
    'Set the expectation for the session. By the end, participants will practise searching, evaluating, reusing, improving and creating knowledge in ticket work',
  ],
}, ...introduction, ...methodology, ...ticketScenes, ...reuseScenes, ...improveScenes, ...createScenes, ...articleScenes, ...governance, ...application, ...adoption];
