import test from 'node:test';
import assert from 'node:assert/strict';
import { check } from './check.mjs';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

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

test('registry verification succeeds with synchronized CSVs and no write permission', () => {
  // Use the real CLI and let Node deny any attempt to regenerate files.
  const result = spawnSync(
    process.execPath,
    [
      '--permission',
      '--allow-fs-read=*',
      'scripts/check.mjs',
      '--check',
      // Include the exported spec once the first contract has been delivered.
      ...(load().api.some((op) => op.contract) ? ['docs/openapi.json'] : []),
    ],
    { cwd: new URL('../', import.meta.url), encoding: 'utf8' },
  );
  // Include CLI diagnostics when the read-only invocation fails.
  assert.equal(result.status, 0, result.stderr);
});
