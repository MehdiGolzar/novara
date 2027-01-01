> Historical translation · [Original Persian source](../design/Novara-Handoff.md) · [Inventory](../documentation.en.md)
>
> This record describes the historical package. Its instructions, paths, decisions and demonstration data belong to that version. See the [current handoff](../project-context.en.md) for present work.

> For current status read [START-HERE.md](START-HERE.en.md) and the 5.5 document. This document records project history.

# Novara | Roadmap and project handoff

5.3-R7 · D2.4 is ready for review. In finance and returns, order 140485 has two payment attempts and supports follow-up, definitive failure or confirmation. Order 140484 is a return example. Check receipt confirmation, failed refund recording and then a unique successful receipt. Select a line in delivered order 140426 and view the customer result. Amounts are in tomans. Each sample order has one case and selection covers a line's full quantity. Refunds record results manually. Definitive concurrency control, gateway inquiries and actual wallet transactions require server implementation. Next review D3 and D4 together and define implementation scope.

5.3-R7 · Completed catalog and sample order flow. New goods are drafts. For testing choose published status. Take order 140482 from preparation to dispatch and delivery and check the code in customer view. Data is local and synthetic. Printing uses the browser. R7 added financial handling. SEO settings model URLs and metadata. Develop public Next.js routing, real dispatch, server permissions and payment events during implementation.

In D2.2 R5 the introduction and description each have text and multiple images. Specifications use a borderless table. Navigation under purchase links to populated sections. Size name is optional for one model. Multiple models in one color need distinct names. Show in filters is enabled per attribute. [Novara-Filters.md](Novara-Filters.en.md) describes proposed server and frontend filters.

In D2.2 R4 the manager creates root and child categories. Parent path can change. Select one category per product and stop at any level. All ancestors show the product. Empty new branches can be deleted. Categories and products are stored together in the browser. Browser testing added sports headphones at level four and checked Sound headphones in the parent listing.

In D2.2 R3 each product has multiple name-value attributes. Color name, button color and image are stored per color. Price, stock and order limit are independent per model. The main image substitutes for missing color images. From catalog choose “View in store”, change color and check the cart limit. The embedded storefront follows R7. Data is local. Run node qa/store.cjs for integration testing.

D2.2 · Catalog and stock in 5.3-R7 are ready for review. The owner liked the panel structure and appearance. Browser history supports back and forward. Managers can create and edit products, category paths, attributes, images, purchase and sale prices and stock per model. Operations sees listing and preview. Stop selling one headphone color, save and switch between two colors in preview. Data stays in this browser.

The owner decided that specialized roles can be added later. Each role uses a list of operation permissions and each route declares its requirement. These controls are illustrative. NestJS will enforce request permission and purchase price field disclosure on the server. Next is D2.3 for order flow and shipping.

**Revision 8 · Baseline 4 Dey 1405 · Working brand name**
For the product owner, developer and anyone continuing without conversation history.

## 1. Starting point

**D1 closed.** On 4 Dey 1405 the owner approved 5.2-R7 as the definitive customer experience reference. The package includes the unchanged file.

### D2.1 · Shell and roles · Ready for review in 5.3-R7

1. Select the operations account (`09120000002`) in the panel. Enter demo code `123456`. The queue has two preparations and one shipping follow-up. Open order 140482 and compare with the customer account. Search by Persian number and status and check return to the list.

2. Select “Test forbidden access” and return to the queue. Operations also cannot access `#access`. Log out and sign in as store manager (`09120000001`). The manager sees five open tasks and two requiring review. Assigning uncertain payments, returns and permissions to the manager is proposed.

3. Orders 140482, 140426, 140388 and 140470 are customer sample snapshots. 140483, 140484 and 140485 were added for panel tests. The two files have no live sync. Login, roles and restrictions are simulated UI without actual SMS, authorization service, order changes or transactions.

4. Run seven panel test groups with `node qa/admin.cjs`. Real implementation must enforce request and data permissions on the server.

### Cart correction in 5.2-R7

In full and side carts each image and name separately links to that line's color and model. The side cart closes on opening the product. Quantities remain unchanged. Checkout summary follows the previous version.

Add two headphone colors. Click one image in the side cart and the other title in the full cart. Compare color and price with the source line and check quantities after returning.

### D1.5 in 5.2-R6 · Information and trust

Help opens over the current page with a right-side list on desktop and horizontal topics on mobile. Opening and closing it preserves the underlying checkout form. Back, close and Escape are available. Reloading clears sample purchase data.

- **Footer** Shipping, cancellation and order changes, returns, refunds, buying guide, privacy, FAQ, about Novara and contact. Append `#help-shipping`, `#help-cancel`, `#help-returns`, `#help-refund`, `#help-buying`, `#help-privacy`, `#help-faq`, `#help-about` or `#help-contact` to the file URL for direct access.
- **Checkout** Seven buying and contact links sit above order placement. Product pages offer shipping, returns and support. Order details or payment results populate the contact form with the order number.
- **Demo contact** Enter subject, optional number and description. Prepare creates copyable text. If copying is denied the text is selected for manual copying. The message persists across topics until the window closes. No message, ticket or external request is created.
- **Before launch** The owner must determine identity, active contact, response hours, warranty, return costs and deadlines, exceptions, refund timing, shipping rates and retention policy. Copy is illustrative. The seven-day period and fixed support hours were removed as commitments. Q03 through Q06 and Q08 still require review.

### D1 retest checklist

