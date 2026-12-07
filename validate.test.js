const { test } = require('node:test'), assert = require('node:assert');
const { str, num, clean } = require('../src/validate');
test('str trims to max length and rejects non-strings', () => { assert.equal(str('abcdef', 3), 'abc'); assert.equal(str(42), ''); });
test('num accepts numeric values and nulls the rest', () => { assert.equal(num('2.5'), 2.5); assert.equal(num(''), null); assert.equal(num(null), null); assert.equal(num('abc'), null); });
test('record cleaner clamps negative quantity and keeps demo flag', () => {
  const r = clean.records({ category: 'Batteries', qty: -3, demo: 1 });
  assert.equal(r.qty, 0); assert.equal(r.demo, 1); assert.equal(r.weight, null);
});
test('drive cleaner drops unknown fields', () => assert.equal('evil' in clean.drives({ name: 'x', evil: 1 }), false));
