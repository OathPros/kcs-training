import { source } from './governance-source.js';

const make = (slide, component, extra) => ({
  id: 'scene-' + slide, slide, module: 7, moduleTitle: 'Knowledge lifecycle, quality and governance',
  steps: [], component, ...source[slide], ...extra,
});
const step = (control, announcement) => ({ control, announcement });

export const governance = [
  make(46, 'maturation', {
    intro: 'Confidence, permissions and intended audience are separate decisions',
    effects: [
      'Capture findings for internal collaboration when your training role permits. Continue investigating',
      'Include the verified resolution. Ask an authorized reviewer to validate it when needed',
      'Use evidence and the content standard to validate within your permissions. Review it again on reuse',
      'Remove the article from active use only through the applicable authorized path',
    ],
    steps: [
      step('Show work in progress', 'The resolution is unknown'),
      step('Show not validated', 'A resolution exists but confidence or authority limits validation'),
      step('Show validated', 'High confidence and alignment with the content standard'),
      step('Show archived', 'Archived knowledge is off the active path'),
      step('Show one maturation path', 'Work in progress can mature through validation when evidence and permissions allow'),
    ],
  }),
  make(47, 'unresolved', {
    intro: 'Capture what is known. Continue investigation or escalate. Add the resolution once confirmed',
    steps: [
      step('Capture what is known', 'Record the issue and environment'),
      step('Check capture permission', 'Capture work in progress within your role'),
      step('Continue or hand off', 'Keep the ticket open and preserve findings for the next team'),
      step('Show confirmed resolution', 'The resolving team verifies the outcome'),
    ],
  }),
  make(48, 'permissions', {
    intro: 'Demonstrated KCS competency and tool permissions govern different decisions',
  }),
  make(49, 'privacy', {
    intro: 'Review the intended audience. Remove secrets and unnecessary personal information',
    markers: [
      ['Simulated credential token', 'Remove authentication data entirely', false],
      ['Customer name', 'Use only relevant, generalized context', false],
      ['Confidential agreement details', 'Keep restricted business information out of the article', false],
      ['Internal-only procedure', 'Keep this procedure within the approved internal audience', true],
      ['Screenshot with personal information', 'Remove the screenshot or use a reviewed, sanitized replacement', false],
    ],
  }),
  make(50, 'review-checklist', {
    intro: 'Review findability, applicability, usability, accuracy and safety',
  }),
];
