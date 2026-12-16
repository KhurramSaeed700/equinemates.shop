# Codebase map

Verified against the working tree on 2026-12-11. Update this map when responsibilities or route locations change.

## Request and data flow

Next.js pages and route handlers live in app/. Shared UI lives in components/. API handlers call lib/server/ services. Persistent models live in prisma/schema.prisma and use the client exported from lib/prisma.ts.

app/layout.tsx loads global fonts, Clerk, app providers, navigation data, and storefront chrome. components/layout/storefront-shell.tsx controls which pages show that chrome. proxy.ts initializes Clerk middleware. Individual protected operations must enforce access through their route/service authorization.

## Find the owner of a change

| Task | Start with |
| --- | --- |
| Coming-soon copy/contact | app/page.tsx |
| Storefront homepage | app/dev/page.tsx |
| Wholesale copy and layout | app/wholesale/page.tsx, app/b2b.module.css |
| Quote request | app/wholesale/quote/page.tsx, components/forms/wholesale-request-form.tsx |
| Shared header, search, settings | components/layout/site-header.tsx and its imports |
| Shared footer and social links | components/layout/site-footer.tsx |
| Navbar visibility | components/layout/storefront-shell.tsx |
| Product details and variants | app/products/[slug]/ and components/catalog/ |
| Gallery hover/zoom | components/catalog/product-gallery.tsx |
| Bundle selection | components/catalog/frequently-bought-together.tsx |
| Cart state and notifications | components/providers/cart-provider.tsx |
| Wishlist state/drawer | components/providers/wishlist-provider.tsx, components/catalog/wishlist-drawer.tsx |
| Theme, language, currency | components/providers/app-providers.tsx and corresponding providers |
| Sign-in/loading | app/account/, lib/clerk.ts, app/layout.tsx |
| Catalog reads/writes | lib/server/catalog-products.ts, lib/server/catalog-categories.ts |
| Catalog types and legacy fixtures | lib/catalog.ts, lib/types.ts, lib/catalog-availability.ts |
| Watermarks and extraction deterrents | lib/server/image-watermark.ts, lib/server/content-protection.ts, docs/CONTENT_PROTECTION.md |
| Product image URLs | lib/image-utils.ts, app/api/r2-images/, lib/server/r2.ts |
| Upload configuration | lib/server/r2-config.ts, app/api/admin/uploads/ |
| Admin authorization | lib/server/admin-auth.ts, lib/server/admin-directory.ts |
| Profile/account data | lib/server/profile-service.ts, app/api/account/ |
| Checkout/payment | lib/server/checkout-service.ts, lib/server/payment-gateway.ts, app/api/checkout/ |
| Fulfillment | lib/server/fulfillment-service.ts |
| Contact/quote submissions | lib/server/submissions-service.ts, lib/server/contact-email-service.ts |
| Email transport | lib/server/email-transport.ts |
| Newsletter | lib/server/newsletter-subscribers.ts, lib/server/brevo.ts |
| Exchange rates | lib/server/currency-service.ts |
| Database and schema | lib/prisma.ts, prisma/schema.prisma, prisma.config.ts |
| Shared visual rules | app/globals.css |
| Redirects and image host policy | next.config.ts |
| SEO routes | app/sitemap.ts, app/robots.ts |

## Storage boundaries

- PostgreSQL through Prisma stores catalog, categories, users, addresses, cart/wishlist records, orders, admin accounts, and request models defined in the schema.
- lib/server/db.ts contains an in-memory store. Some legacy flows still reference it. Inspect callers before assuming durability.
- lib/catalog.ts includes fixtures and shared catalog utilities. It is not the sole source of current persisted products.
- Cloudflare R2 stores uploaded product media. Public assets in public/ also remain in use.
- Browser providers coordinate client state. Trace persistence and synchronization through their imports and API calls before changing them.
- lib/generated/prisma/ is generated and ignored. Regenerate it after schema changes.

## Styles and assets

Global styling is largely custom CSS, with Tailwind v4 available. Wholesale uses its CSS module. Sora and IBM Plex Sans are configured in the root layout. Reuse existing styles and inspect later selectors before adding overrides to the large global stylesheet.

public/b2b/ contains wholesale assets despite the page route moving to /wholesale. Asset paths do not determine page routes. Official catalog URL is centralized in lib/product-catalog.ts.

For user-supplied offline photos and workbook paths, read the Images and Product Data section of CODEX_UI_PREFERENCES.md. These external resources are machine-specific.

## Efficient navigation

Start with this table, then read the owning file and its direct imports. Use targeted rg searches, for example `rg -n 'getProduct' app/products lib/server/catalog-products.ts`. Exclude generated clients, build output, lockfiles, and image directories from broad content reads unless relevant. Read package.json for actual commands instead of guessing script names.
