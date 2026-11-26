# Feature 22C.4 · Understanding Bitcoin

[Local production preview](http://127.0.0.1:4196/experience)

The existing book and historical route lead into paired payment rails, independent peers, a mining and issuance station, a divisibility display, a market comparison, a globe and an introduction to custody. All seven environments share one scroll path. The final cue introduces the visitor’s first wallet and makes clear that learning requires no purchase.

Six optional discoveries compare Pix and Bitcoin, trace fictional verification, demonstrate a halving, convert satoshis exactly, separate an illustrative market index from the network, and switch who controls a key. The converter reuses Chapter II’s calculation and validation. The custody interaction reuses the approved Chapter III explanations. The market indices are illustrative and have no historical data feed. All new geometry and labels are original. The existing [historical sources and art provenance](22c3-sources.md) still apply to the earlier route.

The [coverage matrix](content-coverage.md) records 30 implemented groups and 55 planned groups. [PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md)

## Browser evidence

| Viewport | Network | Issuance | Divisibility | Community | Custody |
|---|---|---|---|---|---|
| Mobile · 390 × 844 | [Network](references-22c4/390-ledger.jpg) | [Halving](references-22c4/390-issuance-detail.jpg) | [Converter](references-22c4/390-coin-detail.jpg) | [Globe](references-22c4/390-community.jpg) | [First wallet transition](references-22c4/390-wallet-transition.jpg) |
| Desktop · 1440 × 900 | [Network](references-22c4/1440-ledger.jpg) | [Halving](references-22c4/1440-issuance-detail.jpg) | [Converter](references-22c4/1440-coin-detail.jpg) | [Globe](references-22c4/1440-community.jpg) | [First wallet transition](references-22c4/1440-wallet-transition.jpg) |

[Continuous walkthrough from 2024 to the first-wallet transition](references-22c4/walkthrough.webm)

## Validation and performance

The production build and direct homepage and seven-chapter route smoke checks passed. The chapter routes requested no immersive renderer or environment chunks. At 390 × 844, simulated touch opened all six discoveries. At 1440 × 900, keyboard and a Three.js raycast opened the discoveries. Checks covered focus on entry, Escape, scroll and focus restoration, Portuguese and English, exact conversion and invalid input, the transcript, and the transition to the first wallet. All discoveries opened in separate reduced-motion and forced-WebGL-failure runs. The converter dialog returned zero WCAG A/AA violations in the scoped axe check. The checks do not establish full accessibility conformance.

Comparable local 22C.3 and 22C.4 production builds ran in Edge 158 with SwiftShader at DPR 1, one fresh context per build and width. First draw measures renderer startup through first frame submission.

| Viewport | 22C.3 first draw | 22C.4 first draw | First practical approach and settle | Per-room JavaScript preparation |
|---|---:|---:|---:|---:|
| 390 × 844 | 6.81 s | 4.03 s | 1.06 s | 1.0–36.9 ms |
| 1440 × 900 | 8.60 s | 5.12 s | 3.13 s | 0.4–45.6 ms |

One sample per configuration establishes no reliable speedup. Renderer construction varied between 51 and 2,278 ms and first render submission between 718 and 5,185 ms across these runs. The additional world chunk was absent at startup and at the 2024 milestone, then requested while approaching the practical route. Room timings cover JavaScript preparation and exclude camera easing and drawing. Physical-device frame pacing and native speech synthesis remain unverified.
