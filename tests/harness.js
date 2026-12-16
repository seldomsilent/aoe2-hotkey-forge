// Loads the page's own script from index.html into a small simulated page
// (storage, timers and the few elements the logic touches). No dependencies.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function fakeElement(id) {
  const classes = new Set();
  return {
    id, style: {}, dataset: {}, textContent: '', innerHTML: '', value: '', className: '',
    classList: {
      add: (...c) => c.forEach(x => classes.add(x)),
      remove: (...c) => c.forEach(x => classes.delete(x)),
      toggle: (c, f) => { const on = f === undefined ? !classes.has(c) : !!f; on ? classes.add(c) : classes.delete(c); return on; },
      contains: c => classes.has(c),
    },
    animate: () => ({ onfinish: null }),
    querySelector: () => fakeElement('child'),
    appendChild() {}, remove() {}, offsetWidth: 0, getContext: () => new Proxy({}, { get: () => () => ({ addColorStop() {} }) }),
  };
}

function loadPage({ storage = {}, random = () => 0 } = {}) {
  const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
  const m = html.match(/<script>([\s\S]*)<\/script>/);
  const store = new Map(Object.entries(storage));
  let now = 0, nextId = 1;
  const timers = new Map();
  const els = new Map();
  const listeners = {};
  const document = {
    getElementById: id => { if (!els.has(id)) els.set(id, fakeElement(id)); return els.get(id); },
    querySelector: () => null, querySelectorAll: () => [],
    createElement: () => fakeElement('new'), body: fakeElement('body'),
    activeElement: null, addEventListener() {},
  };
  const ctx = {
    document, console, Math: Object.assign(Object.create(Math), { random: typeof random === 'function' ? random : () => 0 }),
    localStorage: {
      getItem: k => (store.has(k) ? store.get(k) : null),
      setItem: (k, v) => store.set(k, String(v)),
      removeItem: k => store.delete(k),
    },
    performance: { now: () => now },
    setTimeout: (fn, ms) => { const id = nextId++; timers.set(id, { fn, at: now + (ms || 0) }); return id; },
    clearTimeout: id => { timers.delete(id); },
    requestAnimationFrame: () => 0, matchMedia: () => ({ matches: true }),
    confirm: () => true, innerWidth: 1000, innerHeight: 800,
    addEventListener: (t, fn) => { (listeners[t] = listeners[t] || []).push(fn); },
    scrollTo() {},
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  const exporter = `
;globalThis.__t = {
  get S(){return S}, get running(){return running}, get active(){return active},
  get answering(){return answering}, get locked(){return locked}, get sess(){return sess},
  HOTKEYS, mainKeyOf, startDrill, nextQuestion, skip, handleAnswer, resetAll, changeCat,
  setCat(c){ drillCat=c; }, setScope(s){ scope=s; },
  setActive(h){ active=h; }, parseExpected, load, LS_KEY: typeof LS_KEY!=='undefined'?LS_KEY:null,
};`;
  vm.runInContext(m[1] + exporter, ctx, { filename: 'index.html' });
  const t = ctx.__t;
  const page = {
    store, els, listeners,
    pendingTimers: () => timers.size,
    advance(ms) {
      now += ms;
      for (const [id, tm] of [...timers].sort((a, b) => a[1].at - b[1].at)) {
        if (tm.at <= now && timers.has(id)) { timers.delete(id); tm.fn(); }
      }
    },
    // answer the card in play correctly
    answerRight() {
      if (!t.active) { t.handleAnswer({ Ctrl: false, Shift: false, Alt: false, main: 'Q' }); return; } // nothing in play
      const e = t.parseExpected(t.active.k);
      t.handleAnswer({ Ctrl: e.Ctrl, Shift: e.Shift, Alt: e.Alt, main: e.main });
    },
    // a deliberately wrong answer
    answerWrong() { t.handleAnswer({ Ctrl: false, Shift: false, Alt: false, main: 'Backspace' }); },
  };
  // copy descriptors so the live getters (running, active, S ...) stay live
  Object.defineProperties(page, Object.getOwnPropertyDescriptors(t));
  return page;
}

module.exports = { loadPage };
