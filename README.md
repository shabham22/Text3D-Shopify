# Text3D Shopify Theme

Theme name: **Text3D**  
Version: **1.0.0**  
Architecture: Shopify Online Store 2.0

## Installation

1. Use the `Text3D-Theme.zip` file.
2. In Shopify Admin, open **Online Store > Themes**.
3. Choose **Add theme > Upload zip file**.
4. Preview the unpublished theme.
5. Configure sections and navigation in the theme editor.
6. Publish after live-store review and testing.

## Store setup

- Create the primary menu and assign it to the header menu setting.
- Create the footer menu and assign it to the footer menu setting.
- Create real Shopify collections, then select them in the Featured Collection and Collection Grid sections.
- Add the page at `/pages/custom-3d-model-request` and assign the `page.custom-model-request` template.
- Configure Shopify Markets for USD, GBP, CAD, and eligible EUR countries. Currency values come only from Shopify; this theme does not convert prices.
- Configure payment providers and express checkout in Shopify Settings. The theme uses Shopify's native product, cart, and checkout forms.
- Configure shipping, taxes, policies, and checkout in Shopify Admin. This theme does not replace Shopify Checkout.

## Genuine promotional badges

Product cards derive sale savings only from Shopify `compare_at_price` values. Marketplace-specific tags may optionally show a `Bestseller`, `New Arrival`, `Low Stock`, or `Popular Pick` label, but no claim is emitted automatically unless the merchant adds the matching product tag. Low Stock is a tag-based label only and must not be used without verified stock status.

## Custom enquiry form

The custom-model page uses Shopify's native contact form. It accepts text fields and consent confirmations. It does not accept binary uploads because Shopify contact forms do not provide a secure public upload mechanism. If uploads are required, install a compatible Shopify upload app and integrate it in the form. Store upload credentials outside theme code and restrict access according to the app's privacy controls.

## Optional integrations

- Reviews: install a compatible review app only if genuine reviews exist. No review data is generated or displayed by this theme.
- File uploads: use a secure upload app with a documented setup and no public secret keys.
- Advanced filtering: use Shopify-native filters or a compatible app.
- Wishlist: optional app integration.

## Metafields

The theme uses standard Shopify product and collection objects. No required metafields are present. Optional custom model details can be added through theme fields or approved Shopify metafield integrations without exposing private data.

## File structure

- `layout/` document wrapper
- `templates/` JSON and customer templates
- `sections/` theme-editor sections
- `snippets/` reusable product, SEO, and metadata components
- `assets/` CSS and JavaScript
- `config/` theme settings
- `locales/` interface translations

## Etsy catalog limitation

The Etsy shop could not be retrieved automatically during build due to an external HTTP access restriction. This theme does not embed catalog data or fabricated product images. Import the real Shopify catalog after migration, then configure collections and media in the theme editor.
