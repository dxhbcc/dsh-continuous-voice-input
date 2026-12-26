/* React 19 + jsdom integration tests for the real generated client.js.
 * Audio, speech Remote and the correction HTTP route are mocked. */
'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');
const React = require('react');
const { createRoot } = require('react-dom/client');
// The test intentionally clicks inside act(), but React 19 still warns about a
// few async state updates driven by our fake timers. Keep real errors visible.
const reportError = console.error;
console.error = (...args) => {
  if (typeof args[0] === 'string' && args[0].includes('was not wrapped in act')) return;
  reportError(...args);
};

const dom = new JSDOM('<!doctype html><html><body><div id="editor" contenteditable="true" tabindex="0"></div><div id="composer-root"></div><div id="settings-root"></div></body></html>', { url: 'http://127.0.0.1/', pretendToBeVisual: true });
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.Event = dom.window.Event;
globalThis.MouseEvent = dom.window.MouseEvent;
globalThis.KeyboardEvent = dom.window.KeyboardEvent;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);
Object.defineProperty(globalThis, 'navigator', { configurable: true, value: dom.window.navigator });

let lastRecorder;
let pendingTranscribe;
class FakeTrack { stop() {} addEventListener() {} }
Object.defineProperty(dom.window.navigator, 'mediaDevices', {
  configurable: true,
  value: {
    enumerateDevices: async () => [],
    getUserMedia: async () => { const track = new FakeTrack(); return { getTracks: () => [track], getAudioTracks: () => [track] }; },
  },
});
class FakeRecorder {
  constructor() { this.state = 'inactive'; this.listeners = {}; lastRecorder = this; }
  addEventListener(kind, fn) { (this.listeners[kind] = this.listeners[kind] || []).push(fn); }
  start() { this.state = 'recording'; }
  stop() {
    this.state = 'inactive';
    for (const fn of this.listeners.dataavailable || []) fn({ data: new Blob([new Uint8Array([1, 2, 3])]) });
    for (const fn of this.listeners.stop || []) fn({});
  }
}
globalThis.MediaRecorder = FakeRecorder;
globalThis.AudioContext = class {
  constructor() { this.state = 'running'; }
  createAnalyser() { return { fftSize: 512, getFloatTimeDomainData(a) { a.fill(0.05); } }; }
  createMediaStreamSource() { return { connect() {} }; }
  async decodeAudioData() { return { duration: 1, length: 16000 }; }
  async close() { this.state = 'closed'; }
};
globalThis.OfflineAudioContext = class {
  constructor(channels, frames) { this.frames = frames; }
  createBufferSource() { return { buffer: null, connect() {}, start() {} }; }
  get destination() { return {}; }
  async startRendering() { return { getChannelData: () => new Float32Array(this.frames).fill(0.1) }; }
};

const source = fs.readFileSync(path.join(__dirname, '..', 'client.js'), 'utf8');
let loaded;
dom.window.__ModuleLoader__ = { load(spec) { loaded = spec; } };
new Function('window', source)(dom.window);
const plugin = loaded.factory((id) => {
  if (id === 'react' || id === 'zod') return require(id);
  throw new Error('unexpected require ' + id);
});

const fetches = [];
globalThis.__DSH_TRANSPORT__ = {
  fetch(input, init) { return new Promise((resolve, reject) => { fetches.push({ input, body: JSON.parse(init.body), resolve, reject }); }); },
};
let locale;
const registrations = [];
const ctx = {
  remote: {
    async $mount() { return async () => {}; },
    speech: {
      async catalog() {
        return { ok: true, value: {
          providers: [{ id: 'deepseek-asr', name: 'DeepSeek', location: 'cloud', languages: ['auto'], preparation: { phase: 'ready' } }],
          selection: { mode: 'auto', providerId: 'deepseek-asr', language: 'auto' },
          maxDurationSeconds: 120, maxAudioBytes: 4 * 1024 * 1024,
        } };
      },
      async configure() { return { ok: true }; },
      transcribe(request, signal) {
        return new Promise((resolve, reject) => {
          pendingTranscribe = { resolve, reject };
          signal?.addEventListener('abort', () => reject(Object.assign(new Error('aborted'), { name: 'AbortError' })), { once: true });
        });
      },
    },
  },
  effect(fn) { fn(); },
  locale: { register(ns, dicts) { locale = dicts; return () => {}; } },
  slots: { inject(key, cb) { return cb(); }, register(options, Comp) { registrations.push({ options, Comp }); return () => {}; } },
  get() { return undefined; },
  inject(deps, cb) { cb(ctx); const ui = Promise.resolve(); ui.dispose = async () => {}; return ui; },
};

