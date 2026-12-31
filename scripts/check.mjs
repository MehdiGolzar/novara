import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const roles = new Set(['public', 'guest', 'user', 'staff', 'manager', 'ops', 'gateway']);
const methods = new Set(['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD', 'TRACE']);
const statuses = new Set(['planned', 'active', 'blocked', 'done']);

// Only complete list rows in acceptance.md define scenarios. Prose references grant no IDs.
function acceptanceDefinitions(text) {
  const ids = new Set();
  let fence;
  for (const line of text.split(/\r?\n/u)) {
    // A closing fence must use the opening character, be at least as long and stand alone.
    const marker = /^ {0,3}(`{3,}|~{3,})/u.exec(line)?.[1];
    if (fence) {
      if (marker?.startsWith(fence) && line.trim() === marker) fence = undefined;
      continue;
    }
    if (marker) {
      fence = marker;
      continue;
    }
    const cells = line.split('|').map((cell) => cell.trim());
    const id = /^-\s+(T\d+)$/u.exec(cells[0])?.[1];
    if (!id || cells.length !== 4 || !cells[1] || !cells[2] || cells[3]) continue;
    assert.ok(!ids.has(id), 'duplicate acceptance test ' + id);
    ids.add(id);
  }
  return ids;
}

/** Validate registry relationships and compare the documented routes with an optional export. */
export function check(
  data,
  spec,
  acceptanceText = readFileSync(new URL('../docs/acceptance.md', import.meta.url), 'utf8'),
) {
  assert.ok(
    data && Array.isArray(data.tasks) && data.tasks.length > 0,
    'tasks: expected a non-empty array',
  );
  assert.ok(
    data && Array.isArray(data.api) && data.api.length > 0,
    'api: expected a non-empty array',
  );
  // Only known sections may determine output filenames.
  assert.ok(
    Object.keys(data).every((key) => key === 'tasks' || key === 'api'),
    'unexpected registry section',
  );
  const acceptanceIds = acceptanceDefinitions(acceptanceText);
  const taskIds = new Set();
  const operationIds = new Set();
  const routes = new Set();
  const documented = [];
  const required = (row, keys, label) => {
    assert.ok(
      row && typeof row === 'object' && !Array.isArray(row),
      label + ': expected an object',
    );
    for (const key of keys) assert.ok(Object.hasOwn(row, key), `${label}: missing ${key}`);
    assert.equal(typeof row.evidence, 'string', row.id + '.evidence: expected text');
  };
  const nonEmpty = (value, label) =>
    assert.ok(typeof value === 'string' && value.trim(), `${label}: expected non-empty text`);
  for (const task of data.tasks) {
    required(task, ['id', 'title', 'goal', 'tests', 'status', 'evidence'], 'task');
    assert.match(task.id, /^(?:I[0-8](?:\.\d+)+|R1(?:\.\d+)*)$/u, `${task.id}: invalid task id`);
    assert.ok(!taskIds.has(task.id), `${task.id}: duplicate task id`);
    taskIds.add(task.id);
    for (const key of ['title', 'goal']) nonEmpty(task[key], `${task.id}.${key}`);
    assert.ok(statuses.has(task.status), `${task.id}: invalid status`);
    nonEmpty(task.tests, `${task.id}.tests`);
    for (const testId of task.tests.trim().split(/\s+/u)) {
      assert.match(testId, /^T\d+$/u, `${task.id}: invalid acceptance test id ${testId}`);
      assert.ok(acceptanceIds.has(testId), `${task.id}: unknown acceptance test ${testId}`);
    }
    if (task.status === 'blocked' || task.status === 'done')
      nonEmpty(task.evidence, `${task.id}.evidence`);
  }
  for (const op of data.api) {
    required(
      op,
      [
        'id',
        'task',
        'module',
        'role',
        'view',
        'method',
        'path',
        'purpose',
        'status',
        'backend',
        'frontend',
        'contract',
        'evidence',
      ],
      'operation',
    );
    assert.match(op.id, /^API-\d{3}$/u, `${op.id}: invalid operation id`);
    assert.ok(!operationIds.has(op.id), `${op.id}: duplicate operation id`);
    operationIds.add(op.id);
    assert.ok(taskIds.has(op.task), `${op.id}: unknown task ${op.task}`);
    for (const key of ['module', 'view', 'path', 'purpose']) nonEmpty(op[key], `${op.id}.${key}`);
    assert.ok(roles.has(op.role), `${op.id}: invalid role ${op.role}`);
    assert.ok(methods.has(op.method), `${op.id}: invalid method ${op.method}`);
    assert.match(
      op.path,
      /^\/(?!\/)(?:[A-Za-z0-9._~-]|\{[A-Za-z0-9._~-]+\}|\/(?!\/))*$/u,
      `${op.id}: invalid path`,
    );
    // Reject ambiguous paths before route comparison without changing the source record.
    assert.ok(
      !op.path.split('/').some((segment) => segment === '.' || segment === '..'),
      op.id + ': invalid path with dot segment',
    );
    assert.ok(statuses.has(op.status), `${op.id}: invalid status`);
    for (const key of ['backend', 'frontend', 'contract'])
      assert.equal(typeof op[key], 'boolean', `${op.id}.${key}: expected boolean`);
    if (op.status === 'blocked' || op.status === 'done') nonEmpty(op.evidence, `${op.id}.evidence`);
    if (op.status === 'done')
      assert.ok(
        op.backend && op.frontend && op.contract,
        `${op.id}: done requires backend, frontend and contract`,
      );
    // Parameter names do not distinguish routes with identical HTTP methods.
    const route = `${op.method} ${op.path.replace(/\{[^/{}]+\}/gu, '{}')}`;
    assert.ok(!routes.has(route), `${op.id}: duplicate route ${route}`);
    routes.add(route);
    if (op.contract) documented.push(`${op.method} ${op.path}`);
  }
  // An operation cannot be skipped when its parent is closed.
  for (const task of data.tasks.filter((row) => row.status === 'done')) {
    assert.ok(
      data.api.filter((op) => op.task === task.id).every((op) => op.status === 'done'),
      `${task.id}: unfinished operations`,
    );
  }
  if (spec) {
    assert.ok(
      spec.paths && typeof spec.paths === 'object' && !Array.isArray(spec.paths),
      'OpenAPI paths: expected an object',
    );
    const actual = Object.entries(spec.paths).flatMap(([path, item]) =>
      Object.keys(item)
        .filter((method) => methods.has(method.toUpperCase()))
        .map((method) => `${method.toUpperCase()} ${path}`),
    );
    assert.deepEqual(actual.sort(), documented.sort(), 'OpenAPI route drift');
  }
}

// Run directly from the repository root or import for tests.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
  const data = read('docs/registry.json');
  const checkOnly = process.argv[2] === '--check';
  const specPath = process.argv[checkOnly ? 3 : 2];
  const spec = specPath ? read(specPath) : undefined;
  check(data, spec, readFileSync('docs/acceptance.md', 'utf8'));
  // Never publish or verify declared contracts without comparing the export.
  if (data.api.some((op) => op.contract)) assert.ok(spec, 'Pass the exported OpenAPI JSON file');
  for (const [name, rows] of Object.entries(data)) {
    const quote = (value) => '"' + String(value).replaceAll('"', '""') + '"';
    const keys = Object.keys(rows[0]);
    const lines = [keys, ...rows.map((row) => keys.map((key) => row[key]))];
    // Preserve the Persian spreadsheet BOM, quoting and CRLF in both modes.
    const csv = '\uFEFF' + lines.map((line) => line.map(quote).join(',')).join('\r\n');
    const path = 'docs/' + name + '.csv';
    if (checkOnly) {
      assert.ok(
        readFileSync(path, 'utf8') === csv,
        path + ' is stale. Regenerate registry exports.',
      );
    } else {
      writeFileSync(path, csv);
    }
    console.log(name, rows.filter((row) => row.status === 'done').length, '/', rows.length);
  }
}
