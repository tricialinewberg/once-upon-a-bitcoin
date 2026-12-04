# Once Upon a Bitcoin · implementation inventory

Designer Trícia Linewberg. Baseline `b7d9835372ec7275dcd2b3b4273ff65b8476650f`. This audit documents the approved bilingual production application.

| Document | Use |
|---|---|
| [Inventory](inventory.md) | Scope, route map, shared and route-local inventory, assets and source map |
| [Foundations](foundations.md) · [Tokens](tokens.json) | Authored values, computed browser samples, proposed Figma aliases |
| [Component inventory](component-inventory.md) | Anatomy, behavior, variant and state coverage |
| [Motion](motion.md) · [Accessibility](accessibility.md) | Timelines, fallback paths, evidence and open checks |
| [Patterns](patterns.md) | Bilingual educational behaviors |
| [Figma mapping](figma-mapping.md) · [Storybook readiness](storybook-readiness.md) | Preparation for the next implementation phase |
| [Handoff mapping](handoff-mapping.md) · [Known limitations](known-limitations.md) | Acceptance criteria and technical debt |

Use the source selectors beside each finding to resolve cascade and route context. Authored declarations may be overridden or dormant. Computed values describe exact samples and vary with viewport, locale, zoom and user preferences. Figma and Storybook recommendations are planning specifications.

[Production](https://once-upon-a-bitcoin.vercel.app/) · [Baseline commit](https://github.com/tricialinewberg/once-upon-a-bitcoin/commit/b7d9835372ec7275dcd2b3b4273ff65b8476650f)

## Figma consolidation · 2026-12-04

[Design System v2.0](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=97-2) · [Getting Started](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=97-34) · [Playground](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=104-3)

- [Workshop and QA commands](workshop.md)
- [Governance and acceptance](governance.md)
- [Figma-to-code implementation map](figma-code-parity.md)

The Figma cleanup is distinct from production source and browser validation. The reference registry links approved original raster files; they are not yet embedded in editable compositions. No full WCAG conformance or cross-team adoption is claimed.
