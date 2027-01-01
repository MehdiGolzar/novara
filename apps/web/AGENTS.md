# Web rules

[فارسی](AGENTS.fa.md)
Apply the root AGENTS.md and docs/frontend.md.

- Use Next.js App Router, feature folders, shadcn/ui and Tailwind tokens. Use Server Components by default. Keep browser-only state in small Client Components. Keep UI primitives independent from feature data. Do not fork the reference design.
- Call the versioned API via the OpenAPI client adapter. No direct SQL, Prisma, secret exposure, domain imports or financial decisions in web. Do not silently retry mutations. Never cache personalized data across users.
- Start with a failing user-visible interaction test. Cover loading, empty, success, invalid input, unauthorized, network failure and recovery. Preserve non-sensitive form input. Test keyboard, mobile, desktop and RTL layout. Test primary journeys in a browser with the real test API.
- Render accessible labels, focus management, semantic links, accessible dialogs, contrast, readable errors and live status changes. Support Persian and Latin digits. Preserve English identifier direction. Never render unsanitized arbitrary HTML.
- Include SEO acceptance for every public page, including source HTML, canonical, server status, internal links, indexability, image dimensions, performance and accurate product data. Keep private routes and staging out of search. Document data source, API IDs, cache policy, failure behavior and interaction tests for every screen.

Follow the root [handoff rules](../../AGENTS.md) at every step, including interruptions. Apply the root bilingual Markdown rules to all app documents. Read Quick Resume and synchronize both handoff editions ([Persian](../../docs/project-context.md), [English](../../docs/project-context.en.md)), review [debt](../../docs/technical-debt.en.md) under owner-only approval, and update and compare the [Persian](../../docs/backend-integration-guide.md) and [English](../../docs/backend-integration-guide.en.md) consumer guides together. Check [ADR 0002](../../docs/adr/0002-module-boundaries.en.md) against actual imports.
