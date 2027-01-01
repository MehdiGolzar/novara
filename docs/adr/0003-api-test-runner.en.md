# 0003 — API tests with Vitest

[فارسی](0003-api-test-runner.md)

The owner approved migration without SWC on 2027-01-01 for I0.1.7 and I0.1.8.

## Context and rationale

Jest 30.5.2 and ts-jest 29.4.15 were the initial choices. Two glob and minimatch paths had six development advisories with no compatible parent upgrade to resolve them. The [debt register](../technical-debt.en.md) records the earlier node:test comparison and evidence of path removal. Vitest preserves parameterized tests. Maintenance includes Vite compatibility, coverage plugin and TypeScript transformation checks.

## Execution and evidence

API owns Vitest and @vitest/coverage-v8 5.1.2. Vite 8.4.6 comes from the lockfile. `vitest run` uses explicit imports, Node and ESM transformation. `pnpm typecheck` runs separately with tsc and NodeNext. Root orchestrates API scripts. Registry and boundary tools use node:test.

[Configuration](../../apps/api/vitest.config.mjs) reads all test.ts files under test. V8 covers src/**/*.ts excluding declarations and generated files. Text and LCOV reports go to coverage. All 68 tests passed with identical assertions. All four environment.ts metrics were 100% before and after migration. No global threshold is set.

Three tests passed in a temporary fixture with API type settings and experimentalDecorators and emitDecoratorMetadata enabled. A js import resolved to TypeScript. The fixture tested constructor dependency calls, vi.spyOn and design:paramtypes containing the dependency class via Reflect.metadata without explicit tokens. In I0.3 test actual decorator settings, metadata loading, provider injection in TestingModule and closing the app and connections with real NestJS. Fixture options were enabled only temporarily.

## Review and rollback

Reproduce metadata, coverage mapping or frozen installation failures with a real example. Revert only migration differences in manifest, lockfile, test configuration, imports, documentation and registry evidence to the pre-migration baseline. Regenerate CSVs, reinstall and retest. Returning to Jest restores prior advisories and requires an owner decision.
