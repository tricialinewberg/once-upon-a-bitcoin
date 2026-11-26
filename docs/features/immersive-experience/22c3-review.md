# Feature 22C.3 · Bitcoin narrative redirection

[Local production preview](http://127.0.0.1:4195/experience)

The book opens into a short prologue, then the camera moves through nine historical events from 2008 to 2024. The main captions and optional voice tell the history directly. A separate whitepaper interaction provides source detail without interrupting progress. The final linked-node environment carries the approved invitation to practice and offers an exit to the original chapters.

The existing renderer, book, camera controls and object-picking architecture serve the new route. Historical geometry is in a separate chunk that loads after the first render and initial scroll. The current station and its neighbors are prepared as the reader approaches. Every historical event is available without motion, WebGL or narration through the transcript and reading-mode cues.

The complete practical journey, return to the book, key, creator credits and portfolio link are scripted for the next implementation phase. The [coverage matrix](content-coverage.md) identifies the 10 live and 75 planned objective groups. [PT-BR script](continuous-narrative-pt.md) · [English script](continuous-narrative-en.md) · [Environment map](environment-map.md) · [Interaction inventory](interaction-inventory.md) · [Historical sources and asset provenance](22c3-sources.md)

## Browser evidence

| Viewport | Opening | Whitepaper | Pizza Day | Custody | Fourth halving | Invitation |
|---|---|---|---|---|---|---|
| Mobile · 390 × 844 | [Book](references-22c3/390-opening.jpg) | [2008](references-22c3/390-2008.jpg) | [2010](references-22c3/390-2010.jpg) | [2022](references-22c3/390-2022.jpg) | [2024](references-22c3/390-2024.jpg) | [Practice](references-22c3/390-invitation.jpg) |
| Desktop · 1440 × 900 | [Book](references-22c3/1440-opening.jpg) | [2008](references-22c3/1440-2008.jpg) | [2010](references-22c3/1440-2010.jpg) | [2022](references-22c3/1440-2022.jpg) | [2024](references-22c3/1440-2024.jpg) | [Practice](references-22c3/1440-invitation.jpg) |

[Continuous browser walkthrough](references-22c3/walkthrough.webm)

## Validation and performance

Production build passed. The homepage and all seven chapter URLs rendered directly and requested no immersive history assets. The existing chapter narration code and content remain in the original chapter routes.

Browser checks used Edge with SwiftShader at device pixel ratio 1. The mobile viewport and touch input were simulated. The historical chunk weighed 5.35 kB minified or 2.80 kB gzipped and was absent from the opening frame’s network requests. First draw measures renderer startup through the first render submission, excluding the initial route download. The first station measurement starts when the test scrolls to 2008 and ends when its camera position settles, so it includes loading and camera easing.

| Viewport | First draw | Scroll to 2008 and settle | Per-station preparation, range |
|---|---:|---:|---:|
| 390 × 844 | 5.80 s | 0.78 s | 1.2–192.8 ms |
| 1440 × 900 | 4.57 s | 3.24 s | 1.2–35.7 ms |

These figures are one run per viewport on the final build. Earlier runs measured 6.06 s and 6.35 s for first draw at the same sizes.

Both viewport runs covered all nine captions in both languages, the practice invitation, the chapter exit, the original citations in the transcript and reading-position preservation after language switching. The whitepaper opened with a desktop raycast, keyboard activation and simulated touch. The modal restored scroll and focus on Escape. Bilingual narration dispatch passed with mocked local voices. Separate reduced-motion and forced-WebGL-failure runs reached the same history and whitepaper interaction. Neither viewport produced horizontal overflow or uncaught application errors.

Physical-device GPU performance and native speech voice availability remain open. Software-rendered startup measurements represent the local test setup and are unsuitable for predicting phone frame pacing.