1. **D1.1** Compare black, white and light blue headphones. Check the inquiry model before and after approval.
2. **D1.2** Compare price and limit for two colors in cart and receipt. Price changes require review before payment.
3. **D1.3** In a fresh run choose “Test 5.2 features” and “Test checkout guide” in the footer. Use demo number `09120000000` and code `123456`. Compare Tehran express cost and coverage changes for Shahriar.
4. **D1.5** Before submission enter postal code `۰۱۲۳۴۵۶۷۸۹`. Choose Tehran express and wallet. Open privacy, cancellation and order changes, refund and contact. Return from help. Postal code, recipient, models, shipping fee, payment method and balance must remain stable. On mobile also access topics from the footer.
5. **D1.4** Simulate an unknown result. Return from support to the same order. Retry the same order only after definitive failure. End with one successful receipt.

Customer design approval excludes rates, legal text and launch permission.

### D1.4 in 5.2-R5 · Payment result

Choose “Test 5.2 features” and “Test payment result” from the footer. A fresh empty cart receives two headphone models and an example address. Use `09120000000` and `123456`. Choose “Simulate payment result” in checkout. Ordinary submission still follows success. Cash on delivery and full wallet payment bypass the test gateway.

1. **Success** The receipt includes total, wallet and gateway shares, order number, tracking, delivery method and time. Account shows order details and invoice.
2. **Failure** Note the order number, choose retry and success. Keep the same number and see two attempts. Stock or price mismatch blocks payment. This version refers price discrepancies to demo support.
3. **Cancellation** Payment stops. The unpaid order stays current in the account. Items, recipient and fee remain and retry is available.
4. **Pending confirmation** Retry, dispatch and final invoice are unavailable. Open “Track payment status” then “Test late gateway response”. A mismatch keeps the order pending. Definitive success converts reservation to purchase. Definitive failure releases it and enables retry.

**Sample assumption for Q08** Placement transfers cart to order. Goods and wallet share remain reserved until resolution. Cancellation or definitive failure causes no debit. Expiry, manager conflict handling and final reservation rules are open. Demo attempts and account data stay in memory and disappear on reload. Test buttons simulate gateway replies. Production requires server lookup, amount reconciliation and duplicate prevention.

### D1.3 in R4 · Address and shipping

- **Shared form** Checkout, profile addresses and changes to orders in preparation use the same form. First and last name, recipient mobile, province, city, address details, building number and postal code are required. Unit is optional. Recipient may differ from customer. Recipient mobile changes leave login number intact.
- **Destination** 107 sample cities cover 31 provinces. “Other cities and villages” permits manual entry. Changing province clears city. Mobile and postal code checks cover numeric structure only. Preserve Persian, Arabic and English digits and leading zeros. No actual postal or geographic verification.
- **Address book** Saved addresses populate the form. Returning to manual entry restores the draft. Checkout edits leave the address book unchanged. Save a new address only with the checkbox and successful demo order. Reload clears this version's data.
- **Shipping calculation** One shipment covers all items. Add the slowest model's preparation time to transit time in business days. Exclude holiday calendars and carrier handoff times. Add shipping once per order and update wallet share and payment amounts.
- **Q03 scope** Simulate free standard shipping in 3 to 5 business days and express for 80,000 tomans in one day in Tehran, Karaj, Isfahan, Mashhad and Shiraz. No pickup. Determine cities, prices, timing and heavy freight exceptions before use. One nationwide method may suffice for launch.
- **Destination change** Revert to standard when express is unavailable. Unsupported destinations block payment and placement. Change a recorded address during preparation only if method and cost persist. Otherwise show a support message without creating a ticket. Ordinary changes end at carrier handoff. The owner decides Q04.

### R4 review path

1. From the footer choose “Test 5.2 features” then “Test address and shipping”. In a fresh run an empty cart gets white and lilac headphones and an empty form receives a sample Tehran address. If needed enter `09120000000` and `123456`.
2. Cash goods total 6,880,000 tomans with 650,000 sample wallet credit. Gateway shows 6,230,000 for standard and 6,310,000 for express. Delivery changes from 6 to 8 working days to 4.
3. Change Tehran to Shahriar. Standard activates and express charge disappears. Open “Test cart and payment changes” and choose “Outside coverage”. Submission must stop without wallet or stock changes. End simulation to return to the same address.
4. Submit a short postal code. Correct only the invalid field. Leave unit empty, check save address and place the demo order. Edit the saved address in profile and verify the previous recipient stays independent.

### D1.2 in R3 · Variants and pricing

Each color/model combination has an ID, cash price, prices for four credit methods, image, stock or supply capacity and limit. Models without a dedicated image use the color album. Missing credit prices fall back to cash in this example. This does not activate the service at launch.

- **Listing and product** When purchasable prices differ show the lowest filtered cash price with “from”. Exclude unapproved inquiries, unavailable and suspended models. Color or size selection shows that model's price and limit.
- **Cart and checkout** Combinations have separate lines. Limits follow stock or capacity, order cap and manager approval if necessary. Price changes need buyer review before payment. Wallet and remaining payment use the selected models' prices.
- **Order and repurchase** Receipts preserve ordered details and prices. Repurchase uses current price and capacity. Permitted cancellation restores stock once.

### Practical R3 review

1. In a fresh run open Sound wireless headphones. Black costs 3,240,000 tomans with limit three. White has confirmed three-day supply, 3,490,000 and limit two. Lilac costs 3,390,000 with limit one. Light blue requires supply confirmation.
2. Add one white and one lilac. Cash total before shipping and wallet is 6,880,000 tomans. Only white can increase. Compare two white instant camera options to check model changes within a color.
3. Open “Model pricing and stock” in the footer. Set white cash price to 3,590,000 tomans and save. Cash goods total should become 6,980,000 and require approval. Lilac stays fixed. Credit prices are separate.
4. In a fresh run place a demo order for one model. Change price and image in the editor. Previous order details must preserve purchase-time image and price. Use a delivered order for repurchase.

These are test values. Model edits last until reload. The editor tests customer design. D2 will design the operational panel.

