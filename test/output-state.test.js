const test = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');
const JapaneseCaesar = require('../cipher.js');

function setup() {
  function element(value = '') {
    const listeners = new Map();
    const classes = new Set();
    return {
      value, textContent: '', className: '', dataset: {},
      addEventListener(type, handler) {
        if (!listeners.has(type)) listeners.set(type, []);
        listeners.get(type).push(handler);
      },
      emit(type) { for (const handler of listeners.get(type) || []) handler({}); },
      classList: { add: value => classes.add(value), remove: value => classes.delete(value), contains: value => classes.has(value) },
      focus() { this.focused = true; },
      select() { this.selected = true; }
    };
  }
  const document = element();
  const langToggle = element();
  document.getElementById = () => langToggle;
  const timers = new Map();
  let nextTimer = 0;
  let copyResolve;
  let copyReject;
  const I18n = { t: key => key, language: 'ja', setLanguage(value) { this.language = value; document.emit('languagechange'); } };
  const scope = { document, I18n, JapaneseCaesar,
    navigator: { clipboard: { writeText: () => new Promise((resolve, reject) => { copyResolve = resolve; copyReject = reject; }) } },
    setTimeout: fn => { timers.set(++nextTimer, fn); return nextTimer; },
    clearTimeout: id => timers.delete(id)
  };
  const CipherUI = runInNewContext(readFileSync(join(__dirname, '../script.js'), 'utf8') + '\nJapaneseCaesarCipher;', scope);
  const app = Object.create(CipherUI.prototype);
  app.elements = Object.fromEntries(['mode', 'order', 'key', 'input', 'output', 'customOrder', 'processBtn', 'clearBtn',
    'copyBtn', 'statusMessage'].map(name => [name, element()]));
  app.outputRevision = 0;
  app.elements.mode.value = 'encrypt';
  app.elements.order.value = 'aiueo';
  app.elements.key.value = '3';
  app.elements.input.value = 'こんにちは';
  app.updateTableOnInput = app.toggleCustomOrderInput = app.updateCharacterCount = app.updateTable = () => {};
  app.validateInput = () => true;
  app.setupEventListeners();
  return { app, timers, document, resolveCopy: () => copyResolve(), rejectCopy: () => copyReject(new Error('denied')) };
}

for (const [field, event] of [['mode', 'change'], ['order', 'change'], ['key', 'input'], ['customOrder', 'input'], ['input', 'input']]) {
  test(`${field}変更は旧出力と完了通知を消す`, () => {
    const { app, timers } = setup();
    app.processText();
    assert.equal(app.elements.output.value, 'すうのとへ');
    assert.equal(app.elements.processBtn.dataset.state, 'done');
    app.setCopyButton('copied');
    app.elements.copyBtn.classList.add('copy-success');
    app.elements[field].emit(event);
    assert.equal(app.elements.output.value, '');
    assert.equal(app.elements.statusMessage.textContent, '');
    assert.equal(app.elements.processBtn.dataset.state, 'idle');
    assert.equal(app.elements.copyBtn.dataset.state, 'idle');
    assert.equal(app.elements.copyBtn.classList.contains('copy-success'), false);
    assert.equal(timers.size, 0);
  });
}

test('言語変更だけでは既存の出力を消さない', () => {
  const { app, document } = setup();
  app.processText();
  document.emit('languagechange');
  assert.equal(app.elements.output.value, 'すうのとへ');
  assert.equal(app.elements.processBtn.dataset.state, 'done');
});

for (const outcome of ['resolveCopy', 'rejectCopy']) {
  test(`変更前に開始したコピーの${outcome}は古い通知とフォーカスを復活させない`, async () => {
    const fixture = setup();
    const { app } = fixture;
    app.processText();
    const pending = app.copyOutput();
    app.elements.input.emit('input');
    fixture[outcome]();
    await pending;
    assert.equal(app.elements.output.value, '');
    assert.equal(app.elements.statusMessage.textContent, '');
    assert.equal(app.elements.copyBtn.dataset.state, 'idle');
    assert.equal(app.elements.output.focused, undefined);
    assert.equal(app.elements.output.selected, undefined);
  });
}

test('コピー待ちの間に再実行しても新しい実行通知を上書きしない', async () => {
  const { app, resolveCopy } = setup();
  app.processText();
  const pending = app.copyOutput();
  app.elements.mode.value = 'decrypt';
  app.elements.input.value = 'すうのとへ';
  app.processText();
  assert.equal(app.elements.output.value, 'こんにちは');
  resolveCopy();
  await pending;
  assert.equal(app.elements.statusMessage.textContent, 'msg.decrypted');
  assert.equal(app.elements.copyBtn.dataset.state, 'idle');
});
