# Content protection

Product images delivered through /api/r2-images are resized to at most 1600 pixels and served as WebP with a subtle Equinemates mark baked into the lower corner. Stored R2 originals are unchanged. Changing the watermark requires changing the wm version in lib/image-utils.ts to bypass existing Next image caches.

Catalog and search APIs reject browser requests marked cross-site, cap catalog response sizes at 100, and throttle by Vercel's platform IP header. Limits are per process, reset on cold starts, and apply only when a trusted platform IP is available. Image requests allow 300 per minute and catalog/search requests share 120 per minute per process.

These controls deter casual copying and some bulk automation. Clients can omit browser headers and public content can be copied or screenshotted. Local public assets, externally hosted images/catalog PDFs, and public R2 original URLs remain accessible. Public bucket access must be changed at the storage provider to restrict original downloads. Review upload, admin preview, and deletion flows before changing bucket visibility.

For distributed bot enforcement, configure the hosting firewall with rate limits/challenges and monitor legitimate shopper traffic. Do not rely on this process-local limiter as a global quota.

No global right-click, keyboard, or text-selection blocking is used. Standard navigation and accessibility remain available.

Headers in next.config.ts add MIME sniffing protection, restrict framing to the same origin, and limit referrer disclosure. No broad Content Security Policy is added because Clerk, Shopify, and external integrations need a separately verified policy.

Watermark lettering uses precomputed vector outlines to avoid missing server fonts. The DejaVu license is retained in docs/licenses/DejaVu.txt. Current image cache version is wm=3.
