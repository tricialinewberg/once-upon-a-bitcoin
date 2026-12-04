# Storybook · release candidate

Figma: [Once Upon a Bitcoin Design System v2.0](https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/Once-Upon-a-Bitcoin-%E2%80%94-Design-System). Production: [live app](https://once-upon-a-bitcoin.vercel.app/).

Run with Node 24 and npm 10+: `bash scripts/storybook.sh dev` (port 6006) or `bash scripts/storybook.sh build` (storybook-static). Initial integration installs Storybook 10 in the local node_modules without editing production dependencies or lockfile. Pin and commit the resolved toolchain after successful CI, before merging. CI runs a static build, production build and targeted Chromium checks at 390 and 1440. CI artifacts are not a public deployment.

## Story map
- Actions / Signature CTA — SignatureCTA.tsx
- Learning / Satoshi Converter — Calculator in interactions.tsx; converter and fee mode
- Learning / Scenarios — Scenario in interactions.tsx; custody, loss and scam
- Learning / Readiness Checklist — Checklist in interactions.tsx
- Artwork / Chapter Art — ChapterArt.tsx; production assets
- Editorial / Prose — editorial.tsx; Prose and Emphasis
- Feedback / Icons — FeedbackIcon.tsx
- Learning / Chapter Compositions — FinalChapters.tsx; security and FAQ/readiness

Actual source imports; no duplicated component markup. CSS follows the production import order; the isolated canvas is not full route parity. PT/EN are covered by props and viewport presets. Open individual stories in fresh iframe/browser contexts for state isolation. WebGL, audio, full route navigation, manual assistive technology and physical-device testing are separate gates. No product code modified.

Status: implemented on integration branch; build/test/publication must be confirmed from actual CI runs before calling it released.
