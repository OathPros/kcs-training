import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve } from 'node:path';
import test from 'node:test';
import { chromium } from 'playwright';
import { scenes } from '../data/course.js';

test('Curriculum, storyboard and coverage map all scenes and preserve the schedule', async () => {
  const files = await Promise.all([
    'KCS_Knowledge_Worker_Training_Content_Outline.md',
    'KCS_Interactive_Training_Scene_by_Scene_Build_Specification.md',
    'scene-coverage.json',
  ].map(file => readFile('docs/' + file, 'utf8')));
  const [curriculum, storyboard, ledger] = [files[0], files[1], JSON.parse(files[2])];
  const ids = Array.from({ length: 64 }, (_, i) => i + 1);
  const source = [...curriculum.matchAll(/^## Slide (\d+) — (.+)$/gm)];
  assert.deepEqual(source.map(match => Number(match[1])), ids);
  assert.deepEqual([...storyboard.matchAll(/^## Scene (\d+) \/ /gm)].map(match => Number(match[1])), ids);
  assert.deepEqual(ledger.scenes.map(scene => scene.slide), ids);
  assert.deepEqual(ledger.scenes.map(scene => scene.sourceTitle), source.map(match => match[2]));
  assert.deepEqual(Array.from({ length: 9 }, (_, i) => ledger.scenes
    .filter(scene => scene.module === i + 1)
    .reduce((sum, scene) => sum + scene.durationMinutes, 0)), [15, 15, 20, 25, 20, 45, 15, 45, 15]);
  assert.equal(ledger.instructionMinutes + ledger.breakMinutes, ledger.totalMinutes);
  assert.equal(ledger.totalMinutes, 225);
  assert.match(storyboard, /Pause at Scene 45 after debrief/);
  {
    assert.deepEqual(scenes.map(scene => scene.slide), ids.filter(id => id !== 5));
    assert.deepEqual(scenes.map(scene => scene.durationMinutes), ledger.scenes.filter(scene => scene.slide !== 5).map(scene => scene.durationMinutes));
    assert.deepEqual(scenes.filter(scene => scene.liveDemo).map(scene => scene.slide), [15, 20, 23, 28, 44, 51, 52, 53, 54]);
  }
  for (const scene of scenes) {
    const section = curriculum.split(/^## Slide \d+ — .+$/m)[scene.slide];
    if (scene.slide === 1) assert.deepEqual(scene.details, section.trim().split('\n').map(line => line.slice(2)));
    assert.equal(scene.id, ledger.scenes[scene.slide - 1].id);
  }
});

test('Staged Pages checkpoint works at the repository subpath', async t => {
  const directory = await mkdtemp(join(tmpdir(), 'kcs-pages-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  execFileSync('bash', ['scripts/stage-pages.sh', join(directory, 'kcs-training')]);
  assert.deepEqual((await readdir(join(directory, 'kcs-training'))).sort(), ['css', 'data', 'index.html', 'js']);
  const mime = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript' };
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const file = url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname;
    try {
      const body = await readFile(join(directory, file));
      response.writeHead(200, { 'Content-Type': mime[extname(file)] });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  t.after(() => server.close());
  const browser = await chromium.launch({ executablePath: process.env.KCS_CHROMIUM });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 1366, height: 768 }, reducedMotion: 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const url = `http://127.0.0.1:${server.address().port}/kcs-training/`;
  await context.route('**/*', route => route.request().url().startsWith(url) ? route.continue() : route.abort());
  await page.goto(url + '#scene-99');
  await page.getByRole('heading', { name: scenes[0].headline }).waitFor();
  assert.equal(new URL(page.url()).hash, '#scene-01');
  assert.equal(await page.locator('.masthead').getByText('York University').count(), 0);
  assert.equal(await page.getByRole('button', { name: 'Next scene' }).count(), scenes.length > 1 ? 1 : 0);
  assert.equal(await page.getByText('Ready for reuse', { exact: true }).isVisible(), false);
  assert.equal(await page.getByText('Reuses article', { exact: true }).first().isVisible(), false);
  await page.keyboard.press('Space');
  await page.getByText('Confirms resolution', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Capture the article' }).click();
  await page.getByText('Ready for reuse', { exact: true }).waitFor();
  await page.reload();
  await page.getByRole('button', { name: 'Show reuse' }).waitFor();
  await page.getByRole('button', { name: 'Facilitator notes' }).click();
  assert.equal(await page.getByText(scenes[0].facilitator[0], { exact: true }).count(), 0);
  const popupEvent = context.waitForEvent('page');
  await page.getByRole('link', { name: 'Open presenter window' }).click();
  const presenter = await popupEvent;
  await presenter.getByText(scenes[0].facilitator[0], { exact: true }).waitFor();
  await page.bringToFront();
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('#notes').evaluate(node => node === document.activeElement), true);
  await presenter.getByRole('button', { name: 'Show reuse' }).click();
  await page.getByText('Reuses article', { exact: true }).first().waitFor();
  assert.equal(await page.getByText('Reuses article', { exact: true }).count(), 3);
  assert.deepEqual(await page.locator('.practice-line span').allTextContents(), ['Search', 'Reuse', 'Improve', 'Capture']);
  await presenter.close();
  await page.getByRole('button', { name: 'Details' }).click();
  assert.deepEqual(await page.locator('#panel-content li').allTextContents(), scenes[0].details);
  await page.keyboard.press('Escape');
  if (await page.locator('#fullscreen').isVisible()) {
    await page.getByRole('button', { name: 'Full screen', exact: true }).click();
    await page.locator('#exit-fullscreen').waitFor();
    assert.equal(await page.locator('.masthead').isVisible(), false);
    assert.equal(await page.locator('.controls').isVisible(), false);
    await page.setViewportSize({ width: 1920, height: 1080 });
    const diagram = await page.locator('.network-flow').boundingBox();
    const practices = await page.locator('.practice-line').boundingBox();
    assert.ok(diagram.width >= 1500 && diagram.height >= 450, 'Opening diagram should fill the projection canvas');
    assert.ok(practices.y + practices.height <= 1080, 'Opening practices should fit on the projection display');
    if (process.env.KCS_SCREENSHOTS) {
      await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, 'scene-01-fullscreen.png') });
    }
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.keyboard.press('ArrowRight');
    await page.getByRole('heading', { name: scenes[1].headline }).waitFor();
    await page.keyboard.press('ArrowLeft');
    await page.getByRole('heading', { name: scenes[0].headline }).waitFor();
    await page.keyboard.press('f');
    await page.getByRole('button', { name: 'Full screen', exact: true }).waitFor();
    assert.equal(await page.locator('.controls').isVisible(), true);
  }
  for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 768], [768, 900], [390, 844], [320, 700]]) {
    await page.setViewportSize({ width, height });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${width}px overflow`);
    if (width >= 1366) assert.equal(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight), false, `${width}px canvas requires scrolling`);
    if (process.env.KCS_SCREENSHOTS && [1366, 390].includes(width)) {
      await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `scene-01-${width}.png`), fullPage: true });
    }
  }
  await page.getByRole('button', { name: 'Bookmark', exact: true }).click();
  await page.getByRole('button', { name: 'Course overview' }).click();
  await page.getByRole('button', { name: 'Show bookmarks' }).click();
  await page.getByRole('searchbox').fill('absent phrase');
  await page.getByText('No matching scenes').waitFor();
  await page.getByRole('searchbox').fill('ticketing environment');
  await page.getByRole('link', { name: 'Module 1 / Welcome to KCS' }).waitFor();
  await page.getByRole('button', { name: 'Reset scene' }).click();
  await page.getByRole('button', { name: 'Resolve the ticket' }).waitFor();
  await page.getByRole('button', { name: 'Explore', exact: true }).click();
  assert.equal(await page.getByText('Reuses article', { exact: true }).count(), 3);
  await page.getByRole('button', { name: 'Presentation', exact: true }).click();
  await page.getByRole('button', { name: 'Resolve the ticket' }).waitFor();
  if (scenes.length >= 8) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.getByRole('button', { name: 'Next scene', exact: true }).click();
    await page.getByRole('button', { name: 'Show Understand' }).click();
    await page.getByRole('button', { name: 'Understand KCS', exact: true }).click();
    assert.equal(await page.locator('#panel-content li').count(), 2);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Show Practise' }).click();
    await page.getByRole('button', { name: 'Show Apply' }).click();
    let objectives = 0;
    for (const group of scenes[1].groups) {
      for (const [label] of group[1]) {
        await page.getByRole('button', { name: label, exact: true }).click();
        objectives += await page.locator('#panel-content li').count();
        await page.keyboard.press('Escape');
      }
    }
    assert.equal(objectives, 9);
    await page.keyboard.press('ArrowRight');
    await page.getByRole('button', { name: 'Show scattered sources' }).click();
    await page.getByRole('button', { name: 'Documents', exact: true }).click();
    await page.getByText(/An outdated document/).waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Show repeated work' }).click();
    assert.equal(await page.getByText(/Investigates independently/).count(), 3);

    await page.goto(url + '#scene-04');
    for (const label of ['Solve the ticket', 'Capture the discovery', 'Reuse and improve']) {
      await page.getByRole('button', { name: label, exact: true }).click();
    }
    await page.getByText('Agent reuses and improves the article').waitFor();
    await page.keyboard.press('ArrowRight');
    assert.equal(new URL(page.url()).hash, '#scene-06');
    assert.equal(await page.locator('#position').innerText(), 'Scene 5 of 63');
    assert.equal(await page.locator('#headline').evaluate(node => getComputedStyle(node).outlineStyle), 'none');
    await page.keyboard.press('ArrowLeft');
    assert.equal(new URL(page.url()).hash, '#scene-04');
    await page.goto(url + '#scene-05');
    await page.waitForURL('**/#scene-06');
    for (const label of ['Show agents', 'Show requestors', 'Show organization']) {
      await page.getByRole('button', { name: label, exact: true }).click();
    }
    let benefits = 0;
    for (const [label] of scenes.find(scene => scene.id === 'scene-06').stakeholders) {
      await page.getByRole('button', { name: new RegExp('^' + label) }).click();
      benefits += await page.locator('#panel-content li').count();
      await page.keyboard.press('Escape');
    }
    assert.equal(benefits, 11);
    await page.goto(url + '#scene-07');
    for (const label of ['Show search and capture', 'Show ownership and maintenance', 'Show demand and outcomes']) {
      await page.getByRole('button', { name: label, exact: true }).click();
    }
    await page.getByRole('button', { name: 'All comparisons' }).click();
    assert.equal(await page.locator('#panel-content tbody tr').count(), 8);
    await page.keyboard.press('Escape');

    await page.keyboard.press('End');
    await page.getByRole('heading', { name: scenes.at(-1).headline }).waitFor();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 1 && scene.slide <= 8)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (width >= 1366) assert.equal(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight), false, scene.id + ' projector overflow at ' + width + '×' + height);
        if (process.env.KCS_SCREENSHOTS && [1366, 390].includes(width)) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
    await page.getByRole('heading', { name: 'Work within your permissions' }).waitFor();
    await page.keyboard.press('Home');
    await page.getByRole('heading', { name: scenes[0].headline }).waitFor();
  }
  for (const scene of scenes.filter(scene => scene.slide > 8 && scene.slide <= 13)) {
    await page.goto(url + '#' + scene.id);
    await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
    const targets = {
      'scene-09': ['Abundance', 'Create value', 'Demand driven', 'Trust'],
      'scene-10': ['Solve Loop', 'Capture', 'Structure', 'Reuse', 'Improve', 'Shared knowledge', 'Evolve Loop', 'Feedback'],
      'scene-11': ['Capture', 'Structure', 'Reuse', 'Improve'],
      'scene-12': scene.behaviours?.map(([name]) => name),
      'scene-13': ['Original article', 'First reuse', 'Clarified article', 'Future reuse'],
    };
    if (scene.id === 'scene-12') {
      await page.getByText('Requestor report', { exact: true }).waitFor();
      if (process.env.KCS_SCREENSHOTS) {
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.keyboard.press('f');
        await page.locator('#exit-fullscreen').waitFor();
        await page.getByRole('button', { name: 'Sufficient to solve', exact: true }).click();
        await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, 'scene-12-fullscreen.png') });
        await page.keyboard.press('f');
      }
    }
    for (const label of targets[scene.id]) {
      await page.locator('#visual').getByRole('button', { name: label, exact: true }).click();
      await page.getByRole('region', { name: 'Selection details' }).waitFor();
    }
    for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
      if (width >= 1366) assert.equal(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight), false, scene.id + ' projector overflow at ' + width + '×' + height);
      if (process.env.KCS_SCREENSHOTS && [1366, 390].includes(width)) {
        await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-17')) {
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-14');
    for (const label of ['Show intake', 'Show search', 'Show both branches', 'Show confirmation', 'Show link and close']) {
      await page.getByRole('button', { name: label, exact: true }).click();
    }
    await page.getByRole('button', { name: 'Investigate and re-search' }).click();
    await page.locator('#panel-content').getByText(/go back to Search/).waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Next scene' }).click();
    await page.getByRole('button', { name: 'Pause for live demonstration' }).click();
    assert.equal(await page.getByRole('button', { name: 'Next scene' }).count(), 0);
    await page.keyboard.press('ArrowRight');
    await page.reload();
    assert.equal(new URL(page.url()).hash, '#scene-15');
    await page.getByRole('button', { name: 'Resume course' }).click();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.getByRole('button', { name: 'Find knowledge' }).click();
    await page.getByRole('button', { name: 'VPN disconnects after network password change' }).click();
    await page.getByText('Not validated / Internal').waitFor();
    await page.getByRole('button', { name: 'Return to ticket' }).click();
    assert.equal(await page.getByText('Not validated / Internal').count(), 0);
    await page.goto(url + '#scene-16');
    await page.getByText('VPN disconnects immediately after connecting on Windows 11 following a password change.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Environment', exact: true }).click();
    await page.locator('#panel-content').getByText('Windows 11', { exact: true }).waitFor();
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-17');
    for (const label of ['Symptoms', 'Environment', 'Resolution', 'Identity', 'Timestamp', 'Communications']) {
      await page.getByRole('combobox', { name: label, exact: true }).selectOption('0');
    }
    await page.getByRole('button', { name: 'Check classifications' }).click();
    assert.equal(await page.locator('.extract-list p').count(), 12);
    assert.equal(await page.locator('.workspace-panes section').last().getByText('Taylor Example').count(), 0);
    await page.getByRole('button', { name: 'Details' }).click();
    assert.equal(await page.locator('#panel-content tbody tr').count(), 7);
    await page.keyboard.press('Escape');
    for (const [width, height] of [[1920, 1080], [1440, 900], [1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 13 && scene.slide <= 17)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (width >= 1366) assert.equal(await page.evaluate(() => document.documentElement.scrollHeight > innerHeight), false, scene.id + ' projector overflow at ' + width + '×' + height);
        if (process.env.KCS_SCREENSHOTS && [1366, 390].includes(width)) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-24')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(url + '#scene-18');
    await page.getByText('VPN Windows 11 saved credentials', { exact: true }).waitFor();
    await page.goto(url + '#scene-19');
    await page.getByRole('button', { name: 'sleep', exact: true }).click();
    await page.getByRole('button', { name: /VPN disconnects after device sleeps/ }).waitFor();
    assert.equal(await page.getByRole('button', { name: /Set up VPN on a new device/ }).count(), 0);
    await page.getByRole('searchbox', { name: 'Search knowledge' }).fill('missing-word');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await page.getByText(/No results/).waitFor();
    await page.getByRole('button', { name: 'Reset search' }).click();
    await page.getByRole('combobox', { name: 'Environment' }).selectOption('Windows 11');
    assert.equal(await page.getByRole('button', { name: /Set up VPN on a new device/ }).count(), 0);

    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-20');
    await page.getByRole('button', { name: 'Show before and after' }).click();
    await page.getByRole('button', { name: 'Pause for live demonstration' }).click();
    await page.reload();
    await page.getByRole('button', { name: 'Resume course' }).click();
    await page.getByText('VPN not working → VPN disconnects after password change', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();

    await page.goto(url + '#scene-21');
    await page.getByRole('button', { name: 'Evaluate V2' }).click();
    await page.getByRole('button', { name: 'Review applicability' }).click();
    await page.getByText(/higher-ranked setup article does not apply/).waitFor();
    await page.getByRole('button', { name: 'Evaluate V1' }).click();
    await page.getByRole('button', { name: 'Review applicability' }).click();
    await page.getByText(/exact approved procedure is still required/).waitFor();
    await page.goto(url + '#scene-22');
    await page.getByRole('button', { name: 'Not resolved', exact: true }).click();
    await page.getByText(/Keep the ticket open/).waitFor();
    await page.getByRole('button', { name: 'Resolved', exact: true }).click();
    await page.getByText(/record the contribution/).waitFor();
    await page.goto(url + '#scene-23');
    await page.getByRole('button', { name: 'Remove V2 link' }).click();
    await page.getByRole('button', { name: 'View V1' }).click();
    await page.getByText('No articles linked').waitFor();
    await page.getByRole('button', { name: 'Link article' }).click();
    await page.reload();
    await page.getByRole('button', { name: 'Remove V1 link' }).waitFor();
    await page.goto(url + '#scene-24');
    await page.getByRole('searchbox', { name: 'Search knowledge' }).fill('report viewer access not assigned');
    await page.getByRole('button', { name: 'Search', exact: true }).click();
    await page.getByRole('button', { name: /Reporting Portal sign-in fails/ }).click();
    await page.getByRole('textbox', { name: 'Why this article applies' }).fill('Sign-in was successful and viewer access was not assigned');
    await page.getByRole('textbox', { name: 'Resolution and verification' }).fill('Follow the approved access route and verify the report opens');
    await page.getByRole('button', { name: 'Verify simulated outcome' }).click();
    await page.getByText(/The issue remains open/).waitFor();
    await page.getByRole('button', { name: /Reporting Portal shows/ }).click();
    await page.getByRole('button', { name: 'Verify simulated outcome' }).click();
    await page.getByText(/Access authorized and restored/).waitFor();
    await page.getByRole('button', { name: 'Link article' }).click();
    await page.getByRole('button', { name: 'Submit', exact: true }).click();
    await page.getByRole('button', { name: 'Review attempt' }).click();
    await page.getByText(/A1 matches because/).waitFor();
    await page.getByRole('button', { name: 'Reset exercise' }).click();
    assert.equal(await page.getByRole('textbox', { name: 'Why this article applies' }).inputValue(), '');
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 17 && scene.slide <= 24)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-29')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(url + '#scene-25');
    await page.getByRole('button', { name: 'Missing prerequisite' }).click();
    await page.getByText(/Decide whether you can confidently/).waitFor();
    await page.getByRole('button', { name: 'No meaningful change' }).click();
    await page.getByText(/Reuse it without an edit/).waitFor();
    await page.goto(url + '#scene-26');
    const confidence = page.locator('fieldset').filter({ hasText: 'Confident in the correction' });
    const permission = page.locator('fieldset').filter({ hasText: 'Authorized to edit' });
    for (const confident of ['Yes', 'No']) {
      for (const allowed of ['Yes', 'No']) {
        await confidence.getByRole('button', { name: confident, exact: true }).click();
        await permission.getByRole('button', { name: allowed, exact: true }).click();
        assert.match(await page.locator('.decision-result').innerText(), confident === 'Yes' && allowed === 'Yes' ? /^Fix it/ : /^Flag it/);
      }
    }
    await page.getByRole('button', { name: 'Reset decision' }).click();
    assert.equal(await page.locator('.decision-result').count(), 0);

    await page.goto(url + '#scene-27');
    assert.equal(await page.locator('#visual button').count(), 10);
    await page.getByRole('button', { name: 'Make the title findable' }).click();
    await page.locator('.improvement-diff-content').getByText('Access issue', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-28');
    await page.getByRole('button', { name: 'Pause for live demonstration' }).click();
    await page.getByRole('button', { name: 'Resume course' }).click();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.getByRole('button', { name: 'Edit article' }).click();
    await page.getByRole('textbox', { name: 'Updated issue text' }).fill('Alternative error: Report viewer access not assigned');
    await page.getByRole('button', { name: 'Preview revision' }).click();
    await page.getByRole('button', { name: 'Save revision' }).click();
    await page.getByText('Revision saved to B1', { exact: true }).waitFor();

    await page.goto(url + '#scene-29');
    await page.getByRole('button', { name: 'Edit article' }).click();
    await page.getByRole('textbox', { name: 'Updated issue text' }).fill('Report viewer access not assigned');
    await page.getByRole('textbox', { name: 'Reason for the action' }).fill('Verified alias for the same issue');
    await page.getByRole('button', { name: 'Preview revision' }).click();
    await page.getByRole('button', { name: 'Save revision' }).click();
    for (const label of ['Suspected incorrect instruction', 'No editing permission']) {
      await page.getByRole('button', { name: label, exact: true }).click();
      assert.equal(await page.getByRole('button', { name: 'Edit article' }).isDisabled(), true);
      await page.getByRole('button', { name: 'Flag article' }).click();
      await page.getByRole('textbox', { name: 'Actionable feedback' }).fill(label === 'No editing permission'
        ? 'Add the approved access authorization prerequisite'
        : 'Previous export option is absent. Verify current navigation');
      await page.getByRole('textbox', { name: 'Reason for the action' }).fill(label);
      await page.getByRole('button', { name: 'Submit feedback' }).click();
      await page.getByText(/Feedback saved for B[23]/).waitFor();
    }
    await page.getByRole('button', { name: 'Submit exercise' }).click();
    await page.getByRole('button', { name: 'Review decisions' }).click();
    await page.getByRole('heading', { name: 'Debrief', exact: true }).waitFor();
    await page.reload();
    await page.getByRole('heading', { name: 'Debrief', exact: true }).waitFor();
    await page.getByRole('button', { name: 'Reset workspace' }).click();
    assert.equal(await page.getByRole('heading', { name: 'Debrief', exact: true }).count(), 0);
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 24 && scene.slide <= 29)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-35')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(url + '#scene-30');
    const gate = text => page.locator('fieldset').filter({ hasText: text });
    await gate('Reusable discovery').getByRole('button', { name: 'No', exact: true }).click();
    await page.getByText(/without forcing an article/).waitFor();
    await gate('Reusable discovery').getByRole('button', { name: 'Yes', exact: true }).click();
    await gate('Already covered').getByRole('button', { name: 'No', exact: true }).click();
    await gate('Can existing knowledge be improved').getByRole('button', { name: 'Yes', exact: true }).click();
    await page.getByText(/flag the verified gap/).waitFor();
    await gate('Can existing knowledge be improved').getByRole('button', { name: 'No', exact: true }).click();
    await page.getByText(/when investigation confirms a reusable gap/).waitFor();
    await page.goto(url + '#scene-31');
    for (let i = 0; i < 8; i++) {
      await page.getByText(`Situation ${i + 1} of 8`, { exact: true }).waitFor();
      await page.getByRole('button', { name: 'Reuse', exact: true }).click();
      await page.getByRole('button', { name: 'Check decision' }).click();
      await page.locator('.feedback').waitFor();
      if (i < 7) await page.getByRole('button', { name: 'Next situation' }).click();
    }
    await page.goto(url + '#scene-32');
    await page.getByRole('heading', { name: 'Confirmed outcome' }).waitFor();
    await page.goto(url + '#scene-33');
    for (const label of ['email', 'screen', 'report', 'vpn']) {
      await page.locator('#visual').getByRole('button', { name: 'Show ' + label + ' example', exact: true }).click();
      await page.getByRole('button', { name: 'Show issue field' }).click();
      await page.locator('#visual').getByText(/Keep the requestor’s words/).waitFor();
    }
    await page.goto(url + '#scene-34');
    await page.getByRole('article', { name: 'Knowledge article' }).waitFor();
    await page.getByText(/exact approved credential-removal procedure/).waitFor();
    await page.goto(url + '#scene-35');
    for (const label of ['Title', 'Issue', 'Environment', 'Resolution', 'Cause', 'Attributes']) {
      await page.getByRole('navigation', { name: 'Article fields' }).getByRole('button', { name: label, exact: true }).click();
      assert.equal(await page.locator(`.learning-article section[data-field="${label}"]`).count(), 1);
    }
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 29 && scene.slide <= 35)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-45')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(url + '#scene-36');
    await page.getByRole('button', { name: 'Access fix', exact: true }).click();
    await page.getByRole('button', { name: 'Compare the source title' }).click();
    await page.getByText('How to request access to the reporting portal', { exact: true }).waitFor();
    await page.goto(url + '#scene-37');
    await page.getByRole('button', { name: 'The VPN server is probably failing' }).click();
    assert.equal(await page.locator('.learning-article').getByText('The VPN server is probably failing').count(), 0);
    await page.goto(url + '#scene-38');
    await page.getByRole('button', { name: 'Windows 11', exact: true }).click();
    await page.locator('.learning-article').getByText('Windows 11', { exact: true }).waitFor();
    await page.goto(url + '#scene-39');
    await page.getByRole('button', { name: 'Check the missing step' }).click();
    await page.getByText(/Insufficient to solve/).waitFor();
    await page.goto(url + '#scene-40');
    await page.getByRole('button', { name: 'Not verified', exact: true }).click();
    await page.getByText('Unknown. Retain any verified resolution').waitFor();
    await page.goto(url + '#scene-41');
    await page.getByRole('button', { name: 'Open content checklist' }).click();
    assert.equal(await page.locator('#panel-content li').count(), 12);
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-42');
    await page.getByRole('button', { name: 'Read the structured article' }).click();
    assert.equal(await page.locator('#panel-content ol li').count(), 4);
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-43');
    await page.getByRole('button', { name: 'Sufficient when verified', exact: true }).click();
    await page.getByText(/The approved procedure is necessary/).waitFor();
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-44');
    await page.getByRole('button', { name: 'Pause for live demonstration' }).click();
    await page.getByRole('button', { name: 'Resume course' }).click();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.goto(url + '#scene-45');
    assert.equal(await page.getByRole('button', { name: 'Open article editor' }).count(), 0);
    await page.getByRole('button', { name: 'Example Forms submit unavailable' }).click();
    await page.getByRole('button', { name: 'Record a knowledge gap' }).click();
    await page.getByRole('button', { name: 'Open article editor' }).click();
    await page.getByRole('button', { name: 'Preview article' }).click();
    await page.getByText(/Complete all fields except Cause/).waitFor();
    const inputs = {
      'Title': 'Example Forms Submit unavailable in Preview', 'Issue': 'Submit is unavailable on the shared draft in Preview',
      'Environment': 'Example Forms with shared draft and approved edit entitlement',
      'Resolution': 'Verify edit entitlement, switch the sample to Edit, then verify simulated confirmation',
      'Cause if known': 'Preview is read-only', 'Search terms': 'Preview submit unavailable',
    };
    for (const [label, value] of Object.entries(inputs)) await page.getByRole('textbox', { name: label, exact: true }).fill(value);
    for (const [label, value] of [['Confidence', 'Not validated'], ['Audience', 'Internal'], ['Classification', 'Application support']]) {
      await page.getByRole('combobox', { name: label, exact: true }).selectOption(value);
    }
    await page.getByRole('textbox', { name: 'Issue', exact: true }).fill('Taylor Example cannot submit');
    await page.getByRole('button', { name: 'Preview article' }).click();
    await page.getByText(/Remove ticket-specific/).waitFor();
    await page.getByRole('textbox', { name: 'Issue', exact: true }).fill(inputs.Issue);
    await page.getByRole('button', { name: 'Preview article' }).click();
    await page.getByRole('button', { name: 'Save article' }).click();
    await page.getByRole('button', { name: 'Find saved article' }).click();
    await page.locator('.article-reader').getByRole('heading', { name: inputs.Title }).waitFor();
    await page.getByRole('button', { name: 'Link saved article' }).click();
    await page.getByRole('button', { name: 'Submit article' }).click();
    await page.getByRole('button', { name: 'Review model article' }).click();
    await page.getByRole('heading', { name: 'Model article' }).waitFor();
    await page.reload();
    await page.getByText('Linked to C-T01', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Reset workspace' }).click();
    assert.equal(await page.getByText('Linked to C-T01', { exact: true }).count(), 0);
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 35 && scene.slide <= 45)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-50')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-45');
    await page.getByRole('button', { name: 'Pause for a 10-minute break' }).click();
    await page.reload();
    await page.getByText('10-minute break', { exact: true }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Next scene' }).count(), 0);
    await page.getByRole('button', { name: 'Resume course' }).click();
    await page.getByRole('button', { name: 'Next scene' }).click();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.getByRole('button', { name: 'Work in progress', exact: true }).click();
    await page.getByRole('button', { name: 'External', exact: true }).click();
    assert.equal(await page.getByRole('button', { name: 'Work in progress', exact: true }).getAttribute('aria-pressed'), 'true');
    await page.getByText(/does not publish/).waitFor();
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    await page.goto(url + '#scene-47');
    await page.getByRole('button', { name: 'Capture what is known' }).click();
    await page.getByText('Not yet known', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Check capture permission' }).click();
    await page.getByRole('button', { name: 'Role cannot capture work in progress' }).click();
    await page.getByText(/Keep the findings on the ticket/).waitFor();
    await page.getByRole('button', { name: 'Continue or hand off' }).click();
    await page.getByRole('button', { name: 'Show confirmed resolution' }).click();
    await page.getByRole('heading', { name: 'Outcome confirmed' }).waitFor();
    await page.getByRole('button', { name: 'Explore', exact: true }).click();
    await page.goto(url + '#scene-48');
    await page.getByRole('button', { name: 'Knowledge Domain Expert' }).click();
    await page.getByText('Improving knowledge health within a domain').waitFor();
    await page.goto(url + '#scene-49');
    await page.getByRole('button', { name: 'External', exact: true }).click();
    await page.getByRole('button', { name: 'Save reviewed article' }).click();
    await page.getByText(/Review remaining restricted content/).waitFor();
    for (const label of ['Simulated credential token', 'Customer name', 'Confidential agreement details', 'Screenshot with personal information']) {
      await page.getByRole('button', { name: 'Remove ' + label }).click();
    }
    await page.getByRole('button', { name: 'Save reviewed article' }).click();
    await page.getByText(/Review remaining restricted content/).waitFor();
    await page.getByRole('button', { name: 'Internal', exact: true }).click();
    await page.getByRole('button', { name: 'Save reviewed article' }).click();
    await page.getByText(/Sanitized article saved/).waitFor();
    await page.goto(url + '#scene-50');
    const checks = page.locator('#visual input[type=checkbox]');
    assert.equal(await checks.count(), 12);
    for (const check of await checks.all()) await check.check();
    await page.getByText(/Review complete/).waitFor();
    await page.getByRole('button', { name: 'Review model corrections' }).click();
    await page.getByText(/descriptive title/).waitFor();
    await page.getByRole('button', { name: 'Reset review' }).click();
    assert.equal(await page.locator('#visual input:checked').count(), 0);
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 45 && scene.slide <= 50)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-57')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    const knowledgeSearch = async query => {
      await page.getByRole('searchbox', { name: 'Search knowledge' }).fill(query);
      await page.getByRole('button', { name: 'Search', exact: true }).click();
    };
    for (const slide of [51, 52, 53, 54]) {
      await page.getByRole('button', { name: 'Presentation', exact: true }).click();
      await page.goto(url + '#scene-' + slide);
      await page.getByRole('button', { name: 'Pause for live demonstration' }).click();
      await page.getByRole('button', { name: 'Resume course' }).click();
      await page.getByRole('button', { name: 'Explore', exact: true }).click();
    }
    await page.goto(url + '#scene-51');
    await knowledgeSearch('report viewer access not assigned');
    await page.getByRole('button', { name: /Reporting Portal shows/ }).click();
    await page.getByRole('textbox', { name: 'Applicability and decision rationale' }).fill('The requestor can sign in but lacks viewer access');
    await page.getByRole('button', { name: 'Confirm simulated outcome' }).click();
    await page.getByRole('button', { name: 'Link resolution article' }).click();
    await page.getByRole('button', { name: 'Close ticket', exact: true }).click();
    await page.getByText('Ticket completed in the training workspace', { exact: true }).waitFor();

    await page.goto(url + '#scene-52');
    await knowledgeSearch('viewer access');
    await page.getByRole('button', { name: /viewer access missing/ }).click();
    await page.getByRole('textbox', { name: 'Verified revision' }).fill('Add “Report viewer access not assigned” as alternate symptom');
    await page.getByRole('button', { name: 'Save revision' }).click();
    await page.getByText('Revision saved to B1').waitFor();
    await page.getByRole('button', { name: 'Use view and feedback role' }).click();
    await page.getByRole('textbox', { name: 'Actionable feedback' }).fill('Record the quoted error as another description of the existing case');
    await page.getByRole('button', { name: 'Save feedback' }).click();
    await page.getByText('Feedback saved for B1').waitFor();

    await page.goto(url + '#scene-53');
    await knowledgeSearch('Example Forms submit unavailable');
    assert.equal(await page.getByRole('button', { name: 'Record a knowledge gap' }).count(), 0);
    await knowledgeSearch('shared draft preview');
    await page.getByRole('button', { name: 'Record a knowledge gap' }).click();
    await page.getByRole('button', { name: 'Save work-in-progress findings' }).click();
    await page.getByRole('button', { name: 'Review investigation findings' }).click();
    assert.equal(await page.getByRole('button', { name: 'Open article editor' }).count(), 0);
    await knowledgeSearch('Example Forms verified edit entitlement Preview unavailable');
    await page.getByRole('button', { name: 'Open article editor' }).click();
    const draftArticle = async (title, issue, environment, resolution) => {
      const fields = { Title: title, Issue: issue, Environment: environment, Resolution: resolution, 'Search terms': issue };
      for (const [label, text] of Object.entries(fields)) {
        await page.getByRole('textbox', { name: label, exact: true }).fill(text);
      }
      for (const [label, value] of [['Confidence', 'Not validated'], ['Audience', 'Internal'], ['Classification', 'Application support']]) {
        await page.getByRole('combobox', { name: label, exact: true }).selectOption(value);
      }
      await page.getByRole('button', { name: 'Preview article' }).click();
      await page.getByRole('button', { name: 'Save article' }).click();
      await page.getByRole('button', { name: 'Link saved article' }).click();
    };
    await draftArticle('Example Forms Submit unavailable in Preview', 'Submit is unavailable in Preview mode',
      'Example Forms shared draft with authorized edit access',
      'On the training draft, switch to Edit, verify Submit and confirm the sample submission');
    await page.getByRole('button', { name: 'Close ticket', exact: true }).click();
    await page.getByText('Ticket completed in the training workspace', { exact: true }).waitFor();

    await page.goto(url + '#scene-54');
    assert.equal(await page.getByRole('button', { name: 'Close as assigned owner' }).count(), 0);
    await knowledgeSearch('shared report blank');
    await page.getByRole('textbox', { name: 'Handoff evidence' }).fill('Only shared templates load blank. Personal templates work. Search results did not apply');
    await page.getByRole('button', { name: 'Hand off to the resolving team' }).click();
    await page.getByRole('button', { name: 'Review resolving team response' }).click();
    await page.getByRole('textbox', { name: 'Reusable handoff findings' }).fill('Capture the verified outcome. Ask for approved rendering procedure');
    await page.getByRole('button', { name: 'Save internal knowledge draft' }).click();
    await page.getByRole('button', { name: 'Associate verified resolution record' }).click();
    await page.getByRole('button', { name: 'Close as assigned owner' }).click();
    await page.getByRole('heading', { name: 'Ticket closed' }).waitFor();

    await page.goto(url + '#scene-55');
    for (let i = 0; i < 10; i++) {
      await page.getByText(`Situation ${i + 1} of 10`, { exact: true }).waitFor();
      if (i < 9) await page.getByRole('button', { name: 'Next situation' }).click();
    }
    await page.getByRole('button', { name: 'Complete the ticket', exact: true }).click();
    await page.getByRole('button', { name: 'Check decision' }).click();
    await page.locator('.feedback').waitFor();
    await page.goto(url + '#scene-56');
    let mistakes = 0;
    for (const label of ['Search', 'Article', 'Closure']) {
      await page.locator('#visual').getByRole('button', { name: label, exact: true }).click();
      mistakes += await page.locator('#visual li button').count();
    }
    assert.equal(mistakes, 13);
    await page.getByRole('button', { name: 'Show corrected workflow' }).click();
    await page.getByRole('button', { name: 'Link only knowledge that contributes to resolution' }).waitFor();

    await page.goto(url + '#scene-57');
    assert.equal(await page.getByRole('button', { name: 'Reveal debrief' }).count(), 0);
    await knowledgeSearch('Guest mode saved searches');
    await page.getByRole('button', { name: /saved searches unavailable in Guest mode/ }).click();
    await page.getByRole('textbox', { name: 'Applicability and decision rationale' }).fill('Eligible anonymous account in Guest mode; use approved sign-in and verify saved searches');
    await page.getByRole('button', { name: 'Confirm simulated outcome' }).click();
    await page.getByRole('button', { name: 'Link resolution article' }).click();
    await page.getByRole('button', { name: 'Submit assessment case' }).click();
    await page.getByText('1 of 3 cases submitted').waitFor();
    await page.getByRole('button', { name: 'B / Improve or flag' }).click();
    await page.getByRole('button', { name: 'Save feedback' }).waitFor();
    assert.equal(await page.getByRole('button', { name: 'Save revision' }).count(), 0);
    await knowledgeSearch('View-only calendar');
    await page.getByRole('button', { name: /shared calendar cannot be edited/ }).click();
    await page.getByRole('textbox', { name: 'Actionable feedback' }).fill('Add the verified “View-only calendar” message as an exact alias');
    await page.getByRole('textbox', { name: 'Applicability and decision rationale' }).fill('Same read-only sharing condition. Submit feedback because my training role cannot edit');
    await page.getByRole('button', { name: 'Save feedback' }).click();
    await page.getByRole('button', { name: 'Confirm simulated outcome' }).click();
    await page.getByRole('button', { name: 'Link resolution article' }).click();
    await page.getByRole('button', { name: 'Submit assessment case' }).click();
    await page.getByText('2 of 3 cases submitted').waitFor();
    await page.getByRole('button', { name: 'C / Identify a gap and create' }).click();
    await knowledgeSearch('export archive');
    assert.equal(await page.getByRole('button', { name: 'Record a knowledge gap' }).count(), 0);
    await knowledgeSearch('read-only active copy');
    await page.getByRole('button', { name: 'Record a knowledge gap' }).click();
    await page.getByRole('button', { name: 'Open article editor' }).click();
    await page.getByRole('textbox', { name: 'Why existing knowledge does not apply' }).fill('The existing articles explain export format and opening archives. Neither covers export when the current workspace is archived');
    await draftArticle('Example Archive export from an archived workspace', 'Export is unavailable in an archived workspace',
      'Read-only archived workspace. User can export from an authorized active copy',
      'Use an authorized active copy, verify the export and leave the archived record unchanged');
    await page.getByRole('button', { name: 'Submit article' }).click();
    await page.reload();
    await page.getByText('3 of 3 cases submitted').waitFor();
    assert.equal(await page.getByRole('heading', { name: 'Case review' }).count(), 0);
    const assessmentPresenter = await context.newPage();
    await assessmentPresenter.goto(url + '?presenter=1#scene-57');
    await assessmentPresenter.getByRole('button', { name: 'A / Find evaluate reuse and link' }).click();
    await assessmentPresenter.getByRole('combobox', { name: 'Search and refinement' }).selectOption('Demonstrated');
    await assessmentPresenter.getByRole('button', { name: 'Reveal debrief' }).click();
    await page.getByRole('heading', { name: 'Case review' }).waitFor();
    await assessmentPresenter.close();
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 50 && scene.slide <= 57)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.some(scene => scene.id === 'scene-64')) {
    await page.setViewportSize({ width: 1366, height: 768 });
    await page.goto(url + '#scene-58');
    await page.getByRole('button', { name: 'Check permissions' }).click();
    assert.equal(await page.locator('#panel-content li').count(), 4);
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-59');
    await page.getByRole('button', { name: 'No results', exact: true }).click();
    await page.locator('#panel-content').getByText(/Refine your search/).waitFor();
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-60');
    assert.equal(await page.locator('#visual li').count(), 11);
    await page.getByRole('button', { name: 'More articles' }).click();
    await page.locator('#panel-content').getByText(/irrelevant link inflates volume/).waitFor();
    await page.keyboard.press('Escape');
    await page.goto(url + '#scene-61');
    await page.getByRole('button', { name: 'Tool problem' }).click();
    await page.getByRole('heading', { name: 'Tool support' }).waitFor();
    await page.goto(url + '#scene-62');
    assert.equal(await page.locator('#visual summary').count(), 13);
    await page.getByRole('searchbox', { name: 'Search FAQ' }).fill('duplicate');
    await page.getByText('What if I accidentally create a duplicate?', { exact: true }).click();
    await page.getByText(/approved duplicate reporting/).waitFor();
    await page.getByRole('button', { name: 'Clear FAQ search' }).click();
    assert.equal(await page.locator('#visual summary').count(), 13);
    await page.goto(url + '#scene-63');
    const checklist = page.locator('#visual input[type=checkbox]');
    assert.equal(await checklist.count(), 10);
    await checklist.first().check();
    await page.reload();
    assert.equal(await checklist.first().isChecked(), true);
    await page.getByRole('button', { name: 'Reset checklist' }).click();
    assert.equal(await checklist.first().isChecked(), false);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.getByRole('button', { name: 'Course overview' }).isVisible(), false);
    await page.getByRole('heading', { name: 'Understand and search' }).waitFor();
    if (process.env.KCS_SCREENSHOTS) await page.pdf({ path: join(process.env.KCS_SCREENSHOTS, 'desk-aid.pdf'), format: 'Letter' });
    await page.emulateMedia({ media: 'screen' });
    await page.goto(url + '#scene-64');
    await page.getByText('Solve for today. Capture for tomorrow. Improve for everyone.', { exact: true }).waitFor();
    await page.getByRole('button', { name: 'Open desk aid' }).click();
    assert.equal(new URL(page.url()).hash, '#scene-63');
    await page.getByRole('button', { name: 'Resources', exact: true }).click();
    const titles = await page.locator('.library-index button').allTextContents();
    assert.equal(titles.length, 14);
    for (const title of titles) {
      await page.getByRole('button', { name: title, exact: true }).click();
      await page.getByRole('heading', { name: title, exact: true }).waitFor();
      if (title === 'Practice ticket pack') {
        assert.equal(await page.locator('#panel-content').getByText(/Library Search saved searches/).count(), 0);
      }
      if (title === 'Methodology references') assert.equal(await page.locator('#panel-content a').count(), 4);
      await page.getByRole('button', { name: 'All resources', exact: true }).click();
    }
    await page.getByRole('button', { name: 'Quality checklist', exact: true }).click();
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('#canvas').isVisible(), false);
    assert.equal(await page.locator('#panel-content li').count(), 12);
    await page.emulateMedia({ media: 'screen' });
    await page.keyboard.press('Escape');
    for (const [width, height] of [[1366, 768], [390, 844]]) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes.filter(scene => scene.slide > 57 && scene.slide <= 64)) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, scene.id + ' horizontal overflow');
        if (process.env.KCS_SCREENSHOTS) {
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-${width}.png`), fullPage: true });
        }
      }
    }
  }
  if (scenes.length === 63) {
    await page.getByRole('button', { name: 'Presentation', exact: true }).click();
    const widths = [[1920, 1080], [1440, 900], [1366, 768], [390, 844]];
    for (const [width, height] of widths) {
      await page.setViewportSize({ width, height });
      for (const scene of scenes) {
        await page.goto(url + '#' + scene.id);
        await page.getByRole('heading', { name: scene.headline, exact: true }).waitFor();
        const fits = await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
        assert.equal(fits, true, scene.id + ' overflow at width ' + width);
        if (process.env.KCS_SCREENSHOTS && width === 1366) {
          for (let i = 0; i < scene.steps.length && await page.locator('#reveal').isVisible(); i++) {
            await page.locator('#reveal').click();
          }
          await page.locator(':focus').evaluateAll(nodes => nodes.forEach(node => node.blur()));
          await page.screenshot({ path: join(process.env.KCS_SCREENSHOTS, `${scene.id}-projection.png`), fullPage: true });
        }
      }
    }
    await page.setViewportSize({ width: 1366, height: 768 });
    for (const slide of [1, 12, 10, 15, 19, 24, 26, 35, 45, 49, 57, 62, 63, 64]) {
      await page.goto(url + '#scene-' + String(slide).padStart(2, '0'));
      if (!await page.evaluate(() => Boolean(window.axe))) {
        await page.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') });
      }
      const violations = await page.evaluate(async () => {
        const report = await window.axe.run(document.querySelector('#kcs-course'), {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        });
        return report.violations.map(({ id, nodes }) => [id, nodes.map(({ target }) => target)]);
      });
      assert.deepEqual(violations, [], 'Accessibility rules on scene ' + slide);
    }
    await page.addStyleTag({ content: '#kcs-course * { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; }' });
    await page.goto(url + '#scene-01');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  }
  assert.deepEqual(errors, []);
});
