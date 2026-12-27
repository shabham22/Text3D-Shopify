# Text3D Setup Guide

## Upload an unpublished theme

1. In Shopify Admin, open **Online Store → Themes**.
2. Select **Add theme → Upload ZIP file** and choose `Text3D-Theme.zip`.
3. Preview the new unpublished theme. Do not publish until the store-specific checks pass.

## Theme editor

1. Choose **Customize** on the unpublished theme.
2. Upload the real Text3D logo, select brand colors and fonts, and assign the main/footer menus.
3. Set hero imagery using actual product or brand photography. With no image selected, the storefront uses a plain dark background instead of a fabricated product image.
4. Select an existing populated Shopify collection for Featured Collection and add real collection blocks to Browse by Collection.
5. Add accurate product tags such as `Bestseller`, `New Arrival`, or `Popular Pick` only when those descriptions are true.
6. Configure the tracked-inventory low-stock threshold in Theme settings. A low-stock badge appears only when the variant's inventory tracking and overselling settings support that claim.
7. Configure the announcement bar only for current, verifiable store information.

## Custom request page

1. In Shopify Admin, create a Page with handle `custom-3d-model-request`.
2. Assign the `page.custom-model-request` template.
3. Add that page to the navigation and set it as the homepage custom-request CTA destination if needed.
4. Review the store's contact-form notification destination and privacy policy.
5. The native form accepts text only. If reference-file uploads are necessary, install and configure a secure upload app first; never expose its private credentials in theme code.

## Commerce and markets

- Configure payment providers, Shop Pay/express payment eligibility, shipping zones/rates, taxes, and checkout in Shopify Admin.
- Configure Markets and currency behavior in Shopify Admin; the theme prints Shopify's market-aware prices and does not convert currency itself.
- Set up **Search & Discovery** storefront filters in Admin. Only configured Shopify filters appear on collection pages.
- Create the optional `custom` product metafields described in [README.md](./README.md) to show product specifications.

## Publish

Test product variants, stock state, cart actions, checkout handoff, collection filters, country selector, form notifications, and responsive layouts on the unpublished theme. Publish only after verifying them on the actual store and confirming the Etsy-imported catalog and policies are correct.
