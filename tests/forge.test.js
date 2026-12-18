const test = require('node:test');
const assert = require('node:assert');
const { loadPage } = require('./harness');

const drillable = p => p.HOTKEYS.filter(h => h.drill);

test('B33: the 93 drillable actions can each count as mastered', () => {
  const p = loadPage();
  assert.strictEqual(drillable(p).length, 93);
  p.S.allUnlocked = true; p.setScope('all');
  p.startDrill();
  // answer every drillable action correctly once, in turn
  for (const h of drillable(p)) {
    p.setActive(h);
    p.answerRight();
    p.advance(2000);
  }
  assert.strictEqual(Object.keys(p.S.mastered).length, 93, 'all 93 should count');
});

test('B33: every action has its own id and the four shared pairs no longer collide', () => {
  const p = loadPage();
  const ids = drillable(p).map(h => h.id);
  assert.ok(ids.every(Boolean), 'every drillable action has an id');
  assert.strictEqual(new Set(ids).size, 93);
});

// ---- saved progress ----
const legacyKey = (p, h) => p.mainKeyOf(h) + '|' + h.cat + '|' + h.ctx;
function collisions(p) {
  const by = {};
  drillable(p).forEach(h => (by[legacyKey(p, h)] = by[legacyKey(p, h)] || []).push(h));
  return Object.values(by).filter(g => g.length > 1);
}
function oldSave(p, masteredKeys) {
  return JSON.stringify({
    xp: 50, bestStreak: 4, totalAttempts: 30, totalCorrect: 24, totalReactMs: 9000, reactCount: 24,
    perCat: { Navigation: { att: 5, cor: 4 } }, mastered: Object.fromEntries(masteredKeys.map(k => [k, true])),
    sound: false, basicHist: [1, 1, 0], allUnlocked: true,
  });
}

test('B33: there are four shared pairs under the old key, and they are the ones the report named', () => {
  const p = loadPage();
  const groups = collisions(p);
  assert.strictEqual(groups.length, 4);
  assert.ok(groups.every(g => g.length === 2));
  const names = groups.flat().map(h => h.a);
  assert.ok(names.includes('Select Barracks') || names.some(n => /Barracks/.test(n)));
  assert.ok(names.includes('Research Bloodlines') && names.includes('Upgrade to Cavalier'));
});

test('B33: old saved progress carries over to every action that shared the old key', () => {
  const probe = loadPage();
  const [a, b] = collisions(probe)[0];
  const lone = drillable(probe).find(h => !collisions(probe).flat().includes(h));
  const old = oldSave(probe, [legacyKey(probe, a), legacyKey(probe, lone)]);
  const p = loadPage({ storage: { 'hotkeyForge.v2': old } });
  assert.ok(p.S.mastered[a.id] && p.S.mastered[b.id], 'both halves of the pair are mastered');
  assert.ok(p.S.mastered[lone.id]);
  assert.strictEqual(Object.keys(p.S.mastered).length, 3, 'two old records became three actions');
  // the rest of the record comes across too
  assert.strictEqual(p.S.xp, 50);
  assert.strictEqual(p.S.allUnlocked, true);
  assert.strictEqual(p.S.sound, false);
  assert.strictEqual(JSON.stringify(p.S.basicHist), "[1,1,0]");
});

test('B33: the old data is left in place under its old name, and new data goes under a new one', () => {
  const probe = loadPage();
  const old = oldSave(probe, [legacyKey(probe, drillable(probe)[0])]);
  const p = loadPage({ storage: { 'hotkeyForge.v2': old } });
  assert.strictEqual(p.store.get('hotkeyForge.v2'), old, 'v2 is byte-for-byte untouched');
  assert.ok(p.store.has('hotkeyForge.v3'), 'migrated copy written under the new name');
  p.S.allUnlocked = true; p.setScope('all'); p.startDrill(); p.answerRight();
  assert.strictEqual(p.store.get('hotkeyForge.v2'), old, 'later saves never write to v2');
});

test('B33: migration runs once; later visits use the new data', () => {
  const probe = loadPage();
  const old = oldSave(probe, [legacyKey(probe, drillable(probe)[0])]);
  const first = loadPage({ storage: { 'hotkeyForge.v2': old } });
  first.S.xp = 999; first.startDrill(); first.answerRight();
  const again = loadPage({ storage: { 'hotkeyForge.v2': old, 'hotkeyForge.v3': first.store.get('hotkeyForge.v3') } });
  assert.ok(again.S.xp > 50, 'the newer progress is kept, not overwritten from v2');
});

test('B33: reset clears the new data only and does not bring the old data back', () => {
  const probe = loadPage();
  const old = oldSave(probe, [legacyKey(probe, drillable(probe)[0])]);
  const p = loadPage({ storage: { 'hotkeyForge.v2': old } });
  p.resetAll();
  assert.strictEqual(p.store.get('hotkeyForge.v2'), old);
  const reloaded = loadPage({ storage: { 'hotkeyForge.v2': old, 'hotkeyForge.v3': p.store.get('hotkeyForge.v3') } });
  assert.strictEqual(reloaded.S.xp, 0);
  assert.strictEqual(JSON.stringify(reloaded.S.mastered), "{}");
});

test('B33: a fresh visitor starts empty', () => {
  const p = loadPage();
  assert.strictEqual(p.S.xp, 0);
  assert.strictEqual(JSON.stringify(p.S.mastered), "{}");
});
