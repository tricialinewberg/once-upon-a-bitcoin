# Once Upon a Bitcoin — From product vision to design system

**Product Design · UX/UI · Design Systems · Interaction Design**  
Human-led concept, visual direction, educational experience and review; AI-assisted design and implementation. Individual product project. No measured user-learning or business outcomes are claimed.

## The challenge
Bitcoin and self-custody introduce unfamiliar terminology and decisions with real consequences. The design goal was to make foundational concepts understandable and safely practicable for beginners, including people who may feel excluded by traditional technical materials. The intended audience and learning approach are design hypotheses, not findings from formal user research.

## Design decisions and trade-offs
- **Understand → Visualize → Practice:** seven independently navigable chapters use plain language, original illustration and fictional simulations. No real transactions, connected wallets or private keys are needed.
- **Knowledge is the key:** the book, coin and key motifs connect editorial identity to autonomy and self-custody. Warm reading surfaces contrast with the darker immersive experience; this is a contextual design system, not an arbitrary global dark mode.
- **One system, multiple contexts:** primitive colors and dimensions feed semantic roles, contextual aliases and component-level roles. Production CSS and computed browser values remain the implementation reference; local exceptions are documented rather than falsely presented as global tokens.
- **States and feedback:** the converter communicates invalid input and recovery, the custody and loss scenarios explain choices, and the checklist supports review and reset. The bilingual experience preserves meaning rather than forcing identical string lengths.
- **Design to code:** reusable Figma families and responsive specimens map to real React components and patterns. Storybook isolates representative controls; Playwright tests compare actual CSS and interactions. The full immersive runtime remains a separate verification scope.
- **Accessibility as refinement:** corrected missing fonts, color bindings, heading hierarchy, narration labels and menu keyboard focus. The mobile menu uses a 44px close target and internal scrolling. Immediate hiding on close prioritizes predictable focus behavior over the former closing animation.

## Verified technical outcomes
| Indicator | Initial audit | Current verified inventory / baseline |
|---|---:|---:|
| Figma pages | 6 | 14 |
| Main component nodes (including variants) | 332 | 398 |
| Variant sets | 56 | 62 |
| Figma variables | 252 | 269 |
| Missing-font nodes | 155 | 0 |
| Storybook | Planned | 11 families, 32 named stories |
| Automated checks | Earlier scoped evidence | 100/100 at the verified QA baseline |

In the current Figma inspection, 906 instance references resolved and no duplicate variant signatures were found. Module 09: 434/434 visible solid fills bound, including 246 corrected. There were 1,312 bound solid fills across inspected masters and 676 eligible solid-background text pairs above their contrast threshold. These counts have specific scopes and are not a blanket accessibility certification.

[78 product and parity checks](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47372438083) and [22 catalog checks](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47372438170) passed. The 54 route observations cover nine routes, PT/EN and widths of 320, 390 and 1440px, with zero detected axe violations, heading skips or page overflow. 200 contrast observations were inconclusive; manual assistive technology, physical devices, actual zoom and full screenshot parity remain unverified. Historical Chapter II blocking requires renewed measurement. No user adoption, learning or business KPI is invented.

## Public presentation
- [Product](https://once-upon-a-bitcoin.vercel.app/)
- [GitHub source](https://github.com/tricialinewberg/once-upon-a-bitcoin)
- [Storybook](https://once-upon-a-bitcoin-storybook.vercel.app/) — previously published; latest deploy not yet confirmed.
- [Design System working file](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=96-1619) — use view-only access only after rights review; no Figma Community publication.
- [Visual case study](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=128-3)
- [QA evidence and limits](qa-closure-2026-12-04.md)

Use original project art and first-party browser captures only. Do not reproduce Bitkit or other third-party reference screenshots without permission. The working library is not approved for unrestricted sharing merely because its cover and case use original art.

## Portfolio copy (PT-BR)
**Conhecimento é a chave.** Uma experiência educacional bilíngue que aproxima iniciantes dos conceitos de Bitcoin e autocustódia por meio de narrativa, visualizações e simulações seguras. O projeto conecta identidade visual própria, Design System, componentes React, Storybook e testes automatizados. O case apresenta decisões de design e resultados técnicos comprovados, com transparência sobre as validações ainda necessárias.
