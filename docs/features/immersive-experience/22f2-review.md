# 22F.2 · Cinematic captions and minimal HUD

Baseline: `c52a8a9bbd324fd75dbf92be0cc68d3220804e58`. The underlying 22C.8 world geometry, camera paths, discovery content and chapter-reading audio are the same in both captures.

## Implementation

- The cinematic layer uses sparse dates, the issuance limit and selected finale lines. Original localized narrative paragraphs also supply the sequential captions and the complete transcript. Automatic caption changes do not enter a live region.
- Caption controls provide visibility, pause, previous/next and passage replay. A native scroll seek selects the starting caption for the current passage. The transcript opens at the current passage and provides access to every passage and the existing archival citations without changing the camera. Escape returns focus.
- Narration uses local browser voices and separate utterances for the visible units. It stops when switching passages, changing language, opening a discovery or transcript, or leaving the page. Speech output can lag the displayed unit at utterance startup, and the behavior of installed voices varies. See the [caption and HUD strategy](refinement/caption-hud-strategy.md).

## Evidence

Each contact sheet shows the same five camera progress values: 2024, Ledger, Backup, Readiness and Finale. Left is the baseline and right is 22F.2. Captures use local production builds in Edge with SwiftShader. Portrait sizes use touch and mobile emulation.

| Viewport | Portuguese | English |
| --- | --- | --- |
| 360 × 640 | [PT-BR](references-22f2/360-pt.jpg) | [EN](references-22f2/360-en.jpg) |
| 390 × 844 | [PT-BR](references-22f2/390-pt.jpg) | [EN](references-22f2/390-en.jpg) |
| 768 × 1024 | [PT-BR](references-22f2/768-pt.jpg) | [EN](references-22f2/768-en.jpg) |
| 1440 × 900 | [PT-BR](references-22f2/1440-pt.jpg) | [EN](references-22f2/1440-en.jpg) |

[Mobile runtime recording](references-22f2/390-runtime.webm) · [Desktop runtime recording](references-22f2/1440-runtime.webm)

## Readability and startup measurements

Measured rendered line boxes in the five paired scenes per language and width, including the old archival year line. An additional sweep sampled the initial displayed unit at all 37 camera stages in each language. The text remains resizable; line wrapping is expected at high zoom.

| Width | Baseline maximum, PT / EN | New initial unit maximum, PT / EN |
| --- | --- | --- |
| 360 | 8 / 7 | 2 / 2 |
| 390 | 7 / 7 | 2 / 2 |
| 768 | 6 / 6 | 2 / 2 |
| 1440 | 6 / 6 | 2 / 2 |

The full set of 84 authored passages yielded 323 Portuguese units and 303 English units. A layout probe rendered each unit with the actual caption CSS. The maximum was two lines at every requested width. At a 180 CSS px reflow proxy, units could take five lines, the dock stayed within the viewport, and the smallest measured dock target remained 44 CSS px. This is a narrow-viewport proxy for zoom, with physical-device scaling still open.

The final paired positions produced no rendered caption-text overlap with the HUD, discovery control or finale panel, and no horizontal document overflow. The final signature appears once visually. The 3D object and camera framing were compared in the contact sheets.

The full-opacity area of the feathered mask sits under caption glyphs. Cream `#f8f5ef` over `#211710d6` composited on white gives approximately 9.86:1 at that coverage. This is a compositing calculation, separate from the browser interaction and accessibility checks. The caption box can expand as text wraps. The projected discovery clamp uses measured HUD height rather than assuming a fixed caption area.

The paired audit used one fresh Edge context per size and build. SwiftShader first-draw times in seconds were 7.48→7.09 at 360px, 6.79→4.97 at 390px, 6.21→4.86 at 768px and 19.34→5.61 at 1440px. Earlier after-runs at 390px and 1440px took 8.18 and 7.18 seconds under shared CPU load. These samples do not establish a rendering speed improvement or regression. Captions do not wait for WebGL. World and camera code are unchanged. Vite reports about 2.09 kB more gzipped CSS and JavaScript for the immersive route, and the market chunk remains 4.67 kB gzip.

## Application and accessibility checks

- Recorded a forward skip, reverse navigation, the silent timer, manual hold and step, caption visibility, active transcript jump and Escape focus return at 390 × 844 and 1440 × 900. The mobile run used browser touch for the readiness discovery. The locale switch retained the reading position in both runs.
- Reduced-motion and deliberately unavailable WebGL each retained a visible caption, keyboard discovery, transcript and current marking.
- The production smoke check passed homepage and all seven direct chapter URLs, mobile chapter menu, and chapter audio controls. A mocked local voice verified explicit play, a matching caption on the next utterance, cancellation of stale completion after a scroll seek and restart focus. The archived year reset and obsolete selector reproduced separately.
- The axe-core scan found zero violations in the tested reduced-motion view and open Portuguese/English transcripts for the selected WCAG A/AA tags. It marked color contrast for manual review. These browser checks are limited in scope.
- Production TypeScript and Vite build passed using a fresh output directory. The ordinary output path was locked by Windows during one retry. The alternate directory runs the same production build and preview.
- Playwright discovered the three new regression cases. The standard test runner did not return a completed run during validation. The passing checks above came from direct Playwright browser sessions against the production preview.

## Known limitations

- Browser emulation does not establish physical-device touch or hardware render performance. Native NVDA, VoiceOver, TalkBack and installed PT-BR/EN voice quality remain unverified.
- The historical year reset to 2008 and the stale `.timeline-detail` selectors are independent, pre-existing chapter-site issues. Their investigation and reproduction are in the [22F.1 audit](refinement/experience-audit.md#technical-issues-and-validation-limits). Existing tests and chapter code retain their original behavior.
