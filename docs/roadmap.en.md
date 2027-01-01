## Architecture choice for Novara

[فارسی](roadmap.md)

**Selective DDD** is the proposed architecture. Define boundaries in business terms and responsibilities. A rich model pays off where a simple action could violate multiple rules. If the last unit awaits a bank response, 15 minutes alone cannot authorize resale.

Start with a Next.js app and a NestJS service with one PostgreSQL database. Admin and customer web sections have separate access. Backend modules run in one process and own their writes. Internal communication follows explicit application contracts. Web never connects directly to Prisma.

| Boundary and owner | Concept and rule | Proposed approach |
|---|---|---|
| Identity and Customers | User, session, role, address. Profile changes must preserve previous purchase addresses | Access control and simple operations with DTOs |
| Store and Catalog | Store, category tree, product and sellable variant. Each model has a unique code | Simple reads, independent publishing and tree validity rules |
| Inventory | Physical stock, confirmed supply capacity and reservation. Uncertain requests require approval before purchase | Reservation model and atomic capacity changes with reasons |
| Cart and Checkout | Cart captures intent. Review expiring quote before placement | Coordinate modules in the application layer |
| Orders | Own recorded items, amounts, recipient and allowed transitions | Order as aggregate root, Money and OrderLine |
| Payments | Separate attempts per order. Repeated success has one effect | PaymentAttempt, replaceable gateway and amount reconciliation |
| Fulfillment and Returns | One shipment, tracking, partial returns and inspection | Restricted transitions, separate stock and refund decisions |

**Boundary example** Order, payment, reservation and shipment have separate states. An order can await confirmation while payment is unknown, the reservation is held and no shipment exists. A single status field cannot reliably represent this.

**Implementation pattern** Controllers translate requests to use case inputs. Use cases coordinate permission and transaction. Domain holds rules. Adapters access Prisma, SMS and bank. Domain stays independent of NestJS, HTTP and Prisma. Simple pages need no mandatory domain class or generic repository.

**Growth** First measure latency, error rates and stock locks. Then optimize queries and indexes and cache if needed. Consider service separation only with evidence of load, independent releases or failure isolation needs. Initially omit Kafka, Event Sourcing, global CQRS, multitenancy and generic per-table repositories.

## Deliverable phases

Each phase ends with runnable, testable output. Product dependencies determine order. The last column gives minimum exit criteria alongside common quality rules.

| Phase | Backend | Web and admin | Completion evidence |
|---|---|---|---|
| I0 • Foundation | Repository, settings, Prisma, migration and seed, health, store details, logs and errors | Persian shell, primitives, fetch store name and recover from errors | Clean install, build and test both apps, API outage and recovery, import OpenAPI into a client |
| I1 • Identity | OTP, session, ownership, two staff roles, sensitive action history | Login, logout, profile, staff and access denial | Reject expired and used codes. Operations cannot obtain manager permissions by direct calls |
| I2 • Catalog | Category, attribute, photo, variant, price, stock and supply | Product management, preview, stock and inquiry queue with test data | Create and edit simple and multicolor products, color-dependent images, prevent cycles and incomplete publication |
| I3 • Storefront | Listing, dynamic filters, detail, inquiry and public page data | Home, categories, search, product, terms, contact and SEO | Direct model link, same-variant filtering, matching page and structured data, protect purchase price |
| I4 • Cart | Guest cart, login merge, purchase limit and price review | Mini and full carts, quantity changes and return to same variant | Repeated login cannot double quantities. Require confirmation of new prices |
| I5 • Order | Address, shipping rate, quote, reservation and unique placement | Checkout, customer and manager lists and shared details | Concurrent purchases of last unit yield one reservation and no duplicate. Payment remains experimental and disabled |
| I6 • Payment | Simulator adapter, attempts, confirmation, reconciliation and receipt | Success, unknown and failure outcomes, manager follow-up | Duplicate or late response, interrupted return and wrong amount yield one financial effect or review |
| I7 • Operations | Dispatch, address change, cancellation, returns and manual refunds | Operations queue, delivery, tracking and return case | Purchase through delivery and one-item return without duplicate stock increase or refund |
| I8 • Preparation | SMS and one gateway, monitoring, backup and deployment | Domain, real content, mobile performance and indexable pages | Authorized service tests, data and file recovery, version rollback, remove demo codes and data |
| R1 • Limited release | Reconcile order, payment and stock, stop sales | Controlled purchase, support and feedback | After owner permission for real purchase reconcile amount and delivery and record version and limits |

Proceed in order I0 through I8. Before I8 determine domain, store identity, providers, shipping rates and real terms. Finalize bank callback contract with provider in I6. I8 and R1 integrate and accept existing flows with no new public APIs planned.

## I0 implementation order

1. **I0.1 • Reproducible execution** Check and pin compatible stable Node, pnpm, NestJS, Next.js, Prisma and PostgreSQL versions at startup. Prepare repository, secret-free configuration example, imports and CI. Write a failing test for missing configuration first.

2. **I0.2 and I0.3 • First full journey** Write failing tests for showing the server-provided store name and disconnection. Define the contract. Persist test data with repeatable seed. Connect API and Persian page with minimal code. Changing server data must update the web name.

3. **Stabilization** Separate process health from database readiness. Database loss must fail readiness. Complete standard errors, request ID, docs, browser tests and CI. Record clean run and OpenAPI file.

## Completion per section

- First observe the expected test failure. Implement minimally, refactor after success and rerun.
- Run relevant domain, contract, PostgreSQL and web interaction tests. Test the main browser-to-service path and failures.
- Check denied access, form errors, mobile, keyboard, public SEO, sanitized logs and recovery.
- Align builds, types, lint, boundaries, OpenAPI and documentation. Record migration rollback or recovery.
- Update APIs and tasks with evidence. Keep incomplete or blocked work explicit. HTML prototypes and simulated tests cannot prove completion.

## Launch scope

The first release includes one warehouse, one standard shipment, one online gateway, two staff roles, customers and guest carts. Save and edit addresses in checkout. A separate address book follows later. Reservation defaults to configurable 15 minutes. Store integer rials and show tomans. Review express delivery, mixed wallet payment, credit, ratings, reviews, marketing integrations and selling the software after the core.

## Technical reading

[DDD for complex logic](https://learn.microsoft.com/en-us/archive/msdn-magazine/2013/august/data-points-coding-for-domain-driven-design-tips-for-data-focused-devs) • [Error standard](https://www.rfc-editor.org/rfc/rfc9457.html) • [Object authorization](https://api-security.owasp.org/editions/2023/en/0xa1-broken-object-level-authorization/) • [Store URLs](https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites)
