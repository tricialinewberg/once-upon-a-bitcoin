# Once Upon a Bitcoin — Product & Design System case study

**Designed and developed by Trícia Linewberg.** Human-led product strategy, content, design, art direction and visual review, supported by AI-assisted implementation.

## Problem
Bitcoin and self-custody introduce unfamiliar vocabulary, fragmented information and security-sensitive choices. The design challenge is to make concepts understandable, visible and safely practicable for beginners, with particular motivation to reduce barriers for women entering the ecosystem. This is a design hypothesis, not a measured demographic outcome.

## Approach
Understand → Visualize → Practice. Seven independently navigable bilingual chapters combine editorial reading, original illustration and educational simulations. Beyond the Pages adds an immersive narrative. Fictional inputs and explicit limitations protect the learning context: no real transactions, connected wallets or private keys.

## System architecture
Source CSS and computed browser samples are the implementation reference. Figma variables and contextual semantic aliases document brand, canvas, ink, accents, type and layout without pretending every local CSS value is a global production token. Inter and Manrope define the editorial hierarchy; warm neutrals and dark surfaces support reading and immersion. See [tokens](tokens.json) and [foundations](foundations.md).

Use real examples: chapter navigation and CTA; the satoshi converter's valid/invalid state; the custody/loss scenarios; transaction fee controls; checklist and FAQ. Desktop and mobile compositions demonstrate responsive behavior rather than treating layout as a separate brand. [Figma library](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/Once-Upon-a-Bitcoin-%E2%80%94-Design-System).

## Evidence and outcomes
- [Published product](https://once-upon-a-bitcoin.vercel.app/) and seven educational chapters in PT/EN.
- Figma cover records 11 construction modules, 332 core components/variants and 20 core screen excerpts; later immersive modules are tracked separately.
- Figma audit on 2026-12-04 observed 0 missing-font nodes across 13 pages, with original image fills present in components, learning patterns, desktop/mobile and references.
- Historical Correction 21: sampled normal-text accent improved from 2.111:1 to 5.135:1; targeted axe contrast and label-in-name checks reported zero violations across eight routes and both locales at that baseline. See [accessibility evidence](accessibility.md). Not a WCAG conformance claim.
- [Storybook integration](storybook.md) uses real components; eight targeted Chromium tests passed at mobile and desktop sizes, and both Storybook and production builds succeeded ([CI evidence](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47343485669)). A follow-up linked 246 previously unbound Module 09 documentation fills to existing semantic variables without altering their colors. No invented usability, conversion, adoption or business impact.

## What remains to validate
Manual screen reader, zoom/reflow, physical-device performance and current revision parity are open. Prior Chapter II main-thread blocking remains documented. See [limitations](known-limitations.md).

## Portfolio narrative (PT-BR)
**Conhecimento é a chave.** Uma experiência educacional bilíngue que transforma conceitos abstratos de Bitcoin e autocustódia em uma jornada editorial, visual e prática. O sistema conecta a identidade original, tokens contextuais, componentes reutilizáveis e simulações seguras a um produto publicado. O case evidencia decisões de arquitetura, acessibilidade, responsividade e colaboração entre design e desenvolvimento, sem atribuir resultados de negócio ou de aprendizado não medidos.

Visual evidence: use the project's approved capture pack and original artwork, not invented screenshots. Compare the same route, locale, state and viewport (390/1440) when preparing the presentation.

[Public Storybook catalog](https://once-upon-a-bitcoin-storybook.vercel.app/) — confirmed by the creator on December 4, 2026. The catalog provides executable examples and controls; it is not a claim of exhaustive visual parity.