### Owner decisions and R2 changes

- **Q01 final, option C.** Confirmed supply permits direct placement and payment with longer preparation displayed. Uncertain supply starts with an unpaid inquiry. Manager checks quantity, price and time. After approval buy the same model up to the approved limit. Manager selects the sales method.
- **Q02 final, option C.** Browsing and cart are open. At checkout guests verify mobile by code then return to the same purchase. Changing number, incorrect code and returning to cart must preserve data. Guest purchase requires mobile verification.
- **Prototype review** Choose “Test 5.2 features” in the footer. Sound headphones are stocked in black, confirmed in three days in white and inquiry-only in light blue. Submit light blue request, select “Test as manager”, “Confirm price and supply”, “Buyer view” and “View and buy”. Rejected inquiries can be resubmitted.
- **Settings and tracking** Select a product or combination in footer “Supply management”. The bell opens requests. Demo management tests both roles. Real access requires the manager role.
- **Reviewable assumptions** Per-model settings, business-day timing, quantity cap, transferring guest inquiries at login and preparing one package by the slowest item are design choices. Sample names and addresses are fictional. No external payment, SMS or request. Reload clears supply settings and requests.
- **Evidence** Browser review covered inquiries, manager confirmation and cart addition. Product was reviewed at widths 360 and 385. Simulation checked return from login, wrong code, cart and recipient preservation, rejection and cancellation, limits and repurchase restrictions. Final acceptance was recorded in R7.

| Topic | Status and action |
|---|---|
| Visual baseline | 5.1-R5 and 5.2-R7 are fixed. Continue admin design from 5.3-R7. |
| Next work | Review D2.2 then D2.3 for orders and shipping |
| Development prerequisite | Owner approval of customer and admin design, scenarios and launch matrix in D4. |
| Expected result | A store where a specific product can be bought, payment resolved and the order tracked through delivery. |
| Progress basis | Passing tests and accepted output. Available time does not change order. |

**Decision authority** “Final” means explicitly requested or accepted by the owner. “Existing” means observed in prototype or extracted from code. “Proposed” carries no launch commitment before approval. “Open” has a Q ID in the decisions section. Resolve conflicts by latest explicit owner instruction, recorded decision, prototype then proposal. Earlier scheduling and parallel development and admin design advice are superseded.

## 2. Firm goals and constraints

- General multicategory retail across Iran, fewer than a hundred products initially and no initial pickup.
- The seller sources and stocks goods. Some may be acquired after ordering. There are no third-party sellers.
- Initial operations staff number two or three. The owner develops with assistant support and specializes in Node.js and NestJS backend. Frontend needs repeatable instructions and change explanations.
- Use the latest stable Next.js at development start and shadcn/ui. The owner prefers custom development, minimal dependencies and established libraries.
- Start selling quickly and improve incrementally. Later consider selling the software to other businesses after use and testing.
- Channels include Google search, Torob, Emalls, Instagram, advertising, acquaintances, Basalam and credit services including SnappPay and DigiPay. Acquisition source, order location and payment method are separate data.
- The owner last reported no domain, hosting, SMS or gateway. Design requires none. Recheck procurement before integration.

## 3. Design elements to preserve

### Decisions from 5.1 through R5

| Area | Behavior contract |
|---|---|
| Identity and storefront | Persian RTL and current layout. Preserve the “Winter in your words” slider with timed automatic rotation and configurable interval, and notification bar with adjustable height, message, design and effect. |
| Header | Bell, account dropdown and cart count. Heart removed from header, favorites retained in product and account. |
| Categories | Fixed-size menu, nested branches, hover to reveal children, click name for all products and separate mobile expansion. Keep breadcrumb spacing consistent. |
| Filters and sorting | Shared parent attributes and branch-specific filters. Price, recency, sales, discount, stock and rating on relevant lists. Hiding ratings retains data and hides rating sorting. |
| Product page | Optional short or multi-paragraph description, color name and circular swatches with selection mark. Open album from large image. Retain zoom, pan, reset and top-left close. |
| Reviews and rating | Count, “Post review”, reversible up/down votes on others' reviews. Edit and delete only in account. “Reviews” in account and menu. Rate 1 to 5 only from delivered orders. |
| Cart | Quantity on left of row. Plus to right of number, trash at one or minus from two on left. No duplicate removal button. |
| Identity and account | Login and registration by mobile and one-time code only. Email and password dropped. Right sidebar with editable details, mobile change verification, orders, addresses, favorites, reviews and wallet. |
| Orders | All, current, delivered and return filters. Details include ID and date, recipient and address, transactions, shipment and tracking, goods, receipt or invoice and permitted ratings and reviews. |
| Checkout | Separate labels for first and last names, mobile, address and postal code. Bank, cash on delivery, SnappPay, DigiPay, TorobPay and Tara share a heading. Amount may vary by method. “Price difference” row removed. |
| Wallet | Sufficient balance covers total by default. Lower balance combines wallet checkbox and another method. Zero disables it. Recalculate on method or shipping changes. |

### Features in prototype 5.2

- Select color and model with matching album, cart picture, unavailable state and notification for that combination. Headphones have color albums and some colors use fallback images.
- Stock requests and simulated notifications, direct combination links, copyable sharing and local link opening from sample search.
- Sort reviews by recency and helpfulness, buyer badge, photos and store reply. Limit three JPEG, PNG or WebP images of up to 8 MB each.
- Address change and cancellation during preparation, tracking after dispatch, repurchase after delivery, item return requests and sample refunds.
- Loading, error, outage, empty result, amount and stock changes, failed payment and retry. Preview, draft saving and storefront customization are also testable.

### Gap between R7 and current requirements

