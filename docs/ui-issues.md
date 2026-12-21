# Production UI issues and check history

Production: https://ceramicscathedral.com/
Procedure: ../QA-CHECKLIST.md
Source: claescc/glazing-cathedral-eleonora.
This is the central list. Keep stable IDs and preserve resolved findings.

## Issues

| ID | First recorded | Page | Observation / reproduction | Status | Evidence / next step |
| --- | --- | --- | --- | --- | --- |
| UI-001 | 2026-10-06; prior report 2026-10-05 | atlas.html | Prior review reported display-button text overflow at 320 CSS-px and 200% text size. Current desktop buttons do not overflow: Photographs 125/125, Cone previews 135/135, Index 82/82 client/scroll px. | To confirm on mobile | The previous result concerned an older commit. Mobile and text enlargement were not executed in this run. Do not classify the prior result as a current reproduced defect. |
| UI-002 | 2026-10-06; prior report 2026-10-05 | atlas.html | Prior review reported visible group labels differing from ARIA names. Current production has hues role=group aria-labelledby=colourLabel, and viewTabs role=group aria-labelledby=displayLabel; neither has aria-label. Browser accessibility snapshot names the groups COLOUR FAMILY and DISPLAY. | Resolved in inspected current state | Observed on production 2026-10-06. This run did not implement the correction or identify its introducing commit. Former Collection grouping has changed to a labelled Show select. |
| UI-003 | 2026-10-06 | atlas.html | Firing notation aliases split results: 5-6, 5–6 and Cone 5–6 were separate choices. | Corrected in filter implementation, 2026-11-29 | One conservative comparison key now drives options and matching. At current default photographic scope, their 6, 2 and 1 records combine under 5–6. Original card/source notation remains; 05 and 5, qualified labels, temperatures and open-ended ranges are not conflated. See the dated regression/release record below. |
| UI-004 | 2026-11-30 | Atlas / Notebook surface favourites | A controlled saved-item storage write failure leaves no visible error and mutates the in-memory selection before persistence. | Corrected in save implementation | Commit candidate state only after a successful write; reuse the shared React/Tailwind error Notice and retain the action for retry. Failed removal also retains the previous selection. See the dated record below. |
| UI-005 | 2026-11-30 | Shared glaze-book Close | Canonical 320px Atlas target measures 40×48px and depends on a font ligature. | Corrected in shared control implementation | Reuse the React Button and SVG Icon with the 48px semantic control token; validate Atlas/Recipes, blocked fonts, enlarged text, edge activation and focus return. |
| UI-006 | 2026-12-01 | Layering / Notebook plans | Controlled storage write failure creates a phantom in-memory plan without persisted data or visible feedback. | Corrected in plan persistence implementation | Candidate-first write; shared Notice recovery; retain previous list/form and predictable removal focus. See dated record below. |
| UI-007 | 2026-12-01 | Atlas / Reading filter actions | Canonical targets measure 40px / 34.69px, or 44px with a coarse pointer. Desktop Reading labels also overflow their buttons at 200% root text. | Corrected in shared control implementation | Reuse the React/Tailwind Button and 48px token; cap the search column; validate both catalogues across widths/appearances, keyboard filtering, actual results and enlarged text. See dated record below. |
| UI-008 | 2026-12-01 | Reading shelf cards, 1440px / 200% root text | Cold canonical reload retains four columns: first card is 282px wide with an 84px title column; titles break into narrow fragments. | Corrected in shared layout primitives | Token-sized content-grid columns and wrapping media/content slots give enlarged text room and keep actions inside each card; normal-size card anatomy remains. See dated record below. |
| UI-009 | 2026-12-01 | Filter selection transitions | Canonical keyboard selection briefly renders Recipes white-on-white (1.00:1) and the deselected All surfaces label at 1.45:1 during the legacy background fade. | Corrected in shared filter state styling | Change ink/surface together; retain box-shadow feedback. Immediate post-selection contrast assertions cover both catalogue groups in all three appearances. |
| UI-010 | 2026-12-02 | Reading per-source page pagination | Keyboard activation focuses a newly appended page at x=1481.56px outside the 375px viewport and horizontal carousel. | Corrected in the source adapter | One focus/reveal path for book/page batches; test actual page activation, return focus, final partial batch and all appearances/text sizes. See dated record below. |
| UI-011 | 2026-12-02 | Floating utilities over focused content | At 375px/200% text, Back to top covers the focused source-page action after keyboard scrolling. | Corrected in shared overlap behaviour | Both utility consumers observe focused-content overlap, yield without losing geometry and restore on focus exit; retain Notice dialogs and existing footer/modal rules. |
| UI-012 | 2026-12-02 | Appearance choices | At 320px/200% root text, labels remain 15px and the System radio compresses to 16.19px wide. | Published in a2283867 | Shared label/indicator/gutter/padding tokens; final CI and Pages succeeded. The follow-up padding correction resolved the CI-only horizontal-reflow failure. See DESIGN-SYSTEM.md and the dated verification artifact. |
| UI-013 | 2026-12-02 | Shared card images during loading | A held Materials image at 375px has zero height, then expands to 131.72px when its 1920×913 source decodes. | Corrected in shared media implementation | Build-derived intrinsic dimensions reserve the image's own ratio. Validate delayed landscape/portrait/square assets on Materials and Recipes; total page CLS and other initial content changes remain separate. |
| UI-014 | 2026-12-02 | Visual / Material / Defect card media | The legacy text-child margin selector also matches the media atom, displacing a 277px image from the card content start at x49 to x61 at 375px. | Corrected in shared card composition | Exclude cathedral-media from the existing text-child rule; preserve card padding, text spacing and full natural image proportions. Full-page media checks reject displaced frames. |
| UI-015 | 2026-12-03 | Shared Back to top control | Cold canonical Learn at 375×667 measures 123.25×44px despite the shared 3rem control token. | Corrected in shared control implementation | Build-render the existing React/Tailwind Button; remove the competing 44px minimum. Validate Learn/Reading, normal/enlarged text, edge activation and keyboard return. |
| UI-016 | 2026-12-02 evening; recorded 2026-12-03 | Floating utilities over unfocused mobile content | Full-page tiles show Back to top covering portions of Learn text and Reading actions at some scroll positions. | Text/control/media clearance locally validated, 16 December | Both optional utilities use the shared observer for unfocused text, native task controls and explicit image/video/canvas/media-host bounds. The artwork follow-up extends the 12–13 December policy. Require the matching release receipt and native captures for publication evidence; no general overlay-compliance claim. |
| UI-017 | 2026-12-03 | Compact primary navigation at 200% root text | Canonical 375×667 frame remains 68px tall while Rooms reaches y680, 13px beyond the viewport. | Corrected in shared frame implementation | A 4.25rem frame token also drives document/utility clearance. Optional utility viewport-fit yielding handles short screens. Validate actual Rooms edge/keyboard activation, Escape focus and sibling navigation. |
| UI-018 | 2026-12-03 | Current destination in compact Reading navigation | Canonical Reading has aria-current=page/active on the hidden Reading Room link; none of the five visible primary items has a current indicator. | Corrected in shared navigation state adapter | Preserve the specialist page identity and define the Rooms parent indicator semantics before changing the shared navigation state adapter. No legal-conformance classification is inferred. |
| UI-019 | 2026-12-05 evening | Expanded primary navigation target size | Cold canonical Reading at 1440px measures every visible native primary target at 28px high; compact 375px targets measure 52px. | Corrected in local shared-frame implementation; production verification pending | Below the project's shared 48px control target. This measurement alone is not classified as a WCAG or EU legal violation. Keep header clearance and reflow in scope when enlarging the expanded controls. |
| UI-020 | 2026-12-06 morning | Home hero at expanded breakpoint with 200% root text | Local final-navigation previews at 600/700px show the hero retaining narrow columns and splitting words inside the heading. Navigation wraps and clears content correctly. | Published and verified in ca3d3726; canonical regression passed 7 December | Shared adaptive columns and title tokens replace narrow forced columns; review hero reflow independently; do not describe the 51 navigation cases as a full text-reflow pass for the entire page. |
| UI-021 | 2026-12-12 evening | Learn source-lesson wayfinding | Cold canonical Learn at 320px is 30,163px tall; appended source lessons follow the eight chapter panels and are not represented in those initial chapter links. | Correction in validation, 14 December | Visible source-lesson shortcut beside the chapter entry and a heading-derived, always-open lesson index. Existing shared contextual links consume the theme control-height token. Matching release and canonical verification remain required. |
| OBS-001 | 2026-10-06 | tribute.html | The earlier state had two visible h1 elements reading Judith Laqueur-Révész. Current production exposes one visible h1; the artist details no longer add a duplicate main heading. | Resolved in inspected current state | Confirmed on production 2026-10-11 after deployed repository HEAD 47d18acb210dec65b13b5d1d49c4f635e4d803f7. The exact introducing commit was not isolated. |

## Check record: 2026-10-06

Performed approximately 06:04–06:06 Europe/Brussels.
Live commit: unknown; not inferred from repository HEAD.
Repository latest commit inspected: 765ffab280aa1516c74b7ff87e016ed9805fea7b, dated 2026-10-05T20:09:52Z, "Improve Atlas label readability and reduce colour swatch size".
No equivalent central issue file found in the repository tree; this list created.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on homepage, atlas, tribute and recipes. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| / | Homepage initial viewport; screenshot, accessibility snapshot and DOM width | Opens without login; initial viewport visually inspected; no horizontal document overflow | Screenshot inspected; scrollWidth 1348 at viewport 1363 × 936 | Below-fold full-page visual review not performed |
| atlas.html | Default filters and labels; screenshot, accessibility/DOM attributes and button widths | Visible labels linked to groups; desktop display buttons within measured widths | UI-001, UI-002 | Mobile and 200% text size not tested |
| atlas.html | Search Cranberry | Search changes results to 4 of 4 | Accessibility snapshot; do not assume search is name-only | Broad matching rules and all search terms not validated |
| atlas.html | Index activated with Enter | Index selected, aria-pressed=true; other display buttons false; list content changes | DOM state and accessibility snapshot | Complete tab sequence and focus styling not reviewed |
| atlas.html | Firing range 5-6 then 5–6, other filters default | Different result sets, 6 versus 2 | UI-003; counters and card names captured in accessibility snapshots | Other duplicate ranges not exercised |
| tribute.html | Initial viewport and visible heading structure; screenshot and DOM | Opens without login; two identical visible h1 headings | OBS-001; scrollWidth 1348 | Gallery below fold, external museum links and factual claims not validated |
| recipes.html | Initial viewport; screenshot and DOM width | Page renders; no horizontal document overflow | scrollWidth 1348 | All recipe cards and loading states not inspected |
| recipes.html | Search June Perry Pink, open the single formula, press Escape on close control | 1 matching recipe; formula opens; Escape returns to recipe page | Accessibility snapshots | Calculator, original-source viewer, saving and full focus-trap behaviour not tested |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive internal/external link or loaded-image audit. Loaded visible images checked on atlas Index and tribute returned no failed-image matches; this does not cover unloaded images.
- Browser error-log sample contained extension metadata errors from chrome-extension://; these were not classified as website failures.
- Remaining routes for rotation: glaze-families.html, kiln.html, layering.html, learn.html, masters.html, materials.html, notebook.html, reading.html, restoration.html, typography.html. Revisit changed atlas alongside the next small route sample.
- Keep monitoring enabled: completion of one daily check does not complete the ongoing monitoring request.


## Check record: 2026-10-07

