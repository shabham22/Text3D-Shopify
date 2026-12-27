# Text3D Shopify Theme

Theme: **Text3D**
Release: **1.1.0**
Architecture: Shopify Online Store 2.0

## What is included

- Editable responsive homepage, header, footer, announcement, hero, brand story, newsletter, and collection sections.
- Shopify-native product and cart forms, variant-aware pricing, express checkout buttons, quick add for single-variant products, and an AJAX cart drawer.
- Product galleries for Shopify images, hosted video, external video, and 3D model media.
- Related-product recommendations, storefront collection filters, sorting, search result types, blog pages, and article comments.
- Sale pricing derived from a variant's actual `compare_at_price`; low-stock badges derived from tracked Shopify inventory; other editorial badges require merchant-assigned product tags.
- Optional product details from custom product metafields.
- Shopify Markets localization support, theme-editor color and typography settings, and responsive/reduced-motion styling.

## Install

1. Upload `Text3D-Theme.zip` using **Shopify Admin → Online Store → Themes → Add theme → Upload ZIP file**.
2. Preview the unpublished theme.
3. Configure the editor and store data using [SETUP_GUIDE.md](./SETUP_GUIDE.md).
4. Perform the live-store checks in [TESTING.md](./TESTING.md) before publishing.

## Store configuration

- Assign the store's actual main and footer navigation menus.
- Select real Shopify collections in the Featured Collection and Browse by Collection sections. The theme doesn't invent products or photos when the catalog is empty.
- Create the `/pages/custom-3d-model-request` page and assign `page.custom-model-request`; this theme cannot create Shopify Page records.
- Configure storefront filters in Shopify's Search & Discovery settings before expecting filters on collections.
- Configure Shopify Markets, payment providers, shipping, taxes, and policies in Shopify Admin. Checkout remains Shopify's native checkout.

## Promotion and inventory rules

Sale labels and savings are calculated from the displayed variant's Shopify price and compare-at price. A low-stock badge is shown only when Shopify inventory is tracked, the variant denies overselling, and its actual quantity is within the editor-configured threshold. `Bestseller`, `New Arrival`, and `Popular Pick` labels are editorial product tags; add them only when the claim is verifiable. The theme does not create review scores, sales claims, urgency, or countdowns.

## Optional product metafields

No metafields are required. The product page displays these optional `custom` namespace keys only when populated:

- `dimensions`
- `material`
- `finish`
- `assembly_instructions`
- `care_instructions`

Use text or rich-text field definitions suited to the content; values are rendered with Shopify's `metafield_tag` filter.

## Custom enquiries

The request form uses Shopify's native contact form for text-only enquiries. It does not claim to upload files. To collect reference images, add a secure Shopify upload app and integrate it according to that app's documentation. Do not put app secrets in theme code. Enquiries do not create an order or charge a customer.

## Notes

- Theme source does not contain customer data, payment credentials, or API keys.
- No review app, upload app, or other paid dependency is required.
- The Etsy catalog was not imported into theme code. Product data, images, options, and prices must be migrated into Shopify and managed there.
- The public storefront at `text3d.myshopify.com` was inspected; it currently has no featured collection selected in the homepage configuration. The improved local theme has not been uploaded or published to that store.
