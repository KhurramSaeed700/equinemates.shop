# Codex UI Preferences

Use this file as the quick taste reference before making frontend or admin UI changes in this repo.

## How To Maintain This File

- Update this file proactively when user feedback reveals a repeatable preference.
- Do not wait for an explicit request to add a preference here.
- Treat screenshot annotations and correction notes as durable taste signals when they repeat across UI tasks.
- Keep new notes concise and practical so they remain useful before future edits.
- If the same visual correction repeats, prefer a structural fix over stacking more CSS overrides.

## Core Style

- Keep admin and operational screens compact, practical, and scan-friendly.
- Prefer flat layouts over stacked cards or decorative panels.
- Avoid low-value admin header stats. Keep only the stat/action the user actually needs in that area.
- In dark mode, avoid unnecessary filled backgrounds. Inputs and previews should feel integrated with the canvas unless a frame is clearly needed.
- Alignment matters: related controls should share the same left edge, width, height, and row rhythm.
- Avoid adding dividers or separators unless they solve a clear readability issue. Remove them if they make the layout feel boxed in.
- Do not add explanatory UI text unless it is real user-facing content.
- Avoid opening visible local helper windows while running commands. Prefer direct terminal commands such as `pnpm.cmd` on Windows when needed.

## Admin Panel

- The product search bar should be as wide as the Product Name field area.
- The search input and its button should align cleanly with the field row below.
- Paired controls such as a search input plus Search button should combine into one clean footprint that matches the related field width.
- Keep the admin product finder focused on search. Do not add an `Open Product` toolbar button beside the Search button unless explicitly requested.
- Search bar height should match the side menu item height when those elements visually sit in the same band.
- Toolbar buttons should not float above or below nearby fields.
- When a screenshot says a button should line up with the field below, move it to that visual row or a clearly lower aligned row instead of leaving it cramped in the top toolbar.
- The side rail should stay compact and quiet. Do not add a vertical divider beside it by default.
- Product form inputs should sit in a tight grid with consistent vertical spacing.
- SKU input controls should sit higher in the row, with the SKU preview below them.
- Treat previews such as Base Price Preview as supporting information. In dark mode, avoid a separate filled block background unless explicitly requested.
- Upload section headings need enough top and bottom spacing so they do not feel cramped against the form above.
- Admin text-formatting helpers should be compact and field-adjacent, with icon-led buttons rather than a large rich-text toolbar.
- Long-description formatting should keep the site font and fixed text size. Include only useful inline/list controls such as bold, italic, underline, numbered list, and bulleted list; skip font, text-size, and alignment controls.
- Rich text fields should be true live-preview/WYSIWYG editors when formatting is requested. Do not show raw markers such as `**bold**` in the editable field.
- Prefer a proven editor library for rich text behavior, undo history, selection handling, and toggle commands instead of hand-rolling textarea string manipulation.
- List formatting buttons should be dual-function toggles: apply the list style when it is absent, and remove the same list style when it is already applied.
- Bullets and numbers in rich text fields must be visibly inside the editable area, including in dark mode and while text is selected.
- Admin form validation should be visual and immediate after a failed save attempt: add a clear red outline to each missed required field, and outline grouped requirements such as category selection or image upload at the panel/card level.
- For missing required fields, highlight the exact thing the user needs to fix. Do not rely only on generic status text.
- In super admin/admin directory rows, role badges such as `Admin` and `Super Admin` should sit inline with the account identity row, aligned to the email/name baseline. Do not let role badges float in a separate vertical column that looks detached from the admin entry.

## Mobile Navigation

- Mobile drawer headers should stay compact. Do not show redundant labels like `Account` or `Browse categories` when the avatar/menu context already explains the area.
- Mobile drawer utility controls should be icon-sized and left-aligned, not stretched into full-width buttons.
- Avoid extra square borders around icon controls unless the user explicitly asks for framed buttons.
- When framed mobile utility controls are requested, use compact square icon buttons in a row, similar to wishlist/cart/theme controls with small count badges.
- Category rows in the mobile drawer should be flat with square corners.
- Do not add internal divider lines between category labels and their chevron toggles.

## Footer