Performed approximately 06:50–06:54 Europe/Brussels.
Repository/deployment commit inspected: 01885b9d18559552669ef93266c6dfe8ef46cae7, dated 2026-10-06T16:03:45Z, "Refactor global product architecture and Atlas hierarchy".
GitHub Pages workflow run 37492694787 for that commit completed successfully at 2026-10-06T16:05:41Z.
Production showed the current product-architecture Atlas layout, but the public page does not expose a commit SHA; exact live-SHA identity was therefore not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on homepage, atlas, recipes, materials and kiln. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| / | Initial viewport; screenshot and DOM width | Current global shell and hero render; no horizontal document overflow | Screenshot; scrollWidth 1348 at 1363 × 936 | Below-fold full-page review and interactions not repeated |
| atlas.html | Initial structural hierarchy and first catalogue viewport; screenshot, DOM and accessibility state | Global shell → room identity → local navigation → task controls → result toolbar → content appears in that order; 36 of 267 surfaces initially shown; no desktop horizontal overflow | Screenshot and DOM; latest product-architecture changes visibly present | Compact/mobile progressive disclosure not tested |
| atlas.html | Search tenmoku | Search changed results to 7 of 7 | Result counter and visible matching cards captured | Broad search rules not validated |
| atlas.html | Firing range 5-6 then 5–6, other filters at defaults | Reconfirmed different result sets: 6 of 6 versus 2 of 2 | UI-003; counters and item names captured | Other dash/prefix variants not exercised |
| atlas.html | Switch from Photos to Index | Index became selected with aria-pressed=true; catalogue changed to list presentation; 36 of 267 remained | DOM state and screenshot | Complete keyboard sequence and focus order not reviewed |
| recipes.html | Initial viewport; screenshot and DOM width | Shared global shell and page/task hierarchy render; no desktop horizontal overflow | Screenshot; scrollWidth 1348 | Below-fold sections not reviewed |
| recipes.html | Search tenmoku, open the single Tenmoku Gold formula, press Escape | Search returned 1 of 1; formula dialog opened with sourced recipe content; Escape closed it | Accessibility/DOM state | Calculator, saving, source-page viewer and full focus trap not tested |
| materials.html | Initial viewport; screenshot, width and visible-image check | Shared shell, room banner, safety notice and first material cards render; no horizontal overflow; no failed visible content image found | Screenshot; scrollWidth 1348 | Card links and below-fold content not exercised |
| kiln.html | Initial viewport; screenshot, heading hierarchy, width and visible-image check | Shared shell, room banner and first atmosphere cards render; one visible page h1 plus following h2; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 | Card interactions and below-fold content not exercised |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts, the compact Atlas palette/disclosure and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Only the initial viewport and described interactions were checked.
- Browser log sample contained only extension metadata errors from chrome-extension://; these were not classified as website failures.
- Remaining routes for rotation: glaze-families.html, layering.html, learn.html, masters.html, notebook.html, reading.html, restoration.html, typography.html. Revisit changed atlas at compact width when supported.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.


## Check record: 2026-10-08

Performed approximately 06:21–06:25 Europe/Brussels.
No application-source commit was added after the previous check; repository HEAD before this record was 8ca2087c8fe903f5f8aea68c7e188547caa40038, the 2026-10-07 check record.
GitHub Pages workflow run 37573767334 for that commit completed successfully at 2026-10-07T04:56:17Z.
The public pages were inspected directly, but they expose no commit SHA; exact live-SHA identity was not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on glaze families, layering, restoration and reading. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| glaze-families.html | Initial viewport; screenshot, DOM width, visible headings and visible-image check | Global shell, Atlas local navigation, page links and first family cards render; one visible h1; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 at 1363 × 936 | Full 16-gallery and historic-surface visual review not performed |
| glaze-families.html | Open Crackled celadon historic surface, then press Escape | Detail dialog opened with image, lineage, surface data, reading trail and related surfaces; Escape closed the dialog | Accessibility/DOM snapshot; open-dialog count returned to zero | External attribution link, saving and all related-surface buttons not tested |
| layering.html | Initial viewport; screenshot, heading order, DOM width and visible-image check | Shared room shell, task controls, layer diagram and witnesses render; one visible h1 followed by h2; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 | Saving and every glaze/thickness/application combination not tested |
| layering.html | Change first glaze from Tenmoku Gold to June Perry Pink, then restore | Native selector accepted the change and reported June Perry Pink; original selection restored | DOM selected-option state | Fired-result correctness is not predicted or scientifically validated |
| restoration.html | Initial viewport; screenshot, heading order, DOM width and visible-image check | Shared room shell, observation selector, hypothesis panel and reference cards render; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 | Below-fold guidance and every symptom not reviewed |
| restoration.html | Change symptom from crazing to crawling, then restore | Hypothesis panel updated to Crawling and corresponding next-test guidance; original selection restored | DOM text and selected-option state | Content/scientific correctness not independently validated |
| reading.html | Initial viewport; screenshot, heading order, DOM width and visible-image check | Shared room shell, source search, filters and initial results render; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 | Complete source catalogue and all filters not inspected |
| reading.html | Search copper red, wait for results, open first PDF result, then press Escape | Search updated to 153 matching pages across 31 sources; supplied PDF page 16 dialog opened and closed with Escape | Live status, result-card text and dialog snapshot | Extraction accuracy, PDF image fidelity, page navigation and all results not validated |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Only the initial viewport and described interactions were checked.
- Browser error/warning sample contained no website-origin entries after extension messages were excluded.
- Remaining routes for rotation: learn.html, masters.html, notebook.html and typography.html. Revisit atlas mobile/compact behaviour when a supported viewport is available.
- Existing open issue UI-003 was not re-exercised because application source was unchanged and this run rotated to previously untested routes.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.


## Check record: 2026-10-09

Performed approximately 06:26–06:31 Europe/Brussels.
No application-source commit was added after the previous check; repository HEAD before this record was 1ce33e873edd9ff9966d90a463bbba2e97316624, the 2026-10-08 check record.
GitHub Pages workflow run 37727291064 for that commit completed successfully at 2026-10-08T04:25:08Z.
The public pages were inspected directly, but they expose no commit SHA; exact live-SHA identity was not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on Learn, Hall of Masters, Notebook and Design System/Typography. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| learn.html | Initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Learning-library introduction and eight chapter links render; no horizontal overflow or failed content image found | Screenshot and accessibility snapshot; scrollWidth 1348 at 1363 × 936 | Full lesson text and factual/scientific content not reviewed |
| learn.html | Activate “Chapter 08 · Beauty does not prove durability” | URL updated to #lesson-8 and document scrolled to y=3895 | URL and DOM scroll position | Keyboard focus order and every chapter anchor not tested |
| masters.html | Initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Hall introduction, featured artist and first timeline cards render; no horizontal overflow or failed content image found | Screenshot and accessibility snapshot; scrollWidth 1348 | Full timeline and source/factual verification not performed |
| masters.html | Open “Enter her hall”, then return | Link opened tribute.html with the Judith Laqueur-Révész page title; browser Back returned to masters.html | Navigation URLs and page titles | Other links and complete tribute content not retested |
| notebook.html | Empty saved-state viewport; screenshot, accessibility snapshot and DOM width | Empty-state guidance renders with Saved 0; no horizontal overflow | Screenshot and accessibility snapshot; scrollWidth 1348 | Populated favourites, persistence and removal flows not tested |
| notebook.html | Open “Return to the Atlas…” then return | Link opened atlas.html; browser Back returned to notebook.html | Navigation URL and title | Saving was not performed because it would alter persistent browser state |
| typography.html | Initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Typography catalogue renders; no horizontal overflow or failed image found | Screenshot and accessibility snapshot; scrollWidth 1348 | Full-page visual review and control focus-ring sequence not performed |
| typography.html | Change Appearance from System to Dark, verify, then restore System | Theme changed to dark with body background rgb(20, 18, 24), then restored to automatic light with rgb(250, 248, 255) | DOM select value, data-theme and computed background | High-contrast mode and all interactive specimens not tested |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Only the initial viewport and described interactions were checked.
- Browser error/warning sample contained no website-origin entries.
- The first desktop rotation now includes all listed routes. Future checks remain lightweight: prioritise changed routes, then revisit a small rotating sample and unresolved Atlas items.
- Existing open issue UI-003 was not re-exercised because application source was unchanged and this run completed the previously untested desktop-route rotation.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.


## Check record: 2026-10-10

Performed approximately 06:45–06:49 Europe/Brussels.
No application-source commit was added after the previous check; repository HEAD before this record was 105ccc6cb1c18606cc82c83eaefb69d37f31603c, the 2026-10-09 check record.
GitHub Pages workflow run 37884090434 for that commit completed successfully at 2026-10-09T04:30:13Z.
The public pages were inspected directly, but they expose no commit SHA; exact live-SHA identity was not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on the homepage, Atlas and Judith tribute. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| / | Initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Global shell, hero and first room cards render; no horizontal overflow or failed content image found | Screenshot and accessibility snapshot; scrollWidth 1348 at 1363 × 936 | Below-fold exhibitions and links not exercised |
| atlas.html | Initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Global shell, room identity, local Atlas navigation, filters, result toolbar and first cards render; no horizontal overflow or failed content image found | Screenshot and accessibility snapshot; scrollWidth 1348 | Mobile compact palette and 200% text enlargement not tested |
| atlas.html | Select firing range 5-6, then 5–6, then restore All cones | Reconfirmed 6 of 6 surfaces for 5-6 versus 2 of 2 different surfaces for 5–6 | UI-003; counters and card names captured from live DOM | Other dash and Cone-prefixed variants not exercised |
| tribute.html | Initial viewport; screenshot, accessibility snapshot, DOM width, visible h1 count and loaded-image check | Page and documented artwork images render; two visible h1 elements still both read Judith Laqueur-Révész; no horizontal overflow or failed content image found | Screenshot, accessibility snapshot and DOM; OBS-001; scrollWidth 1348 | Below-fold links, documentary loading and factual claims not validated |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Only the initial viewport and described Atlas filter states were checked.
- Browser error/warning sample contained no website-origin entries.
- UI-003 remains a larger issue for later: normalisation must preserve semantically distinct cone values such as 05 and 5 and requires review of other notation variants.
- OBS-001 remains an observation with impact to confirm; duplicate visible h1 text alone was not classified as a proven accessibility defect.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.


## Check record: 2026-10-11

Performed approximately 06:08–06:14 Europe/Brussels.
Repository/deployment commit inspected: 47d18acb210dec65b13b5d1d49c4f635e4d803f7, dated 2026-10-10T18:44:16Z, “Share Cathedral arch card system across Home Recipes and Learn”.
Related production changes inspected include the Judith portrait, direct artwork-card placement and documentary thumbnail commits immediately preceding that HEAD.
GitHub Pages workflow run 38076986659 for repository HEAD completed successfully at 2026-10-10T18:45:22Z.
Production visibly contained the new arch cards and Judith assets, but the public pages expose no commit SHA; exact live-SHA identity was not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on Home, Recipes, Learn and Judith tribute. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| / | Changed initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Hero and shared Cathedral arch room cards render; no horizontal overflow or failed visible content image found | Screenshot; four first arch cards visible; scrollWidth 1348 at 1363 × 936 | Below-fold curated-route cards and links not exercised |
| recipes.html | Changed initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Header, task links, safety notice, search and shared arch recipe cards render; no horizontal overflow or failed visible content image found | Screenshot; scrollWidth 1348 | Calculator, saving and source-page viewer not tested |
| recipes.html | Search June Perry Pink, open the sole formula, press Escape | Search returned 1 of 1; formula dialog opened with the expected recipe record and Escape closed it | Live counter, card content and dialog DOM; open-dialog count returned to zero | Full focus trap and other recipe records not tested |
| learn.html | Changed initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Eight shared arch chapter cards and eight lesson images render; no horizontal overflow or failed visible content image found | Screenshot; 8 chapter links and 8 lesson images; scrollWidth 1348 | Full lesson content and scientific accuracy not reviewed |
| learn.html | Activate Chapter 04 and wait for smooth scroll | URL updated to #lesson-4; the target “A test tile is a small experiment” became visible after scrolling | Hash, target heading and target bounding rectangle | Other chapter anchors and keyboard sequence not tested |
| tribute.html | Changed introduction; screenshot, accessibility snapshot, DOM width, visible heading and image checks | New portrait loads at 998 × 1575 intrinsic px; only one visible h1 remains; no horizontal overflow or failed visible content image found | Screenshot, DOM and accessibility snapshot; OBS-001 resolved in inspected production state | Portrait provenance/content approval not reassessed |
| tribute.html | Amphora card area and documentary thumbnail; screenshots and loaded-image dimensions | Amphora arch cards render; documentary button shows the elephant artwork; thumbnail loaded at 1280 × 926 intrinsic px | Mid-page and documentary screenshots; DOM image state | YouTube was not loaded; external playback and every artwork link not tested |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts, the new 650 px portrait breakpoint and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Coverage was limited to the changed pages and described interactions.
- Browser error/warning sample contained no website-origin entries.
- UI-003 remains the larger open issue for later; it was not re-exercised because this run prioritised the newly changed pages and it was reproduced yesterday.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.


## Check record: 2026-10-12

