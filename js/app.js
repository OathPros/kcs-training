import { scenes } from '../data/course.js';
import { element, list } from './elements.js';
import { renderNetwork } from './models/network.js';
import { comparisonTable, renderIntroduction } from './models/introduction.js';
import { renderMethodology } from "./models/methodology.js";
import { renderTicketScene, workflowDiagram } from "./models/tickets.js";
import { renderReuse } from "./models/reuse.js";
import { renderImprove } from "./models/improve.js";
import { renderCreate } from "./models/create.js";
import { renderArticlePractice } from "./models/article-practice.js";
import { renderGovernance } from "./models/governance.js";
import { renderApplication } from "./models/application.js";
import { renderAdoption } from "./models/adoption.js";
import { libraryView } from "./models/library.js";

const root = document.querySelector('#kcs-course');
const get = id => root.querySelector('#' + id);
const presenter = new URLSearchParams(location.search).has('presenter');
const panel = get('panel');
const panelContent = get('panel-content');
const storageKey = 'york-kcs-course-v1';
const initialState = () => ({ scene: scenes[0].id, reveals: {}, activities: {}, bookmarks: [], mode: 'presentation' });
let state = initialState();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved?.reveals && Array.isArray(saved.bookmarks)) state = { ...state, ...saved };
} catch {
  // Continue with in-memory progress when storage is unavailable.
}

const channel = typeof BroadcastChannel === 'function' ? new BroadcastChannel(storageKey) : null;
const findScene = id => scenes.find(scene => scene.id === (id === 'scene-05' ? 'scene-06' : id));
let scene = findScene(location.hash.slice(1)) || findScene(state.scene) || scenes[0];
let opener;

function save() {
  state.scene = scene.id;
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // In-memory progress remains available.
  }
}

function sync() {
  channel?.postMessage({ type: 'state', scene: scene.id, reveals: state.reveals, activities: state.activities });
}

function step() {
  const value = state.reveals[scene.id];
  return Number.isInteger(value) ? Math.max(0, Math.min(value, scene.steps.length)) : 0;
}

const ui = {
  get explore() { return state.mode === 'explore' && !presenter; },
  get presenting() { return presenter; },
  panel: showPanel,
  go: id => navigate(id),
  activity: () => structuredClone(state.activities[scene.id] ?? {}),
  keep(activity) {
    state.activities[scene.id] = activity;
    save();
  },
  update(activity, announcement, focusHeading = false) {
    const index = [...get('visual').querySelectorAll('button')].indexOf(document.activeElement);
    state.activities[scene.id] = activity;
    render();
    if (announcement) get('announcement').textContent = announcement;
    const heading = get('visual').querySelector('h2');
    const target = !focusHeading && get('visual').querySelectorAll('button')[index] || heading;
    if (target && index >= 0) {
      if (target === heading) target.tabIndex = -1;
      target.focus();
    }
    save();
    sync();
  },
  canDebrief: (activity, index) => Boolean(activity.projected?.[index] || ui.explore && activity.reviewed?.[index]),
  revealDebrief(index) {
    if (!presenter && !ui.explore) return;
    const activity = ui.activity();
    const key = presenter ? 'projected' : 'reviewed';
    activity[key] ??= {};
    activity[key][index] = true;
    ui.update(activity, 'Debrief revealed', true);
  },
};

function paused() {
  const activity = ui.activity();
  return (scene.liveDemo && activity.paused) || (scene.slide === 45 && activity.break);
}

const moduleRenderers = [null, renderIntroduction, renderMethodology, renderTicketScene, renderReuse, renderImprove, renderCreate, renderGovernance, renderApplication, renderAdoption];