- On mobile, footer utility link groups can be arranged in a compact two-column layout when the content is short and scannable, while broader sections such as social links and newsletter signup should remain full width.

## Copy

- Empty category product pages should say exactly: `No products found in this category`
- Prefer direct, specific wording over generic filter language when the page context is a category.

## Visual Checks

- Check dark mode specifically for admin UI changes.
- Compare neighboring elements visually, not just by CSS values.
- Watch for hidden grid columns, unused optional buttons, or reserved layout space that makes fields look shorter than they should.
- If a change is made from a screenshot note, match the visible intent first: spacing, alignment, width, height, and visual weight.

## Storefront Preferences

These notes summarize explicit feedback in this conversation. Earlier requests describe intended behavior. Verify implementation in the current code before assuming they are complete.

- Keep website text minimal. Remove repeated headings, filler marketing copy, source labels, and unnecessary explanations. Preserve required instructions and meaningful status feedback.
- Use the site's established fonts, colors, and logo. Avoid mismatched card backgrounds, accidental two-tone panels, and visible seams.
- Constrain wide desktop layouts with comfortable side margins. Avoid stretching content across a wide monitor.
- Product titles should be smaller and occupy a stable vertical area so switching variants does not move the price, options, or purchase controls.
- Product photos should show the full product clearly. Image backgrounds should be pure white in both themes, with no dark letterboxing or silver surrounding area.
- Hovering gallery thumbnails should select that image. Zoom should appear within the main product image area.
- When a gallery image changes, keep the previous image visible while the next loads. Show a small loading indicator and enable in-place hover zoom as soon as the new image is ready.
- Each product gallery should contain only that product's images. Different collar designs need separate listings. Match image, SKU, title, and description.
- Search results need recognizable product photos and readable names, with tight spacing between rows.
- Frequently bought together should show every item in a vertical list with larger photos, visible selection controls, total price, and a clear add-selected-items action.
- Adding a bundle should produce separate feedback for each item added.
- Wishlist should open as a side drawer like the cart.
- New badges need strong contrast against the underlying image in either theme.
- Site settings should be a compact popover near its trigger. Keep language text and its chevron close together.
- Newsletter popup should be larger, readable, centered in the viewport, and styled with the website's fonts and colors.
- Account login should fit comfortably within the viewport, with little copy and a centered Shop button.
- Shop login should use its recognizable purple appearance consistently in light and dark modes, with a small Shopify icon and a centered OR between Shop and Clerk.
- Login controls should have smooth, complete corners and no clipped edges.
- Show a white loading screen until the account interface is ready, avoiding partially rendered cards and layout jumps. Provide a recoverable failure state.
- Clerk production credentials and localhost compatibility need actual verification. Do not hide development mode through cosmetic changes or create an alternate login view without a request.

## Wholesale and Public Homepage

- The public root page is a branded coming-soon page with logo, concise message, contact details, and social links. It has no navbar.
- The developing storefront is at /dev.
- Wholesale landing page is /wholesale. /b2b redirects there. The existing detailed quote form is at /wholesale/quote.
- Correct public contact email is info@equinemates.com. It supersedes the earlier thequeenmates.com spelling.
- Wholesale hero should have text on the left and a photo on the right, stacking on mobile. The full-width banner was rejected.
- Use https://bio.site/equinemates for brand wording, catalog links, social links, and product naming. Revisit the source when asked.
- Current copy direction is concise catalog, business orders, connect with us, and products on Amazon wording.
- Use professional, buyer-facing “Wholesale & business orders” wording with a descriptive “Explore wholesale” link on the coming-soon page.
- When the user asks for text changes only, keep images and layout intact.

## Images and Product Data

- Prioritize the user's real catalog photos and spreadsheet data. Inspect for visible third-party logos and match the photo to the correct product.
- Avoid schematic SVG product illustrations like the original hoof rasp card.
- Product images should feature the actual object clearly against a simple background.
- AI generation is allowed when a suitable real photo cannot be found. The user explicitly authorized this fallback.
- Choose external photos whose licenses allow use without visible credit. Do not introduce source or photographer text into the customer-facing page.
- Stock facility images must not be described as verified photos of Equinemates facilities. Prefer authentic company images when supplied.
- User photo library is /run/media/ks-hp/New Volume/Libraries/Downloads/Business product catalog nov26/combined/
- Product workbook is /run/media/ks-hp/New Volume/Libraries/Downloads/Business product catalog nov26/Veterinary-supplier-product-database.xlsx
- Alternative mount alias may be /home/ks-hp/Videos/Code 2026/equinemates shop/code/equinemates.shop for this repository. Check availability before using paths.

