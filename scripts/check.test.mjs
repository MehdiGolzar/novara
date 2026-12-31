import test from 'node:test';
import assert from 'node:assert/strict';
import { check } from './check.mjs';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

// Reload a private copy for every mutation test.
const root = fileURLToPath(new URL('../', import.meta.url));
const read = (name) => readFileSync(join(root, 'docs', name), 'utf8');
const load = () => JSON.parse(read('registry.json'));
const acceptance = read('acceptance.md');
test('baseline is internally consistent', () => assert.doesNotThrow(() => check(load())));

function reject(name, mutate, reason) {
  test(name, () => {
    const data = load();
    mutate(data);
    assert.throws(() => check(data), reason);
  });
}

const fields = {
  tasks: ['id', 'title', 'goal', 'tests', 'status', 'evidence'],
  api: [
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
};
for (const [section, keys] of Object.entries(fields)) {
  const label = section === 'tasks' ? 'task' : 'operation';
  reject(
    'empty ' + section,
    (d) => {
      d[section] = [];
    },
    new RegExp(section + ': expected a non-empty array'),
  );
  reject(
    'invalid ' + label,
    (d) => {
      d[section][0] = null;
    },
    new RegExp(label + ': expected an object'),
  );
  for (const key of keys) {
    reject(
      label + ' missing ' + key,
      (d) => {
        delete d[section][0][key];
      },
      new RegExp(label + ': missing ' + key + '$'),
    );
  }
  reject(
    'duplicate ' + label,
    (d) => {
      d[section][1].id = d[section][0].id;
    },
    new RegExp('duplicate ' + label + ' id'),
  );
  reject(
    'unknown ' + label + ' status',
    (d) => {
      d[section][0].status = 'ready';
    },
    /invalid status/,
  );
  reject(
    'invalid ' + label + ' evidence type',
    (d) => {
      d[section][0].evidence = false;
    },
    /\.evidence: expected text/,
  );
  for (const status of ['blocked', 'done']) {
    reject(
      label + ' needs evidence when ' + status,
      (d) => {
        Object.assign(d[section][0], { status, evidence: '  ' });
        if (section === 'api')
          Object.assign(d.api[0], { backend: true, frontend: true, contract: true });
      },
      /\.evidence: expected non-empty text/,
    );
  }
}
for (const key of ['title', 'goal', 'tests', 'module', 'view', 'path', 'purpose']) {
  for (const value of [' ', 42]) {
    reject(
      'invalid ' + key + ' (' + typeof value + ')',
      (d) => {
        const row = ['title', 'goal', 'tests'].includes(key) ? d.tasks[0] : d.api[0];
        row[key] = value;
      },
      new RegExp('[.]' + key + ': expected non-empty text'),
    );
  }
}
for (const key of ['backend', 'frontend', 'contract']) {
  reject(
    key + ' must be boolean',
    (d) => {
      d.api[0][key] = 'false';
    },
    new RegExp('[.]' + key + ': expected boolean'),
  );
  reject(
    'done requires ' + key,
    (d) => {
      Object.assign(d.api[0], {
        status: 'done',
        evidence: 'verified',
        backend: true,
        frontend: true,
        contract: true,
        [key]: false,
      });
    },
    /done requires backend, frontend and contract/,
  );
}
reject(
  'unknown task reference',
  (d) => {
    d.api[0].task = 'I0.999';
  },
  /unknown task I0\.999/,
);
reject(
  'invalid task id',
  (d) => {
    d.tasks[0].id = 'I0';
  },
  /invalid task id/,
);
reject(
  'invalid operation id',
  (d) => {
    d.api[0].id = 'API-1';
  },
  /invalid operation id/,
);
reject(
  'unknown role',
  (d) => {
    d.api[0].role = 'root';
  },
  /invalid role root/,
);
reject(
  'unsupported method',
  (d) => {
    d.api[0].method = 'BREW';
  },
  /invalid method BREW/,
);
reject(
  'invalid path parameter',
  (d) => {
    d.api[0].path = '/items/{id';
  },
  /invalid path/,
);
reject(
  'invalid acceptance id',
  (d) => {
    d.tasks[0].tests = 'T01 X99';
  },
  /invalid acceptance test id X99/,
);
reject(
  'unknown acceptance id',
  (d) => {
    d.tasks[0].tests = 'T99';
  },
  /unknown acceptance test T99/,
);

for (const line of [
  'This sentence mentions T99.',
  '- T99 | missing outcome |',
  '- T99 |  | outcome |',
]) {
  test('a reference is not a definition: ' + line, () => {
    const data = load();
    data.tasks[0].tests = 'T99';
    assert.throws(
      () => check(data, undefined, acceptance + '\n' + line),
      /unknown acceptance test T99/,
    );
  });
}
test('new acceptance definitions need no validator update', () => {
  const data = load();
  data.tasks[0].tests = 'T99 T100';
  check(data, undefined, acceptance + '\n- T99 | input | output |\n- T100 | next | result |\n');
});

test('accepts each supported role and method', () => {
  const data = load();
  for (const role of ['public', 'guest', 'user', 'staff', 'manager', 'ops', 'gateway']) {
    data.api[0].role = role;
    check(data);
  }
  for (const method of ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS', 'HEAD', 'TRACE']) {
    data.api[0].method = method;
    check(data);
  }
});
reject(
  'duplicate route with distinct valid ids',
  (d) => {
    Object.assign(d.api[1], { method: d.api[0].method, path: d.api[0].path });
  },
  /duplicate route/,
);
reject(
  'equivalent parameterized routes',
  (d) => {
    d.api[0].path = '/items/{name}';
    Object.assign(d.api[1], { method: d.api[0].method, path: '/items/{id}' });
  },
  /duplicate route/,
);
test('another method can use the same path', () => {
  const d = load();
  Object.assign(d.api[1], { method: 'POST', path: d.api[0].path });
  check(d);
});
reject(
  'parent cannot close over unfinished operations',
  (d) => {
    Object.assign(
      d.tasks.find((t) => t.id === d.api[0].task),
      { status: 'done', evidence: 'verified' },
    );
  },
  /unfinished operations/,
);

test('compares the exact contract subset including the HTTP method', () => {
  const d = load();
  const op = d.api[0];
  Object.assign(op, {
    backend: true,
    frontend: true,
    contract: true,
    status: 'done',
    evidence: 'verified',
  });
  check(d, { paths: { [op.path]: { [op.method.toLowerCase()]: {}, parameters: [] } } });
  assert.throws(() => check(d, { paths: { [op.path]: { post: {} } } }), /OpenAPI route drift/);
  assert.throws(() => check(d, { paths: {} }), /OpenAPI route drift/);
});
reject(
  'rejects a blank operation status',
  (d) => {
    d.api[0].status = '';
  },
  /invalid status/,
);
test('rejects undocumented OpenAPI routes', () => {
  assert.throws(() => check(load(), { paths: { '/unknown': { get: {} } } }), /OpenAPI route drift/);
});

// Node denies all writes, including attempts to regenerate stale files with identical bytes.
function verify(cwd, ...args) {
  const result = spawnSync(
    process.execPath,
    ['--permission', '--allow-fs-read=*', join(root, 'scripts/check.mjs'), '--check', ...args],
    { cwd, encoding: 'utf8', stdio: ['ignore', 'ignore', 'pipe'] },
  );
  assert.ifError(result.error);
  return result;
}
test('read-only verification succeeds on the workspace', () => {
  const result = verify(
    root,
    ...(load().api.some((op) => op.contract) ? ['docs/openapi.json'] : []),
  );
  assert.equal(result.status, 0, result.stderr);
});

function copyDocs(t) {
  const cwd = mkdtempSync(join(tmpdir(), 'novara-check-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  mkdirSync(join(cwd, 'docs'));
  for (const name of ['registry.json', 'tasks.csv', 'api.csv', 'acceptance.md'])
    writeFileSync(join(cwd, 'docs', name), read(name));
  return cwd;
}
for (const file of ['tasks.csv', 'api.csv']) {
  test('reports drift without rewriting ' + file, (t) => {
    const cwd = copyDocs(t);
    writeFileSync(join(cwd, 'docs', file), 'drift');
    const result = verify(cwd);
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes('docs/' + file + ' is stale'), result.stderr);
    for (const name of ['tasks.csv', 'api.csv', 'registry.json']) {
      assert.equal(
        readFileSync(join(cwd, 'docs', name), 'utf8'),
        name === file ? 'drift' : read(name),
      );
    }
  });
}
test('CLI requires an exported spec for a declared contract', (t) => {
  const cwd = copyDocs(t);
  const data = load();
  data.api[0].contract = true;
  writeFileSync(join(cwd, 'docs/registry.json'), JSON.stringify(data));
  const result = verify(cwd);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Pass the exported OpenAPI JSON file/);
});
reject(
  'unknown sections cannot select CSV destinations',
  (d) => {
    d.extra = [];
  },
  /unexpected registry section/,
);
test('rejects invalid OpenAPI paths', () => {
  assert.throws(() => check(load(), { paths: [] }), /OpenAPI paths: expected an object/);
});

for (const segment of ['.', '..']) {
  test('rejects a literal ' + segment + ' path segment without rewriting it', () => {
    const data = load();
    const prefix = segment === '.' ? '/api/v1/.' : '/api/v1/a/..';
    const path = prefix + '/health/ready';
    Object.assign(data.api[0], { method: 'GET', path });
    Object.assign(data.api[1], { method: 'GET', path: '/api/v1/health/ready' });
    assert.equal(new URL(path, 'https://example.invalid').pathname, data.api[1].path);
    assert.throws(() => check(data), /invalid path.*dot segment/);
    assert.equal(data.api[0].path, path);
  });
}
test('allows a filename with an extension', () => {
  const data = load();
  data.api[0].path = '/api/v1/files/report.json';
  check(data);
});
const example = '- T99 | example | example |';
for (const marker of ['```', '~~~']) {
  test('ignores acceptance examples inside ' + marker, () => {
    const data = load();
    data.tasks[0].tests = 'T99';
    const fenced = [acceptance, marker, example, marker].join('\n');
    assert.throws(() => check(data, undefined, fenced), /unknown acceptance test T99/);
  });
  test('only a matching fence of sufficient length ends ' + marker, () => {
    const data = load();
    data.tasks[0].tests = 'T99';
    const other = marker === '~~~' ? '```' : '~~~';
    const text = [
      acceptance,
      '  ' + marker + ' text',
      other,
      example,
      marker + ' ',
      '- T100 | new | real |',
    ].join('\r\n');
    assert.throws(() => check(data, undefined, text), /unknown acceptance test T99/);
    data.tasks[0].tests = 'T100';
    check(data, undefined, text);
  });
}
test('a shorter fence cannot expose an example as a definition', () => {
  const data = load();
  data.tasks[0].tests = 'T99';
  assert.throws(
    () => check(data, undefined, [acceptance, '~~~~', '~~~', example, '~~~~'].join('\n')),
    /unknown acceptance test T99/,
  );
});
test('rejects duplicate real scenario IDs even when the descriptions differ', () => {
  const text = [acceptance, example, '- T99 | another | result |'].join('\n');
  assert.throws(() => check(load(), undefined, text), /duplicate acceptance test T99/);
});
