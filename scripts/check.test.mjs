import test from 'node:test';
import assert from 'node:assert/strict';
import { check } from './check.mjs';
import { readFileSync } from 'node:fs';

// Reload a private copy for every mutation test.
const load = () => JSON.parse(readFileSync(new URL('../docs/registry.json', import.meta.url)));
test('baseline is internally consistent', () => assert.doesNotThrow(() => check(load())));
test('duplicate operation is rejected', () => {
  const data = load();
  data.api.push(data.api[0]);
  assert.throws(() => check(data));
});
test('delivery needs evidence and both sides', () => {
  const data = load();
  data.api[0].status = 'done';
  assert.throws(() => check(data));
});
test('unknown task is rejected', () => {
  const data = load();
  data.api[0].task = 'I99.3';
  assert.throws(() => check(data));
});
test('report drift in exported OpenAPI', () => {
  const data = load();
  assert.throws(() => check(data, { paths: { '/unknown': { get: {} } } }));
});
