# Feature 22C.5 · Your first Bitcoin wallet

[Local production preview](http://127.0.0.1:4197/experience)

The existing journey leads into six wallet environments covering wallet choice, public and private information, recovery phrase protection, paper and metal, lost or damaged devices, and a six-step fictional setup. Each has an optional discovery and an equivalent written explanation. Object feedback uses the existing renderer and camera, and choices use only predefined labels and masked shapes. The journey ends at the introduction to receiving and sending.

The wallet discovery carries Trícia’s recommendation from the same approved lesson used in Chapter V. Bitkit is presented as her personal example. The chapter directs readers to the wallet’s official documentation for current backup requirements. The generic device art is original and uses no Bitkit screens or logos. [Official Bitkit site](https://bitkit.to/) · [Savings and Spending](https://help.bitkit.to/hc/help-center/articles/1702656162-how-do-i-manage-my-spending-balance) · [Official recovery guide](https://help.bitkit.to/hc/help-center/articles/1702498810-how-can-i-restore-my-wallet)

Key and address terminology follows the Bitcoin Developer Guide. The BIP39 discussion is limited to concepts and makes clear that wallet formats and compatibility vary. [Bitcoin wallet developer guide](https://developer.bitcoin.org/devguide/wallets.html) · [BIP39 specification](https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki)

The [coverage matrix](content-coverage.md) records 46 implemented groups and 39 planned groups. [PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md)

## Browser evidence

| Viewport | Key bench | Backup | Paper and metal | Recovery | Setup |
|---|---|---|---|---|---|
| Mobile · 390 × 844 | [Key bench](references-22c5/390-labels.jpg) | [Backup](references-22c5/390-backup-detail.jpg) | [Materials](references-22c5/390-materials.jpg) | [Recovery](references-22c5/390-incident-detail.jpg) | [Setup](references-22c5/390-setup-detail.jpg) |
| Desktop · 1440 × 900 | [Key bench](references-22c5/1440-labels.jpg) | [Backup](references-22c5/1440-backup-detail.jpg) | [Materials](references-22c5/1440-materials.jpg) | [Recovery](references-22c5/1440-incident-detail.jpg) | [Setup](references-22c5/1440-setup-detail.jpg) |

[Continuous walkthrough with a fictional recovery choice](references-22c5/walkthrough.webm)

## Validation and performance

The production build passed. The original homepage and all seven chapter URLs passed direct-route smoke checks without requesting immersive environment chunks. The 2024 milestone and the earlier practical custody action remained reachable at their original points.

Both viewport runs exercised all six discoveries in both languages, positive and corrective feedback, the six setup choices, the transcript and preservation of reading position on language change. The mobile run used simulated touch. Desktop exercised keyboard input and a direct Three.js raycast on the materials. Escape returned focus and restored scroll for each discovery. No horizontal overflow or uncaught application errors were observed. All six activities also opened with reduced motion and forced WebGL failure. The scoped axe check of the setup dialog returned zero WCAG A/AA violations at both widths. Native screen readers and actual device voices were outside this browser validation.

The comparison used local production builds in Edge 158 with SwiftShader and DPR 1, one fresh browser context per build and viewport. First draw is renderer startup through first frame submission. Approach includes the scroll jump to the wallet cabinet, environment loading and camera settling. Room timings measure JavaScript geometry preparation.

| Viewport | 22C.4 first draw | 22C.5 first draw | Wallet approach and settle | Per-room build |
|---|---:|---:|---:|---:|
| 390 × 844 | 7.95 s | 7.50 s | 0.88 s | 0.8–13.2 ms |
| 1440 × 900 | 5.51 s | 5.51 s | 1.86 s | 0.9–4.0 ms |

The wallet world chunk was absent at startup and at the prior custody station. It loaded when approaching the new wallet cabinet. Single software-rendered runs cannot establish a speedup. Physical-device frame pacing remains unverified.
