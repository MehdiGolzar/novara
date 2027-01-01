# Novara • Implementation plan after 5.5 approval

[فارسی](README.md)

At each start and handoff reconcile the [Persian](docs/project-context.md) and [English](docs/project-context.en.md) handoffs, [debt register](docs/technical-debt.en.md) and both consumer guides in [Persian](docs/backend-integration-guide.md) and [English](docs/backend-integration-guide.en.md).

Design and technical choices for 5.5 are approved. The modular monolith with selective DDD is the implementation baseline. The operation table remains proposed. References from Novara-Transfer-5.5.zip are in the [design folder](docs/translations/START-HERE.en.md). Its earlier “pending approval” status is historical.

## Bilingual documentation

Use the [document inventory](docs/documentation.en.md) to find both editions and the [engineering rules](AGENTS.md) to start work. Create every project Markdown document in Persian and English. Keep the original path. A Persian original uses `document.md` and `document.en.md`. An English original uses `document.md` and `document.fa.md`. Keep each canonical `AGENTS.md` in place.

Link editable editions both ways. Update them in the same working change and verify technical meaning, decisions, status, data, commands, examples, evidence and limitations before finishing. Only `docs/registry.json` controls progress. Preserve historical originals in `docs/design`. Their indexed translations in `docs/translations` retain the historical context.

## I0.1 status

I0.1 closed with foundation acceptance. The [acceptance report and I0.2 and I0.3 plan](docs/foundation-acceptance.en.md) records evidence and limits. The owner accepted local [boundaries](docs/adr/0002-module-boundaries.en.md), registry checks in I0.1.7 and I0.1.8 and the Vitest migration after independent review. [Decision 0003](docs/adr/0003-api-test-runner.en.md) and the debt register record the API test migration and online audit. I0.1.2 through I0.1.6 cover repository rules, workspace, quality tools, testing and standalone backend configuration validation. [Decision 0001](docs/adr/0001-project-workspace-and-runtime.en.md) explains the choices.

| Path | Private package | Current use |
|---|---|---|
| Root | `novara` | Versions, registry commands and sole lockfile |
| `apps/api` | `@novara/api` | Configuration validator and TypeScript unit tests |
| `apps/web` | `@novara/web` | TypeScript configuration, app source pending |

Only development dependencies are installed. Startup validation, NestJS, Next.js, Prisma, business schema and executable API contract await implementation. Both apps will run on the host. For PostgreSQL 17.12 with Docker Compose and a named volume see [local development commands](docs/backend.en.md) and [decision 0004](docs/adr/0004-postgresql-compose.en.md). Current pnpm tests require no Docker, environment file or secrets.

## Setup from a fresh copy

Start at root with Git and active NVM. If Node.js `26.15.1` is absent, run `nvm install 26.15.1` in existing NVM. Keep the NVM default.

```sh
nvm use
node --version
```

