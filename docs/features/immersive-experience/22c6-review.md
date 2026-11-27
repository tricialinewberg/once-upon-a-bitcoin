# Feature 22C.6 · Bitcoin in Motion

[Local production preview](http://127.0.0.1:4198/experience)

The continuous route extends the wallet workshop with five environments for receiving, sending, the transaction lifecycle, fees and Lightning. Five optional discoveries use the existing projected controls, native dialogs and focus restoration. The phone displays and transaction records are original Three.js geometry. The simulation uses predefined destinations that cannot receive payment and illustrates records moving through peers. It ends with an invitation to pause and verify before using a real wallet.

The send and receive discoveries reuse Chapter V’s localized steps and add method verification. The fee discovery reuses the existing 140 vB calculation and limits. Its rates are hypothetical. The Lightning discovery compares an on-chain transfer with routed channels, including liquidity, compatibility and fees. The Bitkit example retains the approved Savings and Spending distinction. [Bitcoin transaction developer guide](https://developer.bitcoin.org/devguide/transactions.html) · [Lightning specification](https://github.com/lightning/bolts/blob/master/00-introduction.md) · [Official Bitkit help](https://help.bitkit.to/hc/help-center/articles/1702656162-how-do-i-manage-my-spending-balance)

[PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Coverage matrix](content-coverage.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md)

## Browser evidence

| Viewport | Receive | Send | Transaction lifecycle | Fees | Lightning |
|---|---|---|---|---|---|
| Mobile · 390 × 844 | [Receive](references-22c6/390-receive-detail.jpg) | [Send](references-22c6/390-send-detail.jpg) | [Network](references-22c6/390-journey.jpg) | [Fees](references-22c6/390-fees-detail.jpg) | [Channels](references-22c6/390-lightning.jpg) |
| Desktop · 1440 × 900 | [Receive](references-22c6/1440-receive.jpg) | [Send](references-22c6/1440-send-detail.jpg) | [Network](references-22c6/1440-journey.jpg) | [Fees](references-22c6/1440-fees-detail.jpg) | [Channels](references-22c6/1440-lightning.jpg) |

[Continuous walkthrough with transaction stages](references-22c6/walkthrough.webm)

## Validation

The production build passed. Desktop and simulated mobile Edge runs exercised each discovery in PT-BR and English, including correct and mismatched methods, all seven lifecycle controls, calculator validation and the Lightning comparison. Keyboard, simulated touch, desktop raycast, focus and scroll restoration, language-position preservation and the security handoff were checked. The scoped axe checks covered the transfer and fee dialogs. The transfer review brings the compatibility result into view within the dialog while keeping its close control available.

The prior 2024 event, custody comparison and fictional recovery remained reachable. The homepage and all seven chapters rendered on direct navigation. Chapter V still exposes its original guided transfer. These routes requested no environment chunks. Reading alternatives keep the five new discoveries available with reduced motion or forced WebGL failure.

## Software-WebGL performance

Edge 158 with SwiftShader at DPR 1. Each viewport used one fresh browser context per build and one reload in the same context. The first-draw marker includes renderer startup through first render submission. The approach time includes loading and settling the camera.

| Viewport | 22C.5 fresh / reload | 22C.6 fresh / reload | Approach to first transaction station | Per-room JS preparation |
|---|---:|---:|---:|---:|
| 390 × 844 | 6.44 s / 3.76 s | 4.39 s / 4.02 s | 1.20 s | 0.5–1.3 ms |
| 1440 × 900 | 6.16 s / 5.65 s | 4.59 s / 6.58 s | 1.25 s | 0.7–8.7 ms |

Renderer construction varied from 27 to 2,182 ms and initial render submission from 384 to 2,154 ms. The 1440 px 22C.6 reload was about 2 s slower than its fresh load, with renderer construction rising from 45 ms to 2,182 ms. That accounts for most of the variation in that pair. The new scene chunk was absent at startup and at the previous recovery station. It was requested only when approaching the transaction portion, so its geometry preparation cannot account for that first-draw difference. These samples establish neither a startup improvement nor a regression. GPU hardware, physical mobile frame pacing and native voice availability remain unverified.