Performed approximately 06:16–06:21 Europe/Brussels.
Repository/deployment commit inspected: 8c681c1aa6cf339dc1e4967c09284a68150d5078, dated 2026-10-11T08:09:14Z, “Center all Judith hero caption lines”.
The preceding commit e37718e94530698fe4d29f629a4d0367e4202091 introduced the centered stained-glass Judith hero.
GitHub Pages workflow run 38123806884 for repository HEAD completed successfully at 2026-10-11T08:10:22Z.
Production visibly contained the new hero and centered caption, but the public pages expose no commit SHA; exact live-SHA identity was not independently proven.
No application code corrected or released in this run.

### Actual coverage

Desktop browser viewport: 1363 × 936 CSS-px.
Measured document scrollWidth: 1348 CSS-px on Judith tribute and Hall of Masters. No horizontal document overflow at this viewport.

| Page / state | Check / method | Result | Evidence | Not tested / limitation |
| --- | --- | --- | --- | --- |
| tribute.html | Changed hero initial viewport; screenshot, accessibility snapshot, DOM width, visible h1, image and caption alignment measurements | Stained-glass hero loads at 1536 × 1024 intrinsic px and renders at 1132 × 755; exactly one visible h1; no horizontal overflow or failed non-empty content image found | Screenshot; scrollWidth/clientWidth 1348; all five caption children and their container share centre x=782 and computed text-align=center | Compact 599 px hero rule, mobile layout, 200% text enlargement and below-fold content not tested |
| tribute.html → masters.html | Activate visible Hall of Masters navigation link | Hall of Masters loaded with expected page title and one visible h1 | Production URL/title and accessibility snapshot | Keyboard-only focus sequence not exercised |
| masters.html | Structural sibling initial viewport; screenshot, accessibility snapshot, DOM width and loaded-image check | Global shell, room identity, featured artist card and first timeline cards render; no horizontal overflow or failed content image found | Screenshot; scrollWidth/clientWidth 1348; featured Judith link visible | Full timeline and factual/source verification not performed |
| masters.html → tribute.html | Activate the visible featured Judith artist card | Judith tribute loaded with expected page title | Production URL/title after navigation | Hidden responsive duplicates were not exercised; only the visible desktop card was used |

### Limitations and continuation

- No supported viewport-resizing/emulation method was exposed by this browser interface. Mobile layouts, the new 599 px Judith hero breakpoint and 200% text enlargement were not reproduced. Record this as a test limitation, not a site defect.
- No Safari, VoiceOver, NVDA, contrast audit, full accessibility conformance evaluation or scientific/content verification.
- No exhaustive link, image or route audit. Coverage was limited to the changed Judith hero, one structural sibling and the described navigation interactions.
- Browser error/warning samples contained no website-origin entries.
- UI-003 remains the larger open issue for later; it was not re-exercised because this run prioritised the newly changed Judith presentation and its Hall of Masters sibling.
- Keep monitoring enabled: this check does not complete the ongoing monitoring request.

## 21 November 2026 · Shared room-heading reflow correction

- Production observation: Learn at 375 CSS px had document scrollWidth 395 px. The room-frontispiece and caption were the only visible elements extending beyond the viewport.
- Cause: arched-rooms.css grouped the room heading with main sections and imposed width:100% with higher specificity than the responsive heading width. Combined with V2's explicit side margins this exceeded the available viewport.
- Correction: scope the main-section width rule to main sections. The shared heading now follows its existing responsive width, margins and 1200 px cap. No content, colour or navigation change.
- Local browser validation: Learn, Materials and Kiln at 320, 375, 430, 700 and 1440 CSS px; document scrollWidth equals viewport width in all 15 cases. Visually reviewed Learn at 375 px. Build, site check, release target, V2 preservation and diff checks pass.
- Reference: W3C Understanding SC 1.4.10 Reflow, https://www.w3.org/WAI/WCAG22/Understanding/reflow.html (accessed 2026-11-21). This is a focused reflow correction, not a full accessibility conformance audit or user study. Google's M3 layout overview was consulted at https://m3.material.io/foundations/layout/layout-overview/overview but its text was unavailable in the web extraction; no new M3 specification claim is made.
- Next UX review: investigate whether the persistent construction notice obstructs primary content or controls on small phones; assess the notice's existing dismissal behaviour before changing it. Colour balance, screen-reader behaviour, Safari and installation remain untested in this run.
- Publication status: use the following commit's matching Pages run and canonical live measurements as release evidence; local checks alone are not publication proof.

## 22 November 2026 · Shared notice dialog in short viewports

- Production reproduction: at 667 × 375 CSS px the construction dialog was 480 px high, from y=-52.5 to 427.5. Its frame extended above and below the viewport. Escape already closed it correctly.
- Scoped shared-component correction: restore the viewport maximum height and internal vertical scrolling for dialog.card. Preserve each content half's minimum size using the existing notice-card-height token. Inline peer cards and the closed-dialog visibility rule remain unchanged.
- Browser checks on Learn and Materials at 375×667, 667×375, 320×256 and 1440×900: dialog fits inside the viewport; contents remain scrollable; Continue closes; trigger reopens; Escape closes and focus returns to the trigger. All eight combinations passed. Visually inspected the open landscape dialog.
- Build, site, V2 preservation, release guard, palette and diff checks passed. This is a scoped browser review, not assistive-technology testing or a complete accessibility audit.
- Guidance consulted: W3C APG Modal Dialog Pattern https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (accessed 2026-11-22), covering modal focus and Escape. Official M3 dialog guidance https://m3.material.io/components/dialogs/guidelines was opened but requires JavaScript; no inaccessible text was inferred.
- Continue the existing review of persistent notice placement separately. Tailwind/framework and cross-site design-system architecture questions remain pending; this correction uses the existing shared component.

## 22 November 2026 · Production React/TypeScript/Tailwind design-system migration

- Implemented pnpm/Turborepo workspaces, shared React Button/Notice components with Radix Slot composition, a separate Cathedral token preset, and the static-site React adapter.
- Shared selectors are namespaced. A compiled, content-versioned Tailwind stylesheet replaces the old layout owner; the old stylesheet path remains a compatibility import. Each existing route consumes the new React component through its existing custom-element interface, without changing its content or event contract.
- Regression testing caught and corrected a dialog-positioning issue introduced by the React mount. The adapter waits for CSS before rendering, and native modal positioning is explicitly viewport-relative.
- Reproducible browser tests cover Learn and Reading at 320×256, 375×667, 667×375 and 1440×900, requiring the React runtime marker and checking bounds, dismiss/reopen, Escape, focus restoration, token overrides and a dismissible announced error variant. TypeScript, build, site, palette, unchanged preservation baseline and diff checks pass.
- Added Design system CI: frozen dependencies, build, type/site/preservation checks, browser checks and committed-bundle drift detection. Existing GitHub Pages deployment remains the canonical publication mechanism. The added CI job does not itself change or gate the Pages settings.
- Next migration work: additional global components, remaining legacy CSS/token consolidation and a compatible Next.js static-export migration. This release does not claim to implement the planned commerce/backend stack. Public M3 conformity beyond the targeted checks remains to be reviewed component by component.

## 22 November 2026 · Dismissible shared floating notice

- Live mobile inspection after closing the modal found only the Under construction trigger; no control could remove the persistent floating label.
- Added a labelled 48 px dismissal button to the shared React Notice label variant when dismissible is supplied. The component emits its existing notice-dismiss callback/event; the consumer owns persistence. Shared label-group spacing uses a preset token.
- The global construction-notice consumer now remembers explicit dismissal in sessionStorage for this tab, including navigation between rooms. If storage is unavailable, dismissal still works on the current page. Other Notice consumers do not inherit construction-specific persistence.
- Extended the repeatable browser suite on Learn and Reading across short, portrait, landscape and expanded viewports: dismissal-button size and viewport bounds, pointer activation, hidden state and persistence on the sibling route; the alert variant is also dismissed with Enter. Existing modal, theme and announced-alert tests remain.
- Build, type/site/palette and unchanged preservation checks are required before publication. Verify both matching CI and Pages runs and actual canonical runtime after push; local checks alone do not establish delivery.
- The compact floating offset uses --ui-floating-notice-offset to place the label above the back-to-top row; this corrected an interception found during testing.
- Next review: mobile source-library search and reader controls, with emphasis on finding the next page and returning to the source list. Continue component migration from observed use cases.

## 23 November 2026 · Source-reader navigation migrated to shared component

- Live 375 px reader inspection showed Previous on the first row and Next alone on the second, with paging controls below the project's 48 px interaction baseline.
- Implemented the reusable React PageNavigation component, pre-rendered for the synchronous source-reader adapter and styled with shared Tailwind/token CSS. Compact Previous/Next now align; direct page entry is labelled below them. Expanded controls share a row.
- Validation found legacy ID selectors overriding shared control sizes. Migrated controls are now excluded from those legacy rules. The compiled stylesheet loads in the document head before initialization to avoid unstyled controls.
- Local browser checks at 320, 375 and 1440 px verify 48 px paging controls, viewport bounds, aligned Previous/Next, next/previous actions, page-number entry, first-page disabled boundary, URL state and reader close. Existing eight shared-notice regressions also pass. Visually checked 375 px reader. Build, TypeScript, site, palette, V2 preservation and diff checks pass.
- Reuse uses existing current production flow; all original sources and the preservation baseline remain intact. Reader data/state remains in the existing adapter; no claim of a complete React reader migration.
- Next review: source search loading/error states and keyboard return from a directly opened source page. PWA remains separate outstanding work.


## 23 November 2026 · Room visibility, appearance contrast and footer correction

- User screenshots exposed room navigation hidden inside a disclosure, pale text on light cards, disappearing text in high contrast, and a footer wordmark crushed into fragments. Narrow notice/reader checks had not covered these states.
- Removed the homepage details/summary wrapper. Room navigation remains visible as entries are added.
- Corrected shared appearance tokens and legacy adapters for room cards, recipe/chapter cards, archive records, source controls, safety notices, family labels, task navigation and source-preview captions. The same component families now pair foreground and background in all three modes. Coloured room accents remain in light/dark modes with a 7:1 text target.
- Added the shared token-driven footer layout and made back-to-top yield to footer content. Source assets, text passages and preservation baseline remain intact.
- Added cache-cleared responsive full-page/footer capture coverage, actual rendered-text contrast checks, room-visibility and wordmark/overflow regressions, and actual Appearance-control/persistence/System tests. Design system CI runs the page audit and uploads its report/images. Image/gradient surfaces and other excluded states are explicitly recorded rather than represented as measured contrast.
- The scheduled 04:00/16:00 review was updated to include these explicit requirements. Remaining framework/component migration and the separate PWA implementation remain outstanding; this correction does not complete those projects.

- Follow-up live check with the construction notice undismissed found its floating label covering mobile footer links. The global consumer now supplies a footer-visible state; only the shared floating label yields, leaving its dialog untouched. Targeted notice tests cover yielding and returning after scrolling away.


## 23 November 2026 · Scheduled Appearance touch-target review

