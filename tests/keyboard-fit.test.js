const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

// Guards the narrow-phone fit of the on-screen keyboard as far as a test
// without a browser can: the CSS rules must exist and the arithmetic of the
// widest row must fit. Only a real browser run proves the pixels.
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const css = html.match(/<style>([\s\S]*?)<\/style>/)[1];

function block(query) {
  const start = css.indexOf(`@media(${query}){`);
  assert.ok(start >= 0, `missing @media(${query})`);
  let depth = 0, i = css.indexOf('{', start);
  const from = i + 1;
  for (; i < css.length; i++) {
    if (css[i] === '{') depth++;
    if (css[i] === '}' && --depth === 0) break;
  }
  return css.slice(from, i);
}
function rule(text, selector) {
  const esc = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const m = text.match(new RegExp(`(?:^|[}\\s])${esc}\\{([^}]*)\\}`));
  assert.ok(m, `missing rule ${selector}`);
  return m[1];
}
const px = (decls, prop) => {
  const m = decls.match(new RegExp(`(?:^|;)${prop}:(-?[\\d.]+)px`));
  return m ? parseFloat(m[1]) : null;
};
const widest = Math.max(...[...html.matchAll(/const KB_ROWS=\[([\s\S]*?)\];/g)][0][1]
  .split('],').map(r => (r.match(/"/g) || []).length / 2));

test('desktop keys keep their fixed sizes above 760px', () => {
  const base = css.replace(/@media[^{]*\{[\s\S]*?\}\s*\}/g, '');
  assert.strictEqual(px(rule(base, '.key'), 'width'), 42);
  assert.match(base, /\.key\.wide\{width:62px/);
  assert.match(base, /\.key\.xwide\{width:120px/);
});

test('narrow screens let keys share the row instead of a fixed width', () => {
  const m = block('max-width:760px');
  const key = rule(m, '.key');
  assert.match(key, /flex:1 1 0/);
  assert.match(key, /min-width:0/);
  assert.match(key, /width:auto/);
  assert.match(rule(m, '.kbd .row'), /width:100%/);
});

test('the widest row cannot be wider than the screen at 320px', () => {
  const m = block('max-width:760px');
  const small = block('max-width:400px');
  const kbd = rule(m, '.kbd');
  const gap = px(rule(small, '.kbd .row'), 'gap');
  const pad = parseFloat(kbd.match(/padding:[\d.]+px ([\d.]+)px/)[1]);
  const bleed = -px(kbd, 'margin-left');
  assert.strictEqual(widest, 12);
  // the keyboard panel spans the page padding (22px a side) with no side border
  assert.strictEqual(bleed, 22);
  assert.match(kbd, /border-left-width:0/);
  assert.match(kbd, /border-right-width:0/);
  const inner = 320 - 2 * pad;
  const keyWidth = (inner - (widest - 1) * gap) / widest;
  assert.ok(keyWidth >= 24, `keys would be ${keyWidth}px wide at 320px`);
  // wide keys may not push the bottom row past the screen either
  assert.match(rule(m, '.key.wide'), /max-width:44px/);
  assert.match(rule(m, '.key.xwide'), /max-width:78px/);
});

test('keys stay at least as tall as before and never grow past the old width', () => {
  const key = rule(block('max-width:760px'), '.key');
  assert.ok(px(key, 'height') >= 34);
  assert.strictEqual(px(key, 'max-width'), 30);
});

test('narrow screens: the header wraps and no longer hangs outside the screen', () => {
  const m760 = block('max-width:760px');
  const m600 = block('max-width:600px');
  assert.match(rule(m760, 'header.bar'), /padding:14px 22px/);
  assert.match(rule(m600, 'header.bar'), /flex-wrap:wrap/);
  assert.match(rule(m600, 'nav.tabs'), /flex:1 1 100%/);
  assert.match(rule(m600, '.rankchip .lbl'), /white-space:nowrap/);
  assert.match(rule(block('max-width:400px'), '.dedication'), /flex-wrap:wrap/);
});

test('the header never hangs outside the page at any width, and keeps its desktop look', () => {
  const base = css.replace(/@media[^{]*\{[\s\S]*?\}\s*\}/g, '');
  const hdr = base.match(/header\.bar\{([^}]*)\}/)[1];
  // no negative side margin (it made the page 22px wider than the screen)
  assert.doesNotMatch(hdr, /margin:[^;]*-\d/);
  assert.match(hdr, /margin:0 0 8px/);
  // zero side padding keeps the logo and rank chip exactly where they were
  assert.match(hdr, /padding:14px 0[;}]/);
});

test('codex cards may shrink to a narrow screen instead of keeping a 310px minimum', () => {
  const cards = rule(css, '.cards');
  assert.match(cards, /minmax\(min\(310px,100%\),1fr\)/);
  assert.doesNotMatch(cards, /minmax\(310px/);
});
