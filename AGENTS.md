# Project instructions

## V3 governance precedence · 27 December 2026 (isolated reconciliation draft)

[Issue #2](https://github.com/claescc/glazing-cathedral-eleonora/issues/2), its [G−1 mandate](https://github.com/claescc/glazing-cathedral-eleonora/issues/2#issuecomment-7961810371) and [release assurance protocol](https://github.com/claescc/glazing-cathedral-eleonora/issues/2#issuecomment-7961401652) govern the V3 programme. The [G−1 register](docs/governance/G-MINUS-1-REGISTER.md) records accepted decisions, historical conflicts, evidence and open gates. G−1 is not passed, and this document is not a V3 release declaration.

- Material Design 3 (M3) exclusively; M2 is not active authority. Use the approved type hierarchy in DESIGN-SYSTEM.md and preserve the approved brand palette and V1/V2 content.
- Nebula DS is the separate canonical component catalogue and shared implementation. Cathedral is its consumer. Existing private workspace identifiers remain unchanged until distribution is decided. The independent catalogue is not an alternate Cathedral production website.
- The direct-fix workflow below remains applicable to explicitly scoped small fixes. It does not authorize V3 promotion or bypass the mandatory G−1 baseline acceptance, isolated review branches, evidence gates, and explicit visual/IA user acceptance.
- Retain current navigation and natural-proportion artwork behavior as the interim baseline; do not silently select or replace an ambiguous reference. MEDIA-COMPONENT.md's older 4:3 cover rule is marked conflicting and held for user decision.
- Do not alter the preservation baseline, rewrite history, delete branches, substitute hosting, or declare release completion to bypass verification. A V3 declaration requires both products' versioned evidence, approved previews, production deployment and the canonical live checks in Issue #2.

## Critical: production website is the source of truth

User-confirmed project rule, 2026-10-05.

- Canonical production website: https://ceramicscathedral.com/ (the user-facing www.ceramicscathedral.com address redirects here).
- For every task concerning this project's current UI, content, behaviour, accessibility or deployment, inspect the actual production website first and use its live state as the baseline.
- Local builds, repository files, previews and the separate ChatGPT Sites version are not evidence of what is currently in production. Explicitly distinguish source findings from reproduced production findings.
- Do not substitute https://ceramics-cathedral-eleonora.claes-cc.chatgpt.site for the production website or interpret its login wall as a production-site issue.
- The user owns the domain through Spaceship. Repository delivery documentation identifies GitHub Pages as the website deployment path from `main`; successful `pages build and deployment` runs were observed on 2026-10-05. Preserve this existing delivery path and CNAME. Do not deploy via ChatGPT Sites as a substitute.
- After publishing any change, verify it on the canonical production website before reporting it as live.
- If production access or deployment verification is blocked, report that limitation explicitly; do not claim production inspection or successful publication.

These instructions apply to all pages and all work in this repository.

## Keep only necessary project resources

User-confirmed scope, 2026-10-05:

- There is one production website (https://ceramicscathedral.com/) and one authoritative Git repository (claescc/glazing-cathedral-eleonora).
- Retain the repository, source assets, documentation and tools required to build, test, debug and publish that production website.
- Local builds and test environments are permitted only as development tools; clearly identify them as non-production.
- Do not create or maintain an additional hosted copy merely as an alternative production target.
- Existing ChatGPT Sites hosting metadata does not authorize publishing to that separate Site. Treat it as legacy until dependency checks establish whether it is needed for development tooling.
- Remove redundant copies and obsolete configuration only after verifying that required source assets, production deployment and development tooling do not depend on them. Do not report cleanup as complete if a hosted copy could not be deleted.

## Fix requests include complete delivery

User-approved workflow, 2026-10-05:

- A request such as "fix dit", "fix this", or "pas dit aan", including a production screenshot, authorizes the complete scoped correction: inspect production, reproduce the issue where possible, edit the repository source, run relevant tests and preview checks, regenerate derived files, commit, push `main`, allow the existing GitHub Pages deployment, then verify the result on https://ceramicscathedral.com/.
- Do not ask the user to repeat requests for testing, preview, commit, push or publication. Do not stop after proposing a fix or making a local-only commit when delivery is authorized.
- Follow README.md's existing release checks: `node build-static.mjs` and `node tools/check-site.mjs`, plus targeted checks relevant to the change. Verify the GitHub Pages deployment run and the live affected page before claiming completion.
- Use local previews as development tooling; show a preview when visual review is useful or the user requests it. A separate UAT environment is not required by default. Do not introduce a preview approval gate for an already authorized straightforward fix.
- Ask only when a material ambiguity, destructive action or genuine access/approval requirement blocks the requested correction. Report the specific blocker and the actual delivery state.
- Scheduled monitoring retains its narrower scope: automatically correct only small, clear issues; record larger issues for later discussion.
- Do not build a second deployment pipeline merely because a standard fix request is made. Inspect and reuse the existing pipeline.


## Product architecture is a release constraint

User-confirmed 6 October 2026.

- Ceramics Cathedral is one product. Read `PRODUCT-ARCHITECTURE.md` before structural UI, navigation, catalogue-control or responsive-layout work.
- Every UI element must belong to the documented hierarchy: global shell, room/page identity, local navigation, task controls, or content/contextual links.
- Do not solve a page-level density problem by inventing a new page-specific navigation or control grammar. Reuse or deliberately update the shared structural primitive.
- Structural changes require a compact check and an expanded check plus at least one sibling route using the affected primitive.
- A build may not be reported complete when it contradicts `PRODUCT-ARCHITECTURE.md`, even if syntax and link checks pass.

## Shared component ownership · 12 October 2026

- One reusable component owns each UI use case across the website. Consume it on every route; do not duplicate its markup, sizing or behaviour in page-specific implementations.
- Variants must describe a use case, not a page. Put visual values in shared design tokens; no new hardcoded page-specific styles or image-fit overrides.
- Artwork media uses the shared `cathedral-media` component: image width 100%, height auto, original proportions, no thumbnail height limit or cropping. The arch is a frame treatment, not an image mask.
- Verify the shared component on compact and expanded widths and sibling routes, then commit, publish and verify canonical production.

## Executable release protection · 29 October 2026

Before edits, read release-target.json and inspect its productionOrigin. The separate Sites project is explicitly forbidden as a publication target. Never call Sites save/deploy tools for this product.

Run node tools/check-release-target.mjs before and after work. The build imports this guard. It validates origin, main, CNAME and the preservation inventory. Do not remove, regenerate or weaken docs/content-preservation-baseline.json to make a failing check pass. Preserve original assets under their existing paths; add variants as new files. Copy changes require explicit user scope and reviewed baseline changes.

After push, verify the matching GitHub Pages deployment and the canonical live affected page. Successful local checks or a ChatGPT Sites deployment never count as completion. The layout redesign remains outstanding until checked against the supplied reference screens on ceramicscathedral.com.
