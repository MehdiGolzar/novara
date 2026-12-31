import ts from 'typescript';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  openSync,
  closeSync,
  readFileSync,
  existsSync,
  mkdtempSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { checkImports } from './boundaries.mjs';

const script = fileURLToPath(new URL('./boundaries.mjs', import.meta.url));
const web = 'apps/web/src/page.tsx';
const api = 'apps/api/src/main.ts';
const catalog = 'apps/api/src/modules/catalog/';
const domain = catalog + 'domain/model.ts';
const application = catalog + 'application/use-case.ts';
const delivery = catalog + 'delivery/controller.ts';
const infra = catalog + 'infrastructure/adapter.ts';
const db = 'packages/database/client.ts';
const config = (paths) =>
  JSON.stringify({ compilerOptions: { moduleResolution: 'Bundler', paths } });

function fixture(t, files) {
  const root = mkdtempSync(join(tmpdir(), 'novara-boundaries-'));
  t.after(() => {
    rmSync(root, { recursive: true, force: true });
    assert.equal(existsSync(root), false);
  });
  for (const [path, content] of Object.entries(files)) {
    const target = join(root, path);
    mkdirSync(join(target, '..'), { recursive: true });
    writeFileSync(target, content);
  }
  return root;
}

// Each negative fixture contains exactly one edge and checks its own diagnostic.
function forbidden(source, statement, reason, targets = {}) {
  test(source + ' rejects ' + statement, (t) => {
    const root = fixture(t, { ...targets, [source]: statement });
    assert.throws(
      () => checkImports(root),
      (error) => error.message.includes(source + ':1: ' + reason),
    );
  });
}
const toApi = 'web cannot import API implementation files';
const toWeb = 'API cannot import web implementation files';
forbidden(web, "import type { Config } from '../../api/src/main.js';", toApi, {
  [api]: 'export interface Config {}',
});
forbidden(api, "export * from '../../web/src/page.js';", toWeb, { [web]: 'export {};' });
forbidden(web, "import '@novara/api';", toApi);
forbidden(api, "import '@novara/web';", toWeb);
forbidden(web, "export type { Input } from '@novara/api/src/input.dto';", toApi);
forbidden(api, "import('@novara/web/features/cart');", toWeb);
forbidden(web, "import('@server/main.js');", toApi, {
  'apps/web/tsconfig.json': config({ '@server/*': ['../api/src/*'] }),
  [api]: 'export {};',
});
forbidden(api, "import type { Page } from '#client';", toWeb, {
  'apps/api/tsconfig.json': config({ '#client': ['../web/src/page.tsx'] }),
  [web]: 'export interface Page {}',
});
forbidden(web, "import '@prisma/client/runtime';", 'web cannot import Prisma');
forbidden(
  web,
  "import type { OrderDto } from '@nestjs/application/order.dto';",
  'web cannot import NestJS application DTOs',
);
forbidden(web, "import 'pg';", 'web cannot access database infrastructure');
forbidden(
  web,
  "import '../../../packages/database/client.js';",
  'web cannot access database infrastructure',
  { [db]: 'export {};' },
);
forbidden(web, "import '#storage';", 'web cannot access database infrastructure', {
  'apps/web/tsconfig.json': config({ '#storage': ['../../packages/database/client.ts'] }),
  [db]: 'export {};',
});
forbidden(web, "import '#orm';", 'web cannot import Prisma', {
  'apps/web/tsconfig.json': config({ '#orm': ['../../packages/prisma/client.ts'] }),
  'packages/prisma/client.ts': 'export {};',
});
forbidden(domain, "import '@nestjs/common';", 'domain cannot import NestJS');
forbidden(domain, "import '@prisma/client';", 'domain cannot import Prisma');
forbidden(domain, "import '../delivery/controller.js';", 'domain cannot import delivery', {
  [delivery]: 'export {};',
});
forbidden(
  domain,
  "import('../infrastructure/adapter.js');",
  'domain cannot import infrastructure',
  { [infra]: 'export {};' },
);
forbidden(
  domain,
  "export * from '../application/use-case.js';",
  'domain cannot import application services',
  { [application]: 'export {};' },
);
forbidden(
  domain,
  "type Port = import('../application/use-case.js').Port;",
  'domain cannot import application services',
  { [application]: 'export interface Port {}' },
);
forbidden(
  domain,
  "import '@novara/api/src/modules/catalog/delivery/controller';",
  'domain cannot import delivery',
  { [delivery]: 'export {};' },
);
forbidden(domain, "import '#service';", 'domain cannot import application services', {
  'apps/api/tsconfig.json': config({
    '#service': ['./src/modules/catalog/application/use-case.ts'],
  }),
  [application]: 'export {};',
});
forbidden(
  application,
  "export * from '../delivery/controller.js';",
  'application cannot import delivery',
  { [delivery]: 'export {};' },
);
forbidden(
  application,
  'import(`../infrastructure/adapter.js`);',
  'application cannot depend on concrete infrastructure',
  { [infra]: 'export {};' },
);
forbidden(
  delivery,
  "import '../infrastructure/adapter.js';",
  'delivery cannot import concrete infrastructure',
  { [infra]: 'export {};' },
);

