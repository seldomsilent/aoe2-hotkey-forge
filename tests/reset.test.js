const test = require('node:test');
const assert = require('node:assert');
const { loadPage } = require('./harness');

// a different card each draw, so a wrongly replaced question is visible
function varied() { let i = 0; return () => ((i++ * 0.37) % 1); }

function started() {
  const p = loadPage({ random: varied() });
  p.startDrill();
  return p;
}

test('B35: reset clears the card in play and returns to the start screen', () => {
  const p = started();
  p.S.allUnlocked = true; p.setScope('all');
  p.nextQuestion();
  p.resetAll();
  assert.strictEqual(p.running, false);
  assert.strictEqual(p.active, null);
  assert.strictEqual(p.answering, false);
  p.advance(5000);   // no queued timer may bring a card back
  assert.strictEqual(p.running, false);
  assert.strictEqual(p.active, null);
  assert.notStrictEqual(p.els.get('hero').style.display, 'none', 'start screen shows');
  assert.strictEqual(p.els.get('liveCard').style.display, 'none');
});

test('B35: nothing answered after a reset earns progress', () => {
  const p = started();
  p.resetAll();
  p.answerRight();
  assert.strictEqual(p.S.xp, 0);
  assert.strictEqual(p.S.totalAttempts, 0);
  assert.strictEqual(JSON.stringify(p.S.mastered), "{}");
});

test('B35: a timer pending at reset cannot start a card', () => {
  const p = started();
  p.answerRight();           // next card scheduled
  p.resetAll();
  p.advance(5000);
  assert.strictEqual(p.running, false);
  assert.strictEqual(p.active, null);
});
