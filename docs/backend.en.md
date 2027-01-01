# Proposed backend contract • I0.1

[فارسی](backend.md)

At the start and handoff of each step reconcile the [Persian](project-context.md) and [English](project-context.en.md) handoffs, the [debt register](technical-debt.en.md) and both consumer guides in [Persian](backend-integration-guide.md) and [English](backend-integration-guide.en.md).

I0.1 defines the private `@novara/api` workspace package. Local PostgreSQL runs with Docker Compose and a named volume. NestJS and Prisma setup, connecting the host service and generating OpenAPI remain future work. [Infrastructure decision](adr/0001-project-workspace-and-runtime.en.md)

## I0.1 environment settings

`validateEnvironment` in `apps/api/src/config/environment.ts` accepts an explicit object and creates a fresh `ApiEnvironment`. It neither reads nor modifies files or process environment. The [local example](../apps/api/.env.example) contains no credentials. Tests require no copy.

| Required key | Contract |
|---|---|
| `NODE_ENV` | One of lowercase `development`, `test`, `production` |
| `API_PORT` | Decimal string from 1 to 65535 without spaces, signs or leading zero. Output is numeric |
| `DATABASE_URL` | `postgresql://` or `postgres://` with one TCP host and one database name in one path segment, no fragment and valid UTF-8 encoding. An explicit port must be valid and nonzero |

The first error reports key and expected format. Keep input values, connection string and the entire object out of logs and web. Unrelated settings are discarded. The output is frozen and readonly. This deliberately limited contract accepts one TCP host, one database and one segment, excluding multiple hosts. Preserve valid percent encoding for credentials and database names. Reject invalid UTF-8, decoded null bytes and ambiguous or multi-segment paths. After one decoding pass the database cannot be a single dot, two dots alone or contain either slash. Preserve bracketed IPv6, ports 1 to 65535 and options such as sslmode and application_name. Reject percent signs in hosts, empty ports and query keys host, hostaddr, port and dbname. The function checks only this PostgreSQL subset. Credentials, reachability, driver options and actual connectivity are unchecked. Wiring into NestJS startup and refusing requests on failure remain open. No migration is required. Roll back the code and settings for this version.

## Local development PostgreSQL in I0.1.9

[Decision 0004](adr/0004-postgresql-compose.en.md) records version and data path. Work from root with Docker Engine and Compose running. Before first use check for a free port and no other novara project. Check ownership and settings of existing volumes. These first-run commands use Bash with OpenSSL and tracing disabled. Compare .env.example and apps/api/.env.example with expected output. If either file exists review existing settings first.

```sh
docker compose version
docker ps --filter publish=5432 --format '{{.Names}}'
docker volume ls --filter name=novara_postgres_data
ss -ltn 'sport = :5432'
(
  set -euC
  umask 077
  test ! -e .env.postgres
  test ! -e apps/api/.env
  password=$(openssl rand -hex 32)
  test -n "$password"
  printf 'NOVARA_DB_USER=novara\nNOVARA_DB_NAME=novara_dev\nNOVARA_DB_PORT=5432\nNOVARA_DB_PASSWORD=%s\n' "$password" > .env.postgres
  printf 'NODE_ENV=development\nAPI_PORT=3001\nDATABASE_URL=postgresql://novara:%s@127.0.0.1:5432/novara_dev\n' "$password" > apps/api/.env
)
```

Git ignores local files. Restrict access to your account. User `NOVARA_DB_USER`, database `NOVARA_DB_NAME` and host port `NOVARA_DB_PORT` default to novara, novara_dev and 5432 respectively. `NOVARA_DB_PASSWORD` is required. Use a unique random password. Exported shell values override the environment file. For a conflict change both files to a free port such as 55432. The internal port remains 5432.

Keep the three keys above in the API file. The URL is `postgresql://USER:PASSWORD@127.0.0.1:PORT/DATABASE`. Match user, database and port with Compose. For passwords containing special characters use a properly quoted raw value in Compose and percent encoding in the URL. Generated hexadecimal passwords need no conversion. The validator takes explicit inputs. Future startup will load the file.

```sh
docker compose --env-file .env.postgres config --quiet
docker compose --env-file .env.postgres up -d --wait --wait-timeout 90 postgres
docker compose --env-file .env.postgres ps postgres
docker compose --env-file .env.postgres port postgres 5432
docker compose --env-file .env.postgres exec -T postgres sh -c 'PGPASSWORD="$POSTGRES_PASSWORD" psql -X -w -h 127.0.0.1 -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Atqc "SELECT 1"'
docker compose --env-file .env.postgres logs --no-color --tail 100 postgres | grep -oE 'database system is ready to accept connections|database system is shut down|password authentication failed|FATAL|PANIC'
docker compose --env-file .env.postgres stop postgres
```

A healthy port shows only `127.0.0.1:5432` or the chosen port and the query returns 1. The log command shows only fixed phrases. Avoid publishing full config, inspect, logs or connection URLs. Check health, port, shell precedence and matching files on failure. User, password and database initialization requires an empty volume. Editing a file alone cannot change an existing password. Restore previous settings or use PostgreSQL password rotation with appropriate authority. Stopping and recreating the container preserves volume data. Test backup recovery before upgrading.

