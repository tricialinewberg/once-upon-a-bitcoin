# Feature 22C.8 · Knowledge is the Key

[Local production preview](http://127.0.0.1:4203/experience)

The camera moves from the readiness folio back to the same Three.js book used at the opening. Native scroll controls the cover in either direction. A brass key comes into view as the cover settles, followed by localized credits, the educational notice and the final actions. Reading mode uses a still of the rendered closing scene. Narration remains optional and uses the existing speech engine.

The primary action opens the seven-entry chapter index at `/#chapter-journey` and focuses its disclosure. Restart returns focus to the opening title, stops narration, closes disclosures, and clears immersive calculator drafts. Explicit checklist selections remain available in the browser session. The separate Exit link returns directly to Chapter I. The creator link uses the supplied URL, which returned HTTP 200 when checked. [Trícia Linewberg’s portfolio](https://tricia-linewberg-portfolio.vercel.app/)

## Educational audit

The [coverage matrix](content-coverage.md) accounts for all **85 original groups**. The two earlier Bitkit detail gaps now have optional contextual coverage. C05-02 presents the verified mobile product description alongside Trícia’s personal recommendation. C05-03 summarizes the six setup steps in a separate disclosure, with no wallet fields or recovery words. The 32 security and reflection groups carry their 22C.7 browser checks. The other 51 groups carry evidence from earlier phases. Individual revalidation of every prior activity and assertion was outside this pass. [22C.7 audit](22c7-review.md)

Product copy follows Bitkit’s published setup, backup and protection guidance. The generic workshop remains fictional. [Bitkit](https://bitkit.to/) · [Official wallet setup, backup and protection guides](https://help.bitkit.to/hc/help-center/en/categories/creating-your-wallet) · [Official recovery guide](https://help.bitkit.to/hc/help-center/articles/1702498810-how-can-i-restore-my-wallet)

| Supplemental learning objective | Runtime placement and evidence |
|---|---|
| Distinguish the lack of an established early market price from later cost-based estimates | Historical 2009 cue and its cited source · 22C.3 |
| Identify the roles of independent contributors in Bitcoin’s ecosystem | Community globe and caption · 22C.4 |
| Distinguish a verification key from a receiving address and from signing authority | Wallet key bench · 22C.5 |
| Follow signed data through independent peers, local waiting pools, block inclusion and confirmation | Transaction lifecycle · 22C.6 |
| Compare on-chain recording with Lightning routing, liquidity and channel costs | Lightning comparison · 22C.6 |
| Distinguish protocol, wallet, platform and personal security | Source-check cue and fraud FAQ · 22C.7 |
| Verify an app publisher or source independently | Source-check scenario · 22C.7 |
| Confirm an unexpected payment request through an independent, familiar channel | Payment-review scenario · 22C.7 |

[PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md)

## Browser evidence

| Viewport | Return | Closing motion | Credits |
|---|---|---|---|
| Mobile · 390 × 844 | [Return](references-22c8/390-return.jpg) | [Moving cover](references-22c8/390-closing.jpg) | [Book, key and credits](references-22c8/390-credits.jpg) |
| Desktop · 1440 × 900 | [Return](references-22c8/1440-return.jpg) | [Moving cover](references-22c8/1440-closing.jpg) | [Book, key and credits](references-22c8/1440-credits.jpg) |
| Mobile · 360 × 640 | [Reduced motion](references-22c8/360-reduce.jpg) | [Forced WebGL fallback](references-22c8/360-fallback.jpg) | Both include final actions and transcript access. |

[Full continuous walkthrough from opening to credits, 2 min 49 s](references-22c8/walkthrough.webm)

## Validation

The production build passed. Edge runs at 390 × 844 and 1440 × 900 checked the open, partly closed and fully closed book, reverse scrolling into reflection, absence of the readiness hotspot during the finale, language switching without losing position, the chapter index and safe exit. The credits passed the scoped axe A/AA rules. The browser speech interface was mocked to verify dispatch and cancellation without depending on an installed voice. The calculator test verified that a draft survives dismissal, then resets on restart. The checklist remains session-scoped. The homepage and seven chapter URLs passed direct-navigation smoke checks without loading immersive environment chunks.

The final production preview passed reduced-motion and forced-WebGL-failure tests at 360 × 640. Both reading modes loaded the closing-scene still, kept both final actions visible and touchable, and returned focus to the opening title on restart. The still is an original capture of the Three.js book and key.

Two repository navigation regressions passed: direct routes and the mobile chapter menu. The existing history test failed because its `.timeline-detail` selector does not match Chapter I’s active `.history-event` markup. Using the active selector reproduced the year resetting to 2008 when returning from Chapter II on both the isolated 22C.7 checkpoint and the 22C.8 production preview. Chapter I’s local state and markup are unchanged, and the existing test was left intact.

## Software rendering measurements

One fresh Edge 158 context per build and size with SwiftShader and DPR 1. First draw measures renderer startup through frame submission. Approach runs from the scroll request to the settled return view. Finale geometry preparation excludes GPU submission.

| Viewport | 22C.7 first draw | 22C.8 first draw | Finale approach | Finale geometry preparation |
|---|---:|---:|---:|---:|
| 390 × 844 | 6.41 s | 4.29 s | 1.39 s | 33.2 ms |
| 1440 × 900 | 6.33 s | 7.52 s | 3.06 s | 35.4 ms |

Renderer construction was 42 ms on mobile and 1,501 ms on desktop in this run. The finale geometry chunk was absent at startup and at the readiness folio. These software-only samples vary too much to establish a speedup or regression. Physical-device frame pacing, native screen-reader behavior and installed voice quality remain unverified. Final voice production belongs to 22D.
