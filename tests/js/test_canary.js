'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadBrowserScript } = require('./support');

test('runner y aserciones funcionan', () => {
  assert.equal(1 + 1, 2);
});

test('mocking disponible (node:test mock.fn)', (t) => {
  const fake = t.mock.fn(() => 42);
  assert.equal(fake(), 42);
  assert.equal(fake.mock.callCount(), 1);
});

test('loadBrowserScript carga un script de navegador en sandbox vm', () => {
  const ctx = loadBrowserScript('stars.js');
  assert.ok(Array.isArray(ctx.window.STAR_CATALOG));
  assert.ok(ctx.window.STAR_CATALOG.length > 0);
});