- Fresh-context production measurements on Home at 375 and 1440 CSS px found all four Appearance rows at 40 px high and the close button at 44 × 44 px. These were below the existing 48 px shared-control baseline; this finding is not classified as a WCAG 2.2 AA target-size failure.
- Shared Tailwind-package styles now size the native settings choice rows and close action using `--ui-control-height`, matching the reader/footer control token rather than introducing a page-specific value.
- Added settings regressions on Home and Reading at 320×256, 375×667 and 1440×900: 48 px hit areas, dialog viewport bounds, activation at the bottom edge of the whole row, Escape and focus return. Existing preference persistence/System-switching tests remain.
- At 375×667 with root text enlarged to 200%, visual review found the heading splitting within its word. The shared settings header now wraps its close action when needed; tests require the full heading word to fit and no internal horizontal overflow. Control height grows with the rem token.
- Initial all-route production audit stopped on a back-to-top visibility assertion. Six repeated live Recipe-footer checks at 320 px did not reproduce a persistent overlay. The audit now waits for actual footer intersection and the resulting hidden utility state, accounting for asynchronous scroll/IntersectionObserver callbacks; it retains the same assertion instead of weakening it. The local full rerun passed all 117 route/width/appearance states with the stricter synchronized assertion; canonical verification remains required after publishing.
- Guidance checked 2026-11-23: Google Android Developers, Make apps more accessible, recommends 48 dp touch targets (https://developer.android.com/guide/topics/ui/accessibility/apps); the project uses a 48 CSS px token for web controls. W3C WCAG 2.2 SC 2.5.8 AA uses 24 CSS px with exceptions, while SC 2.5.5 AAA uses 44 CSS px (https://www.w3.org/TR/WCAG22/). The Android dp recommendation and web CSS-pixel acceptance criterion are distinguished.

- Capture inspection found the Reading Room's initial full-page images could end before the footer while catalogue content/images were still loading. The audit now waits for Reading results and waits for fonts and decodes visible content images, including images inside open component shadow roots, before computing capture size, and checks that document height stays stable during capture. This corrects audit coverage; separate footer images remain required.

- A long Reading Room full-page raster still did not visibly show its footer despite matching the stable document height. Long pages now also produce overlapping 900 px viewport captures with a manifest proving coverage from scroll position zero to the document end. These viewport tiles are the review evidence for long pages; PNG height alone is not treated as proof of complete rendering. `AUDIT_ROUTES` permits explicitly scoped local diagnostics; default/CI coverage remains all 13 routes.


## 25 November 2026 · Source-reader return path

- Fresh-context live reproduction at 375×667: closing a directly linked source left `book`/`page` in the address; reload reopened the explicitly closed dialog. Focus returned to the page body.
- The shared reader adapter now receives the actual opening control from its click handlers and saves its return address when the dialog first opens. Closing via its button or Escape clears reader-owned book/page query parameters on Reading while preserving other query parameters and the original hash. Ordinary source openers regain focus; directly opened Reading sources fall back to library search.
- Existing in-flight request invalidation remains in the close handler. The correction preserves the recipe route URL when the same reader is opened from a formula.
- Regression cases at 320, 375 and 1440 px cover direct source links, normal close, reload staying closed, retained unrelated query state, search fallback focus, result-button focus return and the actual recipe-source opener. Existing page navigation, notice and appearance checks remain.
- Reference: W3C WAI, Dialog (Modal) Pattern, https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/ (accessed 2026-11-25), recommends returning focus to the invoking element or a logical workflow target when that is unavailable. Library search is this product's fallback for direct source links. This is a targeted keyboard/browser review, not assistive-technology testing or a full conformance audit.
- Next interaction review: source-search empty/error/loading states and recovery controls. Separate PWA and broader component migration work remain outstanding.

- Follow-up open-reader measurement: Close was about 38 px high at both 375 and 1440 px, below the shared 48 px control baseline. Migrated it to the shared React Button and a reusable token-driven surface treatment; paging and close retain their own accessible labels and handlers. Regression checks require the shared marker and 48 px height for Close too.
- A postdeployment notice-yield wait ran before lazy media had settled. The targeted notice test now uses the existing content-readiness and actual-footer-intersection helpers before asserting label visibility, retaining the same hide/return requirements.


## 25 November 2026 · Recipe source-action readiness

- A live return-path regression timed out waiting for a recipe's original-source action. Controlled production reproduction held catalogue loading until after opening the first recipe: action count was zero before release and remained zero after catalogue availability. The observer previously ran only when formula content changed, so catalogue completion did not retry source linking.
- The same source-action synchronizer now runs on formula changes and on catalogue readiness. It requires the book mapping before exposing the action and avoids duplicate buttons. Formulas and citations remain unchanged.
- Deterministic regression cases at 320, 375 and 1440 px explicitly hold the catalogue request, open a recipe first, then release the request and require exactly one usable source action without reopening. They also verify reader opening, return focus and unchanged recipe URL.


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

- The 200% check also exposed fixed two-column navigation/filter tracks crushing labels and overflowing the Filters chevron at 320 px. Shared compact grids now use a text-relative minimum with auto-fit so they stack when the text needs more space. Glaze Families is the sibling navigation route. Notebook full-page captures also painted an unfocused skip link mid-page; a fresh canonical viewport check measured it above the viewport (bottom -40.75 px), so this is recorded as a full-page capture limitation, not a reproduced visible-page defect.

- Guidance consulted 2026-11-25: W3C WAI, Understanding SC 1.4.4 Resize Text, https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html. Root-text enlargement is a targeted stress check, not a complete browser-zoom or legal-conformance audit. The preset exposes the compact track minimum as --ui-compact-control-track (8rem).


## 27 November 2026 · Cold-live audit pacing and appearance isolation

- Earlier canonical live reviews stopped with GitHub Pages HTTP 429 responses; the independent full-site review was correctly left incomplete. Ordinary document access subsequently returned HTTP 200. This is a measured hosting response, not proof that all visitors were affected or that one specific request threshold caused it.
- The browser harness now spaces request admission by 25 ms when its base is the canonical production origin. The queue skips closed pages/cancelled requests. Local/CI audits keep their existing unpaced delivery. This is a bound on audit request admission, not a guarantee against host throttling.
- Each route/width/appearance capture now starts in its own fresh browser context, sets only the explicit appearance and notice dismissal, clears/disables browser cache, blocks service workers and reloads before inspection. Previously the three appearance captures reused one route/width context.
- All 13 routes, three widths, three appearances, measured contrast/overflow/room/footer checks and existing targeted interactions remain. The report records the pacing interval and isolation scope; no failed assertion was removed. Long-page viewport tiles and separate footer captures remain required visual evidence.

- The live capture phase timed out while rechecking footer visibility after a room-grid element screenshot. The helper now explicitly scrolls to the document end instead of relying on minimal scrollIntoViewIfNeeded positioning; actual footer intersection and hidden back-to-top assertions remain. This is a harness navigation correction, not a claim of a reproduced user-facing footer defect.

- A fresh Recipe capture was rejected because its rendered height changed during the screenshot. Captures now have at most three content-settling attempts; each candidate still requires identical before/after document heights and PNG height. Persistent drift still fails. Retakes are logged and do not count as passed page states.

- The isolated 1440 px Home diagnostic passed in all three appearances, while concurrent live page captures had intermittently stopped on the footer assertion. Canonical live page cases now run serially as well as pacing request admission. This avoids overlapping live capture operations; it does not establish the underlying Chromium/observer cause. Page capture cases run serially in all environments; request pacing remains canonical-only.

- Completed canonical capture review on 27 November: all 13 routes at 320, 375 and 1440 px in light/dark/high contrast (117 states), 21,384 rendered-text checks with no measured failures below the project 7:1 floor, no reported runtime/document/footer overflow failures, and 381 overlapping long-page viewport captures. Inspected route overview sheets and all long-page tile sheets, plus mobile footer viewport evidence. Targeted live interactions passed separately; actual footer-to-Reading navigation passed with the floating notice present/yielded and explicitly dismissed. Build/type/site/palette/preservation and local interaction checks passed. This is browser/desk review within the audit's recorded exclusions, not screen-reader user testing or complete legal conformance.
- Follow-up: investigate the Recipe/Kiln first-capture geometry shifts under ordinary viewport use before classifying their cause; preserve the logged retake evidence. Continue source-search loading/error recovery and reusable component migration from observed user tasks.


## 27 November 2026 · Avoid hidden full-text search initialization

- Fresh-context canonical Home reproduction, without search interaction: the hidden source-library fetched its manifest and ten full-text JSON parts. Decoded response bodies totalled 41,113,248 bytes; this is not a measurement of compressed transfer size or elapsed-time improvement. The initial source search ran unconditionally after catalogue readiness on every room.
- Initial full-text search now starts only on Reading. Other rooms retain catalogue/visual metadata and source-reader actions; book/page requests still work from recipe citations. No source data or visible content is removed.
- Regressions cover all twelve non-Reading routes, including expanded Home/Recipes: the catalogue must become ready without any full-text or recipe-search index request. Existing actual recipe-to-reader tests remain, and a Reading query verifies that full-text search still loads and returns hits.
- Guidance consulted 2026-11-27: Chrome Developers, Avoid enormous network payloads (last updated 2 May 2019; accessed 27 November 2026), https://developer.chrome.com/docs/lighthouse/performance/total-byte-weight. This is dated general guidance, not a current performance benchmark. The finding here is the unnecessary work on non-search routes; no Lighthouse score, speedup or wire-byte reduction is inferred from decoded body lengths.


## 28 November 2026 · Search-index failure recovery

- Controlled canonical production reproduction at 375×667 returned HTTP 503 for the full-text manifest. The existing status told visitors to change a filter to retry and exposed no direct retry action. This was a simulated request failure, not evidence of an ongoing production outage.
- Added an in-place Try again action pre-rendered from the existing shared React Button and semantic surface/control tokens. It retries the current query and filters, without requiring an unrelated filter change. Keyboard activation returns focus to the persistent search field before hiding the retry action.
- While searching, the result region exposes aria-busy and old results/Show more are hidden; failure keeps them hidden so they cannot be mistaken for the current query. The existing persistent role=status reports loading, errors, empty counts and completion. Successful searches restore results. Source books, page facsimiles and catalogue content are preserved.
- Deterministic regressions at 320, 375 and 1440 px in light/dark/high contrast simulate manifest and recipe-index failures, hold successful recovery to inspect busy state, retain search/filter values, check keyboard focus and shared 48 px geometry, verify no-match feedback and require stale results to stay hidden after a failed scope change. Actual ordinary full-text search remains a separate integration check.
- Guidance consulted 28 November 2026: W3C WAI, Understanding SC 4.1.3 Status Messages, https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (accessed 2026-11-28). This informative explanation covers programmatically exposed search progress/results without moving focus to status text. The direct retry is this product's recovery decision, not a specific WCAG-mandated button. Google Material Design 3 buttons overview, https://m3.material.io/components/buttons/overview, was consulted as the governing component reference; its text was unavailable to the web reader because the page requires JavaScript. Reuse of our shared Button is not a new claim of full M3 or legal conformance.
- Separate follow-up remains: catalogue-initialization failure recovery, ordinary-viewport Recipe/Kiln geometry shifts, PWA installation and further shared-component migration.

- CI follow-up: the new recovery screenshots initially used a macOS-only /private/tmp path, which failed on the Linux runner before page captures. Recovery evidence now uses the repository's existing .audit-artifacts directory, explicitly created before the tests and retained by the existing CI uploader. Product behaviour and assertions are unchanged.


## 28 November 2026 · Visible catalogue recovery

- Controlled canonical production reproduction at 375×667 returned HTTP 503 for catalogue.json. Its failure message was inserted into #sourceStats, which is hidden in the rendered Reading layout. No visible retry button existed, while search remained enabled without its book mapping. This is simulated failure evidence, not an ongoing host outage.
- Catalogue/visual-metadata initialization now has one in-flight load and an in-place recovery path through the existing shared React/Tailwind retry Button. Loading/failure text is routed to the existing visible role=status region. Book/scope filters stay disabled until initialization succeeds; a query may be entered while waiting and search is deferred until the catalogue is ready.
- Retry returns focus to the persistent search input, retains its query, restores source discovery and enables the filters after success. Initial deep-linked source handling remains after readiness. Option/map initialization is idempotent; hidden non-Reading catalogues still do not initialize the full-text index.
- Deterministic regressions at 320, 375 and 1440 px in all three appearances exercise catalogue failure, a subsequent visual-metadata failure and held recovery. They check visible feedback, shared 48 px retry geometry, text contrast, keyboard focus, busy state, pre-readiness query handling, enabled filters, restored shelves and unique source options. The existing real search and recipe-reader flows remain separate integration checks.
- Guidance: W3C WAI, Understanding SC 4.1.3 Status Messages, https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html (consulted 28 November 2026). The rendered progress/error feedback remains programmatically exposed without moving focus to the status message. The retry interaction is a product recovery decision, not a standalone legal-conformance claim. Existing Material 3 button reference and semantic shared-control tokens apply; no additional palette or page-specific component was introduced.
- Remaining work: ordinary-viewport Recipe/Kiln geometry shifts, PWA installation and further shared-component migration.


## 29 November 2026 evening · Atlas notation aliases (UI-003)

- The canonical app.js baseline was fetched with a cache-busting query and byte-compared with checkout 54b7fbe5 before edits. The baseline native filter split the same integer cone-range spelling across hyphen, en-dash and optional Cone-prefix choices. The current photographic 5–6 group consists of six 5-6 records, two 5–6 records and one Cone 5–6 record.
- The filter now uses one key for both native options and matching. Its entire-string grammar accepts integer/½ endpoints, optional Cone prefix and hyphen/en-dash notation. Endpoint strings are retained exactly: 05 and 5 remain distinct, and range endpoints are not sorted, rounded or expanded. Qualified reconstruction labels, temperature descriptions, open-ended and unspecified values stay separate. This is text-category normalisation, not a firing-compatibility judgement. All source data and card firing notation remain unchanged.
- Regressions use explicit raw-notation groups and compare actual result IDs, not just labels/counts. They cover 320, 375 and 1440 px in light/dark/high contrast, union groups, 05 versus 5, a qualified reconstruction entry and a half-cone range, plus native accessible naming, retained focus, original card notation, overflow and the project text-contrast floor. Existing native filter structure and shared semantic theme remain; no competing filter or palette was added.
- Usability context: Kathryn Whitenton, Nielsen Norman Group, Filters vs. Facets: Definitions, 16 March 2014, https://www.nngroup.com/articles/filters-vs-facets/ (consulted 29 November 2026), explains filtering by metadata dimensions. This is dated expert usability guidance; the observed split and the exact-record regression are the evidence for this correction, not a new user study or measured human task-completion result.
- Previously reported ordinary-viewport loading shifts on Recipes/Kiln/Restoration remain open; settled capture retakes do not establish their resolution. PWA installation and further shared-component/Next.js migration remain separate outstanding work. Release guards, matching CI/Pages runs and canonical verification remain required for publication.


## 30 November 2026 morning · Saved-surface write recovery (UI-004)

- A controlled canonical-production QuotaExceededError at 375×667 for the eleonora-saved write exposed an uncaught error, unchanged Save label/count, no persisted item and no visible alert. This is an injected failure-path reproduction, not evidence that visitors currently have full storage or that production is down. The pre-edit canonical app.js was byte-compared with checkout 314f96aa.
- Surface favourites now attempt the existing write before committing the candidate in-memory list. Failure retains the prior action/state, reveals the existing shared Notice error variant next to the action and permits retry. Success clears the feedback and refreshes the count/Notebook. Opening another record hides stale feedback. No new palette, error primitive or page-specific visual override is introduced.
- Regressions cover repeated add failures, recovery, real Atlas-to-Notebook navigation and reload persistence, failed removal and removal recovery at 320, 375 and 1440 px in all appearances. They compare persisted and in-memory lists, keep action focus, check visible feedback/action bounds and a 48px target, inspect the Notice's explicit shadow root for text contrast and reject uncaught runtime errors. This targets surface favourites; layer-plan storage is separate follow-up.
- Primary references consulted 30 November 2026: WHATWG HTML Living Standard, Web storage / Storage.setItem, updated 27 November 2026, https://html.spec.whatwg.org/multipage/webstorage.html#dom-storage-setitem; W3C WAI, Understanding SC 4.1.3 Status Messages, https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html. The latter is informative guidance on exposing changing feedback without moving focus, not proof of screen-reader speech or complete legal conformance.
- Local geometry inspection also measured the legacy glaze-book Close control at 40×48 px on a 320px viewport, below the project's 48px width target. It remained visible at y=16 in that diagnostic; an earlier capture that omitted it was not reproduced as an off-screen control. Further shared modal/control migration and canonical target verification remain follow-up; no unverified pointer-blocking defect is asserted. Known initial content shifts and PWA work remain open.

## 30 November 2026 evening · Glaze-book Close target

- Fresh-context canonical Atlas at 320×667 measured the actual Close button at 40×48 CSS px (x264/y16), with a font-ligature child. This confirms the morning local target-width finding on production; it does not establish an off-screen control.
- The normal build now renders that existing action through the shared React Button and SVG Icon, using a reusable token-sized icon treatment in the Tailwind package. It retains the accessible name, placement and existing modal behaviour. No source content or photographs change.
- Targeted checks cover Atlas and Recipes at 320/375/1440px in all appearances, blocked font requests, 100%/200% root text, edge activation, initial focus, Escape and focus return. The project target is 48×48px. This is browser validation, not a user study or full legal audit.
- Primary guidance consulted 30 November 2026: W3C WAI, Understanding SC 2.5.5 Target Size (Enhanced), https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html. This AAA criterion specifies 44×44 CSS px with exceptions; the project's 48px token is a separate stronger product requirement, not an asserted EU statutory threshold. Google's M3 accessibility reference, https://m3.material.io/foundations/interaction/accessibility, could not be retrieved by the web reader; no newly verified wording is attributed to it.
- Initial content shifts, layer-plan storage recovery, PWA installation, full modal and Next.js migration remain open.

- Enlarged-text preview exposed the page Back to top control over legacy modal content; the canonical pre-change preview also showed the construction label over it. Their existing consumers now observe the custom modal state: the page utility is hidden while it is open, and the floating Notice label uses its existing visibility-yield pattern. Closing restores normal footer/scroll-dependent behaviour. The record label reserves the token-sized Close action and gap so the enlarged target does not cover its text.

- A new canonical dark Atlas modal inspection at 375×667 reproduced eight fact-label/value contrast failures: values 1.14:1 and labels 1.55:1 on the dark fact-cell surface. The shared adapter now pairs fact/UMF cells and labels with injectable detail-surface/detail-ink tokens mapped to the current appearance roles. The close-action cases also check actual fact text/background pairs at the project 7:1 floor. The rest of the manuscript treatment and gradient audit exclusions remain; this is not a complete modal-theme migration.

- Evening canonical baseline 6e66e777 completed 2026-11-30T15:20:25.901Z: all 13 routes at 320/375/1440px across three appearances (117 states), 21,699 sampled text checks, no sampled contrast failures in the closed-page states, no runtime/document/footer overflow failures, and 471 overlapping long-page viewport captures. Inspected all 13 overview sheets, all 12 long-page tile sheets, mobile footer notice states and the targeted modal previews. The separate dark modal failures described above demonstrate why the closed-page audit alone is insufficient. Known loading-shift retakes remain unresolved.


## 1 December 2026 morning · Layer-plan storage recovery

- Fresh-context canonical Layering at 375×667 with a controlled QuotaExceededError for `eleonora-layer-plans` left storage null, one in-memory plan, no alert and an uncaught error. Canonical app.js matched baseline f8e8ee04 byte-for-byte before edits. This is an injected failure-path reproduction, not evidence that production is down or that actual visitors have exhausted storage.
- Both plan writes now commit candidate state only after persistence succeeds. Failed add/remove retains previous plans, action focus and form settings; the existing shared Notice supplies in-place error/retry feedback. It is mounted on demand. A failed save after success resets the stale success label. Successful removal restores focus to the next removal action, or the visible Notebook page heading when the list is empty.
- Regressions cover nine width/appearance cases, repeated add failures, retry, real Layering-to-Notebook navigation/reload, failed removal and recovery. The 320px/light case starts with 24 plans to check that failed writes do not evict prior entries. Notice shadow-root contrast and target/viewport geometry are separate assertions. No screen-reader speech or complete legal conformance is claimed.
- Primary references consulted 1 December 2026: WHATWG HTML Living Standard, Web storage / Storage.setItem (page last updated 27 November 2026), https://html.spec.whatwg.org/multipage/webstorage.html#dom-storage-setitem; W3C WAI, Understanding SC 4.1.3 Status Messages, https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html. The WAI page is informative guidance on programmatically exposed feedback without moving focus to it.
- Original checkout drafts remain untouched. The previous temporary checkout lacked usable Git metadata, so this run uses a fresh isolated release checkout based on verified remote main. Remaining initial layout shifts, PWA installation, full modal and Next.js migration are not resolved by this scoped correction.

- Canonical 375px Save action measured 305.81×39.53 CSS px before the change, below the project 48px target. The build now pre-renders this existing action from the shared React Button and surface token treatment. Regressions require the shared marker and at least 48px in each dimension. Official M3 buttons/dialogs references were consulted on 1 December, https://m3.material.io/components/buttons/overview and https://m3.material.io/components/dialogs/guidelines; the web reader returned only a JavaScript requirement, so no newly verified guidance wording is attributed to them.

- Canonical baseline f8e8ee04 completed 2026-12-01T03:20:05.083Z: all 13 routes at 320/375/1440px in three appearances (117 states), 21,699 sampled text checks, no sampled contrast/runtime/document/footer-overflow failures, and 471 overlapping long-page viewport captures. Inspected all 13 overview sheets, all 12 long-page tile sheets and the actual mobile footer in notice-present/yielded and dismissed states. Known initial content shifts still caused retakes and remain open. The new plan-flow checks are separate from this pre-change whole-site baseline.

## Evening filter-control correction · 1 December 2026

Fresh-context, cache-disabled/cleared canonical reloads reproduced Atlas surface-type targets at 40px (44px with a coarse pointer) and Reading shelf filters at 34.69px (44px with a coarse pointer). These are below the shared design-system 48px minimum. Source controls now consume the existing shared React/Tailwind Button; native filter adapters and result semantics remain.

A targeted 200% text check also reproduced Reading's desktop search column leaving only 104px-wide filter buttons, with text scroll widths up to 117px. Capping the search column at half the toolbar width gives the filters room to wrap within their existing group. Compact layout remains one column. Validation and canonical release verification are recorded separately from these reproduced baseline observations.

Pre-release validation: frozen dependency install, production build, TypeScript/site/content/palette checks, full local interaction suite, and the final 18-case filter regression passed. The filter matrix covers both sibling catalogues at 320/375/1440px in light/dark/high-contrast appearances, actual Atlas record kinds, the Carve Your Clay shelf search across categories, keyboard focus/activation, 48px targets, 200% root text and zero sampled text-contrast failures. Canonical footer navigation was also exercised with the construction notice present/yielded and dismissed. Publication still requires the matching deployment and canonical post-release checks.

The card correction uses shared token-driven `cnx-content-grid` and `cnx-media-card` layout primitives. Grid minimums scale with root text size. Media and text wrap into separate rows when their combined minimums no longer fit. The normal cover/text card anatomy remains; the existing shelf adapter consumes the shared primitives. Tests inspect title-column space and action bounds on every rendered shelf card at 200% root text, plus column count at compact, intermediate and expanded widths.

After the card correction, the production build/checks and complete local interaction suite passed again. The final focused component matrix passed 24 cases: Atlas at 320/375/1440px and Reading at 320/375/700/1024/1440px, each in all three appearances. Every rendered shelf card retained its title-column space and contained actions at 200% root text. The measured first title column grew from the canonical baseline's 84px to 290px on desktop; the compact 320px case stacks and gives it 214px. These are local pre-release measurements; canonical post-release verification remains the delivery gate.

A follow-up interaction check caught a transient 5.20:1 Atlas selected-label pair while legacy background animation ran after the text colour changed. Shared filter actions now transition only box shadow, changing their semantic ink/surface pair together. The regression checks sample text contrast immediately after each keyboard selection as well as after the final settled state.

Canonical confirmation on the first release reproduced a 1.00:1 Recipes label and a 1.45:1 deselected All surfaces label during the fade. This is a separate interaction-state defect; a settled-state zero-failure result does not cover it.

## Morning source-pagination focus correction · 2 December 2026

A fresh-context canonical Reading reload at 375×667 reproduced keyboard focus leaving the visible carousel after activating “Show more pages from this source”. The first appended page (page 118, Intense Blue) had x=1481.56px in a 375px viewport, while its carousel occupied x=20–355px. Focus existed in the DOM but its target was off screen. The handler prevented native focus scrolling and restored the previous document scroll position after replacing the result DOM.

The existing catalogue adapter now shares one focus/reveal path for book and page batches, without new presentation markup or a duplicate pagination component. It keeps focus on the first newly appended result and reveals that result in both scroll directions. Existing page order, identifiers, limits, labels, filters, source-reader paths and shared token/focus styling remain.

Sources consulted 2 December 2026: W3C WAI, Understanding SC 2.4.7 Focus Visible, https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html (informative explanation of the criterion); Nielsen Norman Group, Marieke McCloskey, Keyboard-Only Navigation for Improved Accessibility, 6 April 2014, https://www.nngroup.com/articles/keyboard-accessibility/ (professional guidance, not new user research performed for this site). Official M3 carousel guidance, https://m3.material.io/components/carousel/guidelines, returned only a JavaScript requirement; no inaccessible guidance wording is attributed to it. Directive (EU) 2019/882 was consulted at https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng; this scoped focus correction does not establish legal applicability or full EU/Belgian compliance. The 7:1 text floor remains the project's target.

The enlarged-text pagination preview also exposed Back to top covering the focused page's Open page label. A canonical keyboard reproduction at 375px/200% text used More, Tab, then five ArrowUp presses: the page action occupied y=502.56–611px beneath the floating utility. This overlap was not a palette failure. Both Back to top and the undismissed construction label now consume a shared TypeScript focus-overlap observer. They yield when they overlap the focused content and restore after focus leaves; the Notice dialog itself is retained. The observer adds no page-specific geometry or theme values. Tests now include notice-present and dismissed states, actual action-point hit tests, normal/200% text, utility restoration and Notice dialog opening. Native partial-batch fixtures are explicitly test-only.

Pre-release validation passed: frozen dependency install, production build, TypeScript/site/content/palette checks, full local interaction suite, and 40 pagination/focus cases. Of these, 36 use the normal catalogue and four use an eight-page test corpus to exercise removal of the final More control; source-reader data remains real. Cases cover 320/375/1440px, all three appearances, normal/200% root text, notice-present/dismissed states, real source activation and Escape return. The shared observer's browser entry imports its non-React package subpath and compiles to 1,009 bytes in this build. Existing modal tests now explicitly resume overlap-aware yielding after modal close and verify restoration after content focus leaves. The full canonical audit and post-release verification are separate gates, not inferred from these local passes.

## Evening intrinsic-media reservation · 2 December 2026

The canonical media script was fetched with a fresh query and byte-matched to a2283867 before correction. A fresh, cache-cleared/disabled Materials inspection with the celadon image request held at the network boundary measured a 277px-wide, zero-height image/frame. After releasing and decoding the original 1920×913 JPEG, its height was 131.72px. This is a controlled slow-image reproduction on production, not a field CLS measurement or evidence of a current outage.

The existing atom now receives build-derived intrinsic dimensions before src is assigned. The shared TypeScript factory retains the shadow styles, public helper, attributes, alt text and fallbacks; the Cathedral preset injects asset geometry through its browser adapter. No artwork is cropped or replaced. Build-only image header inspection does not ship an image parser to visitors. Existing native-image exclusions remain.

The focused regression holds real image requests until after recording the un-decoded slot. It then compares reserved and decoded dimensions, original aspect ratio, contain/padding, sampled text contrast and document overflow. It covers the Materials landscape and portrait cases and the Recipe square and Judith archive portrait cases at 320/375/1440px in three appearances, including 375px/200% root text. Full all-route canonical visual inspection and matching CI/Pages verification are separate release evidence.

References consulted 2 December 2026: WHATWG HTML Living Standard, Rendering / Attributes for embedded content and images, updated 2 December 2026, https://html.spec.whatwg.org/multipage/rendering.html#attributes-for-embedded-content-and-images; Google web.dev, Addy Osmani and Barry Pollard, Optimize Cumulative Layout Shift, updated 7 February 2025, https://web.dev/articles/optimize-cls. The former specifies rendering hints; the latter is primary browser-performance guidance. Neither establishes this site's field performance. Nielsen Norman Group, Samhita Tankala, Skeleton Screens 101, published 4 June 2023 / reviewed 2 September 2026, https://www.nngroup.com/articles/skeleton-screens/, was reviewed as professional loading-state guidance; this correction reserves actual image geometry and introduces no animated skeleton or new user-study claim. Official M3 dialog guidance still returned only a JavaScript requirement through the reader, so no inaccessible wording is asserted.

Remaining work includes other initial content/font/navigation shifts, PWA installation and further shared component/Next.js migration. Reserving image geometry does not resolve these by implication.

The component preview exposed a second shared composition defect (UI-014). Canonical Materials measured a card at x36/width303, a 12px card inset and an additional 12px media margin. Its 277px image therefore started at x61 instead of the content edge x49, consuming the right inset. The legacy text-child selectors matched custom media because they excluded only native img/image-missing elements. Both now also exclude the existing atom. No new spacing values or page-specific image overrides are introduced. The full-page media audit checks both content edges on Visual, Defect and Material cards; targeted reservation cases also verify those edges on Materials.


## 3 December 2026 morning · Shared return-to-top target (UI-015)

- Before edits, a fresh cache-cleared/disabled canonical Learn reload at 375×667 measured Back to top at 123.25×44 CSS px. Its inherited shared control token was 3rem (48px at the normal root size), but a legacy rule hardcoded 44px and the adapter created an independent native button.
- The normal build now pre-renders this action from the existing shared React/Tailwind Button into the existing synchronous control bridge. The adapter consumes that markup and retains scroll threshold, text, focus/scroll behaviour, reduced-motion handling, footer/modal yielding and focused-content overlap handling. Removing the legacy minimum lets the shared rem-based token own target height. No new palette, primitive, request or permanent content is introduced.
- Regressions cover Learn and Reading at 320/375/1440 CSS px in all three appearances at normal/200% root text. They check the shared component marker, 48px/96px minimum height, visible viewport bounds, actual bottom-edge click, keyboard activation, return focus and horizontal reflow. Root-text enlargement is not browser zoom or complete legal certification.
- The previous full-route visual review also observed unfocused-content overlap (UI-016). This is now tracked centrally rather than only in an ignored verification artifact. A placement change requires its own preview and compact/expanded/sibling review; this target-size correction does not claim to resolve that overlap.
- References consulted 3 December 2026: Google Android Developers, Accessibility in Jetpack Compose, https://developer.android.com/codelabs/jetpack-compose-accessibility (48dp guidance applies to Android; the web project's chosen minimum is independently 48 CSS px). Hoa Loranger, Nielsen Norman Group, Back-to-Top Button Design Guidelines, 27 August 2017, https://www.nngroup.com/articles/back-to-top/ (dated professional usability guidance about labelled, tappable controls and avoiding covered content; no participant study was conducted here). W3C WAI, Understanding SC 2.4.11 Focus Not Obscured (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html (focus-specific criterion; passing it does not establish that unfocused content is unobscured).

- Delivery detail: the synchronous bridge now has a content-derived JavaScript URL version. The previous stylesheet-only version would not change for this markup-only addition; the independent payload hash requests the changed bridge when a browser has cached its predecessor. The embedded stylesheet URL remains derived from stylesheet bytes.


## 3 December 2026 evening · Navigation frame and clearance (UI-017)

- A fresh canonical Learn reload at 375×667, with cache cleared/disabled and workers blocked, reproduced the morning observation at 200% root text: the fixed primary frame remained y599–667/68px tall, while Rooms occupied y590–680. Its bottom 13px were outside the viewport. The source baseline is 3460ca9d, including this morning's source-library addition.
- The shared Tailwind-package layout primitive `cnx-bottom-navigation-frame` now consumes the injectable 4.25rem height token. Its normal 68px geometry is retained; the frame becomes 136px at 200% root text. The same token drives the document-end clearance and the offset of `cnx-bottom-navigation-utility`. The legacy V2 compact height/padding and the bottom portion of its important body-padding reset no longer compete with this owner. The remaining top/inline reset retains its previous priority.
- Local 375px/200% verification measured the frame at y531–667 and Rooms at y556–646. Page bottom padding is 152px (frame plus the scaled 0.5rem gap); the utility is positioned above the frame using its separate 1.5rem gap. Colours, destinations, existing labels and native menu semantics stay in the existing owners. Navigation typography and the remaining legacy component anatomy remain migration work.
- Short-viewport composition exposed insufficient space for the optional Back to top control at 320×256/200% text. Its existing shared TypeScript observer now supports opt-in `viewportFit`: a separate visibility-yield attribute applies when the complete target lies outside the viewport and clears when space returns. Bounds remain measurable, avoiding display-hidden geometry oscillation. The construction Notice does not opt into this policy. Focus-overlap, modal and footer rules remain in force. UI-016, overlap with unfocused content on ordinary mobile viewports, remains open.
- Regression coverage: Home/Reading at 320/375px in three appearances at normal/200% root text; Learn at 125%/150%; 320×256 at 200%; expanded Home/Reading at 700/1440px. The 45 cases check complete compact target bounds, actual bottom-edge Rooms activation, Enter activation, initial menu focus, Escape return, actual Recipes navigation/current state, footer/document clearance, optional utility yielding/restoration, horizontal overflow and sampled 7:1 text contrast. Whole-route cold-reload visual review and notice-present/dismissed footer navigation remain required separately.
- References consulted 3 December 2026: W3C WAI, Understanding SC 1.4.4 Resize Text, https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html (informative guidance about resizing without content/function loss). Root-text stress is distinct from browser zoom and does not establish complete legal conformance. Hoa Loranger, Nielsen Norman Group, Back-to-Top Button Design Guidelines, 27 August 2017, https://www.nngroup.com/articles/back-to-top/ (dated professional usability guidance about tappable controls and keeping important content clear; this review is not participant user testing). Google Material Design 3, Navigation bar guidelines, https://m3.material.io/components/navigation-bar/guidelines, was read in a rendered browser after plain extraction returned a JavaScript shell. Its compact bottom-container, visible icon/label and three-to-five-destination guidance informs the retained five-item layout. This scoped frame correction does not establish complete M3 conformance.

- Separate canonical Reading inspection at 375×667 confirmed UI-018: the active Reading Room anchor has zero rendered height while the visible Home/Atlas/Recipes/Learn anchors and Rooms button have neither active state nor aria-current. This state-mapping finding is independent of the frame clipping correction; it is recorded for the next navigation-state increment. Evidence: `/private/tmp/ux03e-reading-state-baseline.json` and the matching fresh canonical capture.

- CI exposed an additional focus-clearance defect in the terminal eight-page source batch at 375×667/200% text: the focused card was 852.64px tall, and its activation label occupied y516.08–624.52 behind the frame at y531. Local macOS metrics produced a shorter card and did not reproduce that centre-hit failure. Failure screenshots and geometry are now retained in CI. The source pagination adapter now aligns the activation label above the rendered frame after the initial card reveal; root scroll padding also consumes shared frame clearance. The regression requires the complete activation label to clear the frame, beyond the previous centre-only hit check.

## 4 December 2026 · Yielded notice hit area

CI for d351e751 found that a yielded floating Notice label was hidden but its host still intercepted the source action hit test at 320px. The focus-overlap attribute was present. The shared floating host now passes pointer events through; its visible label and dialog explicitly retain pointer interaction. Existing Notice keyboard, dismissal and dialog checks remain required. This is separate from the still-open unfocused-content placement issue UI-016.

- Canonical cold entry to the new knowledge fragment left its heading below the 900px viewport after route construction. Initial knowledge fragments are now restored after load and font readiness, provided the visitor has not changed the fragment. Six compact/expanded theme checks cover cold deep-link entry.

- A single load/font-ready restoration still shifted during canonical asynchronous layout. Initial lesson alignment now observes body resizing until visitor input, a changed fragment or page exit; it then disconnects. The observer only runs for an existing requested knowledge article, and does not take over ordinary scrolling after interaction.

- CI lifecycle traces showed the requested article being aligned successfully at y19.8 several times, then the window returning to scrollY0 after load/pageshow. The trace did not capture the reset’s origin. The initial knowledge entry now temporarily owns `history.scrollRestoration` while aligning the requested article, and restores the previous policy on visitor input, fragment departure or page exit. No policy change occurs on a plain URL. Reference: WHATWG HTML, Navigation and session history, https://html.spec.whatwg.org/multipage/nav-history-apis.html#dom-history-scroll-restoration, consulted 4 December 2026. The temporary policy gives explicit fragment alignment control of initial scroll restoration; lesson layout is unchanged.

## Navigation context correction · started 4 December, validated 5 December 2026

Cold canonical Reading at 375×667 reproduced UI-018: the current page link was hidden and no visible primary item indicated the current section. The shared adapter now selects the visible destination or its parent: Layering belongs to Recipes; specialist rooms belong to Rooms. Masters remains directly selected in the expanded shell and moves to Rooms in compact navigation. The parent disclosure has aria-current=location and an accessible current-section label, retains its expanded/collapsed state and does not claim aria-current=page. Only one visible primary item is current; the exact menu link uses aria-current=page. Primary cross-page links no longer change their current state when merely clicked or when Home sections intersect the viewport. The shared token-based Rooms indicator adds a line as well as color.

Reference: W3C WAI, ARIA26, https://www.w3.org/WAI/WCAG21/Techniques/aria/ARIA26 (updated 9 March 2026, consulted 5 December 2026). UI-016 remains open. Browser checks do not constitute participant or screen-reader speech testing.

Validation: local `pnpm run audit:pages` completed all 13 routes at 320, 375 and 1440 CSS px in light, dark and high contrast (117 states); the navigation and footer additions also passed separately against the final test source. The footer regression checks every link hit target with the construction label present or dismissed and activates Reading Room in each of six states. It explicitly treats the introductory modal as previously seen, waits for label yielding rather than only Back to top yielding, and keeps first-visit modal testing separate. A pre-settlement screenshot briefly showed the label over footer links; after the footer observer settled it was hidden. That timing observation is not recorded as a persistent footer regression.

UI-016 remains a placement issue: the complete Learn viewport tiles still show Back to top over unfocused body text and citations. The undismissed label also overlaps the initial Reading filter area at 375×667. Focus/footer yielding does not solve those ordinary-reading collisions. No placement correction is claimed by this navigation release.

## Current-state preset migration · 5 December 2026 evening

The production current-state treatment still depended on Cathedral-specific selectors and a fixed 3px shadow in shared CSS. It now consumes semantic navigation roles and native ARIA page/location state, under the reusable primary-navigation marker. The preset retains the existing light/dark/high-contrast paint. A native test consumer without Cathedral page/Rooms/mobile-nav identifiers exercises local brand overrides, current-state removal, isolation and actual text contrast in compact/expanded widths. Existing navigation, keyboard, footer and appearance regressions remain required.

UI-016 remains open. The expanded-target observation is tracked separately as UI-019; this appearance-owner refactor does not claim a target-size correction. Source context: W3C WAI, Understanding SC 2.5.8, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html, consulted 5 December 2026, describes the 24 CSS px minimum with exceptions; the project target remains 48 CSS px. NN/g, Page Laubheimer, Menu-Design Checklist: 17 UX Guidelines, 7 June 2024, https://www.nngroup.com/articles/menu-design/, consulted 5 December 2026, is expert usability guidance on visible location and usable target sizes, not participant testing of this website.

Audit readiness: the first evening canonical run stopped on a Back to top/footer assertion after Tribute capture. That run lacked route/state diagnostics at this assertion and did not await the asynchronous archive catalogue. The audit now waits for the archive count and explicitly asserts that the footer remains in the inspected viewport, with route/theme/geometry on failure. The later canonical Tribute cases passed. This is recorded as an audit-readiness correction; the first failure is not sufficient evidence of a persistent production footer defect.

Evening validation: local `pnpm run audit:pages` passed 117 states. The final cold canonical all-route run also passed 117 states (13 routes × 320/375/1440 × light/dark/high contrast), with cache cleared/disabled and reload. Visual review covered 31 contact sheets including 510 overlapping long-page tiles. UI-016 overlap remains visible and UI-019 remains open. Six compact/expanded native-preset cases passed; default computed paint exactly matches the six canonical baseline states. Build, site, TypeScript, palette and preservation checks passed. These checks are not a full legal or assistive-technology certification.


## Expanded target correction · 6 December 2026

Cold canonical Reading measurements at 600, 700 and 1440px, normal/200% root text, reproduced 28px primary targets. The native frame moves into header flow, consumes the shared scalable control target and semantic spacing/type roles, wraps without covering page content, and anchors the expanded Rooms menu below the actual region. Compact fixed navigation is retained. The source-library release 5f15f262 is preserved. UI-016 floating-content overlap remains open.

References consulted 6 December 2026: Google Material Design 3 navigation guidance, https://m3.material.io/components/navigation-bar/guidelines; W3C WAI Understanding SC 2.5.8, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html; Page Laubheimer, NN/g Menu-Design Checklist, 7 June 2024, https://www.nngroup.com/articles/menu-design/. W3C's informative explanation distinguishes the 24px AA minimum (with exceptions) from the enhanced 44px criterion; this project chooses 48px. The former 28px measurement alone was not classified as a legal violation. NN/g is expert usability guidance, not participant testing of this website.

Legal scope reference: Directive (EU) 2019/882, https://eur-lex.europa.eu/eli/dir/2019/882/oj/eng, and Inter / Vlaanderen, EU richtlijn 2019/882 voor B2C (https://www.vlaanderen.be/inter/overheden-en-professionelen/werken-aan-digitale-toegankelijkheid/eu-richtlijn-2019-882-voor-b2c-eaa), are consulted separately from measured UX findings. This scheduled desk/browser review does not determine the library's complete statutory scope or certify EU/Belgian compliance. The 7:1 text target remains the user's project requirement.

Morning visual evidence: cold canonical baseline covered all 13 routes at 320/375/1440px in three themes (117 states). All 31 overview/tile contact sheets were inspected, including 522 overlapping long-page tiles through document end. The final expanded-navigation preview includes 18 Home/Reading states at 600/700/1440px, normal/200% root text, in three themes. It exposed UI-020 hero word wrapping; UI-016 ordinary-reading utility overlap also remains visible. Actual Appearance controls, persistence and System preference switching passed locally. This is a bounded browser/desk review, not participant testing or full accessibility certification.

Local release validation: frozen-lockfile install, generated workspace build, TypeScript/site/palette checks and preservation guard passed. Final `pnpm run audit:pages` passed all 117 default route/width/theme states plus the targeted suite, including 51 navigation-frame cases, six native preset contracts and six footer-link cases. Expanded targets measured 48px at normal root text and 96px at 200%; labels scaled from 12px to 24px, and wrapped rows cleared page content. An earlier run stopped on an accidentally added test screenshot referencing an undefined scale; the capture-only test error was removed and the complete final suite rerun. Production verification remains a separate release step.


## Adaptive Home hero correction · 6 December 2026 evening

Cold canonical Home previews reproduced within-word heading breaks at 600px/200% root text before editing. The shared editorial split now fits columns to available space and root-relative minimums, and the title slot uses preset-owned size roles. The normal compact title minimum changes from 2.75rem to 2.5rem; enlarged text remains readable without splitting the tested heading words. Source order now places text and task links before illustrative media; no copy or image is removed. UI-016 floating-content overlap remains open.

Development visual review caught a local-only regression in the first prototype: a high-priority shared display rule exposed the Home hero on some interior routes. The final primitive leaves display in a component cascade layer, preserving consumer visibility, and adds explicit sibling/all-route visibility assertions. That prototype was not committed or published. The first helper named as a live audit was actually a local server run without the canonical base environment; its report identifies localhost. It is not counted as production evidence. The canonical full audit was restarted with the explicit production base.

Sources consulted 6 December 2026: Google Material Design 3, Layout overview, https://m3.material.io/foundations/layout/layout-overview/overview (rendered official page read; May 2026 update section), provides adaptive layout and hierarchy guidance. W3C WAI, Understanding SC 1.4.10 Reflow, https://www.w3.org/WAI/WCAG22/Understanding/reflow.html, explains reflow at the specified equivalent viewport sizes; the root-text checks here are regression cases, not a conformance claim. Amy Schade, NN/g, Responsive Web Design and User Experience, 4 May 2014, https://www.nngroup.com/articles/responsive-web-design-definition/, is older expert guidance about evaluating actual responsive content and tasks, not new participant research on this library.

Evening validation: frozen-lockfile install, generated build, workspace checks and content-preservation guard passed. Final default local full audit passed 117 states with the complete targeted suite, including 36 editorial size/theme/text cases and six Reading visibility cases. Cold canonical all-route inspection also passed 117 states before publication; all 31 final report-based contact sheets and 522 overlapping long-page tiles were visually inspected through document end. Three final local editorial sheets cover all 36 size/theme/text states. UI-016 remains open. Production deployment and affected live checks are separate release steps.

## Shared scroll-action appearance · 7 December 2026 evening

Source inventory found that the existing shared React Back to top Button still received its paint, typography, focus treatment and hidden/overlap selectors from the legacy site stylesheet. Those roles now live in shared Tailwind source and the injectable Cathedral preset. Native placement remains consumer-owned. This is a component-ownership increment; UI-016 remains open and no ordinary-reading collision correction is claimed. The 7 December library addition (82f4482d) and its coverage cursor are preserved.

Cold canonical paint capture showed why copying declaration text is insufficient: generic shared Button typography resets the legacy declaration to an inherited 15px/400 label, and room-dependent Material aliases resolve differently on body and root. The first local prototype changed those values. The final preset resolves colours at body/host scope and preserves inherited label size/weight; all 18 final local computed-paint records match the canonical baseline. This prototype was not published. The initial local full audit was stopped after this discovery and restarted against final sources; it is not release evidence.

The first cold all-route helper failed because Home returned to scrollY=0 after the footer wait; a fresh complete retry was started. Do not count the incomplete first run as whole-site coverage. Current browser audits are desk checks, not participant tests or a complete accessibility certification.

Sources consulted 7 December 2026: W3C WAI, Understanding SC 2.4.11, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html, discusses obscuration by author-created overlays, including sticky elements. The existing focus-yield checks remain necessary and do not establish that unfocused reading content is clear. Jakob Nielsen, NN/g, 10 Usability Heuristics for User Interface Design, 24 April 1994, reviewed 30 January 2024, https://www.nngroup.com/articles/ten-usability-heuristics/, provides expert consistency guidance, not new user research on this website. Google M3 layout reference remains https://m3.material.io/foundations/layout/layout-overview/overview; no M3 conformance claim is made for this adapter increment.

Evening review evidence: the complete fresh canonical retry passed 117 route/width/theme states. All 32 report-based overview/footer and long-page contact sheets were visually inspected, including 531 overlapping viewport tiles through document end. The preserved default action paint matches in 18 final local states; 12 independent preset cases and the existing 36 scalable-target/keyboard cases passed. UI-016 remains visible in reading tiles and remains open. Production deployment and affected canonical runtime verification are separate release steps.

Final local default all-route audit exited successfully with 39 route/width records covering 117 theme states, after build/workspace/content-preservation checks. The route generator now owns the updated legacy stylesheet cache key, so rebuilding cannot restore the preceding release URL.


## Shared scroll-action controller · 11 December 2026 evening

Source inventory found that Back to top’s behaviour still lived entirely in a hand-maintained legacy JavaScript consumer after its Button and Tailwind paint had moved into the shared system. The native use case now has a shared TypeScript controller; the product adapter supplies its existing selectors and threshold. No placement or colour change is intended. Disposal restores temporary tabindex and removes listeners/observers, so another consumer can detach the behaviour without retaining it. CI’s generated-bundle comparison now includes back-to-top.js, and browser validation checks its content-addressed URL.

The first TypeScript check caught the missing declaration for the existing generated-control bridge; the product adapter now declares the markup property it consumes. That intermediate build was not published. UI-016 remains open: focus/footer yielding does not solve overlap with ordinary reading text. The 11 December source lesson (419c6e9f) and its cursor are preserved. Browser contracts and visual review here are desk checks, not participant tests or a complete M3/accessibility compliance finding.

Sources consulted 11 December 2026: W3C WAI, Understanding SC 2.4.11, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html, explains focused-component obscuration by overlays. Hoa Loranger, NN/g, Back-to-Top Button Design Guidelines, 27 August 2017, https://www.nngroup.com/articles/back-to-top/, provides professional guidance on labelled actions, avoiding covered content and contextual appearance; it does not establish participant results for this website. Google’s M3 layout reference remains https://m3.material.io/foundations/layout/layout-overview/overview; today’s text fetch returned a JavaScript shell, so no newly verified M3 detail is inferred from it.

Evening validation: frozen-lockfile install, generated workspace build, TypeScript/site/palette checks and preservation guard passed. The final default local full audit exited successfully with 39 route/width records covering 117 theme states, including six independent controller lifecycle contracts, 36 actual Back to top cases, 12 preset cases and six footer-link cases. Actual Appearance controls, reload persistence and System preference switching passed locally. The cold canonical baseline also completed all 117 states; all 32 report-based overview/footer and long-page contact sheets were inspected, including 552 overlapping viewport tiles through document end. UI-016 remains visible and open. Capture-height retakes on Recipes/Kiln/Restoration are retained in the log; completed captures passed stability checks. These are bounded browser/desk checks, not participant tests or complete legal certification. Publication and affected canonical runtime verification are separate release steps.


## 12 December 2026 evening · Unfocused reading clearance

Cold canonical screenshots reproduced UI-016 on the new Carr slip lesson and Reading shelf actions at 320px/light and 375px/dark: Back to top obscured text or a source action without keyboard focus. The same positions in the local preview retain the content and suppress the optional floating return button. Expanded captures retain the button where its bounds do not intersect actual text/control fragments. No page content, room discovery, source lesson, photograph or token palette is removed or changed.

This increment extends the existing shared observer with an opt-in reading-content policy, enabled by the Cathedral Back to top TypeScript adapter. It checks text fragments and native controls and restores the utility in clear space. It preserves focused utility interaction, reduced-motion return, heading focus, footer/modal yielding and custom brand tokens. The floating construction Notice retains its earlier focus/footer policy; general Notice placement remains a separate review item. Initial full-suite checks exposed old tests that assumed the utility must be visible over arbitrary content at 1400px; those contracts now find a clear reading position while retaining the control-size, focus and activation assertions. A separate independent collision sweep checks that yielding is exercised.

References consulted 12 December 2026: Google Material Design 3 Buttons overview, https://m3.material.io/components/buttons/overview (JavaScript shell only in the text fetch, so no additional numeric M3 requirement is inferred); W3C WAI Understanding SC 1.4.10 Reflow, https://www.w3.org/WAI/WCAG22/Understanding/reflow.html; W3C WAI Understanding SC 2.4.11 Focus Not Obscured (Minimum), https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html; Page Laubheimer, NN/g, Sticky Headers: 5 Ways to Make Them Better, 4 April 2021, https://www.nngroup.com/articles/sticky-headers/. The NN/g guidance on preserving content space is applied by analogy to an optional floating utility; it is not participant research on this implementation. The WAI documents are informative explanations of their criteria. This desk/browser review and the project’s 7:1 text target do not certify complete EU/Belgian legal compliance.


The release review also found that the Notice JavaScript URL used the CSS hash, even when its generated JavaScript bytes changed. The build now versions that script from its own payload, with an explicit browser-suite guard; stylesheet URLs retain their independent CSS hash. This is a cache-identity correction, not evidence that a specific visitor actually received stale Notice code. Reference: MDN, HTTP caching, https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching, consulted 12 December 2026.

Canonical baseline coverage: all 13 routes at 320/375/1440px in three themes (117 states), with cache disabled/cleared, reload and blocked service workers. All 13 fresh overview/footer sheets and 44 changed long-page viewport tiles were inspected; 514 other tiles matched the previously reviewed morning evidence pixel-for-pixel. Source additions since the morning UI review account for additional Learn end tiles. The baseline reported no runtime errors, audited 7:1 text failures or document/footer overflow; the utility obstruction remains visible in baseline images and is the specific correction under test. These results do not imply that every interaction or accessibility criterion has been tested.


Contrast-audit calibration found a separate coverage omission: explicitly passing a text-only element audited its descendants but skipped the root’s own text. A white-on-white paragraph returned zero tested elements. The helper now includes an element root; the calibration requires one 1:1 failure, then a passing 21:1 white-on-black pair. Full-document coverage is unchanged. The auditor still excludes image/gradient backgrounds, pseudo-elements, canvas, disabled states and implicit shadow roots; those exclusions do not become compliance claims. Source-action edge regressions also exercise the formerly covered right edge on Reading in both compact widths, all three presets and normal/200% root text, including actual reader opening and Escape focus return.


Visual-review correction: the early paced canonical Notebook capture omitted its asynchronous studio-photograph disclosure, while the local capture included it. A delayed-metadata check on canonical production confirmed that the existing section is present; this is not a newly added gallery or evidence of a production deletion. The shared audit settling helper now waits for that rendered Notebook summary, with an explicit delayed-response regression and its count read from the archive catalogue. The post-publication full audit must use this readiness correction. Height stability alone did not expose this omission because the content fits inside the page’s existing empty area.


Local validation: frozen install, workspace build, TypeScript/site/palette checks, preservation guard and the default all-route audit passed. The audit captured 117 route/width/theme states with zero runtime errors, audited text failures or document/footer overflow. All 13 final overview/footer sheets and all 483 changed long-page viewport tiles were inspected; 75 other tiles matched the reviewed canonical baseline exactly. Native Reading captures confirmed that the suspected long-title truncation in the contact-sheet scale was ordinary wrapping, not a defect. The local Notebook capture includes its studio-photo summary. Clear-position activation, 36 collision states with 41 scroll samples each, six lifecycle fixtures, 51 navigation frames, 12 preset states, 12 formerly covered source-action edge cases, Appearance persistence/System behaviour and footer-link checks passed in the full or targeted local runs. Late-added contrast calibration and delayed Notebook readiness guards were exercised separately; exact-commit CI must also run them. These are browser/desk checks, not participant tests or a complete M3/legal certification.


12 December evening release follow-up: commit 558f4144 reached Pages, but its Design system CI failed the independent unfocused-content collision sweep on Reading at 320px with 200% root text, at the 1100px scroll sample. Local passing sweeps do not supersede that failure. Review identified an unsafe ancestor-box pruning rule in the new observer: a visible descendant may extend outside its ancestor box. The follow-up removes that pruning and adds a positioned overflowing-descendant lifecycle regression. That fixture timed out against the first release and passed all six theme/text-size states after the correction. This is a demonstrated coverage defect; the precise cause of the original Linux-only sample remains unverified until the matching CI rerun.


## 13 December 2026 morning · Construction label reading clearance

Canonical desk/browser observation: the undismissed construction label covered Learn chapter titles without keyboard focus. A cold 375px/dark capture shows the yellow label crossing “Make forms that survive drying”; independent 320px/light samples also recorded text/control collisions. The 12 December return-button policy did not apply to this separate consumer. This increment opts the existing Notice label into the same shared observer. It suppresses the optional label over text/task controls and restores it in clear space; it does not hide any room or lesson content. The adapter receives an independent content-addressed URL so the changed policy has a new cache identity.

The prior final release d387cd04 passed matching Design system CI 48994248536 and Pages 48994246315, including the Linux collision sweep that failed in the first 12 December increment. The general Notice placement issue is only partly addressed here: artwork overlap remains outside this text/control policy. UI-021 Learn lesson wayfinding and the separate PWA implementation remain open.

References consulted 13 December 2026: W3C WAI Understanding SC 2.4.11, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html, and SC 1.4.10, https://www.w3.org/WAI/WCAG22/Understanding/reflow.html (informative explanations; 200% root text is a bounded regression, not full zoom conformance); Page Laubheimer, NN/g, Sticky Headers: 5 Ways to Make Them Better, 4 April 2021, https://www.nngroup.com/articles/sticky-headers/ (content-space guidance applied by analogy, not participant research on this site). Google M3 Snackbar overview, https://m3.material.io/components/snackbar/overview, returned a JavaScript-only shell to the text fetch, so no additional snackbar requirements are inferred and this status label is not claimed to be an M3 snackbar. The 7:1 project target remains separate from a complete EU/Belgian compliance assessment.


Morning baseline: the completed cold canonical Chrome run covered all 117 states with zero runtime errors, audited 7:1 text failures or document/footer overflow. All 13 overview/footer sheets and all 558 overlapping viewport tiles were inspected through document end. Some very tall full PNGs repeat image regions; the separately captured viewport tiles show the actual sequential content and are the long-page evidence. Initial incomplete runs timed out during navigation or font readiness with the bundled browser; switching to installed Chrome via CHROME_PATH produced the completed run. The cause of those earlier timeouts is not established.

The local preview clears the reproduced Learn heading and Reading action. All 36 Notice collision states passed their independent 41-position sweep, and eight actual Notice dialog/reopen/Escape/dismissal/navigation contracts passed separately. An initial full-suite run stopped at an old Atlas expectation that the floating label must reappear after blur, although the dense task content still overlaps it. That contract now checks restored modal state and legitimate content/footer yielding, and seeks a clear location only when one is available. The final default full audit and matching release remain required; partial or stopped runs are not whole-site passes.


Release follow-up: fa823c82 reached Pages and its canonical 36-state Notice sweep, eight actual Notice interaction cases, Appearance/System checks and all-route cold capture completed. Design system CI 49073662220 then failed the terminal-pagination fixture at 375px/high contrast/normal text because that shortened fixture has no clear slot for the optional Notice label in the tested Linux layout. The source-action activation, focus, pagination and dismissal assertions had passed to that point. The follow-up changes only this test expectation: a label must either be available at a measured clear position or be hidden for the explicit content/footer reason. It retains all source-action/focus assertions and the separate eight mandatory dialog/reopen/dismissal cases. Product JavaScript and public-page bytes are unchanged by this follow-up. Matching CI remains required.


### 14 December · Learn source-lesson wayfinding

Cold canonical Learn at 375px contained eight chapter links and 17 appended source lessons, but no source-lesson index. Added a visible Learning sections shortcut before the chapter shelf and an always-open index immediately before the source-led notes. Index labels and targets derive from the rendered article IDs and headings, so the index follows subsequent additions. All chapter panels, room discovery and teaching text remain present. This reuses the shared contextual-link group rather than adding a second navigation grammar.

The targeted preview caught contextual links below the established 44px target floor. The shared Tailwind stylesheet now takes their minimum block size from the existing 3rem control-height token, across consumers. Local/canonical responsive, appearance, keyboard and enlarged-text evidence is recorded separately in the release receipt. This is a desk/browser correction, not participant research or a complete accessibility certification.


## 16 December 2026 morning · Artwork clearance (UI-016 follow-up)

Cold canonical observation at 375px/dark on Learn, scroll 500px: Back to top covered the third chapter’s illustration while its text/control collision policy stayed clear. The image was inside the existing `cathedral-media` shadow root. The shared observer now measures explicit media hosts and replaced-image/video/canvas bounds as well as text and task controls. The construction label consumes the same observer. Both optional utilities retain focus, modal/footer and clear-space behaviour. No artwork, chapter, room or source passage is removed.

Local frozen install, workspace build, TypeScript/site/palette/preservation checks and the default all-route audit passed. The audit covered all 117 states, 23,499 audited text elements and 678 overlapping long-page tiles, with no runtime, audited text-contrast or overflow failures. All 13 local overview/footer sheets and all 127 changed viewport tiles were inspected; 551 other tiles matched today’s reviewed canonical baseline. The independent 36-state text/control/media sweep and six lifecycle fixtures passed, as did the existing actual-control, source pagination, footer, Appearance and navigation checks. Publication requires the matching CI/Pages result and fresh canonical verification. These browser/desk checks are not participant testing or a complete accessibility certification.

Guidance refreshed 16 December 2026: Page Laubheimer, NN/g, “Sticky Headers: 5 Ways to Make Them Better”, 4 April 2021, https://www.nngroup.com/articles/sticky-headers/ (content obstruction guidance applied by analogy to optional floating controls). W3C WAI, Understanding WCAG 2.2 SC 2.4.11, https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum.html, concerns focused components; it is not cited as an image-obstruction conformance test. The official M3 states URL, https://m3.material.io/foundations/interaction/states/overview, returned a JavaScript-only shell to the text fetch, so no additional M3 requirements are inferred from it.

The first local full run stopped on its old requirement for a visible Back to top position within 500–4500px at 320px with 200% root text. The new image policy correctly yielded throughout that dense region; the separate actual-control return test found a clear position farther down. The independent collision sweep now retains all initial positions and, only if none is clear, extends towards the existing 13000px search bound. It still fails on any painted collision and still requires the action to return in clear space.


## 18 December 2026 · Icon-only appearance entry

User-requested change: replace the app-bar gear/text entry with an icon-only appearance action. The existing shared SVG Icon now renders a sun, moon or contrast symbol from the resolved Light/Dark/High contrast preset; System continues to follow device preferences. The button is named Appearance for assistive technology and keeps the existing dialog choices, persistence and Escape focus return. The compact legacy last-label selector excludes shared icon components. Targeted preview found a 44px-high hit area; the entry now consumes the existing shared token-sized icon-button variant, measuring at least 48px.

The 18 Home/Reading width/theme checks passed locally, including blocked icon fonts, actual keyboard activation and dialog return. Full final-source audit and canonical release verification are recorded in the release receipt; local preview alone is not publication evidence. The 17 December Carr lesson and source cursor remain unchanged.

Final local validation: frozen install, workspace build/check and the default all-route audit passed on the final source. All 117 states reported zero runtime, configured text-contrast or overflow failures. All 13 overview/footer sheets and 236 changed long-page viewport tiles were inspected; 469 other tiles matched the previously inspected canonical baseline pixel-for-pixel. These are browser/desk checks, not participant tests or a complete accessibility certification.


## 21 December 2026 · Sunflower seal framing

Canonical SVG measurement confirmed that the artwork bounds centred at (102.025221, 91.039071) did not match the original viewport centre (104.5, 94). Added a centred SVG variant with the same 209 × 188 intrinsic size and unchanged path markup. Its viewport origin is (-2.474779, -2.960928); neither header spacing nor the flower geometry changes. Public shell, footer, favicon and typography specimens consume the variant. The original source asset and its preservation hash remain intact. A browser regression compares actual SVG artwork and viewport centres. Release validation and canonical delivery are recorded separately.
