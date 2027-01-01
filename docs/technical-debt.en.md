# Novara technical debt register

[فارسی](technical-debt.md)

Only the owner can explicitly approve deferral of a known fix. Development agents cannot accept debt or extend deadlines. Silence, tool limits, session end, green tests and general stage approval grant no deferral.

## Decision procedure

1. Fix issues within current scope with appropriate tests. Record evidence, scope, impact, remedy and proposed review time for unresolved issues.
2. If an immediate fix is impossible, keep the issue under open findings. Leave affected work incomplete until the owner's decision. Continue independent work.
3. Move the same ID to accepted deferrals only with explicit, traceable owner approval. Record date, rationale, authorized scope, mitigation, deadline and resolution criteria. Scope or deadline changes require fresh approval.
4. Upon resolution move the same ID and decision history to resolved with tests and the fixing version or change. Retain all history.
5. Review this register on every related change and before closing any task or phase. Reconcile changed status, evidence and deadlines in the same change. Report unchanged reviews.

## Open findings

The 2027-01-01 audit recorded no open findings. Real NestJS injection testing in I0.3 is a future acceptance criterion.

## Owner-approved deferrals

No explicit deferral approval was recorded in the handoff.

| ID | Description and component | Impact and risk | Mitigation | Owner approval date and reference | Reason and scope | Owner and deadline | Resolution criteria | Status |
|---|---|---|---|---|---|---|---|---|

## Resolved

| ID | History and prior decision | Fix, test and version evidence | Resolution date |
|---|---|---|---|
| TD-001 | minimatch resource use | Removed minimatch 9 and 10, retained 11.0.26 | 2027-01-01 |
| TD-002 | Traversal cancellation | Removed glob 10.5.0 and test-exclude path | 2027-01-01 |
| TD-003 | ignore pattern | Removed glob 13.0.7 from Jest reporter and configuration | 2027-01-01 |
| TD-004 | minimatch escaping | Only minimatch 11.0.26, above 11.0.8 | 2027-01-01 |
| TD-005 | Deprecated package | Removed glob 10.5.0 and deprecation audit exited zero | 2027-01-01 |
| TD-006 | Experimental Jest ESM | Removed Jest and VM flag, 68 Vitest tests and separate ESM test | 2027-01-01 |
| TD-007 | Child matching | Removed both glob versions and child selection paths | 2027-01-01 |
| TD-008 | Ignored paths | Removed both glob versions and traversal paths | 2027-01-01 |

The owner approved migration without SWC. Frozen installation and tests passed in the actual repository under [decision 0003](adr/0003-api-test-runner.en.md). `pnpm audit`, `pnpm audit --prod` and `pnpm audit deprecations` exited zero without findings. `pnpm -r why glob` and `pnpm -r why jest` showed no paths. `pnpm -r why minimatch` showed only ESLint tooling. Results apply to the locked versions and advisory database at execution time.

## Findings and assessment before the owner's decision

The table below retains status at registration. Final outcomes appear under resolved.

### Pre-migration audit on 2026-12-31

The owner reported successful frozen installation at the new location, 209 passing tests and online audit results. An independent run on the same tree with Node 26.15.1 and pnpm 12.31.0 matched all three results.

| Command | Exit | Result |
|---|---|---|
| `pnpm audit` | 1 | 5 moderate and 1 low development advisories. Four glob and two minimatch |
| `pnpm audit --prod` | 0 | Zero known vulnerabilities in current production dependencies |
| `pnpm audit deprecations` | 1 | Only glob 10.5.0 reported deprecated |

Exit 1 for those two commands reflected findings. The restricted DNS failure and earlier results remain in history. Deprecation and experimental ESM are separate from the six advisories. No finding had been resolved or deferred.

### Lockfile paths before migration

The 2026-12-31 review of I0.1.7 and I0.1.8 compared the earlier I0.1.6 report with the [lockfile](../pnpm-lock.yaml), [root package](../package.json), [test package](../apps/api/package.json), `pnpm -r why glob`, `pnpm -r why minimatch` and `pnpm -w why minimatch`. Six advisories matched the GitHub ranges. Exploitation in this project was unproven.

- **Path A** API Jest 30.5.2 leads to @jest/core, @jest/transform, babel-plugin-istanbul 8.0.0 and test-exclude 7.0.2. The latter brings minimatch 10.2.6 directly and minimatch 9.0.9 via glob 10.5.0.
- **Path B** Jest 30.5.2 through @jest/reporters, jest-config and jest-runtime of the same version leads to glob 13.0.7 and minimatch 10.2.6. ts-jest 29.4.15 also connects to Jest.
- **Root** ESLint 10.17.0, @eslint/config-array and @typescript-eslint/typescript-estree lead to minimatch 11.0.26 outside both advisory ranges. A and B are development paths. `pnpm -r list --prod --depth 0` showed no production dependencies. Customer requests cannot reach these tools in this version. Isolation and minimum release age leave the development flaw unresolved. No dedicated input restriction or package patch was applied.
- **Restricted run before authorized access** `pnpm audit`, `pnpm audit --prod` and `pnpm audit deprecations` stopped on proxy DNS with exit 1. The first two had `ERR_PNPM_AUDIT_BAD_RESPONSE`. The online run above superseded this incomplete result.