function t(key, params) {
  let value = locale.zh[key];
  assert.notEqual(value, undefined, 'missing zh key ' + key);
  if (params) value = value.replace(/\{(\w+)\}/g, (m, k) => k in params ? String(params[k]) : m);
  return value;
}
async function settle(ms = 0) { await act(async () => { await new Promise((r) => setTimeout(r, ms)); }); }
const act = React.act;
const q = (s) => document.querySelector(s);
const byText = (text, root = document) => [...root.querySelectorAll('button')].find((b) => b.textContent === text);
async function click(el) {
  assert.ok(el, 'clickable element exists');
  el.dispatchEvent(new MouseEvent('mousedown', { bubbles: true, cancelable: true, detail: 1 }));
  el.dispatchEvent(new MouseEvent('mouseup', { bubbles: true, cancelable: true, detail: 1 }));
  el.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, detail: 1 }));
  await settle(0);
}
async function key(code, keyName) {
  const ev = new dom.window.KeyboardEvent('keydown', { code, key: keyName, bubbles: true, cancelable: true });
  await act(async () => { document.getElementById('editor').dispatchEvent(ev); await Promise.resolve(); });
  await settle(15);
  return ev;
}
const draft = { text: '', caret: 0, rev: 0 };
const inputActions = {
  captureInsertion() { return { start: draft.caret, end: draft.caret, draftRev: draft.rev }; },
  insertText(text, span) {
    if (span.draftRev !== draft.rev) return false;
    draft.text = draft.text.slice(0, span.start) + text + draft.text.slice(span.end);
    draft.caret = span.start + text.length; draft.rev += 1;
    return true;
  },
};
async function dictate(text) {
  await click(q('.cvi-idle button.cvi-trigger, .cvi-row button.cvi-trigger'));
  await settle(20);
  assert.equal(lastRecorder.state, 'recording');
  await click(q('button.cvi-done'));
  await settle(20);
  assert.ok(pendingTranscribe, 'transcription pending');
  const p = pendingTranscribe; pendingTranscribe = null;
  await act(async () => { p.resolve({ ok: true, value: { text, audioSeconds: 1, inferenceSeconds: 0.1 } }); });
  await settle(30);
}
async function tidy(index, corrected) {
  await settle(20);
  const request = fetches[index];
  assert.ok(request, 'tidy request issued');
  await act(async () => { request.resolve({ ok: true, status: 200, async json() { return { ok: true, corrected }; } }); });
  await settle(30);
}