| Evidence in 5.2-R7 code | Implications |
|---|---|
| Model, recipient, fees and order status persist during help review. | Compare customer and admin views in D2 and D3. |
| Structured form, address selection and post-purchase restrictions exist in R4. | Define actual destinations, address checks and fee discrepancy handling during implementation. |
| Checkout login required. Two demo shipping options and out-of-coverage test. | Q02 is final. Actual rates and coverage belong to Q03. |
| Simulated result recorded in order and attempt histories. | Develop server-side validation and independent recording. |
| Existing administration is a visual editor with demo features. | Operational orders, stock and employee access still need design. |
| Buying guide and support have sample text. | Complete and test real contact and policies before launch. |

**Prototype review** Open 5.2-R7 locally and choose “Test 5.2 features” from footer. Test number `09120000000` and code `123456` apply only here. Avoid real data. Reload may clear orders, stock, account, reviews and demo payments. Storefront drafts may persist locally. No external service is activated.

## 4. Proposed scope for first sale

**Main proposal** Preserve approved designs. Decide in D4 which features activate at first launch. This avoids dropping decisions and releasing inactive buttons.

| Package | Minimum usable launch | Conditional follow-up |
|---|---|---|
| Goods | Simple and variable products, category, image, price, stock, essential specifications and supply conditions | Brand pages, comparisons, advanced specifications and search engine |
| Customer | Mobile login, basic account, address, order view and tracking | Advanced address book, favorites and alerts, reviews and ratings after delivery |
| Purchase | Cart, recipient, one nationwide method with known cost, one active gateway and receipt | Credit pricing, mixed wallet, other gateways and cash on delivery |
| Administration | Two roles in one panel, product and stock management, queue for orders and uncertain payments, shipping and manual handling | Dashboards, reporting, bulk editing and automated supply |
| Growth | Stable product links, real content, source tracking when available and contact | Channel integration, campaigns, magazine, loyalty and behavioral analysis |
| Operations | Access control, sensitive logs, tested backup and recovery and sales stop | Multiple stores or independent services after demonstrated need |

Seven of 15 earlier proposals were combined into five D1 tasks. Eight remain for later, advanced specifications, credit prices on product, cart quantity controls on product, advanced Persian search, brand pages, free-shipping banner, discount code and optional order notes. Owner sets priority.

### Decision for each feature after design

Before closing D4 complete a table with feature, launch active, prototype only, later, implementation requirement, acceptance evidence and owner decision reference. Choose one status per row. If wallet remains design-only, retain its 5.2 logic and test the first gateway independently. Mixed payment at launch requires a separate accepted phase for transaction recording, credit reservation and refund testing before activation.

## 5. Phasing and acceptance

Each phase ends in a demonstrable capability. Identify dependencies so external service delays leave independent work possible. Versions 5.x identify designs. D, I and R codes track work. The next commercial version is determined separately.

| Phase | Area | Input | Acceptable output |
| --- | --- | --- | --- |
| D1 | Complete customer design | R5 reference and 5.2 prototype | Standalone clickable customer version with changes and open decisions. |
| D2 | Store administration design | D1 | Clickable panel with shared data and matching customer account paths. |
| D3 | Align customer and manager scenarios | D1 and D2 | Integrated prototype or two with identical data, transition table and scenario report. |
| D4 | Design approval and development handoff | D3 | Approved design with pages, components, states, sample data and active features. |
| I0 | Runnable foundation | D4 | Local project, Persian page connected to service and test database. |
| I1 | Identity and access | I0 | Login, logout, basic account and empty permissioned panel using test SMS. |
| I2 | Catalog, variants and stock | I1 | Manager defines sellable products without code changes. Model price and stock readable from service. |
| I3 | Storefront and discovery | I2 | Home, category, product and trust pages with development data and stable links. |
| I4 | Cart | I1 and I3 | Persistent cart, server calculation, price and quantity checks and return from login. |
| I5 | Checkout, order and reservation | I4 | Saved order with number, recipient, model, amount and reservation visible to account and admin. |
| I6 | Payment and transaction resolution | I5 | Complete test payment cycle and receipt with simulator and follow-up queue. |
| I7 | Orders and after-sales | I6 | Confirmed payment through delivery, customer tracking and manual case recording. |
| I8 | Integration and readiness | I7 and external readiness | Production-like test environment with tested SMS and payment, approved content and recovery procedure. |
| R1 | Acceptance and limited release | I8 and owner permission | Reversible version, controlled purchase and shipping evidence and release decision minutes. |

**Phase independence** Each output runs on the last accepted version. Incomplete work stays disabled. Design delivers a prototype and decisions. Each implementation phase delivers a usable capability from UI through data and testing. Real dependencies remain.

**Parallel external work** Owner can gather product data, supply and rates during design. Choose gateway, SMS, domain and host during integration preparation. Live testing requires access and owner permission. Record unavailable services as I8 blockers. A prototype cannot establish real connectivity.

### When does a phase close?

1. Inputs, material decisions and scope are clear. Split work into subtasks only on entry to that phase.
2. Check all criteria at the appropriate design or implementation level and record evidence. Explicitly transfer future dependencies to that phase.
3. Essential prior scenarios still work. Open amount, stock, access, data or purchase-blocking defects prevent acceptance.
4. Deliver the rollback version, change description, test results, limitations, new decisions and next starting point. Document actual data changes and rollback.
5. Owner accepts output and status is recorded. “Ready for review” alone does not grant acceptance.

**Pause and resume** If work stops mid-phase, record the last accepted version, unfinished changes, last successful test and first next action in that task row. Resume there. Record dependent phases and retests when decisions change.

In the tracker, assign each task one status from waiting for prerequisite, ready, in progress, blocked, ready for review or accepted. Blockers require cause and remedy. Include new changes only if they block current output. Record other requests with reasons for later.

## 6. Phases and main tasks