| ID | Component and evidence | Risk and mitigation | Remedy and required evidence | Review deadline | Status and owner decision |
|---|---|---|---|---|---|
| TD-001 | A and B, minimatch 9.0.9 and 10.2.6, [GHSA-g3hv-75wg-m249](https://github.com/advisories/GHSA-g3hv-75wg-m249) | CPU and memory usage with untrusted patterns, unmitigated | Compatible parent outside 7.0.0 to below 11.0.1 on every path, audit and tests | Before accepting I0.1.7 and I0.1.8 | Open, unapproved |
| TD-002 | A, glob 10.5.0, [GHSA-3g3m-2fjr-6pw4](https://github.com/advisories/GHSA-3g3m-2fjr-6pw4) | Traversal continues after cancellation, unmitigated. 13.0.7 is outside this issue | Remove vulnerable path with compatible parent, test cancellation and audit. 14.0.0 to 14.0.1 are also affected | Before accepting I0.1.7 and I0.1.8 | Open, unapproved |
| TD-003 | B, glob 13.0.7, [GHSA-qxr8-q827-836c](https://github.com/advisories/GHSA-qxr8-q827-836c) | Resource use processing ignore patterns, unmitigated. 10.5.0 is outside this range | Compatible parent using fixed glob from 14.0.6, pattern checks and audit | Before accepting I0.1.7 and I0.1.8 | Open, unapproved |
| TD-004 | A and B, minimatch 9.0.9 and 10.2.6, [GHSA-c859-jr93-m5j4](https://github.com/advisories/GHSA-c859-jr93-m5j4) | Wrong escape and file selection results, unmitigated | Exit 7.4.0 through 11.0.7 on every path, retest matching and audit | Before accepting I0.1.7 and I0.1.8 | Open, unapproved |
| TD-005 | Path A, glob 10.5.0 deprecated per lockfile and online audit. Earlier cache listed both versions. Current report did not list 13.0.7 as deprecated | Maintenance risk in development tools, unmitigated | Remove old path and rerun deprecation audit. Security advisories for 13.0.7 are separate | Before accepting I0.1.7 and I0.1.8 | Open, unapproved |
| TD-006 | [Jest ESM](https://jestjs.io/docs/ecmascript-modules), Node 26.15.1 and Jest 30.5.2 | Experimental VM Modules only in Jest. Integration compatibility risk remains | Independent dynamic import from CJS to MJS failed once without flag and succeeded once with flag and experimental warning. Real NestJS build and tests required | Flag necessity checked now. Verify compatibility during actual NestJS integration in I0.3 | Integration review open, no approved deferral |
| TD-007 | A and B, glob 10.5.0 and 13.0.7, [GHSA-ph72-6qx5-m2gq](https://github.com/advisories/GHSA-ph72-6qx5-m2gq) | Moderate. With `includeChildMatches: false` directory names can include children or suppress siblings. Unmitigated | Exit 10.4.0 through 15.0.4, first fix 15.0.5. Retest file selection and audit | Before accepting this review | Open, unapproved |
| TD-008 | A and B, glob 10.5.0 and 13.0.7, [GHSA-w4g8-mp59-hhc3](https://github.com/advisories/GHSA-w4g8-mp59-hhc3) | Low. `childrenIgnored()` can be skipped on a literal path prefix, extending traversal beyond expected limits. Unmitigated | Exit 9.2.0 to below 15.0.14, retest traversal scope and audit | Before accepting this review | Open, unapproved |

### Compatible upgrade assessment before migration

Using `pnpm view`, registry metadata and installed manifests on 2026-12-31, the latest stable Jest and all three parents on path B were 30.5.2. All required `glob ^13.0.6`. On path A @jest/transform leads to `babel-plugin-istanbul ^8.0.0`. Its latest 8.0.0 depends on `test-exclude ^7.0.1`. The latest allowed 7.0.2 requires `glob ^10.4.1` and `minimatch ^10.2.2`. Even out-of-range test-exclude 8.0.0 still requires glob 13 and minimatch 10.

- The two glob versions require `minimatch ^9.0.4` and `^10.2.2` respectively. To address all six advisories on new branches, every affected path must reach glob 15.0.14 or higher and minimatch 11.0.8 or higher or be removed. Available 15.0.20 and 11.0.31 are outside affected parent ranges.
- ts-jest 29.4.16 has peer ranges compatible with Jest 30 and TypeScript 6. Direct Jest and @jest/globals paths remain independent of this transformer. Simulated removal of ts-jest from installed graph roots retained both affected glob and minimatch versions. The six advisories did not justify the upgrade. V8 coverage was already active and alone leaves the graph intact.
- No compatible fix was found. If a fixed parent ships, first evaluate this lower-cost option across all paths with frozen installation, peer checks, audits and tests. Versions, lockfile, minimum release age and build policy stayed intact. No forced major override was applied.

### API testing options on 2026-12-31

[NestJS testing documentation](https://github.com/nestjs/docs.nestjs.com/blob/master/content/fundamentals/unit-testing.md) explains Vitest for new projects and runner-independent Nest testing. All three options support TestingModule, provider replacement and Supertest. Integration tests require startup and closure of app and connections, data isolation and real PostgreSQL transactions. NestJS was not installed.

| Criterion | Jest 30.5.2 | [node:test](https://nodejs.org/api/test.html) in Node 26.15.1 | Vitest 5.1.2 |
|---|---|---|---|
| TypeScript and ESM | ts-jest and separate type check, [experimental ESM](https://jestjs.io/docs/ecmascript-modules) with VM flag | Native ESM, [direct TypeScript execution](https://nodejs.org/api/typescript.html) insufficient for decorators. Manage tsc output, import extensions and source maps | Vite transformation and ESM, separate tsc check and injection metadata testing |
| Mocking and maintenance | Keep 68 tests, familiar API, experimental ESM mocks, two vulnerable paths | Built-in mock.method and mock.fn, experimental mock.module. Rewrite expect and test.each and manage compiled output for fewest dependencies | [vi.fn, vi.spyOn and vi.mock](https://vitest.dev/guide/mocking/modules.html), familiar expect and test.each, check isolation, mocks and reporting differences and maintain Vite |
| Coverage | Current V8, all four metrics complete for environment.ts | Experimental built-in coverage and LCOV, compare branches and thresholds with source | [V8 coverage](https://vitest.dev/guide/coverage.html) with matching plugin, compare mappings and metrics with baseline |

**Isolated experiments** Temporary copies of manifests and lockfile retained build and release policies. Three Jest dependencies were removed from API. Root tools stayed fixed. The baseline had 390 packages entries including platform variants. This count measures no security property. No project tests were migrated.

- **Node** 99 entries. In an ESM fixture tsc generated constructor metadata using experimentalDecorators and emitDecoratorMetadata. Two dependency invocation and mock.method tests passed. LCOV showed the mts file.
- **Vitest and @vitest/coverage-v8 both 5.1.2 with Vite 8.4.6** 169 entries. With API type settings and both decorator options enabled in the fixture, tsc and three tests for dependency invocation, vi.spyOn and design:paramtypes passed with built-in Vite transformation. V8 covered one of two branches. The fixture establishes neither real NestJS testing nor project coverage parity.
- Both used `pnpm install --offline --frozen-lockfile --strict-peer-dependencies`. Both removed glob, retained only minimatch 11.0.26 and passed all three audits above with exit zero.
- The separate [SWC route](https://github.com/nestjs/docs.nestjs.com/blob/master/content/recipes/swc.md#vitest) with unplugin-swc 2.0.0 and @swc/core 1.16.32 had a clean lock audit but frozen installation stopped at ERR_PNPM_IGNORED_BUILDS. No build permission was added.

**Proposal before owner decision** If migrating, prioritize Vitest without SWC for API only. It fits the NestJS direction and existing test style and removed both vulnerable chains in the fixture without new build permissions. Keep node:test for registry and boundary tools. Reassess node:test with tsc if real metadata transformation or coverage mapping fails.

**Proposed criteria at the time** After owner decision, verify preservation of all 209 tests and their meaning, all four environment.ts coverage metrics, types, boundaries, API command ownership, frozen installation and three clean audits on the actual change. Test NestJS integration before claiming compatibility with the real app. On failure revert only migration changes. Until criteria are met the six advisories and deprecation remain open. The assessment grants no migration or deferral authority.

### Review after relocation before online audit on 2026-12-31

The focused I0.1.7 and I0.1.8 review found unchanged lock paths and why outputs. Proxy DNS stopped all three audit reruns. A separate frozen install without installed dependencies failed during download. Current parent versions could not be verified live. TD-001 through TD-006, deadlines and owner decisions remained unchanged. No pin or lockfile change was proposed.

Keep customer data, connection URLs, tokens, credentials and confidential raw output out of this register.
