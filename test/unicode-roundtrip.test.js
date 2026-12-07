const test = require('node:test');
const assert = require('node:assert/strict');
const { AIUEO, parseOrder, shiftText, countStats } = require('../cipher.js');

const cases = [
  ['カスタム順序内の結合濁点', '\u3099あか', 'あか', 'か\u3099'],
  ['カスタム順序外の結合濁点', 'あか', 'あ\u3099', 'か\u3099'],
  ['カスタム順序内の結合アクセント', '\u0301ae', 'ae', 'e\u0301'],
  ['カスタム順序外の結合アクセント', 'ba', 'b\u0301', 'a\u0301'],
  ['ハングルの結合', 'a\u1161\u1100', '\u1161a', '\u1100\u1161']
];

for (const [name, order, plain, cipher] of cases) {
  test(`暗号文を再正規化せず往復: ${name}`, () => {
    const parsed = parseOrder(order);
    assert.equal(parsed.ok, true);
    assert.equal(shiftText(plain, parsed.chars, 1), cipher);
    assert.notEqual(cipher, cipher.normalize('NFC'), '再正規化で変わる暗号文を検証する');
    assert.equal(shiftText(cipher, parsed.chars, 1, { decrypt: true }), plain.normalize('NFC'));
  });
}

test('復号時の統計は暗号文のコードポイントをそのまま数える', () => {
  const chars = parseOrder('\u3099あか').chars;
  assert.deepEqual(countStats('か\u3099', chars, { decrypt: true }), { total: 2, target: 2, other: 0 });
  assert.deepEqual(countStats('か\u3099', chars), { total: 1, target: 0, other: 1 });
  assert.deepEqual(countStats('か\u3099', parseOrder('あか').chars, { decrypt: true }),
    { total: 2, target: 1, other: 1 });
});

test('暗号化前NFC・入力保持・空の文字集合での復号', () => {
  const input = 'か\u3099 e\u0301\n😀';
  assert.equal(shiftText(input, AIUEO, 0), input.normalize('NFC'));
  assert.equal(shiftText(input, [], 0, { decrypt: true }), input);
  assert.equal(input, 'か\u3099 e\u0301\n😀');
});

test('結合と並べ替えを含む文字列の往復はNFC化した平文に一致する', () => {
  const orders = ['\u3099あか', 'あか', '\u0301ae', 'ba', 'a\u1161\u1100', '\u0315\u0300ab'];
  const inputs = ['あか', 'あ\u3099', 'ae', 'b\u0301', '\u1161a', 'a\u0315\u0300', 'か\u3099 e\u0301😀\n'];
  for (const order of orders) {
    const { ok, chars } = parseOrder(order);
    assert.equal(ok, true);
    for (const input of inputs) {
      for (let key = -2 * chars.length; key <= 2 * chars.length; key++) {
        const cipher = shiftText(input, chars, key);
        assert.equal(shiftText(cipher, chars, key, { decrypt: true }), input.normalize('NFC'),
          JSON.stringify({ order, input, key }));
      }
    }
  }
});
