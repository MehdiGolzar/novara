# Novara | Project handoff for people and development agents

[فارسی](project-context.md) · Read this document at the start of each session with the owner's current instructions, root rules and the rules closest to the target files. Replace the current summary after each step. Preserve the history of significant decisions. The project should be understandable without the original chat.

## Quick Resume

**Purpose and scope** Novara is a Persian-language store selling physical goods in Iran. The initial release targets one seller, fewer than a hundred products and a small team. Reuse by other storefronts requires a separate decision. Design 5.5 is the baseline. The scope includes one warehouse, one payment gateway, standard shipping, two staff roles and traceable returns. Marketplace features, mixed wallet payments, installments, ratings, reviews and pickup are outside the first release. See Q01–Q08 and open business questions in section 3.

**First action** Read the owner's current instructions, the [root rules](../AGENTS.md) and the applicable [API](../apps/api/AGENTS.md) or [web](../apps/web/AGENTS.md) rules. From the root, compare `git status --short --branch`, unstaged and staged differences, new files and history with the JSON below. Preserve owner changes. Read only the relevant sections and their sources to keep costs down. On interruption, record the last test, blocker, authorized scope and first safe action.

**Architecture** The pnpm workspace contains the API and web apps. The planned NestJS service is a modular monolith with Clean Architecture and selective DDD. Each module owns its writes. PostgreSQL runs locally in Compose. Prisma is planned for persistence and Next.js for the web. Only the OpenAPI-generated client and wire types are shared. [Decision 0002](adr/0002-module-boundaries.en.md) covers direct boundaries, unsupported cases and the composition root.

**Implementation status** I0.1 is complete. Standalone configuration validation, dependency boundary checks, the registry and CSV generation work. All 84 operations are planned with backend, frontend and contract delivery flags off. Both hosted CI jobs passed. Runnable applications, business schemas and a real OpenAPI document are future work. The [registry](registry.json) is the sole editable progress source. The [roadmap](roadmap.en.md) and [acceptance criteria](acceptance.en.md) define phase order and requirements. Section 5 contains design references.

**Latest work** The owner accepted I0.1 after independent review including hosted CI. Before the commit, the [bilingual inventory](documentation.en.md) records all Markdown editions. This pass covers documentation only. I0.1.11 closed foundation acceptance. The [acceptance record](foundation-acceptance.en.md) links the successful hosted run and the next slice. I0.1.10 added GitHub Actions for quality, audits and a separate PostgreSQL smoke test. See [decision 0005](adr/0005-github-actions.en.md). I0.1.9 was accepted after independent review and verified PostgreSQL 17.12 with local TCP authentication, persistent storage, container recreation and restart. See [decision 0004](adr/0004-postgresql-compose.en.md) and [setup](backend.en.md). The owner accepted the bilingual handoff. Previous evidence follows. After installation succeeded at the new location, the owner approved the API test migration to Vitest without SWC. Following independent review the owner accepted the completed migration and I0.1.7 and I0.1.8. Six development advisories, the glob deprecation and the experimental Jest VM dependency were resolved. All 209 unique tests passed with full coverage in all four metrics for environment.ts. [Decision 0003](adr/0003-api-test-runner.en.md) and the [debt register](technical-debt.en.md) record the evidence and its limits. Test real NestJS injection in I0.3.

**Working method** Activate the local versions using the [setup guide](../README.en.md). Section 8 lists frozen installation, tests, coverage, type checking, lint, boundaries, registry and audit commands. Reproduce the expected failure before fixing it. Make the smallest change, refactor and rerun tests. Use English for code, identifiers and logic comments and Persian for handoffs. Keep actual data and secrets out of the repository. Synchronize both editions of this document, both consumer guides and the debt register with evidence and rollback instructions at each step.

**Next decision** The owner controls the commit. The first web and service slice under I0.2 and I0.3 requires a new request. Purchases, deployments, irreversible changes and acceptance or extension of debt require explicit permission. Determine sales policies, shipping charges, return deadlines and actual providers before launch.

### Bilingual documentation

Use the [document inventory](documentation.en.md) to find both editions and the [engineering rules](../AGENTS.md) to start work. Create every project Markdown document in Persian and English. Keep the original path. A Persian original uses `document.md` and `document.en.md`. An English original uses `document.md` and `document.fa.md`. Keep each canonical `AGENTS.md` in place.

Link editable editions both ways. Update them in the same working change and verify technical meaning, decisions, status, data, commands, examples, evidence and limitations before finishing. Only `docs/registry.json` controls progress. Preserve historical originals in `docs/design`. Their indexed translations in `docs/translations` retain the historical context.

## 1. Handoff snapshot

```json
{
  "project": "Novara",
  "contextSchema": 1,
  "asOf": "2027-01-02",
  "designBaseline": "5.5",
  "progressSource": "docs/registry.json",
  "branch": "main",
  "baseRevision": "a740045",
  "handoffEvidence": "foundation-accepted-local-and-hosted",
  "activeTaskAtHandoff": null,
  "completedTask": "I0.1",
  "nextPlannedTasks": ["I0.2", "I0.3"],
  "acceptanceRecord": "docs/foundation-acceptance.md",
  "scope": ["documentation-only"],
  "stopBefore": "I0.2",
  "toolchain": {"node": "26.15.1", "pnpm": "12.31.0", "typescript": "6.0.3"},
  "review": "bilingual-documentation",
  "ci": {"workflow": ".github/workflows/ci.yml", "jobs": ["quality", "postgres"], "local": "passed", "hosted": "success", "testedCommit": "a740045c954913f2c80bf508a7b0587d04c16236", "runUrl": "https://github.com/MehdiGolzar/novara/actions/runs/53168867888", "dependencyAudits": "success", "actionlint": "1.7.12", "postgresCleanup": "verified-success-and-failure"},
  "database": {"image": "postgres:17.12-bookworm", "engine": "29.7.2", "compose": "5.5.0", "bind": "127.0.0.1:5432", "volume": "novara_postgres_data", "runtime": "isolated-project-verified-stopped", "auth": "scram-sha-256", "persistence": "recreated-and-restarted"},
  "auditEvidence": "prior-local-three-checks-and-hosted-audit-step-passed",
  "baselineTestsPassed": {"environment": 68, "boundaries": 41, "registry": 80},
  "localTestsPassed": {"environment": 68, "boundaries": 52, "registry": 89},
  "uniqueTestsPassed": 209,
  "skipped": 0,
  "coverage": {"file": "apps/api/src/config/environment.ts", "statements": 100, "branches": 100, "functions": 100, "lines": 100},
  "ownerFrozenInstall": "passed-in-new-repository-location",
  "ownerTestsPassed": 209,
  "frozenInstall": "passed-strict-peers",
  "cleanInstall": "passed-isolated-after-registry-metadata-retry",
  "onlineAudit": {"development": {"moderate": 0, "low": 0}, "knownProductionVulnerabilities": 0, "deprecated": []},
  "securityFindings": [],
  "resolvedDebt": ["TD-001", "TD-002", "TD-003", "TD-004", "TD-005", "TD-006", "TD-007", "TD-008"],
  "testRunner": "vitest@5.1.2",
  "coverageProvider": "@vitest/coverage-v8@5.1.2",
  "toolingRunner": "node:test",
  "runnerDecision": "owner-approved-vitest-without-swc-implemented",
  "implementedHttpOperations": 0,
  "contractVerification": "pending-real-openapi-and-http-tests",
  "blocked": [],
  "pending": ["owner-commit", "new-authorization-for-I0.2-and-I0.3"],
  "git": {"staged": 12, "unstagedModified": 21, "untracked": 22},
  "documentationInventory": "docs/documentation.md",
  "handoffEditions": ["docs/project-context.md", "docs/project-context.en.md"],
  "ownerAccepted": ["I0.1", "I0.1.7", "I0.1.8", "api-vitest-migration", "bilingual-handoff", "I0.1.9"],
  "independentReview": ["I0.1.7", "I0.1.8", "I0.1.9", "I0.1.10", "api-vitest-migration", "bilingual-handoff"],
  "debtApproval": "explicit-owner-only",
  "approvedDeferrals": [],
  "consumerGuides": ["docs/backend-integration-guide.md", "docs/backend-integration-guide.en.md"],
  "firstSafeAction": "git status --short --branch",
  "commitAuthorized": false
}
```

