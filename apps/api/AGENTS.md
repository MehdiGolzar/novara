# Backend rules
Apply the root AGENTS.md and docs/backend.md.

- Organize by business capability. Inside a module use delivery → application → domain. Infrastructure implements application ports. Keep composition in the Nest module. Domain code must run without Nest, HTTP or Prisma. Publish intentional use cases only. Other modules never write owned tables.
- Write domain tests for invariants, PostgreSQL integration tests for locks and unique constraints, HTTP tests for DTOs, error shape, ownership and denied actions. Include duplicate requests and provider timeouts. Avoid mocking away real transaction behavior.
- Validate path, query, body, file metadata and environment values. Use explicit Input DTOs and Response DTOs. Reject unknown writable fields. Map results via allowlists. No ORM records, provider payloads, secrets or stack traces as responses.
- Keep controllers thin. Use one exception mapping boundary. Generate OpenAPI including security requirements, validation, units, examples, statuses and errors. Give each operation a stable operationId. Document compatibility and deprecations. Restrict Swagger access in production.
- Verify authentication, role, action and object ownership on every protected use case. Bind actor to session. Use transactions, unique constraints and idempotency keys for critical writes. No outbound network calls while holding a DB lock. Reconcile ambiguous provider results.
- Log JSON with server-issued request ID, route template, actor pseudonym, duration, status and error code. Mask personal data and sanitize log fields. Audit privileged changes separately. Test redaction. Default deny unknown permissions.
