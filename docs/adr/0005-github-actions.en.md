# 0005 — Continuous integration with GitHub Actions

[فارسی](0005-github-actions.md)

I0.1.10 · 2027-01-01 · Independent review and hosted verification in I0.1.11

## Context and choice

The origin host is github.com. The [CI workflow](../../.github/workflows/ci.yml) runs on push, pull_request and workflow_dispatch on hosted ubuntu-24.04. GitHub Actions fits the host and supports pre-merge checks. Local runs help reproduce errors. Separate quality and PostgreSQL jobs have separate environments and limits of 20 and 10 minutes respectively. Isolation costs an extra checkout and runtime.

Under [GitHub security guidance](https://docs.github.com/en/actions/security-for-github-actions/security-guides/security-hardening-for-github-actions), permissions are limited to contents: read. Checkout leaves no credentials in Git. The workflow excludes pull_request_target, repository secrets, publishing, deployment and dependency caching. Use ephemeral hosted runners for untrusted PRs. Event inputs never enter shell commands.

## Versions and reproduction

Each action commit was matched against the official tag and the final target of annotated tags. Repeat this check and testing before upgrades.

| Action | Release | Commit |
|---|---|---|
| actions/checkout | [v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) | `3d3c42e5aac5ba805825da76410c181273ba90b1` |
| actions/setup-node | [v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0) | `8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce` |
| pnpm/action-setup | [v6.1.1](https://github.com/pnpm/action-setup/releases/tag/v6.1.1) | `73e46992e05b19abd31f2f3c20e0e7370d762115` |

setup-node reads [Node 26.15.1](https://nodejs.org/en/blog/release/v26.15.1) from .nvmrc. action-setup reads pnpm from packageManager in package.json and leaves installation to a separate step. Both versions are checked first. `pnpm install --frozen-lockfile --strict-peer-dependencies` preserves the lockfile and policies for minimum release age, integrity and build scripts. TypeScript 6.0.3 and other dependencies come from that lockfile. Automatic setup-node caching is disabled. [pnpm guide](https://pnpm.io/continuous-integration)

## Checks and failures

Root commands check types, lint, format, tests, coverage, registry and boundaries. Any failure fails the job. Registry checks are read-only. [Audit](../../scripts/ci-audit.sh) runs `pnpm audit`, `pnpm audit --prod` and `pnpm audit deprecations`. Known registry access errors are reported separately. Check connectivity and retry network failures. For advisories inspect the package and dependency path and register open findings. Diagnose tool failures from their reports. All three cases fail. No automatic fixes or debt acceptance. [Audit documentation](https://pnpm.io/cli/audit)

[PostgreSQL test](../../scripts/ci-postgres.sh) uses compose.yaml and image 17.12. An empty environment file, explicit Compose path, random project name and password, local port 55432 and preflight absence checks isolate it from development. After configuration and health checks authenticated TCP SQL must return 1. Wrong passwords must cause authentication errors. Exit cleanup is limited to the temporary project. If the port is busy leave the other process running and choose an isolated environment or free port for reproduction. After forced termination check resource names and labels first. [Decision 0004](0004-postgresql-compose.en.md) records persistence and recovery testing.

## Local verification

Checks used actionlint 1.7.12, YAML parsing and Bash syntax. Commands matched root scripts and IDs matched official tags. A fresh Git copy without local tools, node_modules or initial cache used the installed Node version checked against .nvmrc. pnpm was downloaded per README with SHA-512 verification. Metadata retrieval timed out on the first install. The second attempt succeeded with the same temporary store and policies. The lockfile was unchanged. This local check alone cannot establish GitHub Action execution.

The isolated database test passed with Compose 5.5.0. A deliberately false condition produced exit 1 on the second run. Both runs verified deletion of their container, network and volume. Mock audits separately reported registry failure and an advisory. Both exited 1 and ran all three commands. [Hosted verification procedure](../../README.en.md) follows authorized owner push.

## Hosted verification in I0.1.11

[CI run](https://github.com/MehdiGolzar/novara/actions/runs/53168867888) on main for `a740045c954913f2c80bf508a7b0587d04c16236` passed on the first attempt. Both jobs and audits passed. [Acceptance](../foundation-acceptance.en.md) records the GitHub API result.

## Review and rollback

As apps and features arrive add builds and real API, web, Prisma, database, OpenAPI contract and browser tests. Align criteria with the [roadmap](../roadmap.en.md). Reassess compatibility and permissions when hosting, caching needs or tool runtimes change. Revert only this step's workflow, two scripts and documentation changes. Reconcile registry evidence and regenerate CSVs. Preserve development data and external settings.