function render() {
  const number = scenes.indexOf(scene) + 1;
  get('canvas').classList.toggle('dark', scene.dark === true);
  get('module').textContent = `Module ${scene.module} / ${scene.moduleTitle}`;
  get('headline').textContent = scene.headline;
  get('topic').textContent = scene.topic ?? '';
  get('topic').hidden = !scene.topic;
  get('intro').textContent = scene.intro ?? '';
  get('intro').hidden = !scene.intro || scene.component === 'behaviours';
  const visibleStep = ui.explore ? scene.steps.length : step();
  const renderer = scene.module === 6 && scene.slide >= 36 ? renderArticlePractice : moduleRenderers[scene.module];
  const visual = scene.component === 'network' ? renderNetwork(visibleStep) : renderer(scene, visibleStep, ui);
  get('visual').replaceChildren(visual);
  if (scene.slide === 45 && findScene('scene-46')) renderBreak();
  get('position').textContent = `Scene ${number} of ${scenes.length}`;
  get('progress').max = scenes.length;
  get('progress').value = number;
  get('previous').hidden = number === 1 || paused();
  get('next').hidden = number === scenes.length || paused();
  get('overview').disabled = Boolean(paused());
  get('reveal').hidden = ui.explore || paused() || step() === scene.steps.length;
  get('reveal').textContent = scene.steps[step()]?.control ?? '';
  get('bookmark').setAttribute('aria-pressed', String(state.bookmarks.includes(scene.id)));
  get('mode').textContent = state.mode === 'explore' ? 'Presentation' : 'Explore';
  if (presenter) renderPresenter();
}

function renderBreak() {
  const activity = ui.activity();
  if (activity.break) {
    const message = element('p', '10-minute break', { role: 'status' });
    const resume = element('button', 'Resume course', { class: 'primary' });
    resume.addEventListener('click', () => ui.update({ ...ui.activity(), break: false }, 'Course resumed'));
    get('visual').replaceChildren(message, resume);
    return;
  }
  if (!ui.explore) {
    const pause = element('button', 'Pause for a 10-minute break');
    pause.addEventListener('click', () => ui.update({ ...ui.activity(), break: true }, 'Course paused'));
    get('visual').append(pause);
  }
}

function navigate(id, { historyMethod = 'pushState', focus = true, broadcast = true } = {}) {
  scene = findScene(id) || scenes[0];
  history[historyMethod](null, '', '#' + scene.id);
  get('announcement').textContent = '';
  render();
  if (focus) get('headline').focus({ preventScroll: true });
  if (document.fullscreenElement === root) root.scrollTop = 0;
  else window.scrollTo(0, 0);
  save();
  if (broadcast) sync();
}

function move(delta) {
  if (paused()) return;
  const index = scenes.indexOf(scene) + delta;
  if (scenes[index]) navigate(scenes[index].id);
}

function advance() {
  if (paused()) return;
  if (state.mode === 'explore' && !presenter) {
    move(1);
    return;
  }
  const next = scene.steps[step()];
  if (!next) {
    move(1);
    return;
  }
  const hadFocus = document.activeElement === get('reveal');
  state.reveals[scene.id] = step() + 1;
  render();
  get('announcement').textContent = next.announcement;
  if (hadFocus && get('reveal').hidden) (get('next').hidden ? get('details') : get('next')).focus();
  save();
  sync();
}

function showPanel(title, content) {
  if (panel.open) return;
  opener = document.activeElement;
  get('panel-title').textContent = title;
  panelContent.replaceChildren(...content);
  panel.showModal();
}

panel.addEventListener('close', () => {
  panel.classList.remove('print-resource');
  if (opener instanceof HTMLElement && !opener.hidden) opener.focus();
});

function details() {
  showPanel('Details', [element('h3', scene.sourceTitle.replace(/[?.!]$/, '')), ...sourceDetails()]);
}

function sourceDetails() {
  if (['creation-practice', 'application-decisions', 'assessment'].includes(scene.component) && scene.comparison && !presenter) {
    return [list(scene.comparison.slice(1).map(([situation]) => situation)), ...sourceDetailsText()];
  }
  if (scene.comparison) return [comparisonTable(scene.comparison), ...sourceDetailsText()];
  return sourceDetailsText();
}

