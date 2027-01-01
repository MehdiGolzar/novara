# 0001 — Project workspace and runtime

[فارسی](0001-project-workspace-and-runtime.md)

Accepted on 2026-12-27 for I0.1, steps I0.1.2 through I0.1.4

**Repository location update** The owner reported a successful frozen installation after relocation. The original location clause records the earlier decision. Current criteria are version compatibility, installation and testing in the owner's chosen location.

## Context

Novara will have a modular NestJS monolith and a separate Next.js app. The team must develop both on the host and review contract and consumer changes together. Other projects on this machine use different Node.js versions.

## Decision

- One pnpm repository contains three private packages, `novara`, `@novara/api` and `@novara/web`, with a single root `pnpm-lock.yaml`.
- Node.js is `26.15.1`. In each session `nvm use` reads the project version from `.nvmrc`. Keep NVM defaults and other versions intact.
- Root specifies `pnpm@12.31.0` via `packageManager`. Activate the local executable per the [setup guide](../../README.en.md).
- Choose module settings and dependencies independently per app. Share only types or a client generated from OpenAPI. Keep domain models and Prisma in the backend.
- Keep the repository on the current external drive. PostgreSQL will use Docker Compose and a named volume. Do not create files with real secrets in the repository or on the project drive.

## Alternatives considered

Separate repositories complicate coordinated contract and consumer changes. A global package manager and changing the NVM default may affect other projects. pnpm alone supports the two app packages without a separate build orchestrator.

## Rationale

One lockfile and exact versions simplify reproducible installation. Package independence allows framework compatibility checks at installation and build time. Prior work on the drive justified retaining it until a specific problem arose.

## Consequences

Activate the tools in each new session. Upgrade declarations, lockfile and tests together. The workflow in [decision 0005](0005-github-actions.en.md) checks boundaries. [Acceptance](../foundation-acceptance.en.md) records hosted verification. No data migration is involved. Roll back this step's changes and end the local session.

## Review criteria

Revisit the relevant choice for end of support, security fixes, reproducible installation or build incompatibility, or documented drive access or security problems. Change repository boundaries only for an actual release or independent ownership need.
