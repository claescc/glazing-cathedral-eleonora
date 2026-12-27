# Eleonora Ceramics Material 3 design system

Updated 4 October 2026.

## Active V3 design authority · 27 December 2026 (isolated reconciliation draft)

Historical implementation notes below describe their dated source state, not the approved V3 target. [Issue #2](https://github.com/claescc/glazing-cathedral-eleonora/issues/2) establishes M3 exclusively (M2 excluded). The [independent design-system decision](https://github.com/claescc/glazing-cathedral-eleonora/issues/2#issuecomment-7961329295) and [Nebula DS naming decision](https://github.com/claescc/glazing-cathedral-eleonora/issues/2#issuecomment-7961356936) supersede the internal canonical catalogue proposal and former Complexity Nexus Design System product naming. Nebula DS owns the versioned shared component catalogue and implementation; Cathedral consumes that same version with its brand preset. Existing `@complexity-nexus/*` private package names and historic records are retained pending a reviewed distribution plan.

Approved font hierarchy (D-004; source: Issue #2):

| Role family | Primary | Secondary | Tertiary |
| --- | --- | --- | --- |
| Sans serif | Elms Sans | Comfortaa | Montserrat |
| User-defined technical typography hierarchy | Anonymous Pro | Cutive Mono | Quicksand |

Quicksand occupies the user-defined tertiary technical hierarchy; do not represent it as inherently monospace or use it as an assumed fixed-width face. Historic Roboto, Google Sans Code, Georgia display and Montserrat-primary instructions are superseded where incompatible. The palette and original source text, records, imagery and interactions remain authoritative. Font availability, role-token mapping and actual rendered typography must be verified; this governance change is not implementation evidence.

Retain current navigation and natural-proportion media behavior pending explicit approval of visual/IA and unresolved image-fit changes. Apply M3 component anatomy, variants, states, layout/spacing and accessible behavior across all routes, not merely CSS names. See [G−1 register](docs/governance/G-MINUS-1-REGISTER.md) for all open decisions and release gates.

## Architecture contract

`PRODUCT-ARCHITECTURE.md` is the canonical product and information-architecture contract. This document implements that contract visually. The shared hierarchy is global shell → room/page identity → local navigation → task controls → content/contextual links. Room colour and editorial character may vary; interaction grammar may not.

## Source and scope

The supplied `Material Design 3 - M3` PNG kit provides visual references for layouts, navigation, buttons, search, cards, lists, fields, dialogs and responsive behaviour. The site implements those patterns in plain HTML and CSS. Google’s [Material Design 3 foundations](https://m3.material.io/foundations/) and [canonical layout examples](https://m3.material.io/foundations/layout/canonical-examples/overview) provide the underlying system guidance.

The redesign applies to the whole public site: Home, Atlas, Glaze Families, Recipes, Layering, Learn, Kiln, Materials, Restoration, Masters, Tribute, Notebook and Reading. Ceramic records, recipes, source citations and photographs remain owned by their existing data files.

## Implementation

- `material3.css` owns base M3 tokens and compatibility aliases used by existing components.
- `m3-site.css` owns the active light, dark and high contrast theme, adaptive scaffold and component presentation.
- `styles.css` retains content-specific layout and interaction styling. `ceramic-palette.css` is no longer loaded by public pages.
- `theme.js` handles the appearance preference.
- `index.html` is the source page. `page-routes.mjs` generates the other public routes, and `build-static.mjs` prepares `dist/`.
- `typography.html` displays the active type and colour roles.

## Layout and components

- Compact widths use Home, Atlas, Recipes, Learn and Rooms in the navigation bar. At 840 CSS px and above, a labelled navigation drawer exposes Reading Room, Materials Archive, Kiln Chapel, Layering Laboratory, Hall of Masters and Restoration Room directly.
- The top app bar holds the brand, library search, Saved and Settings at every supported width. Settings uses a native dialog and appearance radio choices. System is the initial preference; choices made in the new panel persist. The previous dropdown preference is replaced by a versioned preference key.
- Atlas has visible local navigation for Colour atlas and Glaze families. Search and surface type remain primary task controls. On compact screens colour and advanced filters use progressive disclosure; active advanced filters retain a count indicator. Result count, sort and display mode form one subordinate results toolbar immediately before catalogue content. Expanded layouts may expose filters without changing their semantic order. Glaze families has its own open guide and historic surface gallery, with shareable Atlas search links.
- Recipes starts with Find a formula, Plan glaze layers and Read the source books. Atlas initially renders 36 matches and Recipes 24. Show more appends the next group and focuses its first card. Search and filters operate on the complete collections.
- Action buttons use explicit semantic foreground/background pairs. Navigation uses links, appearance uses radios, and catalogue choices use selects or swatches.
- The Home page uses a featured introduction, actual ceramic imagery, room cards and curated routes.
- **Historical typography (superseded for V3 by D-004 above):** Roboto is the interface and reading face. Google Sans Code is retained for technical values. Material Symbols Rounded supplies icons.
- Light, dark and high contrast modes are available. The semantic M3 colours are applied through `--md-sys-color-*` roles. Ceramic photographs retain their source colours.

## Ceramic window stories

The user's 1 October refinement adds imagery to all eight floor-plan cards and gives them cobalt, rose, ember, ochre, jade, amethyst, terracotta and teal identities. Arched card media mixes existing ceramic source photographs with crops of one original decorative mural. The mural follows mineral earth, hands shaping clay, kiln fire, glazing and studio knowledge. It is generated illustration, not source evidence. Its generation prompt and provenance are in `assets/artwork/README.md`.

The same story colours map to M3 semantic roles on each destination, with light and dark pairings, tinted collection cards, chapter-header artwork, and a dark teal footer. At 375 px the floor plan uses two columns; at 840 px it uses four. The 320 px route check found no horizontal overflow on the 12 public destinations. Measured floor-plan title, description and label pairs range from 5.54:1 to 9.37:1 in the tested light mode. This is scoped contrast evidence, not an accessibility certification.

## Verification

Run `node build-static.mjs`, `node tools/check-site.mjs` and `git diff --check`. The checker validates JavaScript syntax, tracked JSON, static IDs and local references. Browser checks should cover 320 px and 375 px phone widths, an expanded desktop width, all public routes, the Atlas dialog and the room menu. These checks do not constitute a complete accessibility certification or a factual review of ceramic source material.

## Interior libraries and gallery · 2 October 2026

Atlas, Glaze Families and Recipes open directly on their task heading. Other interior routes retain a compact decorative ceramic illustration alongside their title panel. Recipes use searchable parchment book cards with actual source photographs; Learn has eight chapter links and reading panels; Masters uses arched surface-reference gallery cards. **Historical typography (superseded for V3 by D-004):** Georgia is the editorial display face on these book and gallery titles, while M3 controls retain Roboto. Generated artwork is labelled as decorative; historical attribution is never inferred from it. Asset prompts and provenance are recorded in `assets/artwork/README.md`.

## Navigation and control verification · 4 October 2026

The browser pass covers 13 destinations at 320, 375, 700, 1024 and 1440 CSS px, including room discovery, Saved/Settings visibility, button labels and horizontal overflow. Interaction checks cover System appearance changes, persistence, native dialog Escape/focus return, swatch keyboard selection, catalogue pagination, taxonomy search links and opening/closing a recipe formula. Rendered text in visible buttons, links, selects and summaries was checked against the 4.5:1 normal-text and 3:1 large-text thresholds across 12 routes in light, dark and high contrast modes after theme transitions settled. These are scoped checks, not a complete accessibility certification.

## Default artwork fit inside arches · 10 October 2026

Cathedral artwork cards display the complete image with `object-fit: contain` and centred positioning. Reserve internal space for the arch curvature so the image does not clip against its corners. This is the default across amphorae, documented artist records, Hall of Masters gallery cards and featured artwork. Do not use `cover` for artwork; decorative illustrations are separate from artwork records. Check portrait and landscape images at compact and expanded widths when introducing a new arched card.

## Shared Cathedral card primitive · 10 October 2026

Home room cards, recipe records, learning chapters, amphorae and Masters records share the Cathedral card primitive. `--cathedral-card-arch`, `--cathedral-card-border`, `--cathedral-card-ink` and `--cathedral-card-image-height` own its geometry and presentation; `--cathedral-card-tone` provides a content or room variant. Existing component selectors adapt to this primitive; new cards can use `.cathedral-card`. Artwork uses centred `contain` with clearance for the arch. Decorative room illustrations retain their separate background treatment. Task controls and reading panels keep their existing interaction and reading structure.

## Shared Cathedral media atom · 12 October 2026

`cathedral-media.js` defines `<cathedral-media>` and the `cathedralMedia()` renderer. All chapter, lesson, recipe, room-discovery, kiln, material, restoration, timeline, exhibition, saved, related-surface and artwork-card photographs consume this atom. `cathedral-media.css` composes the atom with existing card content; it does not own image fit. `arched-rooms.css` now owns only the approved room content width.

The atom uses an open shadow root: the photograph has `width:100%` and `height:auto`, preserving its complete source proportions without padding or an image mask. The frame owns the arch boundary with zero padding and a transparent background. The photograph starts at the top of the frame; the frame clips only the arch corners. No blank cap is inserted. Legacy size attributes are accepted but do not constrain photographs to thumbnail heights. Rectangle is a contextual variant without the arch rise. Consumers supply source and alt text; page CSS must not override internal sizing.

Card links/buttons retain their native semantics and keyboard focus. Decorative images use empty alt text; meaningful images retain supplied descriptions. Colours inherit the active theme tokens. Do not add direct card images or page-specific image-fit rules: use this atom and its documented variants. Atlas, Glaze Families and Reading retain their native image-rendering path under the user's exclusions. Banners, logos, document facsimiles, portrait and interactive comparison previews are separate media roles.

`tools/check-media.mjs` runs through the normal site check and covers attribute escaping, exclusions, registration order and removal of the old sizing owner. `tools/audit-media-browser.mjs` checks rendered frame/image geometry, natural proportions, zero image padding, visible consumer coverage, fallbacks and overflow. Run the browser audit on desktop and compact viewports, including content appended by pagination.

## Shared flat notification family · 12 October 2026

`cathedral-notice.js` owns `<cathedral-notice>`; `cathedral-notice.css` owns its shadow-root presentation and semantic tokens. `notification-preview.html` is a local component showcase, excluded from the production build. Reference images supplied by the user inform the flat colour bar, outlined status icon, square geometry and coloured-header card. No reference image is embedded. This component is available for integration; it is not yet mounted on public routes.

### Variants and usage

- `kind`: `info` (default), `error`, `success`, `warning`, `confirmation`. Meaning is expressed through both icon and text.
- `presentation`: `alert` (default), `card`, `label`. Alerts are in-flow messages; cards share the same anatomy with a coloured header. Labels open a native modal dialog containing the explanation.
- `heading` and `message`: plain text only. Supply the actual outcome, context and recovery action.
- `dismissible`: adds a labelled close control to alerts/cards. Cards also have a labelled bottom action.
- `action-label`: card action text, defaults to Close. `notice-action` is emitted before dismissal; `notice-dismiss` is emitted when an alert/card is dismissed. Both bubble and include `detail.kind`.
- `announce`: opt-in live announcement for newly inserted feedback. Errors use `role=alert`; other kinds use `role=status`. Initial construction content does not require an urgent announcement.
- `floating`: fixed placement for an alert, card or label; compact placement reserves bottom-navigation space. Integration must check collisions with back-to-top and other floating controls.

Load the script once and create components with their attributes set before insertion. Attributes are read on first connection; dynamic attribute updates are not supported. There is no automatic dismissal, persisted dismissal or notification queue. Ordinary alerts do not take focus. Label dialogs use native modal keyboard behaviour, Escape dismissal and focus return. Confirmation is a visual semantic variant; a two-action decision dialog requires a separate explicit interaction contract.

```html
<script src="cathedral-notice.js" defer></script>
<cathedral-notice kind="warning" presentation="label" heading="Under construction"
  message="This website is still being built. Some features may not work, pages may be incomplete, and parts of the design are still being refined." floating>
</cathedral-notice>
```

Tokens: `--notice-info`, `--notice-error`, `--notice-success`, `--notice-warning`, `--notice-radius`, `--notice-space`. Card content uses `--notice-card-background: #fff` and `--notice-card-foreground: #242934`, keeping the white content area from the approved reference across appearance modes. High contrast and forced-colour treatments are provided. All notification surfaces, close controls, labels and actions have zero border radius. Cards use a taller coloured header, an outlined status icon and a plain content surface with one prominent action. `action-label` also sets the label-dialog action. No gradients or decorative shadows. Native buttons have at least 48px interaction height.

### Global notification geometry

Semantic kind changes only colour and the status glyph. Each presentation has one shared geometry across all kinds. Cards are 360px wide (clamped to the available width), 480px high, with a 240px header (exactly half the card), an 80px outlined icon frame and a action up to 240px wide and 48px high. Alerts have a shared 112px minimum height. All status glyphs use the same circular frame. The shared geometry tokens are `--notice-card-width`, `--notice-card-height`, `--notice-header-height`, and `--notice-alert-height`; do not override these per kind or route. Internal scrolling is prohibited. Copy limits are 20 Unicode code points for headings, 80 for messages, and 20 for actions. Over-limit components emit `notice-invalid` and remain unrendered until corrected and reinserted. Copy is never silently truncated. Very short viewports or enlarged text may require document-level scrolling; the notification itself does not scroll.

Cards use an exact 50/50 split between the coloured header and white content area. All kinds share this split. The content area uses compact shared spacing rather than reducing the coloured half.

### Approved reference anatomy

The coloured half contains the outlined status icon and title, both centred. The white half contains only the centred message and a flat text action. All semantic types share this structure and dimensions.

## React / TypeScript / Tailwind migration · 22 November 2026

The first production consumer is the shared notice family, including the global construction notice. The library's other components remain on their existing implementation until migrated and checked. The target stack is not yet a claim of a complete Next.js or commerce-platform migration.

- `packages/ui` (`@complexity-nexus/ui`) owns React `Button` and `Notice`, their TypeScript contracts and shared layout. Button uses Radix Slot for composition; Notice retains the native dialog's keyboard and focus behaviour. Components are client boundaries suitable for consumption from a React/Next.js application.
- `packages/theme-cathedral` supplies semantic CSS custom properties. A different brand supplies the same token contract and can override it at its component host. Colours belong in the preset, not JSX. Existing notice attribute/event contracts remain available through the Cathedral adapter.
- `apps/cathedral` adapts `<cathedral-notice>` to the React package and compiles Tailwind CSS. No browser Tailwind CDN or runtime compiler is used. The adapter waits for its stylesheet before rendering and unmounts on disconnection.
- `cathedral-notice.js` and `assets/design-system/notice.css` are committed production bundles. `cathedral-notice.css` is a compatibility import, not another layout owner. Existing static routes consume the migrated component immediately through the same script URL.
- pnpm workspaces and Turborepo own build/check orchestration. Run `pnpm install --frozen-lockfile`, `pnpm run build`, `pnpm run check`, then `pnpm run test:ui`. Browser tests need `pnpm exec playwright install chromium`; `CHROME_PATH` can select an installed Chrome for local checks.
- `.github/workflows/design-system-ci.yml` rebuilds, type-checks, runs the existing release/preservation checks and browser regressions, and detects stale committed bundles. The established GitHub Pages production deployment remains in place; this CI job does not change Pages settings or claim to gate that existing deployment.

### Reuse contract

Import `Button` and `Notice` from `@complexity-nexus/ui` in a workspace consumer. Compile `@complexity-nexus/ui/styles` together with the selected theme preset using Tailwind. Add the UI package source to the consumer's Tailwind source detection. Use the Cathedral shadow-root adapter for the current static site; a React consumer can render the components directly. Shared component selectors use the cnx- namespace and data-ui-component attributes, so generic card, label and dialog styles do not leak into a consuming website. Packages are private workspace packages, not published npm releases.

The semantic preset currently includes status colours and their on-colours, surface/on-surface, font, control height and focus dimensions. Geometry defaults are shared component values. Remaining legacy components and comprehensive typography/spacing/elevation/motion token consolidation remain tracked migration work. Material Design 3 remains the governing reference; Radix or Tailwind usage alone does not establish M3 conformance.

### Validation scope

Learn and Reading are exercised at 320×256, 375×667, 667×375 and 1440×900. Tests require the React runtime marker and check dialog geometry, dismissal, reopen/Escape, focus restoration, token-driven colour override and an announced dismissible error variant. Existing content and source assets remain protected by the unchanged preservation baseline. These checks are not a complete accessibility or user-research study.

### Dismissible labels · 22 November 2026

`Notice` supports `dismissible` for label, card and alert presentations. Label dismissal is a separate named button with the shared control size; it calls `onDismiss`. Persistence remains a consumer responsibility: the Cathedral's construction notice saves explicit dismissal for the current tab. Closing its explanatory dialog alone does not dismiss the label. `--ui-inline-gap` is the preset token for label-group spacing.

### Shared page navigation · 23 November 2026

`PageNavigation` is a reusable React/TypeScript component built from the shared Button and token-based Tailwind styles. The current synchronous source reader consumes deterministic HTML pre-rendered from that component at build time; its existing page-data loading and event handlers remain in the reader adapter. This is a static React consumer, not a claim that the reader is fully hydrated in React.

On compact screens, Previous and Next share the first row, with the labelled page field below. Expanded screens use a single row. Buttons and page input use the shared 48 px control baseline. The Cathedral preset maps navigation surfaces to the site's current light/dark/contrast colour aliases. `assets/design-system/page-navigation.js` is generated and checked by CI. The shared stylesheet is linked before reader initialization; legacy reader rules explicitly exclude migrated controls.


## Appearance and permanent room discovery · 23 November 2026

The Cathedral preset in `packages/theme-cathedral/tokens.css` now owns the corrected light, dark and high-contrast foreground/background roles consumed by the shared Tailwind stylesheet. System remains a preference that selects one of these three appearances. Legacy component adapters in `packages/ui/src/styles.css` pair surfaces and text explicitly while migration continues; do not introduce another page-specific palette. Room identity colours use dark readable accents in light mode, light readable accents in dark mode and black in high contrast. Photographs keep their source colours.

The homepage room grid is permanent navigation. `.room-discovery` is a non-interactive container, not a details/summary disclosure. All current and future room entries must remain visible without opening a control.

The shared footer layout lives in `packages/ui/src/footer-layout.css` and uses preset tokens. It provides sufficient wordmark width, normal word wrapping, readable dedication/credits and 48 px footer links. The back-to-top utility yields while the footer is in view.

Run `pnpm run audit:pages` after building. It checks 13 public routes at 320, 375 and 1440 CSS px in all three appearances, with cache disabled and cleared before reloads. It captures full pages and footers, checks document overflow and footer wordmark geometry, and applies the project's 7:1 floor to rendered text on solid/composited CSS surfaces. The report lists excluded image/gradient surfaces. Pseudo-elements, canvas, shadow roots, disabled states and assistive-technology behaviour need separate checks; this suite is not a declaration of legal compliance. Appearance controls, persistence/System switching, notice interactions and reader navigation retain targeted tests. CI retains audit artifacts for inspection. Screenshots must be inspected, not merely generated.


### Settings choice rows · 23 November 2026

Appearance rows and the dialog close action use `--ui-control-height`, shared with reader and footer controls. The whole label is the radio hit area; the visual radio remains native. Compact dialogs retain internal scrolling on short viewports. Regression checks cover Home and Reading at small, standard mobile and expanded sizes, whole-row activation and Escape/focus return. No additional theme or page-specific sizing token is introduced.


### Complete long-page audit evidence

The audit waits for Reading results, fonts and visible image decoding, including open media-component shadow roots, before computing screenshot height. It checks document stability and PNG dimensions, and captures separate footers. Long pages over 16000 CSS px also produce overlapping viewport tiles with a scroll-range manifest; use those tiles to review the complete long page because a full-page raster with the expected dimensions can still be visually incomplete. `AUDIT_ROUTES=reading` is an explicitly scoped diagnostic only; default and CI runs retain all public routes.


### Source-reader return contract · 25 November 2026

The existing reader adapter owns source URL state and native-dialog return behaviour. When a Reading source closes, its book/page parameters are removed while other query parameters and the pre-open hash are retained. Reloading that closed view must keep it closed. The original opening control regains focus when it is still rendered; direct Reading links return to source search. Reader use from a recipe retains that route's URL and opening control. Both the close action and Escape use the same native close handler.


### Reader close action · 25 November 2026

The reader's Close action is pre-rendered from the shared React Button with the reusable `cnx-button-surface` treatment. It shares the existing token-driven surface-button styling with pagination controls and consumes the site's current appearance roles. Legacy reader sizing selectors exclude shared controls. The existing generated reader-controls object retains its pagination HTML API and adds the close-action HTML; the reader adapter attaches its native-dialog close behaviour after insertion.


### Source-action readiness · 25 November 2026

The source-reader adapter attaches recipe source actions when both the selected formula and catalogue mapping are available. Formula updates and catalogue completion call the same synchronizer. A recipe opened during catalogue loading gains its source action when loading completes, with no reopen required and no duplicate action. The shared reader's close/focus contract remains the same.


## 25 November 2026 · Source-reader failure recovery

- Controlled fresh-context production reproduction returned HTTP 503 for a source-page request: the reader exposed only Close and disabled paging, with no in-place recovery. Visitors were told to close and try again.
- Added an in-place Try again action rendered from the existing shared React Button and surface tokens. It retains the requested book/page and the original return target/address. The failure heading now says Source unavailable instead of retaining Opening source page.
- A persistent polite status region reports loading, failure and loaded page; the page body exposes its busy state. Retry replacement retains keyboard focus on the persistent Close control. This is markup/browser verification, not a claim of tested screen-reader speech.
- Deterministic regressions at 320, 375 and 1440 px in light, dark and high contrast simulate two successive failures, hold the successful retry to check loading state, then require requested page 20, working Next, Escape, URL cleanup and return focus. Retry must use the shared Button, fit the viewport and measure at least 48 px in both dimensions.
- Guidance consulted 2026-11-25: W3C WAI, Understanding SC 4.1.3 Status Messages, https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html. The status region exposes changing progress/error information without moving focus to the message. No full accessibility-conformance claim is made.


## 25 November 2026 · Compact catalogue results toolbar

- The scheduled all-route live capture review exposed the Atlas count wrapping almost letter by letter at 320 px. The compact three-column grid assigned remaining width to the count after the fixed-width sort and view controls. No horizontal document overflow occurred, so the previous overflow check did not detect it.
- The shared Tailwind-package results-toolbar adapter now reserves a full compact row for its count and allows the existing sort/view controls to wrap below, using the shared inline-gap token. Expanded layout and content order remain unchanged. No content is hidden.
- Added count geometry and no-overflow checks at 320, 375 and 1440 px, including 200% root text: the count must fit its longest word and remain within three text lines. The full all-route/appearance audit and actual capture inspection remain required.

- Guidance consulted 2026-11-25: W3C WAI, Understanding SC 1.4.4 Resize Text, https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html. Root-text enlargement is a targeted stress check, not a complete browser-zoom or legal-conformance audit. The preset exposes the compact track minimum as --ui-compact-control-track (8rem).


## 27 November 2026 · Live inspection isolation

The page audit uses a separate browser context for each appearance capture, with cache clearing/disabling, a reload and blocked service workers. Canonical live requests are paced through one queue with a 25 ms admission interval; local/CI runs retain their original request delivery. The report includes the interval, exact route/width/appearance coverage and long-page tile manifests. A partial or rate-limited run is not a successful full-site visual review.


### Search-index recovery · 28 November 2026

The static Reading adapter consumes a pre-rendered shared React Button for search retries. The generated reader-controls object adds searchRetryButton without changing its existing keys. Current query/filter state stays in the existing controls. The result region exposes busy state, hides stale results during loading/failure, and restores them only after the current request succeeds. Retry activation returns focus to the persistent search field before hiding the action; status text remains in the existing role=status region. Surface/foreground and 48 px control values remain owned by the shared Tailwind styles and injectable theme tokens.


### Catalogue readiness and recovery · 28 November 2026

The Reading adapter routes both search-index and catalogue/visual-metadata failures through the same shared retry Button and visible role=status region. It owns one in-flight catalogue load. Query input remains available during loading, while book/scope filters remain disabled and search waits for metadata readiness. Recovery retains the typed query, returns focus to that input and restores discovery after success. The hidden stats summary is not the error-feedback destination. No new component markup or theme values are introduced.


### Font-independent shell icons · 29 November 2026

A controlled production font failure exposed clipped ligature words in the global navigation. The reusable React Icon now renders locally vendored Google Material Symbols Rounded SVG paths into the static top app bar, primary navigation and Settings close action during the normal build. Its decorative wrapper retains aria-hidden. Settings now has an explicit accessible name because its text is hidden at compact widths; existing labels name the remaining controls. The shared Tailwind package owns its fixed geometry through --ui-icon-size and currentColor; another brand can override the token. Original photography, text and destinations remain unchanged. Other content icons still use the existing font and remain migration work.

The vendored paths come from Google's material-design-icons repository, symbols/web/<name>/materialsymbolsrounded/<name>_24px.svg, retrieved 29 November 2026; the Apache 2.0 licence is retained in packages/ui/MATERIAL-SYMBOLS-LICENSE.txt. Source: https://github.com/google/material-design-icons. Google documents SVG distribution in https://developers.google.com/fonts/docs/material_symbols (updated 26 September 2024).

Regression checks block Google Fonts requests on Home and Reading at 320, 375 and 1440 px in light, dark and high contrast. They check inline paths, absence of ligature text, fixed visible icon bounds, named working Settings controls and no horizontal overflow. This addresses the shell icon-loading defect; it does not establish resolution of the separate asynchronous content layout shifts.


### Atlas firing-filter notation · 29 November 2026

The existing native firing selector uses one comparison-key function for both option generation and record matching. Only exact integer/½ cone labels and ranges are canonicalised: an optional Cone prefix, surrounding spacing and hyphen/en-dash spelling. Endpoint strings retain leading zeroes and half-cone notation. Qualified labels, temperatures, open-ended ranges and unspecified values remain separate. No range-overlap matching, cone-number arithmetic or firing-compatibility inference is introduced. Record details and card firing labels keep their original source notation.

Regression checks at 320, 375 and 1440 px in all three appearances compare actual record IDs for combined notation groups, separate 05/5 options, the qualified reconstruction entry, and a half-cone range. They also check keyboard focus, the native accessible label, original card notation, result counts, overflow and rendered text contrast. The existing native control and semantic Tailwind theme remain; no competing filter component or new palette is added.


### Saved-surface write recovery · 30 November 2026

Surface favourites commit their in-memory state only after the existing localStorage write succeeds. A failed add or removal keeps the previous state, count and action label, exposes the existing React/Tailwind Notice error variant beside the action, and retains action focus for retry. Opening another record clears stale feedback. The same shared modal and Notice serve Atlas, Recipes and Notebook; no new palette, sizing override or competing error component is introduced.

Regression checks cover 320, 375 and 1440 px in all appearances: repeated controlled write failures, retry, real navigation to Saved and reload persistence, then failed removal and recovery. They inspect the Notice's explicit shadow root for the 7:1 text floor; the ordinary document contrast audit still excludes unrequested shadow roots. Feedback/action geometry and a 48px retry target are checked after fonts settle. This is browser markup/state validation, not tested screen-reader speech or complete legal conformance.

### Icon-only modal action · 30 November 2026 evening

The shared React Button supports the `cnx-button-icon` treatment: its inline/block target and minimum inline size use `--ui-control-height`; padding is zero and the existing surface treatment supplies semantic theme colours. The static build renders the glaze-book Close action from this Button and the existing SVG Icon. Legacy fixed modal placement and accessible name remain. This replaces the font-dependent glyph and the observed 40px target width without creating a separate modal component.

Atlas and Recipes regressions cover 320, 375 and 1440px in all appearances, missing Google Fonts, normal and 200% root text, actual target-edge activation, initial Close focus, Escape and return focus. The full modal migration remains outstanding.

The legacy record-label adapter reserves the shared action width and inline-gap tokens at enlarged text sizes. Background page utilities yield while the custom glaze modal is open: Back to top is hidden and the floating construction label uses the shared Notice visibility-yield state. Each consumer observes the modal hidden attribute and restores normal scroll/footer rules on close.

The detail-cell adapter pairs `.facts`/`.umf-grid` values and labels with `--ui-detail-surface` and `--ui-detail-ink`, supplied by the theme preset from its Material surface/on-surface roles. This corrects dark cell backgrounds retaining manuscript-brown text. Targeted contrast checks cover the actual rendered fact labels and values; the manuscript/gradient treatment remains legacy work.


### Layer-plan write recovery · 1 December 2026

Layer-plan add/remove actions use one persistence adapter: write the candidate collection first, then commit in-memory state and re-render. Errors retain the previous list and form values, clear stale save-success feedback and expose the existing shared React/Tailwind error Notice adjacent to the action. The Notice is mounted only on failure, rather than creating hidden React roots for every saved plan. A successful retry clears it. Removal failure keeps its action focused; successful removal focuses the next remaining action, or the visible page heading when empty.

Regression cases cover 320/375/1440px in three appearances, controlled repeated write failures, successful retry/reload, failed removal, capacity preservation at 24 plans, focus and explicit Notice shadow-root text contrast. They do not establish browser-storage availability for every visitor or a cross-tab synchronization contract.

The plan Save action is pre-rendered from the existing shared React Button and `cnx-button-surface` treatment during the normal build, correcting its measured 39.53px legacy height to the shared 48px minimum. Its ID, text and adapter-owned persistence behaviour remain.

### Shared catalogue filter actions · 1 December 2026

Atlas surface-type and Reading shelf-filter actions are pre-rendered from the existing React/Tailwind Button during the normal build. The synchronous catalogue adapters retain their data attributes, pressed state, keyboard behaviour and result filtering. The shared `--ui-control-height` token owns the 48px minimum and scales with root text size; legacy pointer-specific height rules exclude these shared controls. Existing group labels, paint and selected indicators remain.

Reading's search column is capped at half the available toolbar width. At 200% root text size on desktop, it previously consumed almost all the toolbar, leaving filter labels wider than their buttons. The existing compact single-column breakpoint remains. Regression cases cover both routes at 320/375/1440px in three appearances, including touch emulation at 375px, keyboard activation, actual filtered records, retained focus, enlarged text, overflow and sampled solid-surface text contrast. These checks are scoped component checks, not a complete accessibility conformance assessment.

The shelf consumes shared `cnx-content-grid` and `cnx-media-card` CSS layout primitives from the Tailwind package. Their minimum column, media and text widths and gap come from injectable theme tokens. The grid uses available width and rem-based minimums; media/content slots wrap instead of squeezing titles beside the cover. Legacy shelf styles retain paint and typography but no longer own a competing two-column card layout. This is a layout primitive migration, not a complete React catalogue-card migration.

Shared filter Buttons use the `cnx-filter-action` state treatment: semantic text and background change together, while box-shadow feedback may transition. This avoids the legacy background fade passing through low-contrast pairs after the text colour has already changed. Immediate post-selection contrast checks complement settled-state checks.

### Paginated source-result focus · 2 December 2026

The existing source-catalogue adapter uses one `focusNewResult` path for both book batches and per-source page batches. It focuses the first newly appended action and reveals it with native `scrollIntoView`, centring the block and revealing the nearest inline position immediately. It does not impose fixed scroll coordinates or change the carousel/card design. This removes the prior combination of prevented focus scrolling and restoration of the old document scroll position, which left the focused page outside the mobile carousel viewport. Existing shared focus styles and appearance tokens remain authoritative.

Regression cases cover real page identifiers and source-reader activation/return, both book/page batch controls, 320/375/1440px in three appearances at normal/200% root text, and a controlled eight-page final partial batch. Visibility checks use the focused action's position in its scroll container and an actual hit test through page overlays. These are browser interaction checks, not participant usability or screen-reader speech testing.

Floating utilities also consume the shared TypeScript `observeFocusOverlap` behaviour. It observes focus, nested/document scrolling, resizing and content reflow, and marks a floating utility only when its bounds overlap focused main content. Visibility yielding keeps geometry stable, so it does not oscillate as a display-hidden target loses its bounds. Back to top uses this state on its control; floating Notices apply it only to their label group, preserving the dialog. Leaving the focused content restores the normal footer/modal/dismissal rules. The package exports a cleanup callback for component lifecycle adapters. The Cathedral browser adapter is a separate generated, content-versioned bundle; other websites can import the behaviour and supply their content root and overlap target.

### Appearance choice sizing · 2 December 2026

The shared Settings choice rows consume `--ui-choice-label-size` (1rem) and `--ui-choice-indicator-size` (1.25rem). Labels scale with root text size instead of inheriting the legacy fixed pixel label size. Native radio indicators do not shrink in the flex row; the text slot wraps at word boundaries. `--ui-dialog-gutter` and `--ui-dialog-padding` cap the outer margin and inset at 4vw on narrow screens, retaining space for enlarged text and scrollbars. The shared package owns this padding instead of the legacy ID-specific override. The existing `--ui-control-height` continues to own the full-row touch target. Other brand presets can override these properties without changing the native radio semantics.

Regression coverage includes 320px and 375px Settings dialogs at 200% root text size, square indicator geometry, enlarged labels, horizontal reflow and Escape focus return. Root text enlargement is distinct from browser zoom and does not establish full accessibility conformance.

### Intrinsic image reservation · 2 December 2026

The existing native media atom now has a shared TypeScript owner at `packages/ui/src/media-element.ts`, exposed through the package's non-React `media-element` subpath. The Cathedral adapter in `apps/cathedral/src/media.ts` preserves the custom-element name and `window.cathedralMedia` API. This is a migration of the existing atom, not a second media component or a complete React migration.

The build reads local Glazes/Recipes/Judith asset headers using the pinned, build-only `image-size` package. It embeds 176 source-dimension pairs in the existing browser bundle, accounting for EXIF orientations that swap axes. The atom sets native image width/height attributes before assigning src. They supply the source ratio while bytes are pending; the established width:100%, height:auto and contain treatment still displays the complete photograph. These dimensions are asset metadata, not brand shape tokens. Other websites can inject their own dimension registry into the same factory. Unknown assets retain the existing natural-image behaviour and are not assigned an invented ratio; source changes clear stale dimension attributes.

The compiled `cathedral-media.js` is generated and content-versioned by the normal build, and CI checks it against its TypeScript source. No additional browser request or image-processing runtime is introduced. Native image rendering on Atlas, Glaze Families and Reading remains excluded from the custom-element adapter as before.

Delayed-network regressions cover real landscape, portrait and square images, compact/expanded widths, all appearances and 200% root text. The existing browser geometry audit now checks contain/natural proportions rather than its obsolete cover/4:3 expectation, and the full-page audit runs it on every state. Slot-height stability is distinct from a measured field CLS score or a guarantee that every source of page movement has been resolved.

Card composition excludes the atom from the legacy text-child margin rules. Its width fills the card content box; the existing card padding and separate text margins remain authoritative. The browser audit checks both content edges on Visual, Defect and Material cards, alongside natural image proportions. Image geometry is not made uniform to conceal the mismatch.


### Shared return-to-top target · 3 December 2026

The existing synchronous control bridge includes a pre-rendered React/Tailwind Button for Back to top. The global adapter consumes that markup; the shared `min-h-control` utility and injectable `--ui-control-height` token own its minimum height. Legacy paint/position rules remain during migration, but no longer override the height with 44px. This is the existing Button use case, not another scroll-control primitive. Existing reduced-motion, return focus, footer/modal visibility and focused-content overlap behaviour remain adapter-owned. Unfocused mobile content overlap remains a separately tracked placement issue (UI-016).

The synchronous control bridge URL uses a hash of its generated JavaScript payload, independently of the embedded stylesheet version. A control-markup change therefore updates the browser cache key even when CSS is unchanged.


### Compact navigation frame · 3 December 2026

The shared CSS layout primitive `cnx-bottom-navigation-frame` owns compact frame height through `--ui-bottom-navigation-height` (4.25rem in the Cathedral preset). Its body clearance includes `--ui-bottom-navigation-page-gap` (0.5rem). An optional action marked `cnx-bottom-navigation-utility` uses the same height plus `--ui-bottom-navigation-utility-gap` (1.5rem). All three offsets include the safe-area inset. The existing compact breakpoint is 599px; the expanded navigation grammar remains in the consumer. Normal frame geometry remains 68px; rem scaling reserves the larger frame at enlarged root text. Component class/behaviour is independent of the preset values and contains no Cathedral page identifier.

The existing native navigation markup consumes the frame primitive on all generated routes. This is a layout-owner migration, not a complete React navigation component. Legacy label typography and icon-slot anatomy remain further migration work. The V2 consumer no longer owns competing compact frame height/page padding; its global body reset only retains important priority for top/inline padding.

The floating utility observer accepts optional `viewportFit`. It marks `data-viewport-clipped` when the selected target extends beyond a viewport edge. The optional action yields through visibility rather than losing measurable bounds, and returns after resize/scroll/content reflow makes it fit. Cleanup removes both visibility-state attributes. The Back to top adapter opts in; Notice consumers retain the existing default. This protects the optional control's viewport fit, while unfocused-content overlap remains an independent placement issue (UI-016).

Compact navigation also owns root scroll padding. When a newly revealed source card is taller than the viewport, the Reading adapter checks its activation label against the rendered shared frame and scrolls that label clear. This integration does not assume a fixed pixel navigation height.

### Primary navigation context · 5 December 2026

The shared route-state adapter in `app.js` separates the current document from its visible parent section. Exactly one visible primary item has the active state. A direct page link uses `aria-current="page"`; a parent section uses `aria-current="location"` and an accessible label naming the current child. The Rooms button remains a disclosure with `aria-expanded` and `aria-controls`. Its state uses the existing theme preset and a line indicator; the shared Tailwind stylesheet owns its treatment. The room menu identifies the exact current page.

Layering belongs to Recipes. Other specialist rooms use Rooms unless a direct destination is visible: Masters appears directly above the compact breakpoint. State updates when that breakpoint changes. Home scrolling and pending cross-page clicks do not change document identity. Browser regressions cover compact and expanded shells, sibling routes, keyboard open/Escape and all three appearance presets. This is an incremental legacy-shell adapter; it is not a completed React navigation-component migration.

### Native navigation current-state preset · 5 December 2026 evening

`cnx-bottom-navigation-frame[data-ui-component="primary-navigation"]` exposes the current page/location treatment through `--ui-navigation-current-ink`, `--ui-navigation-current-surface`, `--ui-navigation-current-marker` and `--ui-navigation-current-weight`. The shared Tailwind source reads ARIA current-state values and those semantic roles. It does not depend on a Cathedral page attribute, a Rooms element ID, or the legacy mobile-nav class. The Cathedral preset maps ink/surface to its existing palette; marker and label weight also belong to the preset. Default paint is preserved. Native consumers can inject local overrides without altering the shell's preset.

This increment migrates current-label weight and the parent-disclosure treatment. Other legacy navigation appearance and expanded-frame geometry remain consumer-owned. It does not complete React navigation-component or M3 anatomy migration. Expanded native targets measured 28px high on canonical Reading at 1440px; UI-019 records the mismatch with the shared 48px project control target.


### Expanded navigation targets and header flow · 6 December 2026

The same native primary-navigation frame now sits in a shared navigation region after the top app bar, before page content. Above the compact breakpoint, the frame participates in normal document flow and wraps when needed. Its controls consume `--ui-control-height` in both dimensions; frame padding/gap and label type use `--ui-navigation-frame-padding`, `--ui-navigation-frame-gap` and `--ui-navigation-label-size`. The Cathedral preset supplies 0.5rem spacing and 0.75rem labels. At normal root size the targets are 48px; at 200% root text they are 96px with 24px labels. Actual app-bar and wrapped-frame heights reserve content space without a guessed pixel offset.

The Rooms menu anchors below its region rather than a fixed top offset on expanded screens. Legacy top-app-bar selectors are limited to that direct child, so they cannot repaint nested primary navigation. Compact navigation retains its fixed bottom frame. The adapter removes obsolete header/hero clearance only where the new region exists. This native-shell increment does not complete React navigation or M3 navigation anatomy migration.


### Adaptive editorial split · 6 December 2026 evening

The shared `cnx-editorial-split` native layout arranges text and media in source order. Auto-fit columns use `--ui-editorial-column-min` (20rem in this preset), bounded by the available width, so root text enlargement can collapse the layout without a fixed device-width assumption. Gap and title minimum/fluid/maximum values are injectable semantic tokens. The title slot uses a 2.5rem minimum, 4.4vw fluid value and 4.3rem maximum. Column layout and heading scale remain independent of colour presets. This is a reusable layout primitive in the Tailwind source, not a completed React Hero component.

The Home adapter puts introductory text and task links before illustrative media in DOM and visual order. The primitive's default display is in the component cascade layer so existing consumer visibility rules retain priority; the more specific geometry does not reveal the Home hero on interior routes. The actual generated Reading sibling and all-route audit explicitly check this visibility boundary. Existing copy, image proportions and links are retained.

### Shared scroll-action appearance · 7 December 2026 evening

The existing pre-rendered React Button for Back to top consumes `cnx-scroll-utility` from the shared Tailwind source. Surface/ink/outline, border width, radius, gap, padding, label scale/weight, elevation and focus colour use `--ui-scroll-utility-*` roles. Focus width/offset reuse the existing shared roles. The preset resolves room-dependent legacy Material colour aliases on the body/host, where those aliases currently differ from the root values. It retains the observed inherited label size (1em) and weight (400). The native consumer keeps fixed placement and breakpoint offsets; the existing shared navigation frame keeps compact clearance.

This increment consolidates the existing action’s paint and hidden/focus-overlap treatment. It does not introduce another Button, change the utility’s scroll/focus behaviour, complete M3 component anatomy, or resolve UI-016’s overlap with unfocused content. The new browser cases inject a local preset, check independent paint without recolouring navigation, and activate keyboard return on Learn and Reading. Cold canonical/default local paint comparisons cover 18 route/width/theme states. Existing 36 scalable-target/edge-click/keyboard cases remain required.


### Shared scroll-action behaviour · 11 December 2026 evening

`@complexity-nexus/ui/scroll-to-top` exports `attachScrollToTop(button, options)`, a DOM controller for the existing React-rendered native Button. The caller supplies the scroll threshold, content region, footer/modal elements and focus-target resolver. The shared controller owns threshold/footer/modal visibility, reduced-motion-aware return, temporary focusability, focus/viewport yielding and event/observer cleanup. It contains no Cathedral selectors or brand styles. Disposal restores the target’s prior tabindex even if it has not blurred yet, and disconnects its observers/listeners.

The Cathedral TypeScript adapter retains the current 400px threshold and selectors. `back-to-top.js` is now generated by the workspace build with a content-addressed URL; edit `apps/cathedral/src/back-to-top.ts` and the package source, not that bundle. The existing floating-utilities bridge exposes the controller alongside focus-overlap behaviour. CI also verifies that the committed generated scroll bundle matches source. The prior Tailwind paint/token migration remains the appearance owner. This is behaviour ownership and lifecycle support, not a new placement design or resolution of UI-016. Existing 36 actual-control cases remain; six independent DOM contracts cover custom configuration and disposal in three themes and two text sizes.


## Optional return utility yields to reading content · 12 December 2026

The shared TypeScript overlap observer accepts an opt-in `unfocusedContent` policy. The Cathedral Back to top adapter enables it through `yieldToReadingContent`. It checks visible main-DOM text fragments and native task-control bounds under the utility, rather than treating an entire card background as text. The optional button yields with `visibility:hidden`; the reading content and its layout remain unchanged. Clear space restores the button. A keyboard-focused utility retains focus until activation or blur; the existing focused-content, viewport, modal and footer rules remain in force.

The observer batches updates through animation frames. It does not prune a visible subtree merely because its ancestor box is outside the utility; overflowing text and positioned descendants can extend beyond that box. It observes content mutations as well as focus, scroll and resize, and disposes its mutation observer with the other listeners. This is a conservative browser-DOM collision policy, not a general guarantee for arbitrary paint, closed shadow roots or transformed content. Floating Notice consumers retain their existing focus policy unless they explicitly opt in.

Regressions independently measure unpruned text ranges and native controls over 41 scroll samples on Learn and Reading, at 320/375/1440px, in light/dark/high-contrast and normal/200% root text. Separate lifecycle fixtures cover unfocused text, empty input controls, mutation-driven restoration and disposal. Existing return-to-heading, keyboard, reduced-motion, scalable-target and brand-override contracts exercise the utility at clear positions. Full-route captures and actual Appearance/footer tests remain separate release requirements.


The generated Notice entry script is now versioned by its own JavaScript hash. Its embedded stylesheet URL remains versioned by the CSS hash. The release guard checks this separation so a JavaScript-only component change also receives a new browser request URL.


### Construction status label shares reading clearance · 13 December 2026

The Cathedral construction adapter now opts the existing React/Tailwind floating Notice label into the shared `unfocusedContent` observer. Its optional label yields to main-DOM text fragments and native task controls, then returns in clear space. This reuses the 12 December collision policy and changes no palette, component anatomy, page content or room disclosure. The Notice dialog and dismissal/session behaviour remain independently tested. A label focused through its open shadow root retains its interaction; footer and glaze-modal yielding remain in force. General placement over artwork is not resolved by this increment.

The adapter script URL uses its own content hash, generated by the workspace build. Regression checks cover 36 Learn/Reading width/theme/text-size states with an independent 41-position text/control sweep, plus actual dialog reopening, Escape, dismissal persistence and source pagination. Tests seek a clear location for each optional utility separately because their footprints differ; they do not require both floating labels to appear over arbitrary content.


## 16 December 2026 · Floating utilities yield over media

The shared `unfocusedContent` policy now also treats `img`, `video`, `canvas` and `cathedral-media` bounds as reading content. Measuring the media host includes its shadow-root artwork without traversing or changing that component. Existing text/control, focus, footer, modal and disposal behaviour remains in force. Both consumers reuse the observer: the optional Back to top action and construction label yield over media, then return in clear space. This changes utility visibility, not page layout, media proportions or the stored appearance preset. Six lifecycle states exercise both a replaced image and the existing media host, including restoration after removal.


### Icon-only appearance entry · 18 December 2026

The existing appearance dialog opens from a single icon-only app-bar button, named Appearance for assistive technology. Its shared SVG Icon shows light_mode (sun), dark_mode (moon), or contrast according to the resolved appearance, including System device preferences. The current mode also appears in the native tooltip. The dialog retains System, Light, Dark and High contrast choices, stored preference, keyboard activation and Escape focus return. The compact legacy label-hiding selector excludes shared icon components so a lone icon is not hidden. The entry consumes the existing cnx-button-icon variant and 48px control token; no palette changes.

The three additional SVG paths are Google Material Symbols Rounded, retrieved 18 December 2026 from https://github.com/google/material-design-icons/tree/master/symbols/web . They use the existing shared Icon renderer and retained Apache 2.0 licence.
