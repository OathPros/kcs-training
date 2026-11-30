import { element } from '../elements.js';

const svgNamespace = 'http://www.w3.org/2000/svg';
const icons = {
  ticket: 'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h5',
  agent: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M4 21v-2a8 6 0 0 1 16 0v2',
  article: 'M3 5h7l2 2 2-2h7v14h-7l-2 2-2-2H3z M12 7v14 M6 9h3 M6 13h3 M15 9h3 M15 13h3',
  resolved: 'M5 12l4 4L19 6',
};

function icon(name) {
  const svg = document.createElementNS(svgNamespace, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(svgNamespace, 'path');
  path.setAttribute('d', icons[name]);
  svg.append(path);
  return svg;
}

function node(kind, label, detail, shown, role = kind) {
  const group = element('div', undefined, { class: 'network-node network-node--' + role });
  group.hidden = !shown;
  group.append(icon(kind), element('strong', label), element('span', detail));
  return group;
}

export function renderNetwork(step, variant) {
  const definition = variant === 'definition';
  const rollout = variant === 'rollout';
  const opening = !variant;
  const figure = element('figure', undefined, { class: 'network' + (opening ? ' network-opening' : rollout ? ' network-light' : ''), 'aria-label': 'From one ticket to shared knowledge' });
  const flow = element('div', undefined, { class: 'network-flow' });
  const connectors = document.createElementNS(svgNamespace, 'svg');
  connectors.setAttribute('viewBox', '0 0 1000 300');
  connectors.setAttribute('preserveAspectRatio', 'none');
  connectors.setAttribute('aria-hidden', 'true');
  connectors.classList.add('network-connectors');
  const edges = [
    ['M125 150H375', 0],
    ['M375 150H625', 2],
    ['M625 150H750Q780 150 790 112L805 65Q815 35 845 35H875', 3],
    ['M625 150H875', 3],
    ['M625 150H750Q780 150 790 188L805 235Q815 265 845 265H875', 3],
  ];
  for (const [d, stage] of edges) {
    if (step < stage || definition && (d.includes('112') || d.includes('188'))) continue;
    const edge = document.createElementNS(svgNamespace, 'path');
    edge.setAttribute('d', d);
    connectors.append(edge);
  }
  const agents = element('div', undefined, { class: 'network-agents' });
  agents.hidden = step < 3;
  if (definition) agents.append(node('ticket', 'Future ticket', 'Agent reuses and improves the article', step >= 3));
  else for (let i = 0; i < 3; i++) agents.append(node('agent', 'Agent', 'Reuses article', step >= 3));
  flow.append(connectors,
    node(step && !rollout ? 'resolved' : 'ticket', 'Requestor ticket',
      rollout ? 'A new issue' : step ? 'Resolved' : 'Issue reported', true, 'ticket'),
    node('agent', 'Service agent', rollout ? 'Searches and captures' : step ? 'Confirms resolution' : 'Investigates the issue', true),
    node('article', 'Shared article', rollout ? 'Reviewed with a coach' : 'Ready for reuse', step >= 2), agents);
  figure.append(flow);
  if (step >= 3 && !definition && !rollout && variant !== 'closing') {
    const practices = element('figcaption', undefined, { class: 'practice-line' });
    for (const label of ['Search', 'Reuse', 'Improve', 'Capture']) practices.append(element('span', label));
    figure.append(practices);
  }
  return figure;
}
