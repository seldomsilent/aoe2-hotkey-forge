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

test('B34: two quick skips score once and schedule one next card', () => {
  const p = started();
  const before = p.S.totalAttempts;
  p.skip(); p.skip();
  assert.strictEqual(p.S.totalAttempts, before + 1, 'a skip scores once');
  assert.strictEqual(p.answering, false, 'the card cannot be answered after a skip');
  assert.strictEqual(p.pendingTimers(), 1, 'exactly one next card is scheduled');
});

test('B34: a skipped card cannot be answered afterwards', () => {
  const p = started();
  const before = p.S.totalAttempts;
  p.skip(); p.answerRight();
  assert.strictEqual(p.S.totalAttempts, before + 1);
  assert.strictEqual(p.S.totalCorrect, 0);
});

test('B34: a category change before a timer fires keeps the new question', () => {
  const p = started();
  p.answerWrong();                    // schedules the next card (1250 ms)
  p.els.get('catSel').value = 'Economy'; p.changeCat();  // the question changes now
  const mine = p.active;
  p.advance(5000);                     // the old timer must not replace it
  assert.strictEqual(p.active, mine, 'the new question stays in play');
  assert.strictEqual(p.answering, true);
});