### D1 · Complete customer design

**5.2-R7 · Approved** · Prerequisite R5 reference and 5.2 prototype

**Output**  Standalone clickable customer version with changes and open decisions.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| D1.1 · Status and supply | Show available, procurable, unavailable and suspended items and preparation time on cards, product pages and in the cart. Design direct sale or inquiry with manager approval under Q01. | Inquiry items cannot reach payment via quick add, direct link or repurchase. The boundary between dispatch and delivery is clear. |
| D1.2 · Variants and pricing | Define different prices, images, limits and stock for two combinations of one product. Track the selection through receipt and repurchase. | The same combination's image and price appear throughout. Price changes before placement require confirmation. |
| D1.3 · Address and shipping | Align province, city, building number, optional unit and recipient data across checkout and address editing. Check automatic return from login with the complete form under Q02. | The previous form survives errors. Unsupported destinations and mixed-cart fees and preparation are testable. |
| D1.4 · Gateway outcome | Design success receipt, definitive failure, cancellation and pending confirmation. Reflect the same state in profile and tracking. | For unknown results, show only tracking or contact. For definitive failure, retry links to the same order. |
| D1.5 · Information and trust | Review existing pages. Complete direct access to shipping, cancellation, refunds, privacy and contact information. | Mobile users can reach pages from footer and checkout without losing form entries. Assumed content is identified. |


No live integrations or overall redesign.  
**Related scenarios**  T01 T02 T03 T04 T05 T06 T07 T08 T12 T13

### D2 · Store administration design

**5.3-R7 · D2.1** · Prerequisite D1

**Output**  Clickable panel with shared data and matching customer account paths.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| D2.1 · Shell and roles | Design manager login, pending work list, manager and operations roles and access denied state. | Operations users can reach orders by a clear path and cannot see manager-only actions. |
| D2.2 · Catalog and stock | Design listing, creation and editing of products, categories and attributes, images, private purchase and sale prices, quantity and sales suspension per model. | The manager disables one model and the corresponding test storefront reflects it. Another model remains purchasable. |
| D2.3 · Orders and shipping | Design search, status filtering, details, address, lines, preparation, tracking code and change history. | A paid order can be followed through delivery. The user sees the recorded state and code. |
| D2.4 · Discrepancies and cases | Design the ambiguous transaction queue, attempt details, follow-up, cancellation, returns and recording manual refund results. | Ambiguous payments cannot ship. The return case identifies item, quantity, reason, assignee, amount and outcome. |


Analytics dashboard, full page builder and individual panels for every job are out of scope.  
**Related scenarios**  T01 T02 T08 T09 T10 T11

### D3 · Align customer and manager scenarios

**5.4** · Prerequisite D1 and D2

**Output**  Integrated prototype or two with identical data, transition table and scenario report.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| D3.1 · Success path | Track one shared order ID from direct product entry to delivery. Record customer and manager values side by side. | Amount, combination, recipient and status agree at every point. |
| D3.2 · Failure paths | Exercise price changes, shortages, disconnection, cancellation, retries, uncertain payment and refunds with test data. | Each failure has a clear next permitted action, owner and recovery path. Essential paths have no unresolved dead ends. |
| D3.3 · Finalize rules | Record separate states for orders, payments, reservations and shipments. Escalate conflicting open decisions to the owner. | Each sensitive action has a permitted role, precondition, result and stock effect. Design blockers are resolved. |


Concurrency and services are simulated at this stage.  
**Related scenarios**  T01 T02 T03 T04 T05 T06 T07 T08 T09 T10 T11 T12 T13

### D4 · Design approval and development handoff

**5.5** · Prerequisite D3

**Output**  Approved design with pages, components, states, sample data and active features.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| D4.1 · Visual review | Review mobile and desktop, RTL, forms, focus, currency formatting, errors, empty pages and loading. | Primary controls are neither clipped nor obscured at agreed sizes. The main path works with a keyboard. |
| D4.2 · Release scope | Assign active, prototype only or later status to each page and feature. Review the matrix with the owner. | Every releasable button has defined behavior. Unapproved features remain outside development commitments. |
| D4.3 · Handoff package | Version each page's input and output contracts, data source, validation rules, shared components and approval evidence. | The owner approves design and scope. Another person can reproduce purchase and shipping without chat history. |


Product frontend and backend development await acceptance of this output.  
**Related scenarios**  T01 T03 T04 T07 T09 T12 T13

### I0 · Runnable foundation

**Development start** · Prerequisite D4

**Output**  Local project, Persian page connected to service and test database.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I0.1 · Technical choices | Record Q07 decisions. Check and pin compatible stable versions at startup. Prepare secret-free sample configuration. | From a clean checkout the installation guide leads to a running app. |
| I0.2 · Web foundation | Build the RTL shell, fonts, colors, buttons, inputs and error display with Next.js and shadcn/ui according to the design. | The page reads the store name from the service and shows a recoverable error when it is unavailable. |
| I0.3 · Service foundation | Set up NestJS, data access, initial migration, sample data, health checks, testing and automated builds. | Recorded commands reproduce test database creation and rebuilding and web and service builds. |


No purchase logic or commercial services.  
**Related scenarios**  T12 T14

### I1 · Identity and access

**Product implementation** · Prerequisite I0

**Output**  Login, logout, basic account and empty permissioned panel using test SMS.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I1.1 · Login and session | Implement code request and verification, errors, expiry, resend, attempt limits and logout on web and service. | Used or expired codes are rejected. Users return to their initial destination. |
| I1.2 · Account and roles | Implement data ownership, manager and operations roles, sensitive change records and access denial. | Operations cannot change a manager-only setting even by direct request. |


Live SMS integration takes place in I8.  
**Related scenarios**  T03 T10

