const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');

// Reuse the original deterministic DOM/game harness without changing its tests.
const harnessPath = path.join(__dirname, 'ascension-timing.cjs');
const harness = fs.readFileSync(harnessPath, 'utf8').split('vm.runInContext(fs.readFileSync')[0];
const makeSandbox = new Function('require', '__dirname', 'process', harness + '\nreturn sandbox;');
const game = fs.readFileSync(path.join(__dirname, '../www/game.js'), 'utf8');
function load(fixture = {}) {
  const sandbox = makeSandbox(createRequire(harnessPath), __dirname, process);
  let written;
  sandbox.window.OrbitRelease = true;
  sandbox.localStorage = { getItem: () => JSON.stringify(fixture), setItem: (key, value) => { written = JSON.parse(value); } };
  vm.runInContext(game, sandbox);
  return { sandbox, run: text => vm.runInContext(text, sandbox), save: () => written };
}
const legacy = { version: 5, stars: 123, best: 800, ownedRiders: ['manta', 'dart'], selectedRider: 'dart', tutorialSeen: true,
  stats: { sessions: 44, runs: 88, totalMs: 1234567, longestMs: 70000, dates: ['2026-01-01'], deaths: { gate: 9, hazard: 3 }, acts: [1, 2, 3], guardians: 3, goals: 9 },
  campaign: { completed: ['first-light'], ratings: { 'first-light': 3 }, fragments: { 'first-light': 6 } } };
const a = load(legacy);
assert.equal(a.save().stats, undefined, 'Release must erase legacy stored diagnostics');
assert.equal(a.save().stars, 123); assert.equal(a.save().selectedRider, 'dart'); assert.equal(a.save().best, 800);
assert.deepEqual(a.save().campaign.completed, ['first-light']);
assert.deepEqual(a.save().achievements, { survived60: true, survived100: false });
assert.equal(a.run('state.stats.sessions'), 0);
assert.equal(a.run('state.stats.dates.length'), 0);
a.run('startRun("endless"); state.elapsed = 110; state.score = 20; finishRun(); save();');
assert.equal(a.save().stats, undefined);
assert.deepEqual(a.save().achievements, { survived60: true, survived100: true });
assert.equal(a.run('state.stats.runs'), 0); assert.equal(a.run('state.stats.totalMs'), 0);
assert.equal(a.run('state.stats.deaths.gate'), 0);
const b = load(a.save());
assert.deepEqual(b.save().achievements, { survived60: true, survived100: true });
assert.equal(b.save().stars, a.save().stars);

let pause, exit = 0;
b.sandbox.window.orbitPauseDialog = (...args) => { pause = args; };
b.sandbox.window.orbitExitDialog = () => { exit += 1; };
b.run('if (!ui.lanternIntro.hidden) window.orbitHandleBack(); startRun("endless"); window.orbitHandleBack();');
assert.equal(b.run('state.paused'), true); assert.equal(pause.length, 3);
pause[0](); assert.equal(b.run('state.paused'), false, 'Resume must immediately resume');
b.run('window.orbitHandleBack();'); pause[2]();
assert.equal(b.run('ui.resumeOverlay.hidden'), false, 'Dismiss menu leaves tap-to-resume overlay');
assert.equal(b.run('state.paused'), true);
pause[1](); assert.equal(b.run('state.mode'), 'home'); assert.equal(b.run('ui.resumeOverlay.hidden'), true);
b.run('window.orbitHandleBack();'); assert.equal(exit, 1);
b.run('showScreen("bloomChapter"); window.orbitHandleBack();'); assert.equal(b.run('state.mode'), 'campaign');
b.run('window.orbitHandleBack();'); assert.equal(b.run('state.mode'), 'home');
b.run('startRun("endless"); window.orbitSetAppActive(false); window.orbitSetAppActive(true);');
assert.equal(b.run('state.paused'), true); assert.equal(b.run('ui.resumeOverlay.hidden'), false);
b.run('resumeRun();'); assert.equal(b.run('state.paused'), false);

const html = fs.readFileSync(path.join(__dirname, '../www/index.html'), 'utf8');
assert.ok(!html.includes('id="showReport"') && !html.includes('id="copyReport"'));
assert.ok(html.indexOf('release-config.js') < html.indexOf('src="game.js"'));
assert.ok(html.includes('data-legal="privacy"') && html.includes('data-legal="terms"'));
for (const name of ['privacy', 'terms', 'licenses']) assert.ok(fs.existsSync(path.join(__dirname, '../www/legal', name + '.html')));
assert.ok(fs.readFileSync(path.join(__dirname, '../www/legal/privacy.html'), 'utf8').includes('Info@blitzedo.com'));
console.log('PASS: release diagnostic purge, save migration, rewards, Back navigation, pause/resume, lifecycle and offline legal pages');