## Animation and Loading Behavior

- Explicit requests so far concern preventing layout shifts and partial login rendering, thumbnail hover selection, in-place zoom, and drawer interactions.
- No specific animation duration or easing has been chosen by the user. Do not invent one as an established preference.
- Maintain readable, stable controls during state changes.

## Change History

This is a retrospective summary from the conversation, not a commit-by-commit audit.

- Through 2026-12-10 — Requested storefront improvements to product titles, gallery zoom and hover, image matching, badges, bundle layout and notifications, wishlist drawer, search thumbnails, desktop margins, settings popover, newsletter, and login layout/loading.
- 2026-12-10 — Requested public coming-soon root, storefront at /dev, and wholesale landing page. Renamed /b2b to /wholesale with a redirect and retained the quote form at /wholesale/quote.
- 2026-12-10 — Requested wholesale catalog, social links, and product information inspired by the Equinemates Bio Site.
- 2026-12-11 — Corrected contact email to info@equinemates.com.
- 2026-12-11 — Requested clearer real product imagery, factory/workspace/warehouse imagery, and minimal visible copy. Rejected source credits on the page.
- 2026-12-11 — Authorized AI product imagery as a fallback, then supplied a local photo collection and product workbook. A real catalog hoof rasp image was selected for the wholesale category.
- 2026-12-11 — Rejected the overly wide wholesale hero. Requested left-side text and right-side image.
- 2026-12-11 — Requested a further Bio Site review limited to wording. Wholesale copy was shortened around catalog browsing and business enquiries.
- 2026-12-11 — Requested persistent preferences and change history for future agents. Added this continuity guidance and a root AGENTS.md entry point.

## Handoff Maintenance

- Before editing, read this file and inspect the relevant code and current Git status.
- After meaningful feedback, update the relevant preference and append a concise dated history entry.
- Record user decisions as decisions, and verify implementation separately.
- Resolve conflicting preferences using the latest explicit request. Remove superseded guidance or mark it clearly.
- Keep notes factual and concise. Avoid duplicating the full conversation.
- Local changes, commits, pushes, and deployments are separate states. Report only verified states.
- 2026-12-11 — Requested a repository that is easier for future agents and developers to understand with less repeated context. Added focused architecture, setup, verification, and handoff documentation linked from README.md and AGENTS.md.

- 2026-12-15 — Updated the coming-soon wholesale invitation to “Wholesale & business orders?” with “Explore wholesale” linking to /wholesale.

- 2026-12-15 — Storefront hero banners must support left/right swiping on mobile, preserve vertical scrolling, and retain dot navigation.

- 2026-12-15 — Coming-soon wholesale navigation should be a prominent, easily clickable button using the existing primary button style.

- 2026-12-15 — Requested image watermarks and controls to deter automated extraction. Use server-rendered Equinemates branding on delivered product images and preserve usable shopping/accessibility. Public content remains copyable.

- 2026-12-16 — Fixed square glyphs in production watermarks by embedding vector letter outlines. Watermarks must render without installed server fonts.
- 2026-12-16 — Requested stable gallery image loading with visible progress and immediate in-place hover zoom once the selected image is ready.
- 2026-12-16 — Watermarks should be subtle and stay out of the main product view; use one small, faint mark near the image edge.
- 2026-12-16 — Quick preview should show selectable listing variations with photos and prices; selection updates the preview and cart target.
- 2026-12-18 — Requested real Shop authentication and returning-customer recognition. Removed the inactive local Shop preview button; actual integration remains pending Shop OAuth app credentials and provider configuration. See docs/SHOP_AUTHENTICATION.md.

- 2026-12-18 — Admin rail expansion on hover or keyboard focus must reserve layout space so menu labels never overlap the search or product form. Collapsed items must fit inside the rail.
