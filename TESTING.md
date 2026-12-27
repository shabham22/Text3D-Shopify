# Testing report

## Static validation

- Shopify CLI 5.0.1 is available.
- Theme source is organized under Shopify's supported root directories.
- Templates reference only existing theme sections.
- JSON templates and settings schemas will be validated with Shopify CLI Theme Check.
- No payment credentials, card data, or secret API keys are included.
- Cart and checkout handoff use Shopify native forms/routes.

## Live-store checks remaining

Live-store testing was not performed because no named Shopify store or authenticated store session was provided.

Before publishing, verify:

- Homepage in the theme editor with real collections and media.
- Desktop and mobile navigation.
- Product variants, unavailable variants, quantity, Add to Cart, and Buy Now/payment buttons.
- Cart quantity updates, removals, discounts, and checkout handoff.
- Search, collection pagination, empty collection, and empty cart states.
- Custom request form submission and Shopify notification delivery.
- Newsletter consent and customer enrollment.
- USD, GBP, CAD, and EUR market rendering.
- Sold-out, missing-image, and missing-description states.
- Keyboard focus, mobile drawers, reduced motion, and screen-reader labels.
- Lighthouse/Core Web Vitals in a real store.