function sourceDetailsText() {
  if (scene.liveDemo && !presenter) return [list(scene.observations)];
  if (!scene.sourceSection) return [list(scene.details)];
  const content = [];
  let group;
  const section = scene.sourceSection.replace(/```mermaid[\s\S]*?```\n*/g, '');
  for (const line of section.split('\n')) {
    const match = line.match(/^(- |\d+\. )(?:\[ \] )?(.*)$/);
    if (match) {
      const style = match[1] === '- ' ? 'ul' : 'ol';
      if (!group || group.localName !== style) {
        group = element(style);
        content.push(group);
      }
      group.append(element('li', match[2].replaceAll('**', '')));
      continue;
    }
    group = undefined;
    if (line && !line.startsWith('|')) {
      let label = line.replace(/^#{1,6}\s+|^\*+|\*+$/g, '').replaceAll('**', '');
      const heading = /^#{1,6}\s|^\*\*[^*]+\*\*$/.test(line);
      if (heading) label = label.replace(/[.?!:]$/, '');
      content.push(element(heading ? 'h4' : 'p', label));
    }
  }
  return content;
}

function overview() {
  const input = element('input', undefined, { id: 'scene-search', type: 'search' });
  const results = element('ul');
  const empty = element('p', 'No matching scenes', { role: 'status' });
  const bookmarked = element('button', 'Show bookmarks', { 'aria-pressed': 'false' });
  const restart = element('button', 'Restart course');
  const reset = element('button', 'Reset scene');
  const note = element('p', 'Reset the reveals for the current scene or restart the course from the opening scene');
  function update() {
    const query = input.value.toLocaleLowerCase().trim();
    const marksOnly = bookmarked.getAttribute('aria-pressed') === 'true';
    const matches = scenes.filter(item =>
      (!marksOnly || state.bookmarks.includes(item.id)) &&
      [item.headline, item.sourceTitle, item.moduleTitle, item.intro, ...item.details]
        .join(' ').toLocaleLowerCase().includes(query));
    results.replaceChildren(...matches.map(item => {
      const row = element('li');
      const link = element('a', `Module ${item.module} / ${item.sourceTitle}`, { href: '#' + item.id });
      link.addEventListener('click', event => {
        event.preventDefault();
        opener = null;
        panel.close();
        navigate(item.id);
      });
      row.append(link);
      return row;
    }));
    empty.hidden = matches.length > 0;
  }
  input.addEventListener('input', update);
  bookmarked.addEventListener('click', () => {
    bookmarked.setAttribute('aria-pressed', String(bookmarked.getAttribute('aria-pressed') === 'false'));
    update();
  });
  reset.addEventListener('click', () => {
    delete state.reveals[scene.id];
    delete state.activities[scene.id];
    panel.close();
    navigate(scene.id, { historyMethod: 'replaceState' });
  });
  restart.addEventListener('click', () => {
    state.reveals = {};
    state.activities = {};
    panel.close();
    navigate(scenes[0].id);
  });
  update();
  const tools = [element('label', 'Search scenes', { for: input.id }), input, bookmarked, results, empty, note, reset, restart];
  if (findScene('scene-14')) {
    const reference = element('button', 'Ticket workflow reference');
    reference.addEventListener('click', () => {
      get('panel-title').textContent = 'Ticket workflow';
      const description = element('p', 'Select a stage to read its purpose', { role: 'status' });
      const diagram = workflowDiagram(5, (label, text) => { description.textContent = label + ' / ' + text; });
      panelContent.replaceChildren(diagram, description);
      diagram.querySelector('button').focus();
    });
    tools.push(reference);
  }
  showPanel('Course overview', tools);
}

function library() {
  const index = () => libraryView(scenes, open);
  function open(title, content) {
    get('panel-title').textContent = title;
    panel.classList.add('print-resource');
    const back = element('button', 'All resources');
    back.addEventListener('click', () => {
      get('panel-title').textContent = 'Learning resources';
      panel.classList.remove('print-resource');
      panelContent.replaceChildren(index());
      panelContent.querySelector('button').focus();
    });
    const print = element('button', 'Print or save as PDF', { class: 'primary print-action' });
    print.addEventListener('click', () => window.print());
    panelContent.replaceChildren(back, ...content, print);
    back.focus();
  }
  showPanel('Learning resources', [index()]);
}

function notes() {
  const url = new URL(location.href);
  url.searchParams.set('presenter', '1');
  const launch = element('a', 'Open presenter window', { href: url.href, target: 'kcs-presenter', rel: 'noopener' });
  const recovery = element('a', 'Use presenter view in this tab', { href: url.href });
  const options = element('ul');
  for (const link of [launch, recovery]) {
    const row = element('li');
    row.append(link);
    options.append(row);
  }
  showPanel('Facilitator notes', [element('p', 'Use a private screen for presenter view'), options]);
}

function renderPresenter() {
  get('notes').hidden = true;
  const aside = element('aside', undefined, { 'aria-label': 'Facilitator notes' });
  const audience = new URL(location.href);
  audience.searchParams.delete('presenter');
  aside.className = 'presenter';
  aside.append(
    element('h2', 'Facilitator notes'),
    element('p', `${scene.durationMinutes} min / ${scene.objective}`),
    list(scene.facilitator),
    ...sourceDetails(),
    element('a', 'Return to presentation', { href: audience.href }),
  );
  get('visual').append(aside);
}

channel?.addEventListener('message', ({ data }) => {
  if (data.type === 'request' && !presenter) sync();
  if (data.type !== 'state' || !findScene(data.scene)) return;
  state.reveals = data.reveals;
  state.activities = data.activities ?? {};
  navigate(data.scene, { historyMethod: 'replaceState', focus: false, broadcast: false });
});

async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await root.requestFullscreen();
  } catch {
    get('announcement').textContent = 'Full screen is unavailable in this browser window';
  }
}