### I2 · Catalog, variants and stock

**Product implementation** · Prerequisite I1

**Output**  Manager defines sellable products without code changes. Model price and stock readable from service.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I2.1 · Categories and attributes | Build the category tree, text brand, shared and specific attributes and admin view. | Two subcategories can have different attributes. Category cycles are rejected. |
| I2.2 · Sellable model | Implement creation, editing, images, optional description, unique identifier, publishing and suspension for each model. | A simple product has one model. Duplicate models are rejected and public responses exclude unpublished content. |
| I2.3 · Price and inventory | Store private purchase price, sale price, quantity changes with reasons, Q01 supply method, request approval and preparation time. | Negative counts and sales of disabled models are rejected. Editing one model leaves others unchanged. |


One warehouse and simple or variable physical goods. Automated procurement and standalone accounting are excluded for now.  
**Related scenarios**  T01 T02 T10

### I3 · Storefront and discovery

**Product implementation** · Prerequisite I2

**Output**  Home, category, product and trust pages with development data and stable links.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I3.1 · Listing | Build home, category paths, cards and lists, search and active filters per D4 using published data. | Manager changes are visible. Irrelevant filters and options without data are hidden. |
| I3.2 · Product | Connect model selection, gallery, availability, timing, price, inquiry and direct URL. | A direct link opens the correct model. Suspended items have a valid page and an exit path. |
| I3.3 · Content and web discovery | Add stable URLs, titles, images, page text, canonical URLs and sitemap. Keep test data out of public releases. | The public page is readable without fabricated data. Displayed price matches the model. |


Storefront builder, articles and advanced search await a later decision.  
**Related scenarios**  T01 T02 T12 T13

### I4 · Cart

**Product implementation** · Prerequisite I1 and I3

**Output**  Persistent cart, server calculation, price and quantity checks and return from login.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I4.1 · Cart and identity | Implement add, update, removal, line totals, counter and guest cart transfer at login. | Different models remain separate. Reload and repeated login do not double quantities. |
| I4.2 · Review | Refresh price and stock from the service and explain discrepancies, quantity limits or unavailability. | Empty carts cannot proceed to checkout. Users confirm changes before continuing. |


Adding to cart alone does not reserve stock.  
**Related scenarios**  T01 T02 T03 T04

### I5 · Checkout, order and reservation

**Product implementation** · Prerequisite I4

**Output**  Saved order with number, recipient, model, amount and reservation visible to account and admin.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I5.1 · Recipient and shipping | Connect the form, destination, validation, rates, preparation time and confirmable summary. | Invalid destinations are rejected. Calculations ignore the final amount sent by the browser. |
| I5.2 · Placement and reservation | Validate prices and quantities, create the order once and reserve all lines together. Define expiry and release for orders without active payments. | Concurrent requests cannot sell the last unit twice. Repeated placement returns one ID. A failed line leaves no partial reservation. |
| I5.3 · Order view | Record model name, quantity, amount, fee, time and address on the order. Build the customer view and admin list from that record. | Later product or address edits leave purchase history intact. Other customers cannot access it. |


The final state is pending payment. No money changes hands.  
**Related scenarios**  T02 T04 T05 T06 T10

### I6 · Payment and transaction resolution

**Product implementation** · Prerequisite I5

**Output**  Complete test payment cycle and receipt with simulator and follow-up queue.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I6.1 · Payment attempt | Record each attempt's ID, order, amount, unit, status and reference ID. Show results based on server verification. | A mismatched amount cannot mark an order successful. Repeated valid responses take effect once. |
| I6.2 · Reconciliation | Handle cancellation, definitive failure, interrupted return, late responses and unknown status in the service and both views. | Unknown status blocks new attempts and dispatch. The assignee can find the attempt by order number. |
| I6.3 · Receipt and stock | After a definitive result, implement receipt, conversion of reservation to sale or permitted release and rechecking before another attempt. | Confirmed payment is recorded once. Conflicting late responses go to review and cannot make stock negative. |


One payment method. Real service integration comes in I8.  
**Related scenarios**  T05 T06 T07 T08

### I7 · Orders and after-sales

**Product implementation** · Prerequisite I6

**Output**  Confirmed payment through delivery, customer tracking and manual case recording.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I7.1 · Preparation and shipping | Implement list and filters, details, assignee, shipping code and permitted states. | Unpaid orders cannot ship. Tracking code and delivery appear in the buyer's account for that order. |
| I7.2 · Case handling | Implement permitted address changes and cancellation, manual return and refund outcome recording and item disposition. | Repeated recording creates no extra credit or stock. Refunds appear as completed only after return evidence is recorded. |


No automatic shipping integration, wallet or full returns system.  
**Related scenarios**  T08 T09 T10 T11

### I8 · Integration and readiness

**Before release** · Prerequisite I7 and external readiness

**Output**  Production-like test environment with tested SMS and payment, approved content and recovery procedure.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| I8.1 · External services | Connect SMS and one gateway with provider documentation in an authorized environment. Separate the sample flow from live use. | Code delivery and verification, amounts, inquiries and duplicate responses are tested with the chosen service. Service failures have a follow-up path. |
| I8.2 · Deployment | Prepare environment settings, domain, secure connectivity, key management, error logging, independent backups, test recovery and version rollback. | The test environment can be recovered after loss. Rollback preserves recorded orders. |
| I8.3 · Operations and content | Review price, stock, images, terms, support, shipping rates and regions and the follow-up role. | Demo products, test accounts, fixed codes and unready methods are disabled in real sales. |


Public sales remain disabled. Real expenses or transactions require owner permission.  
**Related scenarios**  T03 T05 T06 T07 T08 T10 T12 T13 T14

### R1 · Acceptance and limited release

**Version 6.0 target** · Prerequisite I8 and owner permission