### State observed on 2027-01-02

On main at `a740045`, the owner had already staged 12 paths for foundation acceptance. The documentation pass modifies 21 existing Markdown files and adds 22, including the inventory pair. The staged snapshot predates these edits. Review both layers before the owner commits.

- **Scope** The [inventory](documentation.en.md) links 23 pairs including 3 preserved historical sources. The registry retains I0.1 as done and 84 planned operations. Both guides retain zero implemented HTTP operations. Debt status is unchanged.
- **Evidence** This pass checks document coverage, links, identifiers, examples, handoff JSON, formatting, registry and Git differences. The earlier hosted run and application results remain historical evidence. No new hosted execution occurred.
- **Rollback and continuation** Reverse only the documentation pass against the pre-edit versions and remove its new files. Preserve the staged acceptance changes. Compare Git with this snapshot before proceeding. Wait for authorization for I0.2 and I0.3.

### State observed on 2027-01-01

On main at `a740045`, the starting tree was clean and matched origin/main. I0.1.11 modifies 11 documents and adds 1 acceptance record. Nothing is staged. Stop before I0.2. Compare Git and owner instructions before continuing.

- **Acceptance** The [foundation record](foundation-acceptance.en.md) covers each substep, evidence and limits. Independent review covered I0.1.7 through I0.1.10, the Vitest migration and bilingual documentation. The registry marks I0.1 done. All 84 operations remain planned.
- **Hosted CI** [CI run 53168867888](https://github.com/MehdiGolzar/novara/actions/runs/53168867888) passed on push to main for `a740045c954913f2c80bf508a7b0587d04c16236`. GitHub reported success for quality, postgres, Dependency audits and PostgreSQL smoke test. The result applies to that commit.
- **Local checks** Typecheck, lint, formatting, test, coverage, registry, boundaries, direct registry tests and both Git diff checks passed. All 209 tests passed with none skipped. All four metrics for environment.ts were 100%. The 46 project files in the prior review package matched the baseline. Installation, local audits and persistence use earlier evidence. The debt register was reviewed. Both consumer guides retain zero implemented HTTP operations.
- **Next action and rollback** After authorization, follow the proposed I0.2 and I0.3 sequence in the record. Verify real NestJS injection and Vitest metadata, connect Prisma and test service recovery and the Persian page. To roll back, revert only this step’s documentation delta and regenerate CSVs from the reconciled registry.

### I0.1.10 handoff before hosted verification

On main at `0da71f6`, the starting tree was clean and matched origin/main. I0.1.10 adds 4 files and modifies 11. Nothing is staged. Stop before I0.1.11. Compare Git and owner instructions before continuing.

- **CI** The [workflow](../.github/workflows/ci.yml) runs on push, pull requests and manual dispatch with read-only contents access. The two jobs isolate quality and PostgreSQL. [Decision 0005](adr/0005-github-actions.en.md) records pinned action commits, policies and rollback. The owner accepted I0.1.9 after independent review.
- **Local checks** actionlint 1.7.12, YAML, Bash syntax and script references passed. A fresh copy with an empty store used the pinned Node version and verified pnpm download. A registry metadata timeout required a retry. Frozen strict-peer installation passed with an unchanged lockfile. Typecheck, lint, formatting, tests, coverage, registry and boundaries passed. All 209 tests passed, with full coverage for environment.ts. All three audits passed without findings. The debt register stayed unchanged.
- **Database** The isolated Compose project passed configuration, startup, health, authenticated SELECT 1 and wrong-password rejection. Cleanup of the temporary container, network and volume was verified on success and forced failure. Persistence and recovery remain I0.1.9 evidence.
- **Pending** The hosted workflow has yet to run. After an authorized push, follow [README](../README.en.md) to check both jobs and record the run link and SHA. Preserve the earlier evidence below. Roll back only this step's files and regenerate CSVs from the reconciled registry. Both consumer guides were reviewed with no contract impact.

### I0.1.9 handoff before independent acceptance

On main at `2b5e4f5` the starting tree was clean. I0.1.9 adds 3 files and modifies 10, with no staged changes. Stop before I0.1.10. Compare Git and owner instructions before continuing.

- **Local database** The [Compose file](../compose.yaml) starts PostgreSQL 17.12 alone on 127.0.0.1:5432 by default. The named volume stores data under /var/lib/postgresql/data. The [backend guide](backend.en.md) explains ignored local credentials, stopping and troubleshooting. Both applications remain host-based.
- **Verification** The first TCP test accepted an incorrect password on loopback. Setting initdb host authentication to SCRAM fixed it on a fresh isolated volume. The server rejected the incorrect password, accepted authenticated psql and returned 1 for SELECT 1. Health, local port publishing, the synthetic row after recreation and recovery after restart passed. Only test data was removed. Both test containers stopped and their volumes remain. [Decision 0004](adr/0004-postgresql-compose.en.md) records the details.
- **Project checks** Typecheck, lint, formatting, test, coverage, registry, boundaries, direct script tests and Git checks passed. All 209 unique tests passed, with 100% in all four metrics for environment.ts. Both consumer guides were reviewed. The contract, debt register and 84 planned operations are unchanged. Installation and audits below are previous evidence. Real ORM integration, business schemas and CI remain future work.
- **Rollback** Stop the service and revert only this step's files, keeping local settings and volumes. Regenerate CSVs from the reconciled registry. The next step requires a new request.

### Previous handoff and accepted implementation

On main at `2c9b81e`, the owner had already staged 17 modifications, one Jest configuration deletion and 9 additions. This documentation pass adds 11 unstaged edits and one untracked English handoff. I0.1 remains active. Stop before I0.1.9. Compare Git and the current owner instructions first.

- **Completion review** In I0.1.5 and I0.1.6 the configuration validator and tests checked a single host and database, null bytes, invalid encoding, ambiguous paths and destination overrides. They preserve encoded credentials, IPv6, valid options and the original string. Errors omit input values. Readonly types and runtime freezing were tested. The API package retained its commands. In I0.1.7 and I0.1.8 the boundary and registry checks were compared with positive and negative fixtures, engineering rules and [decision 0002](adr/0002-module-boundaries.en.md). Read-only CSV verification and equivalent route checks are in place.
- **Evidence sequence** The count rose from 189 tests (80 registry, 41 boundary, 68 environment) to 209. After relocation the owner reported a successful frozen install and tests. The online audit found six development advisories and one deprecated package. Following comparison and explicit approval, [decision 0003](adr/0003-api-test-runner.en.md) was implemented. The old import failed in a temporary copy. Changing only the test import fixed it. pnpm generated the lockfile. Frozen installation with strict peer checks passed in the repository and in an isolated workspace without node_modules using the existing cache.
- **Local results** The checks in section 8, `pnpm test:unit` and the count from `node --test --test-isolation=none scripts/*.test.mjs` passed. The 89 registry, 52 boundary and 68 API tests total 209 unique tests with none skipped. V8 coverage of environment.ts was 100% in all four metrics. Type checking, lint, formatting, peers, engines and three audits passed. Restricted runs were repeated with authorized network access and temporary Vite writes. The register records resolution of the six advisories, deprecation and VM flag.
- **Future acceptance** A temporary fixture passed three tests for ESM, mocking and constructor metadata. Real NestJS, database and HTTP tests, builds, browser checks and CI belong to their respective implementation phases. The consumer contract stayed unchanged and both guides were compared. Roll back only the migration delta in settings, tests, dependencies, lockfile and documents. Reconcile the registry and CSVs and retain owner drafts.

- **Documentation handoff** The owner accepted I0.1.7, I0.1.8 and the Vitest migration after independent review. The test and audit results above belong to the previous run. This pass checked edition parity, JSON, links, identifiers, Markdown formatting, both consumer guides, debt, registry and Git status only. To roll back, revert only this session's documentation delta and remove the new English edition. Preserve the owner's staged work.

### History before migration

**Owner's interruption report** After I0.1.6 the quota ran out during review corrections and the two current steps. Eight files had changed. The API files were `package.json`, `src/config/environment.ts` and `test/environment.test.ts`. Root paths were `package.json`, `docs/backend.md`, `docs/frontend.md`, `scripts/check.mjs` and `scripts/check.test.mjs`. Three files were new, `docs/adr/0002-module-boundaries.md`, `scripts/boundaries.mjs` and `scripts/boundaries.test.mjs`. The Persian consumer guide draft, this document and the debt register were also present at the start of that session. The English consumer guide was missing.

**Previous local handoff** The three AGENTS.md files, README.md, I0.1 evidence in docs/registry.json and docs/tasks.csv were also synchronized. The English guide was added. That baseline had 14 modified and 7 new files. The lockfile, IDs, docs/api.csv, design and historical tracker were unchanged. All 84 operations were planned with all delivery flags off. There were no live HTTP features, UI or changes to permissions, accessibility or SEO. Risks included exposing settings, unauthorized dependencies and inaccurate progress reporting.

### Dependency security review history for I0.1.7 and I0.1.8 on 2026-12-31

- **Owner report** Relocation was complete. Frozen installation at the new location succeeded and all 209 tests passed. The online audit reported 5 moderate and 1 low development advisories, zero known production vulnerabilities and only glob 10.5.0 deprecated. The owner did not report an empty-cache install.
- **Independent rerun** With the handoff versions, `pnpm audit` and `pnpm audit deprecations` returned 1 with matching findings. `pnpm audit --prod` returned zero. GHSA-ph72-6qx5-m2gq and GHSA-w4g8-mp59-hhc3 were added as TD-007 and TD-008 in the [debt register](technical-debt.en.md). TD-001 through TD-004 were also open. TD-005 tracked deprecation and TD-006 tracked ESM separately.
- **Technical result** No compatible fix was found for the parents of Jest 30.5.2. ts-jest 29.4.16 retained the glob and minimatch paths. In temporary copies, node:test with tsc and Vitest 5.1.2 with V8 coverage without SWC both passed frozen installation and all three audits. The separate SWC route stopped because its build script lacked permission. The register records the comparison, small experiments and acceptance criteria.
- **Decision at that time** Vitest without SWC was proposed for the API. The owner's migration decision was pending. Dependencies, lockfile, build policy, minimum release age, global settings and tests stayed unchanged. Acceptance and deferral were unapproved. The findings remained active. This review involved no behavioral change or code correction cycle.
- **Evidence on the existing tree** The main installation was not repeated. Typecheck, lint, format:check, test, test:coverage with a temporary output path, registry:test, registry:check, boundaries:check, both direct script tests in section 8, CSV verification, peers check and audit engines passed. The count from `node --test --test-isolation=none scripts/*.test.mjs` included 89 registry and 52 boundary tests. With 68 Jest tests the unique total was 209. All four coverage metrics were at one hundred percent for environment.ts alone. Regenerating CSVs in a temporary copy gave identical output. Git diff checks passed.
- **Scope and rollback** The review concerned development tools only. Backend, web, contract, registry and decision 0002 were unchanged. Both guides were compared for sections, links, fields, examples, errors and migration steps. Both live indexes were empty. Builds, NestJS, database, HTTP and browser tests and CI were still unconfigured. Roll back only that review's changes to this document, the register and the review lines in both guides. Preserve earlier evidence and owner drafts.

### Focused I0.1.7 and I0.1.8 review before the successful online audit

- After the drive change, the repository root was reconciled with history, Git status and four earlier handoff items. Before fixes, 189 tests passed in that run. Operations, IDs, statuses, registry values and the lockfile stayed unchanged. Both regenerated CSVs matched the originals in a temporary copy.
- Temporary tests exposed 9 boundary and 8 registry failures before fixes. Module names and nested directories named after layers caused false rejections. An unlinked directory target bypassed the check. Both cases were checked with the TypeScript resolver, checkImports and the CLI. Dot path segments, fenced examples and duplicate acceptance IDs were also addressed. After correction and refactoring, 52 boundary and 89 registry tests passed. With 68 unit tests the unique total was 209.
- Installation on the relocated tree initially encountered a store mismatch and a state write error. With a temporary lock location and the previously recorded store as shown below, the frozen command returned zero with a read-only workspace state warning. The old store was no longer accessible. A separate install from the current inputs without node_modules stopped on proxy DNS during downloads. A clean install and fresh downloads were still unverified then. For coverage in a read-only environment use `--coverageDirectory` with a temporary path.
- All three audits again stopped on DNS errors. The next action then was to rerun them with authorized access and check current parent versions. No deferral was recorded. The corrections affected development tools only, with no consumer contract, authorization, UI or SEO impact.
- Rollback covered only that review's changes to the four script files, README, decision 0002, both consumer guides, the debt register and this document. Keep previous edits. No data migration was required.

### Earlier execution history and rollback before the focused review

- The shell initially used Node 24.14.0. Following [README](../README.en.md), `nvm use` and prioritizing `.tools/bin` in the session PATH enabled Node 26.15.1 and pnpm 12.31.0. The earlier internal database error did not recur with the same message. Installation initially failed with `ERR_PNPM_STORE_DIR_OPEN_OPERATION_LOCK` and a read-only filesystem. An empty cache also required DNS. For the existing tree the subshell below temporarily selected a lock location and the store from the installed tree. Versions and security policy stayed fixed. This demonstrated installation on an existing tree with a valid cache. A fresh install was still unverified at that point.

```sh
nvm use
export PATH="$PWD/.tools/bin:$PATH"
(
  export XDG_RUNTIME_DIR="$(mktemp -d)"
  export PNPM_CONFIG_STORE_DIR="$(node -p "require('path').dirname(JSON.parse(require('fs').readFileSync('node_modules/.modules.yaml')).storeDir)")"
  pnpm install --frozen-lockfile --strict-peer-dependencies
)
```

- The baseline with project versions had 14 registry and 3 boundary tests passing, 43 of 44 Jest tests passing and 5 files failing formatting. Type checking, lint, boundaries and CSV consistency passed. The draft already covered the four reported negative connection inputs. Initial red evidence for those fixes was unavailable. The freeze test mistakenly expected Reflect.set to throw. Its false return and the unchanged value were tested.
- The new red run showed 14 validation failures, 12 boundary failures, then 4 more direct dependency gaps and 10 registry failures. T99 in prose was mistaken for a row definition. Tests used memory and temporary trees. After fixes and refactoring, detailed counts came from `node --test --test-isolation=none scripts/*.test.mjs`.
- At the previous handoff all section 8 commands except online audits passed. `pnpm test` included 80 registry, 41 boundary and 68 unit tests. `pnpm registry:test` ran the same 121 Node tests. `pnpm test:unit` and `pnpm test:coverage` each ran the same 68 Jest tests. All four V8 metrics were at one hundred percent only for environment.ts. Peer and engine checks, CSV generation with `node scripts/check.mjs` and read-only verification passed.
- The guides were compared for structure, fields, steps, errors, actions and links. Both live indexes were empty. Builds, web tests, PostgreSQL, browser tests, live OpenAPI comparison and CI were unconfigured. Simulated contract drift tested only the tool logic.
- **Blocker at the time** Proxy DNS blocked all three audits. Four development advisories matched the lockfile. Acceptance of TD-001 through TD-005 remained open. If the audit revealed no compatible solution, the owner was to decide on alternatives or explicit deferral with scope and deadline. TD-006 remained open for actual integration. No debt or extension was accepted.
- **Rollback** There was no migration or change to operational data. Before merging, isolate the step's delta against the session baseline. Revert only the relevant changes, preserving owner drafts in code, tests, commands, documentation and evidence. Regenerate and check CSVs from the reconciled registry. Replacing the whole tree with HEAD would lose drafts.

**Next steps after review and a new request** I0.1.9 covered PostgreSQL and Compose. I0.1.10 covered CI and documentation. I0.1.11 completed infrastructure acceptance. I0.2 and I0.3 then form the first web and API slice. Show the store name from server data on a Persian page, test outages and recovery, separate process health from database readiness, seed repeatably and provide a contract that consumer tools can import. These planning substeps should not become separate registry IDs without reason.

## 2. Source map and conflict resolution

| Question | Repository authority | How to use it |
|---|---|---|
| Scope and permission | Current owner instructions, `AGENTS.md` and app guides | Old data and examples confer no new authority. Clarify material conflicts. |
| Implementation | [Registry](registry.json), code, history, tests and evidence for the same version | Edit progress only in the registry. Service, consumer and contract statuses are separate. Implementation CSVs are outputs. |
| Rationale and order | [Roadmap](roadmap.en.md), [acceptance](acceptance.en.md), decisions in `docs/adr/` | Record context, options, rationale, consequences and reversal conditions for new decisions. |
| Contract and consumer experience | [Backend](backend.en.md), [web](frontend.en.md), [filters](filters.en.md), [Persian](backend-integration-guide.md), [English](backend-integration-guide.en.md) | Once built, behavior, contract tests and OpenAPI for the same version must agree. Discrepancies block acceptance. |
| Deferred work | [Technical debt register](technical-debt.en.md) | A finding, owner-approved deferral and evidenced resolution are distinct states. |
| Design origins | [Demo start](translations/START-HERE.en.md), [handoff](translations/Novara-Handoff.en.md), [matrix](scope-5.5.csv), [implementation plan](Novara-Implementation-Plan.html) | Preserve historical files and their statuses as design and decision records. |

Use this guide and the specific authority for each subject. For details, `docs/design/inventory.csv` lists all 80 initial sections and `docs/design/release.csv` defines launch scope. `docs/design/tasks.csv` records historical design and implementation work and differs from `docs/tasks.csv`. The baseline registry lists the path, role, purpose and consumer of all 84 initial operations. Counts here are historical snapshots, with room for future growth.

[Persian](project-context.md) and [English](project-context.en.md) are two editions of one authoritative handoff. Start with Quick Resume in the appropriate edition. Prefer English for AI onboarding when suitable. Update both in the same change. Before handoff compare structure, meaning, JSON, status, decision history and rationale, test evidence, blockers and next action. Check discrepancies against code, tests, approved decisions and relevant evidence. Report unresolved differences. A translation alone grants no authority for a new decision.

## 3. Product rules and launch decisions

- The working name Novara identifies a general physical goods store in Iran with one seller, fewer than 100 initial products and two or three operations staff. Possible future software sales alone do not require a marketplace or multitenancy. Each phase delivers an outcome that can be accepted.
- Direct sales are allowed for stocked items and confirmed supply. Uncertain supply requires an inquiry and manager approval for that variant. Users sign in at checkout with a mobile number and one-time code. Preserve the guest cart and form. Repeated merging must not increase quantities.
- Categories form a multilevel acyclic tree. Attributes have an ID, type, unit and range. Child categories may adjust inherited attributes. Count filters across all results before pagination. Use OR within an attribute and AND across attributes. Color, size, price and availability must match the same variant.
- Even a simple product has a sellable identifier. Model name and color can be optional. The direct link, image, purchase limit, availability, price and cart line refer to the same variant. Optional introductions and illustrated descriptions and a borderless specifications table are design details. Images and titles in both carts open the correct model.
- A cart creates no reservation. The server rechecks prices and quantities. Customer confirmation reserves all items together and records a purchase snapshot. Store integer rials, send numeric strings with unit IRR in the API and display exact tomans on the web.
- Orders, reservations, payment attempts and shipments have separate states. The configurable 15-minute default expiry alone cannot release a reservation with an ambiguous payment. Shipping and new payments stay paused. Repeated confirmation has one financial effect. Success after release triggers reconciliation.
- Launch includes one warehouse, one online gateway, one standard shipment, manager and operations roles and traceable manual returns. Refunding and restocking saleable goods are separate. Mixed wallet payments, installments, reviews, ratings, pickup and express shipping are outside the initial scope.
- Historical rows 10 and 11 say “prototype only”. The implementation plan I3.1, API-039 and row 80's summary include basic search and dynamic filters at launch. Advanced search was postponed.
- Actual providers, rates, domain, store identity, sales and return policies and publication content still require decisions based on current conditions. Design approval grants no purchasing or deployment authority.

- Late sign-in preserves guest shopping and cart context. Email and password login was dropped. Addresses can be saved and edited at checkout. A separate address book follows the core release.
- For “black XL”, black M combined with white XL must fail. Count unique products eligible under the other filters for each option. Allow removal of a zero-result selection, use base units and restore search state from the URL.
- Quotes expire. Changes in amount, shipping fee or capacity require renewed confirmation. The idempotency key is scoped to identity, operation and input. Identical retries return the same result. Changed input under the same key conflicts. Acquire capacity in a fixed order, record all lines atomically and snapshot recipient and prices to prevent overselling and historical changes.
- Contact the gateway outside the transaction. Reconcile amount, unit, ID and result with the provider on the server. Browser return alone cannot establish success. Returned quantities cannot exceed deliveries and refunds cannot exceed the remaining paid balance. Keep internal notes out of public status.

### Q01–Q08 decisions

| Reference | Basis for continuation | Remaining decisions or checks |
|---|---|---|
| Q01 and Q02 | The owner chose C for both mixed sourcing and sign-in at checkout. | Test supply confirmation for the same variant and return without a second merge. |
| Q03 | The 5.5 proposal uses standard nationwide shipping, an adjustable flat fee and support referral for special loads. | Decide actual fees, times, regions and exceptions before integration. Demo prices and cities carry no sales authority. |
| Q04 | Proposed rules allow same-cost address changes before dispatch, manager review for differences, direct cancellation before preparation and manager review thereafter. After dispatch use the return process. | Test permission for every transition and server handling of races with dispatch. |
| Q05 | Partial return case with quantity, reason, inspection, independent stock decision and refund receipt. | Decide actual costs, deadlines and refund method before launch. |
| Q06 | One gateway, warehouse and shipment, two staff roles, minimal account and guest shopping until checkout. | Only the owner can expand scope. |
| Q07 | Two apps in one repository, modular monolith, local PostgreSQL and planned Prisma, integer rials in storage and tomans on display. | Verify actual installation and versions against the lockfile and ADR. |
| Q08 | The default reservation is 15 minutes and configurable. Release once after definitive failure and recheck before another attempt. | Review the operational value before I5 and reconcile gateway responses in I6. |

## 4. Architecture and working methods

- Reports and handoffs are in Persian. Code and identifiers are English. Put precise English comments beside every handwritten application logic line. Document public contracts in code. Generated files and formatting-only lines are exempt from line comments.
- Deliver the smallest testable slice from API to UI with Red → Green → Refactor. Start each bug fix with a regression test. Record tests run and omitted, rollback, contract changes and acceptance evidence.
- The pnpm workspace includes apps/api and apps/web. The latest reported versions are Node.js 26.15.1, pnpm 12.31.0 and TypeScript 6.0.3. Both apps are planned on the host. PostgreSQL runs in Docker Compose with named storage. Check compatibility for tools and versions yet to be installed.
- NestJS uses a Modular Monolith with Clean Architecture and proposed selective DDD, particularly for reservations, orders, payments and refunds. Each module owns its writes. Dependencies follow delivery → application → domain. Infrastructure implements application interfaces. Domain stays independent of NestJS and Prisma.
- Use a versioned API, separate input and output DTOs, validation, RFC 9457 errors, request IDs, sanitized structured logs and separate histories for sensitive actions. Check role, ownership and permission for each action on the server. Test repeated requests and inventory contention.
- The UI uses Next.js App Router, shadcn/ui and Tailwind, prioritizing Server Components, an OpenAPI-generated client and isolated app internals. Criteria include Persian RTL, keyboard use, mobile layout, recoverable forms, initial HTML, canonical URLs, structured data and prevention of public caching of personal information.
- docs/registry.json is the editable progress source. Generate implementation CSVs from it. Record backend, consumer and contract status separately. Keep IDs stable. docs/design is project history.

- Identity and Customers own sessions and profiles. Store and Catalog own presentation and variants. Inventory owns capacity. Cart and Checkout coordinate. Orders own purchase snapshots, Payments own attempts and Shipping and Returns own tracking and inspection. Avoid imposing domain classes or generic repositories on simple operations. Consider service separation only after an observed need.
- The target layout is `apps/api/src/modules/<module>/{domain,application,infrastructure,delivery}`. Application is independent of delivery and concrete infrastructure. Domain is independent of all three other layers. Wire implementations in the composition root. Only the contract-generated client and wire types can carry contract code across apps. Direct web access to the database, internal DTOs and shared business models are forbidden.
- The proposed contract uses `/api/v1`, string IDs, UTC times, `data` and `meta`, `application/problem+json` with `code` and `requestId`, page limits and `X-Request-Id`. Verify each against real operations. Registry roles are `public`, `guest`, `user`, `staff`, `manager`, `ops` and `gateway`. `ops` means restricted monitoring, distinct from staff operational access.
- The same-origin session design includes secure cookies, origin and CSRF checks, session ID rotation at login, rate limits and single-use codes. Provide a validated local destination for 401, review for 409, retry timing for 429 and a status lookup before retrying an unknown outcome.
- Public pages require indexable initial content, a title, canonical URL, image dimensions and alternate text, structured data matching price, pagination links and a sitemap policy. Search and unlimited filter combinations default to noindex. Prevent public caching of private data. Acceptance includes widths 360 and 1280, keyboard and screen reader, Persian and Latin digits, focus restoration and network failure.

### Owner's collaboration preferences

For every phase, implementation task, architectural decision, planning discussion and independent review, recommend the model name and reasoning level separately for Codex and for the next planning or review conversation. Briefly justify each choice. Consider complexity, architectural significance, security sensitivity, implementation error risk, required verification accuracy, context size, token consumption and cost. Consider all available levels from Light through Medium and High to Extra High. Prefer the least costly combination that meets engineering quality and accuracy requirements. Adapt to available models and current capabilities across models, sessions, conversations and tools. These recommendations do not change settings. Read only relevant context, keep reports concise and suggest an English Conventional Commit message.

The table preserves initial recommendations. Reassess the model and level for each phase.

| Situation | Planning chat | Codex | Initial rationale |
|---|---|---|---|
| I0 and review at the time | High | High | Verify version consistency, boundaries and multiple tools. |
| I1 | High | Extra High | Session and ownership errors require extensive negative tests. |
| I2 | High | High | Variant and inventory rules span multiple areas. |
| I3 | Medium | High | The route is clear and filters and HTML require verification. |
| I4 | High | High | Cart merging and review must be repeatable. |
| I5 | Extra High | Extra High | Reservation contention and atomic rollback carry high risk. |
| I6 | Extra High | Extra High | Unknown financial outcomes and duplicate effects are sensitive. |
| I7 | High | Extra High | Refunds, stock and permissions need coordinated checks. |
| I8 | High | Extra High | Live integration, recovery and deployment have costly failure modes. |
| R1 | Extra High | High | Release authorization is sensitive and execution follows a bounded checklist. |
| Narrow planning decision | Medium | Light | Clear options and a short check justify lower cost. |
| Small implementation request | Light | Medium | Clear criteria allow focused testing. |
| Cross-module decision or implementation | High | High | Contract risk justifies additional review. |

The earlier conditional recommendation for I0.1.9 after authorization was GPT-6 with High for Codex to check persistence, isolation and rollback, and GPT-6 with Medium for the next planning conversation to summarize evidence at lower cost. Reassess both choices for each request. Higher reasoning does not replace permission for financial or irreversible actions.

### Security and maintenance in the implementation plan

Define action, object and field authorization, resource limits, file validation, permitted content, parameterized queries and dependency outage behavior for each feature. Price, role, inventory, order and refund changes require actor, target, reason and time. Operational logs contain sanitized data and correlation IDs only. Raw requests, personal addresses and credentials are forbidden. Set frequency, owner, retry limit and alerts for expired code cleanup, reservation release, payment reconciliation, media and backups. Document data and file recovery results and version rollback before launch.

## 5. Visual references and prototype limits

- [Storefront 5.2 R7](design/prototype/Novara-Signature-5.2-R7.html) is the customer experience reference. Preserve RTL, light surfaces, teal, prominent images, bottom mobile navigation, quick view, color and model selection with image changes, mini and full carts, inline help and return to shopping. Quantity controls are on the left of the row and quantity one offers removal.
- [Administration 5.3 R7](design/prototype/Novara-Admin-5.3-R7.html) shows login, work queue, category, catalog, variant, order, finance, returns and permissions. Use the filename and content as the reference. The old tab still says R1.
- [Integrated 5.4 R1](design/prototype/Novara-Integrated-5.4-R1.html) shows integration within one session. Test order 140501 for NV-01-01-01 totaling 3,360,000 tomans with tracking NV45001 is the design acceptance path. Synchronization between admin inventory and new purchases is incomplete in the prototype.
- [Launch 5.5](design/Novara-Launch-5.5.html) defines development scope. The storefront builder, mixed payments, wallet, reviews, ratings and other demo features have no automatic implementation or release approval. Keep inactive icons, demo accounts, sample data and hardcoded codes out of the product.
- The archive review matched 45 storefront groups, 12 admin groups, 5 integrated storefront groups and one shared journey against `docs/design/qa/` outputs. Simulation and visual review of an adapted copy at three widths cannot replace real browser and service acceptance.

Visual review recorded 39 storefront, 18 admin and 15 integrated frames at each of 360, 768 and 1280. Three admin form frames at 360 differed by one pixel in width. During web acceptance, retest this, bottom form controls, comparison access and fixed bars obscuring purchase actions on a real device. The old Qt browser with an adapted prototype cannot establish a design defect or accessibility compliance.

## 6. Initial order and objectives

These tables are a navigation snapshot of plan 5.5. Change status only in the registry. Check current criteria against the [roadmap](roadmap.en.md).

| Phase | Tasks in registry order | Operations | IDs |
|---|---|---|---|
| I0 | Technical choices, web foundation, service foundation | 3 | API-001 to API-003 |
| I1 | Login and session, account and roles | 10 | API-004 to API-013 |
| I2 | Categories and attributes, sellable models, pricing and inventory | 23 | API-014 to API-036 |
| I3 | Listing, product, content and web discovery | 8 | API-037 to API-044 |
| I4 | Cart and identity, review | 6 | API-045 to API-050 |
| I5 | Recipient and shipping, placement and reservation, order view | 10 | API-051 to API-060 |
| I6 | Payment attempt, reconciliation, receipt and stock | 7 | API-061 to API-067 |
| I7 | Preparation and shipping, case handling | 17 | API-068 to API-084 |
| I8 | External services, deployment, operations and content | 0 | No new operations |
| R1 | Acceptance, controlled sale, release record | 0 | No new operations |

| ID | Slice | Initial objective | Scenarios |
|---|---|---|---|
| I0.1 | Technical choices | Record Q07 decisions. Check and pin compatible stable versions at startup. Prepare secret-free sample configuration. | T12 T14 |
| I0.2 | Web foundation | Build the RTL shell, fonts, colors, buttons, inputs and error display with Next.js and shadcn/ui according to the design. | T12 T14 |
| I0.3 | Service foundation | Set up NestJS, data access, initial migration, sample data, health checks, testing and automated builds. | T12 T14 |
| I1.1 | Login and session | Implement code request and verification, errors, expiry, resend, attempt limits and logout on web and service. | T03 T10 |
| I1.2 | Account and roles | Implement data ownership, manager and operations roles, sensitive change records and access denial. | T03 T10 |
| I2.1 | Categories and attributes | Build the category tree, text brand, shared and specific attributes and admin view. | T01 T02 T10 |
| I2.2 | Sellable model | Implement creation, editing, images, description, optional labels, unique identifier, publishing and suspension for each model. | T01 T02 T10 |
| I2.3 | Price and inventory | Store private purchase price, sale price, quantity changes with reasons, Q01 supply method, request approval and preparation time. | T01 T02 T10 |
| I3.1 | Listing | Build home, category paths, cards and lists, search and active filters per D4 using published data. | T01 T02 T12 T13 |
| I3.2 | Product | Connect model selection, gallery, availability, timing, price, inquiry and direct URL. | T01 T02 T12 T13 |
| I3.3 | Content and web discovery | Add stable URLs, titles, images, page text, canonical URLs and sitemap. Keep test data out of public releases. | T01 T02 T12 T13 |
| I4.1 | Cart and identity | Implement add, update, removal, line totals, counter and guest cart transfer at login. | T01 T02 T03 T04 |
| I4.2 | Review | Refresh price and stock from the service and explain discrepancies, quantity limits or unavailability. | T01 T02 T03 T04 |
| I5.1 | Recipient and shipping | Connect the form, destination, validation, rates, preparation time and confirmable summary. | T02 T04 T05 T06 T10 |
| I5.2 | Placement and reservation | Validate prices and quantities, create the order once and reserve all lines together. Define expiry and release for orders without active payments. | T02 T04 T05 T06 T10 |
| I5.3 | Order view | Record model name, quantity, amount, fee, time and address on the order. Build the customer view and admin list from that record. | T02 T04 T05 T06 T10 |
| I6.1 | Payment attempt | Record each attempt's ID, order, amount, unit, status and reference ID. Show results based on server verification. | T05 T06 T07 T08 |
| I6.2 | Reconciliation | Handle cancellation, definitive failure, interrupted return, late responses and unknown status in the service and both views. | T05 T06 T07 T08 |
| I6.3 | Receipt and stock | After a definitive result, implement receipt, conversion of reservation to sale or permitted release and rechecking before another attempt. | T05 T06 T07 T08 |
| I7.1 | Preparation and shipping | Implement list and filters, details, assignee, shipping code and permitted states. | T08 T09 T10 T11 |
| I7.2 | Case handling | Implement permitted address changes and cancellation, manual return and refund outcome recording and item disposition. | T08 T09 T10 T11 |
| I8.1 | External services | Connect SMS and one gateway with provider documentation in an authorized environment. Separate the sample flow from live use. | T03 T05 T06 T07 T08 T10 T12 T13 T14 |
| I8.2 | Deployment | Prepare environment settings, domain, secure connectivity, key management, error logging, independent backups, test recovery and version rollback. | T03 T05 T06 T07 T08 T10 T12 T13 T14 |
| I8.3 | Operations and content | Review price, stock, images, terms, support, shipping rates and regions and the follow-up role. | T03 T05 T06 T07 T08 T10 T12 T13 T14 |
| R1.1 | Acceptance | Run essential tests, fix blockers and identify the rollback version. | T01 T02 T03 T04 T05 T06 T07 T08 T09 T10 T11 T12 T13 T14 |
| R1.2 | Controlled sale | With owner approval, check a limited purchase, transaction reconciliation, shipping, tracking and follow-up under real conditions. | T01 T02 T03 T04 T05 T06 T07 T08 T09 T10 T11 T12 T13 T14 |
| R1.3 | Release record | Record version, limits, how to stop sales, backup status and the first buyer's feedback. | T01 T02 T03 T04 T05 T06 T07 T08 T09 T10 T11 T12 T13 T14 |

### Acceptance scenarios at handoff

For implementation references or new tests use the [acceptance source](acceptance.en.md). This historical snapshot is for human reference only.

| ID | Scenario | Expected result |
|---|---|---|
| T01 | One product with two models and different prices, selected from a direct link | Model, image, purchase limit, price and receipt agree. |
| T02 | Select an unavailable model or uncertain supply from a card, details or previous order | Alternative purchase routes are blocked. Inquiry remains distinct from confirmed sale. |
| T03 | Wrong or expired code, resend, login and return | Cart and form survive and merging does not duplicate quantities. |
| T04 | Price change or reduced quantity between cart and placement | Show the difference and a clear action. No change is finalized without customer awareness. |
| T05 | Multi-item cart, Persian digits in an address, invalid destination and fee change | Cost, timing and total are known before payment and invalid destinations are blocked. |
| T06 | Double submission and two customers competing for the last unit | One successful allocation with no duplicate order or partial reservation. |
| T07 | Interrupted return after payment, lookup and late response | The order number is traceable and a second payment stays blocked until resolution. |
| T08 | Definitive failure, next attempt, wrong amount and repeated success response | Record success only for the correct amount. No duplicate sale or final receipt. |
| T09 | Preparation, permitted address change, dispatch recording and delivery | Manager and customer see the same status and code. Forbidden actions are blocked after dispatch. |
| T10 | A customer acts on another person's order or operations staff act on price | Enforce permissions in UI and service. Keep private data confidential. |
| T11 | Cancellation, partial return and repeated result recording | Process only approved goods and amounts. No duplicate stock increase or refund. |
| T12 | Narrow screen, desktop, keyboard, weak connection and error | The customer sees the next action and can readily recover the form and cart. |
| T13 | Enter from a product page, read terms and return to checkout | Provide a valid link, usable contact and consistent product and shipping information. |
| T14 | Restart, restore backup and roll back a version in testing | Sample data can be reconciled. The sales environment has no active demo login or payment path. |

## 7. Decision and transfer history

ZIP packages outside the repository were checked. The (1) version in the conversation archive matched the repository HTML plan. All 20 shared design files in each of Full and Starter matched the repository. The chronology below is reported history. The full conversation and visual tests were not repeated. The original sources were `Novara-Conversation-Archive.zip` with the conversation text, `Novara-Implementation-Plan (1).html`, `Novara-Transfer-5.5-Full.zip` and `Novara-Starter-5.5.zip`. Full preserves history and design tests. Starter was the repository starting point. The 20 common references were checked. Older 5.1 versions and intermediate 5.2 and 5.3 reviews are historical only. Some older images and attachments were described only. This document preserves material decisions without raw conversations, personal data or missing attachments.

There were 42 user and 46 assistant rows. 82 had text. Rows 16, 29, 32, 49, 60 and 79 lacked conversation text. Similar requests in rows 59 and 61 are preserved separately.

| Rows | Subject |
|---|---|
| 1 to 4 | Fifth design and first ten corrections to 5.1 |
| 5 to 12 | Removal of email and password, profile, gallery, category menu, mixed payment, reviews and color |
| 13 to 17 | Acceptance of 5.1 R5 and move to 5.2 |
| 18 to 23 | Sales model, supply, customers, potential commercialization and 80-section inventory |
| 24 to 27 | Outcome-based phases and two C choices for supply and checkout login |
| 28 to 35 | Variants, prices, destination, shipping and payment result |
| 36 to 40 | Help, retaining purchase context and final acceptance of 5.2 R7 |
| 41 to 47 | Roles, catalog, color and image, purchase limit and category tree |
| 48 to 54 | Illustrated content, optional model, filtering, order operations and shipping |
| 55 to 58 | Reconciliation, returns, integration and proposed 5.5 scope |
| 59 to 62 | Acceptance of technical direction, engineering rules, DDD and implementation plan |
| 63 to 68 | Collaboration, owner's environment and transfer packages |
| 69 to 74 | Starter selection, reference locations and start of audit |
| 75 to 78 | Tool reasoning levels and commit message format |
| 79 to 82 | Attachment without text, audit summary, project location and Node version review |
| 83 to 84 | Environment, versions and repository setup plan |
| 85 to 86 | I0.1.2 through I0.1.4 report and quality and testing tools plan |
| 87 | Next two steps, settings, tests, four reported files and open issues |
| 88 | Code review and proposal to continue through I0.1.8 |

### After the archive and earlier evidence

| Stage | Decision or evidence | Implications |
|---|---|---|
| Starter | 5 initial tests ran in an archive copy. Regenerated CSVs matched. | This establishes only the archive state. |
| Through I0.1.6 | A dedicated environment, workspace, shared lockfile, first ADR, read-only registry checks, independent configuration, strict TypeScript, ESLint, Prettier and Jest were reported. 6 registry and 37 environment tests reportedly passed. | The reported 100% coverage concerned configuration logic alone. Use current execution counts. |
| 11.1 | The general direction was accepted. Review corrections, boundaries and registry work began. Node 24.14.0 in the shell and a pnpm internal database error were reported. | Reconcile with the correct versions and actual execution. Do not assume audit success or completion. |
| 11.2 | The owner requested an independent consumer guide, a debt register and sole deferral approval authority. | No deferral approval was reported in this transfer. |
| Request completion | The owner requested equivalent Persian and English guides and a chat-independent handoff at every step. The owner chose to commit after completing the interrupted work. | Root and app rules should link to this workflow. |

## 8. Continuation and handoff for each step

1. At startup compare the branch, `git status --short --branch`, unstaged and staged changes and new files with the current summary. Derive progress evidence from registry, code and tests. On interruption, record the first executable action for the next person.
2. Define acceptance, role, UI surface, likely failures and rollback. Separate Red, Green and refactoring evidence. Preserve existing work when reproducing a red test. Add a regression test for new defects.
3. Read versions from `.nvmrc`, `packageManager`, `engines` and local tools. Global changes, data deletion and speculative installs are forbidden. For this implementation slice, check the following commands and record actual counts, errors or reasons for stopping. Undefined commands cannot count as successes.

For documentation-only changes, run the relevant document and Git checks and retain previous evidence with its date.

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile --strict-peer-dependencies
pnpm typecheck
pnpm lint
pnpm format:check
pnpm test
pnpm test:unit
pnpm test:coverage
pnpm registry:test
pnpm registry:check
pnpm boundaries:check
node --test scripts/boundaries.test.mjs
node --test scripts/check.test.mjs
node scripts/check.mjs --check
pnpm peers check
pnpm audit engines
pnpm -r why glob
pnpm -r why minimatch
pnpm -w why minimatch
pnpm audit
pnpm audit --prod
pnpm audit deprecations
git diff --check
git diff --cached --check
git status --short
```

4. Review and update both Persian and English consumer guides together at every step. For no contract impact, change only the matching review entry with step ID and no-contract-change outcome. A date alone is insufficient. For related changes update chapters, indexes, fields, examples, errors and migration paths together. Record technical and semantic parity.
5. Review the debt register at each step. Shortcuts, knowingly introducing debt and extending a deferral require explicit owner approval. For unresolved findings explain impact, evidence, options and the required decision. Registration alone grants no acceptance.
6. Update section 1 and JSON in both editions after every step, including interruptions. Add dated decisions with task ID, rationale, constraints, consequences and review conditions. For scope or architecture changes also revise the relevant section and ADR. Remove obsolete instructions from current guidance. Exclude long reports, raw logs, secrets, connection strings, raw chat and real data from Git.
7. Deliver changed paths, tests run and omitted, registry and guide status, debt, rollback, blockers, owner decisions and first next action in Persian. Commits, pushes, purchases, deployments and irreversible changes require separate owner authorization.

### Recent decision history

| Date and step | Decision and rationale | Source and authority | Evidence and files | Impact or review condition |
|---|---|---|---|---|
| 2026-12-31, I0.1.7 and I0.1.8 | Owner's continuation instruction superseded the previous message. Stop before I0.1.9 and leave the commit to the owner for independent review. | Continuation request, items 1, 6, 8 and 9 | Three AGENTS.md files, guides and debt register | Bilingual maintenance is part of the task. Scope changes or deferral require a later explicit owner decision. |
| 2026-12-31, I0.1 review | Single-host input, no destination override in query and API ownership of test commands | Local correction under item 3, driver choice open | [Configuration](backend.en.md) and environment tests | Multiple hosts are restricted. Revisit with connection tests if the driver requires them. |
| 2026-12-31, I0.1.7 | Resolve using app settings in place of base settings alone. Local maintenance cost weighed against a new dependency. | Item 4 implementation for review | [Decision 0002](adr/0002-module-boundaries.en.md) | Evaluate a standard tool with the same tests if transitive graphs or precise conditional resolution become necessary. |
| 2026-12-31, I0.1.8 | Require a complete acceptance row instead of extracting every T reference to prevent prose from creating progress. | Item 5 implementation for review | [Acceptance](acceptance.en.md) and scripts/check.test.mjs | Change extraction and tests together if the row format changes. |
| 2026-12-31, focused I0.1.7 and I0.1.8 review | Use layer position instead of global search. Reject dot path segments and duplicate definitions and ignore fenced examples. | Independent review request, items 1 and 2 | scripts/boundaries.test.mjs and scripts/check.test.mjs | Simplicity comes with format constraints. Revisit tests after layout or acceptance format changes. |
| 2026-12-31, handoff | Separate model and level recommendations for execution and planning | Explicit owner preference in review item 4 | Collaboration preferences | Revisit for availability, risk and cost per slice. |
| 2026-12-31, I0.1.7 and I0.1.8 security | Keep the lockfile during review and propose Vitest without SWC for API because no compatible fix was available. | Owner requested evaluation without granting deferral or migration authority. | [Debt register](technical-debt.en.md) and three online audits | Revisit the remedy if a fixed parent ships or the owner decides. |
| 2027-01-01, I0.1.7 and I0.1.8 | Owner approved Vitest without SWC to remove vulnerable paths and retain test style. | Local API migration and completion review | [Decision 0003](adr/0003-api-test-runner.en.md), [debt register](technical-debt.en.md), 209 tests and three successful audits | Reproduce metadata or coverage failures and obtain an owner decision on rollback. |
| 2027-01-01, I0.1.7 and I0.1.8 handoff | Implementation and migration accepted after independent review. Synchronize both editions for continuity across models. | Owner instruction for pre-commit documentation | Both handoff editions, AGENTS.md and review package | Revisit both editions and recommendations when evidence or model capabilities change. |
| 2027-01-01, I0.1.9 | Pin PostgreSQL 17.12 and enforce TCP SCRAM including loopback for local development. | Owner request for PostgreSQL and Compose | [Decision 0004](adr/0004-postgresql-compose.en.md), authenticated SQL, recreation and restart | Reassess storage and restore before major upgrades. |
| 2027-01-01, I0.1.10 | Use GitHub Actions for the existing host with separate quality and database jobs. | Owner request and acceptance of I0.1.9 | [Decision 0005](adr/0005-github-actions.en.md), local checks and cleanup | Verify the hosted run after the owner pushes. Revisit on platform changes. |
| 2027-01-01, I0.1.11 | Close I0.1 after local and hosted verification. | Owner request for foundation acceptance | [Acceptance record](foundation-acceptance.en.md), registry and CI run 53168867888 | Reassess if evidence diverges from the delivered revision. |
| 2027-01-02, I0.1.11 | Require paired Markdown updates to preserve continuity across languages. | Owner instruction before commit | [Inventory](documentation.en.md) and AGENTS.md | Reconcile both editions with the authoritative evidence on each change. |

### Starting a new session

> Read the root and relevant app rules, then Quick Resume in docs/project-context.en.md and the sources relevant to the owner's request. Reconcile reality with the last handoff. Report scope, open items and the first action in Persian. Work within the current request and synchronize both handoff editions, both consumer guides and the debt register before delivery.

### A. Development agent with direct repository access

Copy the following prompt for Codex or a similar agent.

> During onboarding, leave every file untouched. Read AGENTS.md, then docs/project-context.en.md starting with Quick Resume. Read applicable nested instructions and follow relevant authoritative references. Compare the actual branch, Git state, staged changes, local edits and new files with the registry, source and tests. Establish the owner's current authorization and preserve all changes. Assume no prior chat or external tools. Report status, material discrepancies, genuine questions and the first safe action in Persian. For every phase, implementation task, architectural decision, planning discussion and independent review, recommend a model name and reasoning level separately for Codex and for the next planning or review conversation. Briefly justify each choice. Consider all available levels from Light through Extra High. Choose the lowest-cost combination meeting engineering quality and accuracy requirements given complexity, architectural significance, security sensitivity, implementation error risk, verification accuracy, context size, token use and cost. Adapt to available models and current capabilities across models, sessions, conversations and tools.

### B. Planning or independent review without repository access

Provide docs/project-context.en.md, AGENTS.md, docs/registry.json, docs/technical-debt.md, applicable app rules, relevant engineering documents and the latest independent review package with the owner's current request. Copy the following prompt.

> Act as Novara's technical architecture advisor, implementation prompt author and independent reviewer. Start with Quick Resume in docs/project-context.en.md. Rely only on supplied files, evidence and current owner instructions. Assume no repository access, prior chat or external tools. Distinguish approved decisions, execution evidence, proposals and open questions. Report conflicts and missing evidence in Persian. Write an implementation prompt for authorized work with acceptance criteria, tests and rollback. For every phase, implementation task, architectural decision, planning discussion and independent review, recommend a model name and reasoning level separately for Codex and for the next planning or review conversation. Briefly justify each choice. Consider all available levels from Light through Extra High. Choose the lowest-cost combination meeting engineering quality and accuracy requirements given complexity, architectural significance, security sensitivity, implementation error risk, verification accuracy, context size, token use and cost. Adapt to available models and current capabilities across models, sessions, conversations and tools.

### Lightweight independent review package

At the end of each implementation step, create one small ZIP proportional to the work in a safe temporary location outside the repository. Preserve repository-relative paths. Include a manifest of modified, new and deleted files, Git revision and working tree status, a concise implementation and rollback summary and sanitized test and validation evidence. Include relevant changed and new files, tests and configuration, package manifests and lockfile when changed, both editions of the handoff and consumer guides, the debt register, relevant registry and generated trackers and applicable architecture decisions.

Exclude node_modules, .git internals, secrets, real environment files, credentials, customer data, coverage directories, build caches, unrelated binaries and unchanged historical archives. Avoid empty or misleading packages. Verify ZIP integrity and contents and give the owner the absolute local path. Keep the package local.
