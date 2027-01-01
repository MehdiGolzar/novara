> Historical translation · [Original Persian source](../design/START-HERE.md) · [Inventory](../documentation.en.md)
>
> This record describes the historical package. Its instructions, paths, decisions and demonstration data belong to that version. See the [current handoff](../project-context.en.md) for present work.

# Novara 5.5

Start with Novara-Launch-5.5.html and release.csv. The newest prototype is prototype/Novara-Integrated-5.4-R1.html. 5.2 R7 is the approved storefront reference. Earlier roadmap and handoff remain for history and test details. Current tasks.csv status takes precedence. Enter I0 after owner approval. Keep real data out of the prototype.

Run with Node.js from the package root.

    node qa/check.cjs
    node qa/admin.cjs
    node qa/store.cjs
    node qa/joint.cjs

The first checks the reference store. The other three check the integrated version with a simulated environment.

## Proposed decision to start development

Users should follow a product link, buy the right model and track delivery. Two or three staff should publish products and dispatch orders without a developer.

> To close D4 approve the integrated design and Q03 through Q08 proposals together or identify exceptions. This grants no public launch authority. Services and rates remain open.

| Area | First release | Prototype only or later |
|---|---|---|
| Storefront | Home, multilevel categories, search, product-dependent filters, model links, SEO and buying guide | Magazine, personalization and automatic sales channel integration |
| Catalog | Key-value attributes, image and color code, optional model, per-variant limit, illustrated introduction and description | Advanced comparisons and recommendations |
| Purchase | Guest cart, SMS login at checkout, address, standard delivery and one online gateway | Mixed wallet, installments, cash on delivery, express and pickup |
| Account | Details, address, order details and tracking, support contact | Favorites, reviews and ratings after real deliveries |
| Admin | Manager and operations, stock, supply, dispatch and manual reconciliation and returns | Role builder, automatic settlement, multiple vendors |

The package's release.csv defines scope for all 80 items. 36 activate only as initially needed. 10 require architecture decisions alone, 12 follow the core, 14 require demand evidence and 8 fall outside the model. Hide inactive public controls.

## Reproducing the shared order • D3

1. Open the integrated file. Sign into admin with demo number 09120000001 and code 123456. View the headphones in the store from catalog and stock.

2. Add one black headphone. Sign in at checkout with 09120000000 and the same code. Select the sample recipient and standard shipping. Deselect wallet and simulate successful online payment.

3. Return to admin. A clean run recorded order 140501 for Sara Rad with ID `NV-01-01-01`. Item cost 3,240,000 and shipping 120,000 tomans. Total 3,360,000 tomans, address, recipient and variant ID matched across views.

4. Finish preparation, record postal service and code `NV45001`. View tracking as customer. Return to admin, record delivery and recheck customer status.

> Only a new successful order transfers between views in the same session. Reload clears new data. Admin stock does not sync with a new purchase. Use 140485 for ambiguous payment and 140484 for returns. SMS, banking and shipping are simulated.

## Proposed order rules

| Event and responsible action | Order and payment | Inventory and shipping |
|---|---|---|
| Customer selects model | Confirmed supply is purchasable. Inquire first for uncertain supply | Show supply time. Cart creates no reservation |
| Server rechecks price and quantity | Price or shortage changes require renewed approval | Atomic reservation only after validation, prevent selling the last unit twice |
| Customer enters gateway | Pending order, separate attempt | Proposed 15-minute reservation, no shipping |
| Return interrupted or amount differs | Query and escalate to manager, prevent duplicate payments | Hold until active attempt resolved. Late success after release requires review |
| Definitive failure or confirmed cancellation | Retry after reviewing cart | Release once, reserve anew on retry |
| Server confirms payment | Enter preparation once, duplicates have no effect | Convert reservation to sale, record dispatch only with carrier and tracking |
| Operations records delivery | Delivered, payment remains successful | Record time and history |
| Manager reviews item return | Record quantity, reason, amount and refund receipt separately from payment | Restock only after condition check, duplicates have no effect |

**Q03 through Q05** Proposed nationwide standard shipping uses an adjustable fixed price. Refer special loads to support pending quotation. Allow same-cost address changes before dispatch and refer differences to manager. Allow direct cancellation before preparation and manager review thereafter. Use returns after dispatch. Announce costs, return deadline and refund timing before launch.

## Page contracts for implementation

| Page and source | Input and control | Output and recovery |
|---|---|---|
| Home, category and search from catalog | Valid path, query, filter, order and page | Published products, counts and relevant filters per Novara-Filters.md, clear filters when empty |
| Product from catalog and inventory | Valid product and variant IDs, color and model | Matching image, borderless specifications, hide empty tabs, buy or inquire |
| Cart from session and server prices | Variant ID and positive quantity up to limit | Updated total, image or title returns to same model, removal at one |
| Login and account from identity | Normalized mobile and valid code, reconfirm changed mobile | Preserve destination and cart, limited resends after expiry |
| Checkout from address and shipping | Full name, mobile, address, ten-digit postal code and coverage | Final amount before confirmation, retain form on error |
| Result and tracking from order and payment | ID and ownership, server lookup | Success, unknown or definitive failure, receipt and tracking for owner only |
| Product admin from catalog | Acyclic category, unique ID, nonnegative amount and stock, valid image | Draft, preview and publication by authorized role |
| Operations from order and inventory | Role, current state, shipping code or receipt | Record history, reject unauthorized transitions and refresh on conflict |
| Help and terms from approved content | Path and return destination | Resume shopping with cart intact |

Shared elements include toman display, variant selector, counter, labelled input, order status and retryable error. Block duplicate submissions while loading. Restore focus to the initiating control on close.

## Evidence and remaining work

QA reports cover 45 reference store checks, 12 administration checks, 5 customer view checks and one shared simulated journey. Browser review checked return legibility at width 360 and Enter color selection. Full page, desktop and keyboard navigation tests are open.

- Rerun T01 through T05 and T13 for variant links, uncertain supply, expired codes, price and destination changes and return from terms.
- T06 through T08 need a database and test gateway for contention, disconnection and duplicate responses.
- T09 through T12 cover shipping, server permissions, partial returns, accessibility and poor networks. T14 covers version and backup recovery before launch.

## I0 starting point

Q07 proposes a pnpm repository with apps/web on stable Next.js and shadcn/ui and apps/api with modular NestJS, PostgreSQL and Prisma. Store integer rials in bigint and send numeric strings with unit IRR. Toman prices convert only to multiples of ten rials. Investigate discrepancies without rounding.

I0 requires both apps running from a clean install, repeatable migration and seed, API health response, Persian RTL page with test data, API outage recovery and successful builds and tests. Exclude hardcoded prototype codes from production.

Q09 requires selection and testing of gateway, SMS, shipping, domain, store identity, real content and sales terms review before launch.
