# ADR 0002 • Module dependency checks

[فارسی](0002-module-boundaries.md)

Local implementation of I0.1.7 was ready for independent review on 2026-12-31. The owner accepted it after review on 2027-01-01.

## Context and choice

Two Novara apps have different settings in one workspace. The [existing ESLint rule](https://eslint.org/docs/latest/rules/no-restricted-imports) restricts static import names and patterns. It alone misses two aliases reaching the same file and `import()`. [dependency-cruiser](https://github.com/sverweij/dependency-cruiser/blob/main/doc/options-reference.md) supports TypeScript settings and graph analysis but requires another installation and configuration for both roots. The small check with the installed [TypeScript resolver](https://www.typescriptlang.org/docs/handbook/modules/reference.html) suffices for direct edges. Its cost is maintaining path rules and tests.

## Execution and boundaries

Run `pnpm boundaries:check` from root. The [checker](../../scripts/boundaries.mjs) reads TypeScript under `apps/api/src` and `apps/web/src`. Either root may be absent at this stage. Directory or file read errors, invalid settings or boundary violations fail the command. Violations report source path, line, reason and import name. [Tests](../../scripts/boundaries.test.mjs) run in `pnpm registry:test` and `pnpm test`. Data is created and deleted only in temporary directories. In I0.1.10 the [CI workflow](0005-github-actions.en.md) runs tests and boundary checks. [Acceptance](../foundation-acceptance.en.md) records hosted verification.

- Implementation imports between apps are forbidden both ways. Only OpenAPI-generated clients and wire types in an independent location may be used. Web must avoid Prisma, data infrastructure and internal NestJS DTOs.
- In `apps/api/src/modules/<module>`, domain is independent of NestJS, Prisma, infrastructure, delivery and application. Independent domain utilities are allowed. Application is independent of delivery and concrete infrastructure. Delivery can use application contracts and cannot import infrastructure implementations. Infrastructure can implement application ports. Wire concrete dependencies at the composition root, such as a module file beside the layers or `main.ts`.
- The AST reads declarations, re-exports, types including `import().Type`, direct `require` and `import()` with a string or template without expressions. The resolver first uses the source app's `tsconfig.json` including `extends` and `paths`, then base settings or Bundler if absent. JS suffixes may resolve to TS sources. Exact names `@novara/api` and `@novara/web` and their subpaths are recognized without install links. Unresolved subpaths are assumed relative to the package folder. Similar names denote other packages.

### Layer detection in I0.1.7 review

In `apps/api/src/modules/<module>/<layer>` only the component immediately after the module determines the layer for source and target. The previous full-path search misidentified modules or inner folders named after layers and missed targets without trailing slashes. Both resolved `index.ts` paths and unlinked package subpaths ending at a layer directory are checked. Outside modules an `infrastructure` segment still indicates shared infrastructure. Driver, Prisma and NestJS detection remains independent. Recheck layer position with resolution and CLI tests when layout changes.

## Limitations and review

Unresolved targets are checked only by known names. Type checks and human review remain necessary. Prisma uses `prisma` or `@prisma` path segments, data uses `pg`, `postgres`, `database`, `db`, `persistence`, `repository` and `repositories`, and DTOs outside API use `@nestjs` with `dto` or `application`. These heuristics can err. The tool cannot analyze class semantics, generated code provenance, require shadowing, indirect dependencies, computed expressions, all exports conditions, linked directories or sources outside src. Review wiring outside layers manually.

For multi-package graphs, transitive checks or precise conditional resolution, evaluate a standard tool against these positive and negative tests. Switch the root command after proving coverage. Roll back the checker, tests and matching commands for that version. No data migration. See [backend](../backend.en.md) for configuration and command ownership and [web](../frontend.en.md) for boundary effects.
