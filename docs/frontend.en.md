# Standalone web guide • I0.1

[فارسی](frontend.md)

At the start and handoff of each step, reconcile the [Persian](project-context.md) and [English](project-context.en.md) handoffs, the [debt register](technical-debt.en.md) and both consumer guides in [Persian](backend-integration-guide.md) and [English](backend-integration-guide.en.md).

The web/API import boundary is enforced by `pnpm boundaries:check`. Web cannot use API internals, NestJS DTOs, Prisma or database infrastructure. Only the wire contract generated from OpenAPI may cross the application boundary. See the [module boundaries ADR](adr/0002-module-boundaries.en.md) for rules and unsupported cases.

Resolution starts with the source app's settings. Package subpaths, types, re-exports and static dynamic imports are checked. Computed targets require review. The single-host, single-database validator and DATABASE_URL remain in the [backend](backend.en.md). Root delegates Vitest, coverage and type checking to the API package.

In I0.1 the private `@novara/web` package is defined in the workspace. Web TypeScript uses ESNext and Bundler and excludes backend environment settings. Web testing and type checking await the first source file. Host-based Next.js setup, the shell and generated client integration remain planned. [Infrastructure decision](adr/0001-project-workspace-and-runtime.en.md)

Novara-Signature-5.2-R7 is the storefront visual reference and Novara-Integrated-5.4-R1 is the admin/storefront interaction reference. Keep sample data and hardcoded codes out of the project. Scope follows agreement 5.5 and the roadmap. A second web client needs only the network contract and behaviors here.

## Pages, sources and tests

| Surface | Registry source | Testable behavior |
|---|---|---|
| Public shell | I0.2 | Fetch name, readable error and retry without a blank page |
| Login and account | I1 | Resend timing, preserve destination and cart, clear code, session error and logout |
| Catalog admin | I2 | Category path, color and image controls, attribute table, preview, stop sale, reason for stock change |
| Home and listing | I3.1 | Filter state in URL, back navigation and zero-result options, color and size on the same model per filters.md |
| Details | I3.2 | Keyboard color and model selection, image and price changes, purchase limit, optional introduction and description, borderless specifications |
| Terms and contact | I3.3 | Preserve purchase journey on return from terms |
| Cart | I4 | Image and title link to the same model, quantity on the left, removal at one, new price message |
| Checkout and order | I5 | Separate labels for recipient, mobile, address, postal code and fee, prevent resubmission, show order in admin |
| Result and receipt | I6 | Track unknown attempts without a pay-again button, show confirmed server amount and refer to support |
| Operations | I7 | Preparation, tracking code, delivery and partial returns with separate internal notes and public status |

## Client and server boundary

Place network access in an adapter, DTO-to-view mapping alongside each feature and visual components in presentation. Cookies and CSRF follow backend.md. Server rendering sends only necessary session information to the trusted API. Permissions guide control visibility. The API checks permission again.

Define a timeout and cancellation for every request. Distinguish network failure from empty results and make requestId copyable for support. Preserve a validated local destination on 401. Require review and confirmation on 409. Show retry timing on 429. For an uncertain mutation first query the operation status. Display string rial amounts using BigInt and exact conversion to tomans.

## SEO and accessibility

- I0 uses fa and rtl, optimized fonts, semantic structure, non-public environment settings and metadata policy. Restrict test access and use noindex.
- I3 renders primary content in initial HTML with crawlable links, unique titles and descriptions, canonical URLs, breadcrumbs, image dimensions and alt text. Model URLs are direct and stable. Use a shared product canonical for multiple models on one page. Enable separate model pages only with distinct content and an explicit decision.
- Include only canonical public pages in the sitemap. Internal searches and unlimited filter combinations default to noindex. Prevent unlimited links. Pagination preserves real links and each page's canonical. Truly removed pages return 404 or 410. Temporarily unavailable items retain a valid page with correct status.
- Build Product and where needed ProductGroup, Offer and BreadcrumbList from visible data. IRR amounts must match the equivalent toman display. Fabricated data and ratings are forbidden. Invalidate public caches after price changes or sales suspension. Keep accounts, admin, carts and checkout out of public caches.
- In I8 check HTML samples, status codes, sitemap, structured data, LCP, INP and CLS for key pages. Monitor live data after launch. Search rankings are uncertain.
- For every area verify widths 360 and 1280, keyboard, screen reader, zoom, focus and return from modals, Persian and Latin digits in forms and poor network conditions.
