# Foundation acceptance I0.1

[فارسی](foundation-acceptance.md)

**Result on 2027-01-01** The criteria were met on commit `a740045c954913f2c80bf508a7b0587d04c16236`. The [registry](registry.json) is the sole editable progress source. This report captures evidence at one point in time. Substeps have no independent registry IDs. I0.1.1 refers to the original repository baseline. Groupings I0.1.2 through I0.1.4 and I0.1.5 through I0.1.6 follow handoff records.

## Criteria and evidence

| Step | Acceptance criterion | Implementation evidence | Verification | Status and limits |
|---|---|---|---|---|
| I0.1.1 | Baseline, scope and collaboration rules | `96715a5`, [roadmap](roadmap.en.md), [root rules](../AGENTS.md) and both app rules | History and reference paths checked. Design sources unchanged since baseline. | Accepted, design baseline 5.5 |
| I0.1.2 | Repository rules and local settings protection | `0edc48e`, `.editorconfig`, `.gitattributes` and `.gitignore` | Git ignores real environment files and local tools. Formatting and CSV checked. | Accepted, secret-free samples |
| I0.1.3 | Pinned versions and reproducible install | [Decision 0001](adr/0001-project-workspace-and-runtime.en.md), `.nvmrc`, `packageManager` and lockfile | Local Node 26.15.1 and pnpm 12.31.0 matched declarations. Frozen install with strict peers passed in CI. | Accepted, review versions on upgrades |
| I0.1.4 | Independent workspaces with shared lock | `pnpm-workspace.yaml` and root, API and web manifests | Three private packages, one lock, API-owned commands, disabled local watcher build and installation checks | Accepted, web configuration stage |
| I0.1.5 | Types, lint, formatting and tests | `2c9b81e`, TypeScript 6.0.3, `tsconfig.base.json`, ESLint, Prettier and [decision 0003](adr/0003-api-test-runner.en.md) | Strict API types, lint and formatting passed. Vitest and V8 coverage 5.1.2 and node:test are active. | Accepted, web type checks after source creation |
| I0.1.6 | Standalone immutable validator | [Settings](../apps/api/src/config/environment.ts) and [tests](../apps/api/test/environment.test.ts) | 68 tests covering missing input, single host, ambiguous destination rejection, confidential errors, readonly and Object.freeze | Accepted, NestJS startup integration in I0.3 |
| I0.1.7 | Separate applications and layers | [Decision 0002](adr/0002-module-boundaries.en.md), `scripts/boundaries.mjs` | 52 tests and boundary check passed locally and in CI. | Accepted, direct edges checked and computed targets reviewed manually |
| I0.1.8 | Valid registry and matching exports | `scripts/check.mjs`, `docs/tasks.csv` and `docs/api.csv` | 89 tests, generation and read-only checks, 27 tasks and 84 operations with stable IDs | Accepted, compare OpenAPI after contract creation |
| I0.1.9 | Isolated persistent local database | [Decision 0004](adr/0004-postgresql-compose.en.md), `compose.yaml`, PostgreSQL 17.12 | Earlier SCRAM, wrong password rejection, persistence after recreation and restart recovery evidence. CI smoke test passed. | Accepted, ORM testing in I0.3 |
| I0.1.10 | CI and durable documentation | [Decision 0005](adr/0005-github-actions.en.md), [workflow](../.github/workflows/ci.yml), two handoffs and two consumer guides | Independent review, hosted run, JSON parity and startup rules with direct access or supplied files | Accepted, app checks in later steps |
| I0.1.11 | Consolidate evidence, final checks and next plan | This document, registry and [Persian](project-context.md) and [English](project-context.en.md) handoffs | Local and hosted results below | Accepted, no open infrastructure blocker |

## Final evidence

- **Hosted** [CI run 53168867888](https://github.com/MehdiGolzar/novara/actions/runs/53168867888) on push to main succeeded on the first attempt for the full SHA above. GitHub API confirmed `.github/workflows/ci.yml`, quality and postgres success and all steps passing. Dependency audits runs development, production and deprecation checks and exits nonzero if any fails. PostgreSQL smoke test covers health, authenticated SQL, wrong password rejection and cleanup. Hosted evidence consists of step results.
- **Local** `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm test`, `pnpm test:coverage`, `pnpm registry:check` and `pnpm boundaries:check` passed. Direct `node --test scripts/check.test.mjs` passed too. 209 unique tests comprised 89 registry, 52 boundary and 68 API tests with zero skipped. `environment.ts` had 19 of 19 statements, 27 of 27 branches, 4 of 4 functions and 18 of 18 lines covered. After a Vite write error in the restricted environment tests ran with local access. Both Git checks passed.
- **Earlier evidence** 46 project files in the I0.1.10 package matched the Git baseline. Installation, audit and Compose inputs were unchanged since earlier tests. Fresh installation in I0.1.10 succeeded after retrying metadata retrieval. Three clean local audits and database cleanup on success and failure were recorded. The [debt register](technical-debt.en.md) has eight resolved items and no open findings or approved deferrals.
- **Scope** I0.1 covers foundation preparation. T12 and T14 refer to future browser, recovery and release criteria. All 84 operations are planned. Builds, executable contracts, end-to-end testing and production approval belong to their respective phases. Check and pin framework and Prisma versions when that work starts.

## First slice plan for I0.2 and I0.3

1. Start with the [roadmap](roadmap.en.md) and [acceptance](acceptance.en.md). Define a failing test for displaying the store name, disconnection and retry. The Persian RTL shell in I0.2 can start independently. API-003 delivery in I0.2 depends on service and data in I0.3.

2. Check NestJS, Next.js and Prisma compatibility with Node and TypeScript and pin versions in the relevant packages. Start API with explicit settings and existing validator. In Vitest use real decorator settings, `emitDecoratorMetadata` and metadata loading to test constructor type in `design:paramtypes` and actual provider injection in `TestingModule` without a substitute token. Close connections and app after tests.

3. Connect Prisma to isolated test PostgreSQL. Test minimal migration, repeatable store-name seed and recovery. API-001 checks process liveness and API-002 database readiness. Database loss must yield readiness 503 and reconnection must restore it. Keep connection details private.

4. Finalize the public API-003 contract for `GET /api/v1/store` with `data.name` and `meta.requestId`, request ID, standard error and synthetic example. Match role, `operationId`, response and errors in OpenAPI and same-version tests for all three operations. Show the name in Persian HTML through the generated client with Next.js App Router and shadcn/ui. Server name changes must appear on the web. Check readable errors, retry, recovery, mobile, keyboard and SEO.

5. As capabilities arrive add builds and type checks for both apps, connection and migration tests, contract and OpenAPI drift checks and browser tests with the real API to CI. Record backend, web and contract evidence separately. A new owner request is needed to begin.

**Rollback** Revert only this step's documentation and evidence delta against baseline, reconcile registry and regenerate CSVs. Revisit acceptance if runtime evidence diverges from the delivered revision.
