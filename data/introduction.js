import { source } from './introduction-source.js';

const lesson = (slide, scene) => ({
  id: 'scene-0' + slide, slide, module: 1, moduleTitle: 'Introduction to KCS',
  ...source[slide], ...scene,
});

export const introduction = [
  lesson(2, {
    component: 'journey',
    groups: [
      ['Understand', [
        ['Understand KCS', [0, 1], 'Modules 1 and 2'],
        ['Work with knowledge in tickets', [2], 'Module 3'],
      ]],
      ['Practise', [
        ['Search, evaluate, reuse and link', [3, 4], 'Module 4'],
        ['Improve or flag', [5], 'Module 5'],
      ]],
      ['Apply', [
        ['Create usable knowledge', [6, 7], 'Modules 6 and 7'],
        ['Navigate the tool', [8], 'Live demonstration and practical exercises'],
      ]],
    ],
    steps: [
      { control: 'Show Understand', announcement: 'Understand KCS and work with knowledge in tickets' },
      { control: 'Show Practise', announcement: 'Search, evaluate, reuse, link, improve and flag' },
      { control: 'Show Apply', announcement: 'Create usable knowledge and navigate the tool' },
    ],
  }),
  lesson(3, {
    component: 'fragmented',
    intro: 'Where do you go when you don’t know?',
    sources: [
      ['Tickets', 'An earlier answer can be hard to find in individual ticket histories'],
      ['Documents', 'An outdated document can lead different agents to different answers'],
      ['Chats', 'Useful context can get lost in a long conversation or stay in a private channel'],
      ['Personal notes', 'Notes can disappear when an agent changes roles'],
      ['Experienced colleagues', 'Reliance on a few people can slow onboarding and interrupt their work'],
    ],
    steps: [
      { control: 'Show scattered sources', announcement: 'Answers are scattered across five sources' },
      { control: 'Show repeated work', announcement: 'Three agents investigate the same issue independently' },
    ],
  }),
  lesson(4, {
    component: 'definition',
    dark: true,
    topic: 'Knowledge-Centered Service',
    intro: 'Solve the immediate issue while making it easier for the next person to solve a similar issue',
    steps: [
      { control: 'Solve the ticket', announcement: 'The agent resolves the immediate issue' },
      { control: 'Capture the discovery', announcement: 'The agent adds a reusable article to shared knowledge' },
      { control: 'Reuse and improve', announcement: 'An agent uses the article on a future ticket and improves it' },
    ],
  }),
  lesson(5, {
    component: 'classification',
    choices: ['KCS', 'Not KCS'],
    items: [
      ['A new tool alone?', 1, 'The tool supports KCS. Search, reuse, improvement and capture are changes in how we work'],
      ['Write an article for every ticket?', 1, 'Create only when a reusable gap remains. Reusing or improving an existing article often adds more value'],
      ['Only when there is spare time?', 1, 'Capture what you learn while working the ticket, when the context is still clear'],
      ['Knowledge work during resolution?', 0, 'Knowledge belongs in the resolution process. Search early, review what you reuse and capture what others can use'],
    ],
    steps: [],
  }),
  lesson(6, {
    component: 'benefits',
    stakeholders: [
      ['Agents', 'Less repeated work', [0, 1, 2, 3]],
      ['Requestors', 'More consistent answers', [4, 5, 6]],
      ['Organization', 'Knowledge that stays', [7, 8, 9, 10]],
    ],
    steps: [
      { control: 'Show agents', announcement: 'Agents benefit from less repeated work' },
      { control: 'Show requestors', announcement: 'Requestors benefit from more consistent answers' },
      { control: 'Show organization', announcement: 'Useful knowledge stays with the organization' },
    ],
  }),
  lesson(7, {
    component: 'comparison',
    steps: [
      { control: 'Show search and capture', announcement: 'Compare search, consultation and capture' },
      { control: 'Show ownership and maintenance', announcement: 'Compare ownership and maintenance' },
      { control: 'Show demand and outcomes', announcement: 'Compare demand and outcomes' },
    ],
  }),
  lesson(8, {
    component: 'roles',
    dark: true,
    intro: 'Use what others know. Leave useful knowledge for others',
    steps: [
      { control: 'Show how we consume', announcement: 'Consume knowledge through search and reuse' },
      { control: 'Show how we contribute', announcement: 'Contribute through improvement and capture' },
      { control: 'Show permissions and coaching', announcement: 'Work within your permissions and collaborate with colleagues and coaches' },
    ],
  }),
];