forbidden(web, "import Client = require('@novara/api/client');", toApi);
forbidden(web, "const client = require('@prisma/client');", 'web cannot import Prisma');
forbidden(web, "import '#dto';", 'web cannot import NestJS application DTOs', {
  'apps/web/tsconfig.json': config({
    '#dto': ['../../node_modules/@nestjs/application/input.dto.ts'],
  }),
  'node_modules/@nestjs/application/input.dto.ts': 'export {};',
});
forbidden(domain, "import 'pg';", 'domain cannot import infrastructure');
forbidden(
  application,
  "import '@prisma/client';",
  'application cannot depend on concrete infrastructure',
);
forbidden(domain, "import '#adapter';", 'domain cannot import infrastructure', {
  'tsconfig.base.json': config({
    '#adapter': ['./apps/api/src/modules/catalog/infrastructure/adapter.ts'],
  }),
  'apps/api/tsconfig.json': '{"extends":"../../tsconfig.base.json"}',
  [infra]: 'export {};',
});

function allowed(name, files) {
  test(name, (t) => assert.deepEqual(checkImports(fixture(t, files)), []));
}
allowed('absent roots are valid', {});
allowed('lookalike packages and generated client are independent', {
  [web]: "import '@novara/api-tools'; import type { Client } from '@novara/generated';",
  [api]: "export * from '@novara/webkit/ui';",
});
allowed('framework-independent domain utilities and computed imports', {
  [domain]: "import { round } from './money.js'; import 'zod'; import(runtimeName);",
  [catalog + 'domain/money.ts']: 'export function round() {}',
});
allowed('application contracts in infrastructure and delivery, concrete composition in module', {
  [application]: 'export interface Port {}',
  [infra]:
    "import type { Port } from '../application/use-case.js'; export class Adapter implements Port {}",
  [delivery]: "import type { Port } from '../application/use-case.js';",
  [catalog + 'catalog.module.ts']:
    "import './infrastructure/adapter.js'; import './delivery/controller.js';",
});
allowed('an app alias may point at a local domain helper', {
  'apps/api/tsconfig.json': config({ '#helper': ['./src/modules/catalog/domain/helper.ts'] }),
  [domain]: "import '#helper';",
  [catalog + 'domain/helper.ts']: 'export {};',
});
test('a source root that is a file is an error', (t) => {
  const root = fixture(t, { 'apps/api/src': 'invalid' });
  assert.throws(() => checkImports(root), { code: 'ENOTDIR' });
});
// Capture both streams on disk even when a sandbox restricts pipe creation.
function runCli(cwd, flags = []) {
  const log = join(cwd, 'cli.log');
  const fd = openSync(log, 'w');
  try {
    const result = spawnSync(process.execPath, [...flags, script], {
      cwd,
      stdio: ['ignore', fd, fd],
    });
    assert.ifError(result.error);
    return { status: result.status, output: readFileSync(log, 'utf8') };
  } finally {
    closeSync(fd);
  }
}
test('unreadable source directory fails the CLI', (t) => {
  const cwd = fixture(t, { [api]: 'export {};' });
  const result = runCli(cwd, [
    '--permission',
    '--allow-fs-read=' + fileURLToPath(new URL('../', import.meta.url)),
  ]);
  assert.equal(result.status, 1);
  assert.match(result.output, /Access to this API has been restricted|permission|AccessDenied/i);
});
test('CLI reports source line and exits nonzero', (t) => {
  const cwd = fixture(t, { [web]: "\nimport '@novara/api/private';" });
  const result = runCli(cwd);
  assert.equal(result.status, 1);
  assert.ok(
    result.output.includes('page.tsx:2: ' + toApi + ' (@novara/api/private)'),
    result.output,
  );
});
test('CLI exits successfully on allowed source', (t) => {
  const cwd = fixture(t, { [web]: "import './view.js';", 'apps/web/src/view.ts': 'export {};' });
  const result = runCli(cwd);
  assert.equal(result.status, 0, result.output);
  assert.match(result.output, /Architecture boundaries passed/);
});
allowed('path names outside an API module do not establish its layers', {
  'apps/web/src/modules/checkout/domain/model.ts': "import '../application/ui.js';",
  'apps/web/src/modules/checkout/application/ui.ts': 'export {};',
});

