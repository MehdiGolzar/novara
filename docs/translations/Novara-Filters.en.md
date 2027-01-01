> Historical translation · [Original Persian source](../design/Novara-Filters.md) · [Inventory](../documentation.en.md)
>
> This record describes the historical package. Its instructions, paths, decisions and demonstration data belong to that version. See the [current handoff](../project-context.en.md) for present work.

# Storefront filter design for implementation

In R5 each attribute in the product form has a “Show in filters” option. The prototype listing derives active attributes from products in the current scope. The prototype merges identical titles. The design below is for server and frontend development.

## Attribute definition

Each definition has a stable ID, title, data type, standard unit, product or model scope and display method. Selectable values have IDs. Renaming an option preserves search links. Use distinct IDs for attributes with the same name and different meanings. Each category inherits parent definitions and can override activation, priority and control type per attribute. Free text can appear in specifications. The manager decides which attributes are filterable.

## Retrieving listings

1. A shared NestJS service should resolve the category and descendants, search or collection into IDs of displayable products. Compute filters across all results before pagination. In multi-category searches, show general attributes and those relevant to the product type in priority order.

2. Color, size, price and availability must match the same purchasable model. “Black XL” cannot match a black M and white XL combination. Combine values of one attribute with OR and independent attributes with AND.

3. Count unique products for each option after applying other filters. Omit the attribute's own restriction when counting its options. Keep selected options removable even with zero results. Clear invalid selections when changing category.

4. Return the page of products, total count and filter definitions with IDs, types, units, options and counts or ranges. Next.js uses the same response on desktop and mobile. Store selections by ID in the URL and restore state on browser back.

## Storage and evolution

Start with relational tables for categories, ancestor paths, attribute definitions, category assignments and typed product or model values. Index attribute ID and value, category ID and model-to-product relations. Convert numeric values to base units before comparison. Compute counts in groups. If measurements justify caching, key it by scope, sorted filters and catalog version. Price, stock, attribute and category changes must refresh results.

Acceptance covers two subcategories with different filters, combined search, option renaming, counts independent of pagination, model stock changes, empty results and return from the product page.