**Output**  Reversible version, controlled purchase and shipping evidence and release decision minutes.


| ID and task | Scope | Acceptance criterion |
| --- | --- | --- |
| R1.1 · Acceptance | Run essential tests, fix blockers and identify the rollback version. | Each test has evidence, a result and an owner. Test and real cases are distinct. |
| R1.2 · Controlled sale | With owner approval, check a limited purchase, transaction reconciliation, shipping, tracking and follow-up under real conditions. | Manager and customer see the same order. Amount, stock and tracking agree. Serious incidents halt expansion. |
| R1.3 · Release record | Record version, limits, how to stop sales, backup status and the first buyer's feedback. | The owner can decide whether to continue, stop or roll back based on evidence. Unfinished work moves to the backlog. |


Release requires readiness and approval. Add channels gradually.  
**Related scenarios**  T01 T02 T03 T04 T05 T06 T07 T08 T09 T10 T11 T12 T13 T14
## 7. Open decisions and when answers are needed

Planning can continue before all questions are answered. Defaults are design proposals only. Each recorded decision must identify its effect on the relevant task and test.

| ID | Decision or question | Status or decision deadline |
|---|---|---|
| Q01 | Both supply methods, chosen by the manager per item. Direct payment for confirmed supply and inquiry before purchase for uncertain supply. | Final · C |
| Q02 | Guest cart, mobile verification on entering checkout and continuation with cart and information preserved. | Final · C |
| Q03 | Nationwide standard and express in five cities are R4 trial assumptions. What fees, times, areas, heavy freight rules and methods apply at launch? | Open · Rule before design freeze, actual values before I8 |
| Q04 | Until when can an address change or cancellation occur? Who handles a fee difference after a destination change? Proposed check before carrier handover and escalation to manager. | D2 and D3 |
| Q05 | What are the conditions for partial returns, cost, timing and refund method, condition checks and restocking? Begin with traceable manual handling. | D3, actual policy before release |
| Q06 | Which prototype capabilities are active in the first release? Start with one gateway, one shipping method, two roles and minimal account. Keep other features in the design. | D4 |
| Q07 | Which database, data access tool, repository structure and base currency unit? Proposed single repository with web app and NestJS service, independent modules in one server and PostgreSQL. Integer amounts with explicit unit and display in tomans. | Start of I0 |
| Q08 | How long does reservation last and how are cancellation, ambiguous status and late responses handled? Resolve active attempts before release and record conflicts for follow-up. | Rules in D3 and duration before I5 |
| Q09 | Which provider, domain, business identity, rates, terms and content are confirmed? Review service constraints and requirements specific to the business separately. | Integration I8 and approval R1 |

## 8. Technical guidance for continuation

These are technical design proposals. This document has created no production service or database.

- **Application boundaries** One Next.js website for store and administration and one NestJS app with identity, catalog, stock, cart, order, payment and shipping modules. TypeScript and Tailwind are proposals. Library defaults must not replace Novara's identity.
- **Data boundaries** Distinguish product, sellable model, price, stock and reservation. Even a simple product has a model. Orders retain purchase-time details alongside the model reference. Changes to name, price or account address must not rewrite earlier receipts.
- **Costs and amounts** Separate sale price per model, private purchase price and payment calculation. Item total with shipping and valid discounts must match the confirmed amount. Before connection, test gateway units and conversion with a numeric example. Future combined payments must sum wallet and gateway shares to the total.
- **Origin and channel** Record source such as Torob, placement channel such as website or Basalam and payment tool such as bank gateway separately. Do not guess an unknown source. Clarify allocation or stock coordination before selling across channels.
- **Software resale** Read name, logo, contact and color from settings. Keep external service dependencies behind a small interface in their own module. Evaluate a separate deployment first for a second customer. Multi-tenancy, marketplace, software licensing and multiple warehouses require separate decisions and do not enter the plan automatically.
- **Collaboration** For each technical delivery record changed files, sample environment variables, local run instructions, practice data, tests and rollback. For frontend include the page route and how to test it in a browser.

### Proposed status contract

| Event | Order and payment | Stock and permitted action |
|---|---|---|
| Add to cart | No order placed yet | No reservation. Recheck price and quantity at placement. |
| Confirm cart | Create one pending-payment order with a fixed amount | Reserve all items atomically or none. |
| Redirect to gateway | One attempt with an ID and amount linked to the order | Preserve reservation. Read the result from the server on return. |
| Disconnection or uncertain result | Show “Pending confirmation” and allow manager inquiry | No shipping, repeat payment or blind release. Track the case until resolved. |
| Definitive failure or cancellation | Close attempt. If allowed, create a new attempt on the same order. | Release only once under the approved rule. Recheck price and stock before retry. A changed amount requires fresh confirmation. |
| Confirmed success | Record payment and receipt and move order to preparation | Convert reservation to sale once. Repeated responses have no additional effect. |
| Successful response after order closure | Log discrepancy with transaction reference and refer to manager | Automatic shipping prohibited. Check stock and refund path. |
| Carrier handover | Record carrier and code, then delivery status | Normal address changes close and tracking activates. |
| Approved cancellation or return | Record case and payment outcome independently | Refund and physical return are independent. If shipped, restore to saleable stock after receipt and inspection. |

## 9. Shared acceptance tests

During design the evidence is the prototype page, path and state. During development record before and after data and repeatable test results. Record target environment results separately at release. These IDs define planned tests. Actual passes have yet to be declared.