// Check the resolver separately so an unresolved utility cannot make a positive test pass.
function resolveFixture(root, source, specifier) {
  return ts.resolveModuleName(
    specifier,
    join(root, source),
    { moduleResolution: ts.ModuleResolutionKind.Bundler },
    ts.sys,
  ).resolvedModule?.resolvedFileName;
}

for (const name of ['delivery', 'application', 'infrastructure']) {
  test('allows utilities in the domain of the ' + name + ' module', (t) => {
    const dir = 'apps/api/src/modules/' + name + '/domain/';
    const source = dir + 'order.ts';
    const target = dir + 'value.ts';
    const root = fixture(t, { [source]: "import './value.js';", [target]: 'export {};' });
    assert.equal(resolveFixture(root, source, './value.js'), join(root, target));
    const cli = runCli(root);
    assert.deepEqual(checkImports(root), []);
    assert.equal(cli.status, 0, cli.output);
  });
}
allowed('a nested directory name does not override the module layer', {
  [domain]: "import './infrastructure/units.js';",
  [catalog + 'domain/infrastructure/units.ts']: 'export {};',
});
forbidden(domain, "import '../infrastructure';", 'domain cannot import infrastructure', {
  [catalog + 'infrastructure/index.ts']: 'export {};',
});
forbidden(
  domain,
  "import '../../../shared/infrastructure/db.js';",
  'domain cannot import infrastructure',
  {
    'apps/api/src/shared/infrastructure/db.ts': 'export {};',
  },
);

for (const [source, layer, reason] of [
  [domain, 'infrastructure', 'domain cannot import infrastructure'],
  [domain, 'delivery', 'domain cannot import delivery'],
  [domain, 'application', 'domain cannot import application services'],
  [application, 'delivery', 'application cannot import delivery'],
  [
    application,
    'infrastructure',
    'application cannot depend on concrete infrastructure implementations',
  ],
]) {
  test(source + ' rejects the unlinked workspace directory ' + layer, (t) => {
    const specifier = '@novara/api/src/modules/orders/' + layer;
    const root = fixture(t, { [source]: "import '" + specifier + "';" });
    // Without a link, alias or exports the checker must use its workspace fallback.
    assert.equal(resolveFixture(root, source, specifier), undefined);
    const cli = runCli(root);
    const diagnostic = source + ':1: ' + reason + ' (' + specifier + ')';
    assert.throws(() => checkImports(root), { message: diagnostic });
    assert.equal(cli.status, 1, cli.output);
    assert.equal(cli.output.trim(), diagnostic);
  });
}
