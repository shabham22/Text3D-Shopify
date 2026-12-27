# Testing report

## Completed local checks

- Shopify Theme Check inspected 41 files. Its only offense is the required `theme_support_email` metadata: it remains blank because no verified support address was provided.
- `node --check assets/global.js` passed.
- All 14 theme JSON files parsed successfully.
- Shopify CLI packaged the theme, and the archive was checked for the required theme directories at its root.
- The cart hands off to Shopify's native checkout; no payment data or store credentials are included.

## Store inspection

The public homepage at `https://text3d.myshopify.com` was fetched for a read-only smoke inspection. The live homepage showed no populated featured collection selected, and the then-published code emitted invalid `product-7` / `product-8` SVG placeholder errors. The local theme now uses a real-catalog setup state and does not show fake product cards. The local theme changes have **not** been uploaded or published.

## Not verified against a live catalog

This store currently did not expose a populated featured collection from its public homepage, so there was no live product/variant/cart data available for end-to-end testing. Before publishing, verify:

- Product option changes, sold-out combinations, market pricing, express payment buttons, and product media.
- Quick add, cart drawer add/update/remove, cart page totals, discounts, and checkout handoff.
- Configured collection filtering and sorting, search results for products/pages/articles, and pagination.
- Newsletter enrollment and custom contact form delivery.
- Country/region selector and USD, GBP, CAD, and EUR markets as configured.
- Theme editor behavior, mobile layouts, keyboard/focus behavior, reduced motion, accessibility, and browser console.
- Lighthouse/Core Web Vitals against the real catalog and configured apps.

No real payment was made, and no production order was created.