| ID | Action | Expected result |
|---|---|---|
| T01 | One product with two models and different prices, selected from a direct link | Model, image, purchase limit, price and receipt agree. |
| T02 | Select an unavailable model or uncertain supply from a card, details or previous order | Alternative purchase routes are blocked. Inquiry remains distinct from confirmed sale. |
| T03 | Wrong or expired code, resend, login and return | Cart and form survive and merging does not duplicate quantities. |
| T04 | Price change or reduced quantity between cart and placement | Show the difference and a clear action. No change is finalized without customer awareness. |
| T05 | Multi-item cart, Persian digits in an address, invalid destination and fee change | Cost, timing and total are known before payment and invalid destinations are blocked. |
| T06 | Double submission and two customers competing for the last unit | One successful allocation with no duplicate order or partial reservation. |
| T07 | Interrupted return after payment, lookup and late response | The order number is traceable and a second payment stays blocked until resolution. |
| T08 | Definitive failure, next attempt, wrong amount and repeated success response | Record success only for the correct amount. No duplicate sale or final receipt. |
| T09 | Preparation, permitted address change, dispatch recording and delivery | Manager and customer see the same status and code. Forbidden actions are blocked after dispatch. |
| T10 | A customer acts on another person's order or operations staff act on price | Enforce permissions in UI and service. Keep private data confidential. |
| T11 | Cancellation, partial return and repeated result recording | Process only approved goods and amounts. No duplicate stock increase or refund. |
| T12 | Narrow screen, desktop, keyboard, weak connection and error | The customer sees the next action and can readily recover the form and cart. |
| T13 | Enter from a product page, read terms and return to checkout | Provide a valid link, usable contact and consistent product and shipping information. |
| T14 | Restart, restore backup and roll back a version in testing | Sample data can be reconciled. The sales environment has no active demo login or payment path. |

**Example calculation for testing** Two units of the first model at 300,000 each plus one of the second at 400,000 tomans and 50,000 shipping total 1,050,000 tomans. In a wallet trial, a 200,000 toman contribution leaves 850,000 tomans. These are practice figures.

## 10. Managing the 80-section inventory

The original text yielded 36 sections with minimum sales requirements, 12 priorities after the core, 14 dependent on demand evidence, 10 architectural considerations and 8 outside the present model. This classification is proposed. “Essential” refers only to the minimum work in that row. The file `inventory.csv` records all 80 titles with reasons and related phases. A phase identifies where to address the item without committing to all subitems.

- The initial team proposal is one customer account and one staff workspace with two roles. The 25 panels in the original list do not require 25 separate interfaces.
- For Iran, design and test Persian and English digits, address and postal code, Solar Hijri calendar, tomans and conversion, SMS, poor connectivity, shipping and uncertain transaction status. The original appendix preserves 28 considerations and 15 initial principles.
- Post-release development depends on observed problems. Examples include repeated price update delays for bulk editing, actual demand for credit payments for the first credit integration and a second colleague's need for extended access.
- Before adding any feature record its effect on sales, cost, satisfaction or risk. Initial review metrics include cancellation reason, preparation time, delivered orders, amount and stock discrepancies and costs attributable to an order.

## 11. Handoff to the next person or agent

The authoritative editable text in this package is `Novara-Handoff.md`. The HTML is a reading view of this revision. After each phase synchronize status and decisions in the text and tracking rows. Keep the prior output and assign the new revision an ID.

| Relative path in package | Purpose |
|---|---|
| `START-HERE.md` | Getting started and reading order |
| `Novara-Handoff.md` and `Novara-Roadmap.html` | Shared decisions, roadmap and criteria |
| `tasks.csv` | Main tasks, prerequisites, status, acceptance criteria and fields for assignee, evidence and blocker |
| `inventory.csv` | Track the 80 sections of the original list |
| `prototype/Novara-Signature-5.2-R7.html` | Approved customer design reference |
| `prototype/Novara-Admin-5.3-R7.html` | Current administration prototype |
| `qa/admin.cjs` and `qa/admin-results.txt` | Panel test and result |
| `archive/Novara-Signature-5.2-R6.html` | Version before cart link corrections |
| `archive/Novara-Signature-5.2-R5.html` | Version before D1.5 for comparison |
| `archive/Novara-Signature-5.2-R4.html` | Version before D1.4 for comparison |
| `archive/Novara-Signature-5.2-R3.html` | D1.3 baseline and version before address and shipping changes |
| `archive/Novara-Signature-5.2-R2.html` | D1.2 baseline |
| `archive/Novara-Signature-5.2.html` | Initial 5.2 version |
| `archive/Novara-Signature-5.1-R5.html` | Fixed approved reference for comparison |
| `archive/Novara-Design-Decisions-5.2.html` | Historical notes and prototype instructions. This document supersedes its future phase plan. |
| `archive/Feature-Inventory-fa.txt` | Unchanged original text with ideas and Iranian market appendices |
| `qa/check.cjs` and `qa/cases.js` | Prototype behavior simulation test with Node.js |
| `qa/results.txt` and `SHA256SUMS.txt` | R7 test result and package integrity checklist |

**R7 tests** Two full and side cart tests were added to the R6 suite. Run `node qa/check.cjs` from the extracted package root. All 45 behavior groups passed, including four new groups for help links, model retention, checkout continuity and support drafts. Browser checks covered 360 and 390 pixel viewports for shipping and contact and return from help in desktop checkout. These tests exclude real service connections and business content approval.

### Ready-to-use prompt for another conversation

> Read the handoff and tasks first. D1 is approved with 5.2-R7. Start D2 from the 5.3-R7 panel. Keep proposals separate from owner approvals and stay within design scope.

### End-of-phase status template

- Phase, version and baseline file, output or recorded change ID
- Completed work, remaining work and reason for each transfer
- Confirmed decision and Q ID, effect on design, data or test
- Tests run and omitted, results and evidence paths
- Open defect, impact, assignee and rollback path
- Owner acceptance status and first permitted next action

**Suggested continuation** Start D2.3 after reviewing catalog and stock.