`packageManager` specifies pnpm `12.31.0`. No global pnpm or Corepack installation is required. For Linux x64 with glibc these commands use curl, OpenSSL and tar once per project version to fetch the [official executable](https://github.com/pnpm/pnpm/releases/tag/v12.31.0) from the registry. SHA-512 refers to the native package for this version. `.tools/` is local and excluded from Git.

```sh
(
  set -eu
  archive=$(mktemp)
  trap 'rm -f -- "$archive"' EXIT
  curl --retry 4 --retry-all-errors --connect-timeout 30 -fsSL https://registry.npmjs.org/@pnpm/exe.linux-x64/-/exe.linux-x64-12.31.0.tgz -o "$archive"
  test "$(openssl dgst -sha512 -binary "$archive" | openssl base64 -A)" = 'FbXjzFxWxRxmNgeD6M6/YIHQuA+z3/hyvlPqCvrfe8aN0vekv+QUp7FrutIwqd2iqhOSuZWQHCTulRdCV/Qz6g=='
  mkdir -p .tools/bin
  tar -xOzf "$archive" package/pnpm > .tools/bin/pnpm
  chmod +x .tools/bin/pnpm
)
```

Start each session with `nvm use` from root. Add the local executable path only for this session. Compare versions with `.nvmrc` and `package.json` before installation.

```sh
export PATH="$PWD/.tools/bin:$PATH"
test "$(node -p 'process.versions.node')" = "$(cat .nvmrc)"
test "pnpm@$(pnpm --version)" = "$(node -p 'require("./package.json").packageManager')"
pnpm install --frozen-lockfile --strict-peer-dependencies
pnpm -r list --depth -1
```

The list should show all three packages. The lockfile also records pnpm and its native versions. When the default store is on another disk, pnpm can choose a store on the project drive for hard links.

Resolve failures before continuing. CI can use [official pnpm setup](https://pnpm.io/continuous-integration) with packageManager and Node per .nvmrc. Local Linux x64 execution extracts the official package. Review URL, digest and declared version together on upgrades.

## Code quality and tests

| Command | Use |
|---|---|
| `pnpm typecheck` | Check backend TypeScript source and tests without emitting files |
| `pnpm lint` and `pnpm lint:fix` | ESLint check and automatic fixes respectively |
| `pnpm format:check` and `pnpm format` | Prettier check and rewriting code and settings respectively |
| `pnpm test` | Node registry and boundary tests followed by Vitest backend unit tests |
| `pnpm boundaries:check` | Check direct imports across both apps |
| `pnpm test:unit` | Backend unit tests alone |
| `pnpm test:coverage` | Backend V8 coverage, text and LCOV in `apps/api/coverage/` |
| `pnpm peers check`, `pnpm audit engines` and `pnpm audit` | Check compatibility and vulnerabilities without automatic upgrades |

For each behavior run the failing test first and confirm the cause. Apply the smallest change, refactor once green and rerun. Add regression tests for defects. No project-wide minimum coverage is set.

- TypeScript 6.0.3 is checked with typescript-eslint 8.77.0. Shared strict rules are in `tsconfig.base.json`. Backend uses NodeNext and web uses ESNext and Bundler. Web type checks await web source.
- ESLint 10.17.0 and @eslint/js 10.0.1 use basic rules for tools and type-aware rules for project TypeScript. Checks cover unsafe values, floating promises, error handling, type imports, unused code and ineffective disables. Application source forbids console. Prettier 3.10.3 is independent and excludes docs, historical designs, lockfile and generated outputs.
- API tests run once with Vitest 5.1.2 and matching V8 coverage. Vite handles TypeScript transformation and ESM loading. tsc checks types separately. @types/node 26.6.12 matches Node 26.
- pnpm minimum release age and build restrictions apply. @parcel/watcher source builds are disabled. Use `pnpm audit`, `pnpm audit --prod` and `pnpm audit deprecations`.

[Backend configuration](docs/backend.en.md) is tested without real environment files or a database.

Vitest, coverage and type checks live in apps/api/package.json. Root delegates them to API.

## Registry commands

| Root command | Effect |
|---|---|
| `pnpm run registry:test` | Run tests without changing project files |
| `pnpm run registry:check` | Check registry and exact CSV parity without writing |
| `pnpm run registry:generate` | Validate and rewrite `docs/tasks.csv` and `docs/api.csv` |

An acceptance definition in docs/acceptance.md is a list row with T and digits, nonempty scenario and outcome and a trailing vertical bar. IDs must be unique. Prose references and fenced examples create no IDs. In this restricted format fences start with at least three backticks or tildes and up to three leading spaces. Close with the same character at least as many times and optional whitespace alone. Without closing, the rest is example text. The tool handles a Markdown subset. Reject standalone `.` and `..` path segments before route comparison. Names like `report.json` are valid. Regenerate after registry edits and then check and test. After the first contract append `docs/openapi.json` to both check and generation commands. Stale outputs fail check mode.

## Continuous integration in I0.1.10

The [CI workflow](.github/workflows/ci.yml) runs on GitHub Actions for push, pull_request and manual dispatch. [Decision 0005](docs/adr/0005-github-actions.en.md) records versions, read-only permissions, install policy, failure interpretation and rollback. Quality and PostgreSQL run independently. To reproduce locally, activate versions above, install with the frozen lockfile and run from root.

```sh
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm test:coverage
pnpm registry:check
pnpm boundaries:check
bash scripts/ci-audit.sh
bash scripts/ci-postgres.sh
```

Audits need registry access. The database test requires Docker, Compose, OpenSSL and free local port 55432. It uses a temporary password and random project and cleans its resources on exit. For CSV drift review the source registry and local generation. CI does not rewrite outputs. Any failed command fails its job.

**Hosted verification** Both jobs and audits passed in [CI](https://github.com/MehdiGolzar/novara/actions/runs/53168867888) for `a740045c954913f2c80bf508a7b0587d04c16236`. After a future authorized owner push, select Actions then CI in GitHub and the push or pull_request for the same SHA. If available on the default branch, use Run workflow and select a branch for manual execution. Check both jobs, versions, quality, three audits, health, password acceptance and rejection and cleanup. Record link, SHA and result at handoff. If no run appears, check branch, workflow file and Actions access with the owner.

## Handoff rules

1. Read root AGENTS.md and its counterparts in apps/api and apps/web.
2. docs/roadmap.md covers boundaries and phases, backend.md and frontend.md the two contracts, filters.md filter logic, acceptance.md fourteen scenarios and scope-5.5.csv the history of 80 items.
3. docs/registry.json alone is editable for progress. Status is planned, active, blocked or done. Evidence includes test path and version or blocker. Record backend, frontend and contract separately. For monitoring and callbacks, frontend means the corresponding consumer test or result page. Replace bank method and path after selecting a provider. Preserve stable IDs.
4. Direct Node.js equivalents follow. Only the last command rewrites files.

    node --test scripts/check.test.mjs scripts/boundaries.test.mjs
    node scripts/check.mjs --check
    node scripts/check.mjs

Record outputs with changes. Method and path comparison cannot replace schema tests. The HTML implementation plan is a fixed planning snapshot.

5. At phase end record completed and remaining counts, blockers, test evidence, version, migration and rollback, contract changes and next work. Mark API completion only after implementation.
