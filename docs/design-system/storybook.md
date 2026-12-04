# Storybook · public catalog

Figma: [Once Upon a Bitcoin Design System v2.0](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/Once-Upon-a-Bitcoin-%E2%80%94-Design-System). Production: [live app](https://once-upon-a-bitcoin.vercel.app/). Catalog: [public Storybook](https://once-upon-a-bitcoin-storybook.vercel.app/). The creator confirmed the public domain displays the catalog.

Run with Node 24 and npm 10+: `bash scripts/storybook.sh dev` (port 6006) or `bash scripts/storybook.sh build` (storybook-static). Initial integration installs Storybook 10.6.10 in the local node_modules without editing production dependencies or lockfile. Direct Storybook dependencies are pinned to the validated 10.6.10 version; the production lockfile is not modified. Transitive tooling is not fully lockfile-pinned. CI runs a static build, production build and targeted Chromium checks at 390 and 1440. CI artifacts are not a public deployment.

## Story map
- Actions / Signature CTA — SignatureCTA.tsx
- Learning / Satoshi Converter — Calculator in interactions.tsx; converter and fee mode
- Learning / Scenarios — Scenario in interactions.tsx; custody, loss and scam
- Learning / Readiness Checklist — Checklist in interactions.tsx
- Artwork / Chapter Art — ChapterArt.tsx; production assets
- Editorial / Prose — editorial.tsx; Prose and Emphasis
- Feedback / Icons — FeedbackIcon.tsx
- Learning / Chapter Compositions — FinalChapters.tsx; security and FAQ/readiness
- Motion / Production visuals — HeroVisual, Network, ScenePanel; real motion and reduced-motion fallback
- Artwork / Timeline illustrations — TimelineArt; localized historical illustrations
- Audio / Chapter player — ChapterAudio; synthetic reading fixture, actual controls

Actual source imports; no duplicated component markup. CSS follows the production import order; the isolated canvas is not full route parity. PT/EN are covered by props and viewport presets. Open individual stories in fresh iframe/browser contexts for state isolation. WebGL, audio, full route navigation, manual assistive technology and physical-device testing are separate gates. The isolated stories import production code. Subsequent product accessibility changes are recorded in the release QA report.

Status (verified baseline): Storybook 10.6.10 and production builds succeeded; 22 catalog checks passed ([CI](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47372438170)). A further 78 product/QA checks passed ([CI](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47372438083)), including 54 route observations, 12 computed-parity checks and 12 keyboard/target checks. The public catalog previously deployed successfully. The latest synchronized hosting revision 80e395da8e01a3f9cc4934a32c8262460c043645 was blocked by the Vercel build-rate limit; do not claim that the public domain serves the latest revision until verified. Full visual parity and manual accessibility remain separate gates. The public catalog has been confirmed by the creator; see [hosting deployment](https://vercel.com/tricia5/once-upon-a-bitcoin-storybook/5DrSn8qg1yAS8tCNztUeRM1NjzAG).