test('voice UI: settings, tidy preview, Enter/Esc, combined continued dictation, auto tidy and silent empty', async () => {
  const dispose = await plugin.apply(ctx);
  dom.window.localStorage.clear();
  const activity = registrations.find((r) => r.options.name === 'conversation.input.activity');
  const settings = registrations.find((r) => r.options.name === 'plugins.bundle.config');
  assert.ok(activity && settings, 'composer and settings registrations exist');
  const composerRoot = createRoot(document.getElementById('composer-root'));
  const settingsRoot = createRoot(document.getElementById('settings-root'));
  await act(async () => {
    composerRoot.render(React.createElement(activity.Comp, { t, sessionId: 's1', inputActions, locked: false, onActiveChange() {}, useInput: (sel) => sel({ phase: 'plain', draft: draft.text }) }));
    settingsRoot.render(React.createElement(settings.Comp, { t }));
  });
  await settle(50);
  document.getElementById('editor').focus();

  // Settings owns the Auto tidy switch; composer idle has no switch.
  const autoSwitch = q('.cvi-settings-switch');
  assert.ok(autoSwitch, 'settings switch exists');
  assert.equal(autoSwitch.getAttribute('role'), 'switch');
  assert.equal(autoSwitch.getAttribute('aria-checked'), 'false');
  assert.equal(autoSwitch.textContent, t('autoPolishOff'));
  assert.equal(q('.cvi-auto'), null);
  assert.equal(dom.window.localStorage.getItem('dsh.continuousVoiceInput.autoPolish'), null);

  // First dictation: raw is inserted; idle has only [整理][麦克风]; mic tooltip shows the reliable shortcuts.
  await dictate('第一段');
  assert.equal(draft.text, '第一段');
  assert.equal(fetches.length, 0, 'auto tidy is off by default');
  let kids = [...q('.cvi-idle').children];
  assert.deepEqual(kids.map((el) => el.className), ['cvi-action cvi-polish', 'cvi-mic-anchor']);
  assert.equal(kids[0].textContent, t('polishAction'));
  assert.ok(kids[0].querySelector('svg'), 'tidy sparkle icon');
  assert.equal(kids[1].querySelector('.cvi-tip-keys').textContent, 'Ctrl+D 或长按 Alt');

  // Tidy preview: diff, hint, persistent mic; Enter replaces only the raw range.
  await click(byText(t('polishAction')));
  assert.equal(fetches.length, 1);
  assert.equal(fetches[0].input, 'api/continuous-voice/correct');
  assert.equal(fetches[0].body.raw, '第一段');
  await tidy(0, '第一段，整理。');
  assert.equal(q('.cvi-key-hint').textContent, 'Enter 确认 · Esc 取消');
  assert.ok(q('.cvi-diff-ins') || q('.cvi-diff-del'), 'diff markup rendered');
  assert.ok(q('.cvi-row button.cvi-trigger'), 'mic stays on preview');
  assert.match(q('.cvi-row .cvi-tip-keys').textContent, /Ctrl\+D/);
  assert.equal(draft.text, '第一段', 'preview does not edit');
  assert.equal((await key('Enter', 'Enter')).defaultPrevented, true);
  assert.ok(draft.text.startsWith('第一段，整理。'));
  assert.equal(q('.cvi-row'), null);

  // Continue dictating from the preview: mic remains usable, new text merges with the old raw span, tidy combines them.
  await dictate('第二段');
  const base2 = draft.text.length;
  await click(byText(t('polishAction'))); await settle(20);
  const reqIdx = fetches.length - 1;
  assert.equal(fetches[reqIdx].body.raw, '第二段');
  await tidy(reqIdx, '第二段，整理。');
  await click(q('.cvi-row button.cvi-trigger')); await settle(20);
  assert.equal(lastRecorder.state, 'recording');
  await click(q('button.cvi-done')); await settle(20);
  assert.ok(pendingTranscribe);
  const p = pendingTranscribe; pendingTranscribe = null;
  await act(async () => { p.resolve({ ok: true, value: { text: '第三段', audioSeconds: 1, inferenceSeconds: 0.1 } }); });
  await settle(30);
  assert.ok(draft.text.endsWith('第二段第三段'));
  assert.ok(byText(t('polishAction')), 'combined raw has manual Tidy');
  await click(byText(t('polishAction'))); await settle(20);
  assert.equal(fetches.length, reqIdx + 2);
  assert.equal(fetches[fetches.length - 1].body.raw, '第二段第三段', 'combined earlier + continued raw');
  await tidy(fetches.length - 1, '第二、三段整理。');
  assert.equal((await key('Escape', 'Escape')).defaultPrevented, true);
  assert.equal(q('.cvi-row'), null);
  assert.ok(draft.text.endsWith('第二段第三段'), 'Esc kept raw transcript');

  // Auto tidy in settings is live: it triggers on the next dictation, previews only, and still combines continued speech.
  await act(async () => { q('.cvi-settings-switch').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); });
  await settle(30);
  assert.equal(q('.cvi-settings-switch').getAttribute('aria-checked'), 'true');
  assert.equal(dom.window.localStorage.getItem('dsh.continuousVoiceInput.autoPolish'), '1');
  assert.equal(fetches.length, reqIdx + 2, 'enabling settings does not tidy an old take');
  await dictate('第四段');
  await settle(30);
  const autoIdx = reqIdx + 2;
  assert.equal(fetches.length, autoIdx + 1, 'auto tidy starts after dictation');
  assert.equal(fetches[autoIdx].body.raw, '第四段');
  await tidy(autoIdx, '第四段，整理。');
  assert.ok(q('.cvi-row button.cvi-trigger'));
  await click(q('.cvi-row button.cvi-trigger')); await settle(20);
  await click(q('button.cvi-done')); await settle(20);
  assert.ok(pendingTranscribe);
  const p2 = pendingTranscribe; pendingTranscribe = null;
  await act(async () => { p2.resolve({ ok: true, value: { text: '第五段', audioSeconds: 1, inferenceSeconds: 0.1 } }); });
  await settle(40);
  assert.equal(fetches.length, autoIdx + 2, 'continued speech auto-tidies again');
  assert.equal(fetches[autoIdx + 1].body.raw, '第四段第五段');
  assert.ok(draft.text.endsWith('第四段第五段'));
  await tidy(autoIdx + 1, '第四、五段整理。');
  assert.equal((await key('Enter', 'Enter')).defaultPrevented, true);
  assert.ok(draft.text.endsWith('第四、五段整理。'));

  // No-change result: silently back to idle, no suggestion/buttons/hint, even with auto tidy on.
  await dictate('已经干净的话');
  await settle(30);
  const sameIdx = fetches.length - 1;
  assert.equal(fetches[sameIdx].body.raw, '已经干净的话');
  await tidy(sameIdx, '已经干净的话');
  assert.equal(q('.cvi-row'), null, 'no suggestion for an unchanged result');
  assert.ok(q('.cvi-idle'));
  assert.ok(draft.text.endsWith('已经干净的话'));
  assert.equal(q('.cvi-key-hint'), null, 'no two-option hint');
  assert.ok(q('.cvi-settings-switch'));
  await act(async () => { q('.cvi-settings-switch').dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true })); });
  await settle(30);
  assert.equal(q('.cvi-settings-switch').getAttribute('aria-checked'), 'false');
  assert.equal(dom.window.localStorage.getItem('dsh.continuousVoiceInput.autoPolish'), '0');

  // Empty transcription is silent; real error feedback keeps Enter retry / Esc close.
  const beforeEmpty = draft.text;
  await click(q('.cvi-idle button.cvi-trigger')); await settle(20);
  await click(q('button.cvi-done')); await settle(20);
  assert.ok(pendingTranscribe);
  const pEmpty = pendingTranscribe; pendingTranscribe = null;
  await act(async () => { pEmpty.resolve({ ok: true, value: { text: '   ', audioSeconds: 1, inferenceSeconds: 0.1 } }); });
  await settle(30);
  assert.equal(q('.cvi-row'), null); assert.ok(q('.cvi-idle')); assert.equal(draft.text, beforeEmpty);
  const fetchesBeforeError = fetches.length;
  await click(q('.cvi-idle button.cvi-trigger')); await settle(20);
  await click(q('button.cvi-done')); await settle(20);
  await act(async () => { pendingTranscribe.resolve({ ok: false, error: { code: 'speech/transcription-failed', details: { code: 'service-unavailable' }, message: 'down' } }); pendingTranscribe = null; });
  await settle(30);
  assert.equal(q('.cvi-key-hint').textContent, 'Enter 重新听写 · Esc 关闭');
  assert.equal(fetches.length, fetchesBeforeError);
  assert.equal((await key('Escape', 'Escape')).defaultPrevented, true);
  assert.equal(q('.cvi-row'), null); assert.ok(q('.cvi-idle'));

  await act(async () => { composerRoot.unmount(); settingsRoot.unmount(); });
  await dispose();
});