document.addEventListener('fullscreenchange', () => {
  const target = document.fullscreenElement === root ? get('headline') : get('fullscreen');
  target.focus({ preventScroll: true });
});
get('fullscreen').hidden = !document.fullscreenEnabled;
get('fullscreen').addEventListener('click', fullscreen);
get('exit-fullscreen').addEventListener('click', fullscreen);
get('previous').addEventListener('click', () => move(-1));
get('next').addEventListener('click', () => move(1));
get('reveal').addEventListener('click', advance);
get('overview').addEventListener('click', overview);
get('library').addEventListener('click', library);
get('details').addEventListener('click', details);
get('notes').addEventListener('click', notes);
get('mode').addEventListener('click', () => {
  state.mode = state.mode === 'explore' ? 'presentation' : 'explore';
  save();
  render();
});
get('bookmark').addEventListener('click', () => {
  state.bookmarks = state.bookmarks.includes(scene.id)
    ? state.bookmarks.filter(id => id !== scene.id) : [...state.bookmarks, scene.id];
  save();
  render();
});

window.addEventListener('hashchange', () => navigate(location.hash.slice(1), { historyMethod: 'replaceState' }));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.fullscreenElement === root && !panel.open) {
    fullscreen();
    return;
  }
  if (panel.open || paused() && ['Home', 'End', 'm'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target instanceof HTMLElement && event.target.closest('input, select, textarea, [contenteditable]')) return;
  if (event.key === ' ' && event.target instanceof HTMLElement && event.target.closest('button, a, summary')) return;
  const commands = {
    ArrowRight: () => move(1),
    ArrowLeft: () => move(-1),
    ' ': advance,
    Home: () => navigate(scenes[0].id),
    End: () => navigate(scenes.at(-1).id),
    f: fullscreen,
    m: overview,
    n: presenter ? () => root.querySelector('.presenter a')?.focus() : notes,
  };
  if (Object.hasOwn(commands, event.key.toLowerCase())) {
    event.preventDefault();
    commands[event.key.toLowerCase()]();
  } else if (Object.hasOwn(commands, event.key)) {
    event.preventDefault();
    commands[event.key]();
  }
});

navigate(scene.id, { historyMethod: 'replaceState', focus: false, broadcast: false });
if (presenter) channel?.postMessage({ type: 'request' });
