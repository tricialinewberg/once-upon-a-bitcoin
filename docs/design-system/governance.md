# Governance · product-specific library

Owner: Trícia Linewberg. Scope: Once Upon a Bitcoin. This is a personal product library, not a claim of organization-wide adoption.

## Contribution and acceptance

1. Identify a recurring implemented use case and the source selector/component. Search existing Figma families and React exports first.
2. Define anatomy, semantic roles, editable content, variant axes, actual state combinations, PT/EN strings and responsive behavior. Separate contextual tokens from raw values.
3. Build with existing primitives, semantic aliases, text styles and nested instances. Avoid detaching for local copy. Preserve IDs when migrating; record intentional breaking changes.
4. Verify normal/error/selected/focus states, keyboard sequence, accessible names, screen-reader behavior, contrast, wrapping, target size, reduced motion and fallback. Never require secrets or real wallet activity.
5. Map to the exact implementation and add Storybook stories only where real components or route wrappers exist. Record actual test results and provenance. Approve or explicitly mark limitations; do not equate built with verified.
6. Update the Figma Changelog and code documentation; only release following recorded design, accessibility and engineering review.

## Maturity states

Draft: proposed, not for consumption. Built: native component and documented source. Reviewed: inspected variants and sampled layouts. Verified: actual evidence for named tests, exact baseline and viewport. Released: reviewed and approved for intended scope. Deprecated: retain until consumers migrate. Use separate statuses for Figma, code, manual QA and asset fidelity; a whole library is never automatically WCAG certified.

## Changelog

- Core visual reference: b7d9835372ec7275dcd2b3b4273ff65b8476650f.
- Later runtime: 11d1fd4eb1711f0a6d35fe7e65018b0df88feac3.
- Figma v2.0 consolidation: 370 main components/variants, 61 sets, 269 variables, 88 text styles. Missing fonts, broken links and unbound solid fills/strokes in inspected masters were zero at the previous structural audit. This is not evidence of full visual parity.
- 2026-12-04: organized library sections and Playground; workshop and QA harness introduced on an isolated branch. Original raster embedding and actual build/manual QA require verification.