This environment is for local development only. The initial user has administrative access and Docker administrators can read container variables. Production requires a restricted service role, dedicated secrets management, private networking, secure connections and tested backup and recovery. Web uses only the API.

## Import boundaries

The [module boundaries ADR](adr/0002-module-boundaries.en.md) records enforcement and operation. `pnpm boundaries:check` resolves static, type-only, re-export and fixed-string dynamic imports using the TypeScript AST. It uses each app's TypeScript settings, package paths and resolved targets. Review computed expressions and unknown destinations manually. HTTP contracts are outside this check.

## Workspace command ownership

Root orchestrates `pnpm test:unit` and `pnpm test:coverage` through `@novara/api` scripts and `pnpm typecheck` through that package's typecheck. `vitest run`, `vitest run --coverage` and the tsconfig path are in `apps/api/package.json`. [Decision 0003](adr/0003-api-test-runner.en.md) defines coverage and NestJS metadata checks. Avoid placeholder web scripts before the app exists.

## Proposed contract

Proposed routes appear in api.csv. The service is still planned. The final authority for each operation is generated NestJS OpenAPI and same-version tests. This proposal guides independent clients.

## Protocol

- Use /api/v1 with JSON and HTTPS in production. IDs are strings and times use ISO 8601 UTC. Store money as bigint and send decimal rial strings in IRR. Toman prices require multiples of 10. Avoid floats.
- public for general reads or limited code requests, guest for guest or signed-in carts, user for signed-in owners, staff for managers and operations, manager for managers only, ops for restricted monitoring and gateway for verified callbacks per service contract. Role alone grants no blanket record access.
- Proposed same-origin web sessions use HttpOnly and Secure cookies with SameSite suited to gateway return. Apply origin and CSRF checks to browser mutations. Verify bank callbacks independently of customer sessions. Codes are short-lived, single-use and limited to purpose and number. Limit requests and attempts by number and origin, revoke sessions, rotate IDs at login and test concurrent consumption.
- Proposed GET /api/v1/store returns 200 with {"data":{"name":"نوارا"},"meta":{"requestId":"req_demo"}}. GET /api/v1/health/live reports process health. GET /api/v1/health/ready returns 503 on database loss. Keep connection details private.
- Normal responses contain data and meta. Lists include page, pageSize and total alongside requestId. Pages start at 1 and each operation documents its maximum size. Creation returns 201 and deletion without data returns 204 with empty body. Send the ID in X-Request-Id too. Redirects and gateway-specific responses are exempt from JSON.
- Use application/problem+json per RFC 9457 with code, requestId and errors. Clients act on code. Validation 400, unauthenticated 401, forbidden 403, missing or concealed ownership 404, conflict 409, rate limit 429 with Retry-After, internal error 500 and temporary dependency failure 503. Conflict example below.

```json
{"type":"about:blank","title":"Conflict","status":409,"code":"STOCK_CHANGED","requestId":"req_demo","errors":[{"field":"quantity","code":"ABOVE_AVAILABLE"}]}
```

## Order placement and money flow

The client sends quoteId and Idempotency-Key. Server computes the amount and binds the key to the user, operation and input fingerprint. Repeating the key with identical data returns the same result. Changed input returns 409. In one transaction recheck price and limit and acquire capacity in fixed order for all items. Any shortage rolls back everything. Record snapshots of items, prices, shipping, address and preparation time.

Enter the gateway outside the transaction. Browser return alone cannot establish success. Reconcile ID, unit, amount and outcome with the provider. Protect the financial effect with uniqueness and conditional state transition. An ambiguous active attempt blocks payment and release. Definitive failure requires rechecking. Success after release enters reconciliation. Refunds cannot exceed remaining payments and returns cannot exceed delivered quantities.

Internal tasks include expired challenge cleanup, release without active attempts, ambiguous payment reconciliation, history recording, unused media cleanup and backups. Document schedule, attempt limit, retry behavior, alerts and owner. These are internal operations.

## Security and continuous monitoring

In I0 address configuration validation, secrets, request size and time limits, secure headers and restricted origins. Test invalid inputs, action, object and field permissions, resource abuse and vulnerable dependencies in each phase. Require parameterized queries, sorting allowlists and independent validation of file content, dimensions, size and storage. Use approved text and image blocks for rich content. Arbitrary server-side URL retrieval is forbidden by default.

Structured events include time, level, service, version, requestId, route template, duration, result and error code. Exclude passwords, SMS codes, tokens, cookies, raw bodies and personal addresses. Price, permission, stock, order and refund changes have separate histories with actor, target, reason and time. Review access, retention, recurring errors, pending transactions and reservation age alerts in staging. Review threats per feature as well.

## Documentation deliverables

I0 proposes Swagger UI at /docs and versioned docs/openapi.json. Use Import File in Postman or Apidog, set the test origin separately and run the store request. Record success and failure examples, validation, role, response codes, side effects and retry rules for each route. Exclude planned routes from the executable specification. Breaking changes require a decision and client migration path. The checker compares method and path only. Add request and response schema and version compatibility tests to CI in I0.
