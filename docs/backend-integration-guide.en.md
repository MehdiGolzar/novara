# Novara backend integration guide

[فارسی](backend-integration-guide.md) · [Setup](#setup) · [Sessions](#session) · [Index](#index) · [Capability template](#capability) · [Operation template](#operation) · [Maintenance](#maintenance)

Last reviewed **2027-01-01 · I0.1.7 / I0.1.8** — Synchronizing the two project handoff editions left the consumer contract unchanged. There are zero implemented HTTP operations.

## Status and sources of truth

To build an independent storefront, admin panel or other client, read the capability workflow first, then its operations. Depend only on the documented network interface. You do not need the original web code, database access, Prisma models or NestJS classes.

- The [registry](registry.json) owns identifiers and tracks progress. None of the planned routes are callable. The [backend](backend.md) and [web](frontend.md) notes describe proposed responsibilities.
- This version contains only a standalone backend configuration validator. It has **no public endpoint**. It converts explicit `NODE_ENV`, `API_PORT` and `DATABASE_URL` inputs into frozen settings. The connection string must identify one TCP host and one database. Invalid input produces a key-specific error. The service operator corrects the input and reruns validation. [Configuration tests](../apps/api/test/environment.test.ts) cover this behavior. Startup integration is pending and no client action is required.
- There is no service, base URL, versioned `docs/openapi.json` or HTTP contract test yet. Link the export and matching tests at first delivery. Verification against live behavior remains open until then.

<a id="setup"></a>
## Setup

1. Once available, select matching service, contract and test versions. Get local startup instructions, prerequisites and safe origins for authorized environments from that release. There is currently no local server to run.
2. The proposed convention is to configure the origin including scheme, host and optional port per environment and append the exact versioned path once. Use `HTTPS` in production. The proposed prefix is `/api/v1`. Encode each raw path and query value separately as specified. Do not encode an already encoded example again.
3. Run the first documented read request with synthetic data in the test environment. Check status, headers and body against the example and test for that version. Once the file exists, importing it into Apidog or Postman is optional. Swagger is unnecessary. Keep private URLs, real accounts, passwords, keys and cookies out of examples.

<a id="session"></a>
## Proposed authentication and authorization flow

1. Keep the same-origin browser session for the guest cart. Changes require origin checks and the operation’s `CSRF` protection. The proposed cookie uses `HttpOnly` and `Secure`. The `SameSite` setting depends on the gateway return flow. During server rendering forward only necessary data for that session to the authorized origin.
2. At checkout, preserve non-sensitive form data and a validated local return destination. Request and verify the mobile one-time code. Respect expiry, errors, attempt limits and resend timing. The server rotates the session ID on sign-in. Merge the cart once and fetch it again.
3. The server checks role, permission, object ownership and field access for every action. Sign-out invalidates the session. Clear private client data. Verify gateway callbacks independently of the shopper’s session. A browser return alone cannot establish payment.

| Role | Proposed scope |
|---|---|
| `public` | Public reads or a rate-limited code request |
| `guest` | Guest or signed-in cart session |
| `user` | Signed-in owner |
| `staff` | Managers and operations staff within their permissions |
| `manager` | Managers only |
| `ops` | Restricted service monitoring |
| `gateway` | Provider callback subject to verification |

## Proposed shared conventions

These conventions remain proposals until verified for actual operations.

| Topic | Client behavior |
|---|---|
| IDs and time | Keep IDs as strings. Convert `UTC` timestamps in `ISO 8601` format to local time only for display. |
| Money | Amounts are decimal integer strings in `IRR`. Display multiples of ten in tomans by dividing exactly by ten. Avoid floating point and arbitrary rounding. The server determines the payable amount. |
| Success | Expect `application/json` with `data` and `meta` for standard responses, `200` for reads, `201` for creation and `204` for deletion without data. Do not parse empty bodies. Handle files, redirects and gateway responses as specified per operation. |
| Lists | `page` starts at 1. Read `pageSize` and `total` from metadata. Use the operation’s limits, defaults and ordering. Reset to the first page when filters change. Distinguish an empty list from a network failure. |
| Errors | For `application/problem+json` under `RFC 9457`, branch on `code`. Display `errors` next to fields. Use `requestId` and `X-Request-Id` for support. Never log secrets or raw bodies. |
| Retries | Retry only safe reads with bounded attempts and backoff. After a write times out with an unknown outcome, check the original result first. Where `Idempotency-Key` is defined, retain the same key for the same identity and input within its validity window. Block new payment attempts until the outcome is known. |
| Caching | Never share account, admin, cart or checkout data across users. Record lifetime, key, invalidation and permitted browser storage for each operation. Refresh affected public data after price or publication changes. |

| Proposed status | Client action |
|---|---|
| `400` | Correct the input and preserve non-sensitive form data. |
| `401` | Return to a validated local destination after sign-in. Do not replay a write automatically. |
| `403` | Stop the action and show access denied. |
| `404` | Show the resource as unavailable without inferring hidden ownership. |
| `409` | Fetch fresh data, show the difference and ask for confirmation again. |
| `429` | Show the next allowed attempt based on `Retry-After` and wait. |
| `500` and `503` | Show a service or dependency failure with the support ID. Apply the retry rules above before trying again. |

<a id="index"></a>
## Verified capability and operation index

The live index is empty. Future rows must link to the capability chapter and operation details. The templates below are authoring instructions only.

| Capability | Registry ID | `operationId` | Method and path | Access | Integration notes |
|---|---|---|---|---|---|

<a id="capability"></a>
## Capability template

1. Record the stable ID, title, module, responsibilities, scope, consumers, roles and prerequisites. For internal work explicitly state “no public endpoint” and cover the trigger, schedule, owner, attempt limit and alerting.
2. For each step in order, record the starting state, action or operation ID, input, output needed by the next step, allowed transition, visible effect and terminal condition.
3. Explain recovery from outages, session expiry, concurrency, stale data and unknown outcomes. Identify who follows up and what users see.
4. Link the [acceptance scenarios](acceptance.md), consumer tests, contract tests where applicable and reproducible version.

<a id="operation"></a>
## Operation template

Build a linkable heading from the stable registry API ID and actual `operationId`. Mark inapplicable items as “none”. Distinguish unknown, optional, omitted and null values.

| Item | Required documentation |
|---|---|
| Identity | Task ID, module, capability, purpose, introduction version and contract version |
| Address | HTTP method, version, exact path and complete synthetic URL with test origin and exact encoding |
| Access | Role, permission, ownership, session, browser versus server differences, cookie names and attributes, headers and CSRF requirements |
| Request | Media type, path and query parameters, headers, cookies, body or upload parts, file type and size, filters, sorting and pagination |
| Success | All statuses, headers, media types, bodies, empty results, files, redirects and side effects |
| Errors | Every status and application code, headers, media type, body, cause, side effects, client action and retry conditions |
| Limits and concurrency | Quota and window, idempotency key and lifetime, identical or changed input, conflicts, timeout and result lookup |
| Compatibility | Storage and cache invalidation, breaking changes, deprecation date, removal, replacement and migration steps |
| Evidence | Direct links to the OpenAPI operation, contract and consumer tests and reproducible version |

### Field table

Fill this out separately for each input, success shape and error shape. Describe nested objects, arrays, item types, ordering, length bounds and the difference between an omitted key and `null`.

| Location | Field name or path | Type and format | Required | Accepts `null` | Default | Bounds, allowed values and units | Synthetic example | Meaning |
|---|---|---|---|---|---|---|---|---|

### Examples and recoverable errors

| Example | Required content |
|---|---|
| Complete request | Runnable cURL using safe environment variables and a complete synthetic request including headers and body or test file |
| Success and empty results | For each status include the status line, headers and entire synthetic body or explicitly state its absence. For non-JSON content describe the actual format and how to read it |
| Each distinct error | Synthetic triggering request, complete response with status, headers and body, and a recovery row below |

| HTTP status | Application code | Trigger | Client action | Retry permitted and conditions |
|---|---|---|---|---|

<a id="maintenance"></a>
## Maintenance

At each step reflect additions, changes, fixes, deprecations, removals and any effects of configuration, authentication or behavior in both languages together. Compare the index, sections, IDs, ordering, field names and constraints, encoding, full request and response examples, all errors, recovery and test links between editions and against the actual contract and tests for that version. Differences block acceptance.

On removal, take the live row out of the index. Never reuse the ID. Retain the history, last supported version, post-removal behavior, replacement or its absence, migration steps and rollback. For steps without consumer impact, update only the compact review entry with the actual date, step ID and no-contract-change outcome. Report blocked inspection in both editions. A matching date alone cannot establish parity.
