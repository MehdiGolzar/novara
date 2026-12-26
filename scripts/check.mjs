import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

// Validate tracker integrity before publishing any progress report.
export function check(data, spec) {
  // Reject duplicate IDs, including IDs reused across sections.
  const entries = [...data.tasks, ...data.api];
  assert.equal(new Set(entries.map((row) => row.id)).size, entries.length, 'Duplicate ID');
  // Track valid tasks and published contracts independently.
  const tasks = new Set(data.tasks.map((row) => row.id));
  const routes = new Set();
  const documented = [];
  for (const row of entries) {
    // All finished work must identify a verifiable test or change.
    assert.ok(['planned', 'active', 'blocked', 'done'].includes(row.status), row.id);
    if (row.status === 'done') assert.ok(row.evidence.trim(), row.id);
  }
  for (const op of data.api) {
    // Each operation belongs to one delivery task.
    assert.ok(tasks.has(op.task), op.id);
    assert.ok(op.view && op.role && op.purpose && op.module, op.id);
    // Parameter names do not distinguish HTTP routes.
    const key = op.method + ' ' + op.path.replace(/\{[^}]+\}/g, '{}');
    assert.ok(!routes.has(key), key);
    routes.add(key);
    // Ensure delivery includes client acceptance and a documented contract.
    if (op.status === 'done') assert.ok(op.backend && op.frontend && op.contract, op.id);
    if (op.contract) documented.push(op.method + ' ' + op.path);
  }
  // An operation cannot be skipped when its parent is closed.
  for (const task of data.tasks.filter((t) => t.status === 'done')) {
    assert.ok(
      data.api.filter((a) => a.task === task.id).every((a) => a.status === 'done'),
      task.id,
    );
  }
  // Compare exported HTTP routes with the declared contract subset.
  if (spec) {
    const actual = Object.entries(spec.paths).flatMap(([path, item]) =>
      Object.keys(item)
        .filter((m) => /^(get|post|put|patch|delete|options|head|trace)$/.test(m))
        .map((m) => m.toUpperCase() + ' ' + path),
    );
    assert.deepEqual(actual.sort(), documented.sort(), 'OpenAPI route drift');
  }
}

// Run directly from the repository root or import for tests.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
  const data = read('docs/registry.json');
  // Keep the original positional OpenAPI argument for regeneration.
  const checkOnly = process.argv[2] === '--check';
  // Verification accepts the same optional spec after the flag.
  const specPath = process.argv[checkOnly ? 3 : 2];
  // Never skip an explicitly supplied contract.
  const spec = specPath ? read(specPath) : undefined;
  // Do not silently skip contract checks after the first documented API.
  if (data.api.some((op) => op.contract)) assert.ok(spec, 'Pass the exported OpenAPI JSON file');
  check(data, spec);
  for (const [name, rows] of Object.entries(data)) {
    // Keep Persian text legible in spreadsheets and escape CSV quotes.
    const quote = (value) => '"' + String(value).replaceAll('"', '""') + '"';
    const keys = Object.keys(rows[0]);
    const lines = [keys, ...rows.map((row) => keys.map((key) => row[key]))];
    // Both modes must use the same BOM, quoting and CRLF delimiters.
    const csv = '\uFEFF' + lines.map((line) => line.map(quote).join(',')).join('\r\n');
    // Use the existing export location for each registry section.
    const path = 'docs/' + name + '.csv';
    // Verification reports stale output without printing the full CSV.
    if (checkOnly) {
      // Missing files also fail verification through readFileSync.
      assert.ok(
        readFileSync(path, 'utf8') === csv,
        path + ' is stale. Regenerate registry exports.',
      );
    } else {
      // Preserve the original generation command for maintainers.
      writeFileSync(path, csv);
    }
    console.log(name, rows.filter((row) => row.status === 'done').length, '/', rows.length);
  }
}
