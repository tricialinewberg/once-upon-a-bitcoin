# Feature 22C.7 · Protect What Is Yours

[Local production preview](http://127.0.0.1:4199/experience)

The transaction journey opens onto five scenes. A fictional support message, an abstract screen and advertisement, and two mismatched payment records let visitors practice stopping and verifying. A cabinet and masked backup introduce seven approved daily habits. The open folio offers an optional readiness reflection before the story returns to the book. The cinematic closing and credits belong to 22C.8.

All case choices use predefined local responses. The props contain no functional links, addresses, QR codes, login surfaces or user-entered data. The FAQ reuses the exact eleven Chapter VII answers beside relevant objects. The ten original checklist items use the same browser-session key as Chapter VII and change only when the visitor marks or resets them.

[PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Coverage matrix](content-coverage.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md)

## Coverage audit

| Scope | Count | Treatment |
|---|---:|---|
| Original groups addressed in this phase | 32 | Chapter VI security and Chapter VII reflection and questions. Traced to core captions or one optional discovery. |
| Earlier implemented groups with phase evidence | 51 | Current regression checks cover the nine historical entries and selected transitions. Individual revalidation of all earlier details remains open. |
| Earlier implemented groups with detail gaps | 2 | C05-02 and C05-03 have immersive equivalents. The full product listing and product-specific setup walkthrough remain on Chapter V. |
| Original groups still planned | 0 | The finale is separate from the original 85 educational groups. |
| Missing or unresolved in the original inventory | No unmapped IDs | The two detail gaps above remain open. Full wording fidelity and understanding on physical devices remain open for the earlier phase details. |

The original 85 IDs each retain a bilingual equivalent and a runtime placement. The phase evidence and the newly added objectives are tracked independently of that count. A browser check of a lesson establishes that its content is present and operable. It does not establish comprehension or readiness.

| Additional objective | Runtime placement |
|---|---|
| Distinguish chain validation from wallet, platform and individual security | Source-check caption and the contextual fraud FAQ |
| Verify a publisher and origin through an independently found source | Source-check decision and feedback |
| Verify an unexpected payment request through a known channel before authorizing | Payment-review decision and caption |

## Browser evidence

| Viewport | Support message | Source check | Payment review | Habits | Reflection |
|---|---|---|---|---|---|
| Mobile · 390 × 844 | [Constructive feedback](references-22c7/390-message-caution.jpg) | [Computer and ad](references-22c7/390-sources.jpg) | [Verification](references-22c7/390-verification-detail.jpg) | [Seven habits](references-22c7/390-habits-detail.jpg) | [Folio](references-22c7/390-review.jpg) |
| Desktop · 1440 × 900 | [Safe response](references-22c7/1440-message-detail.jpg) | [Computer and ad](references-22c7/1440-sources.jpg) | [Verification](references-22c7/1440-verification-detail.jpg) | [Backup and cabinet](references-22c7/1440-habits.jpg) | [Checklist](references-22c7/1440-review-detail.jpg) |

[Continuous walkthrough with a support decision and readiness reflection](references-22c7/walkthrough.webm)

## Validation

The production build passed. Desktop and simulated mobile Edge checks exercised the three good and corrective responses, opened the seven-habit drawer and used the optional checklist. They covered keyboard, a desktop Three.js raycast, touch, focus and scroll restoration, bilingual captions and the transcript. The review began at zero after scrolling and saved only the manually checked item, which was also visible on Chapter VII. The message and readiness dialogs returned zero scoped axe A/AA violations. The transcript retained the nine historical milestones.

Separate reduced-motion runs compared the eleven opened FAQ pairs and all ten checklist labels against Chapter VII in each language, then checked progress at 10 and reset to zero. All seven habit labels matched Chapter VI. The five new discoveries opened in a forced-WebGL-failure run. The homepage and all seven chapter routes passed direct-navigation checks without requesting immersive environment chunks.

## Software-WebGL performance

Edge 158 with SwiftShader at DPR 1. One fresh context per build and viewport. First draw measures renderer startup through first render submission. Approach measures from the scroll request to a settled view of the message station.

| Viewport | 22C.6 first draw | 22C.7 first draw | 22C.7 renderer construction | First security approach | Per-room JS preparation |
|---|---:|---:|---:|---:|---:|
| 390 × 844 | 6.24 s | 3.61 s | 97 ms | 0.86 s | 0.6–1.3 ms |
| 1440 × 900 | 5.96 s | 5.33 s | 81 ms | 1.29 s | 0.7–7.6 ms |

The earlier build spent 2,032 and 1,293 ms in renderer construction. In the current build, the desktop first render submission took 2,235 ms versus 1,538 ms previously. The software renderer varies significantly. The security geometry was absent at startup and at the Lightning comparison, then loaded on approach. Physical GPU performance, device frame pacing and native screen-reader testing remain open.
