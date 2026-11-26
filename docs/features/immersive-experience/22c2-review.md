# Interactive world system · 22C.2

The opening and market lead into a payment counter and archive. Three optional discoveries share stable IDs across scene hit volumes, projected buttons and reading fallback controls. The receipt compares Pix and Bitcoin using the existing lesson data. The archive uses all nine milestones and their original sources. The ledger follows a fictional record through sharing, a block proposal and verification.

The world checks pointer movement before picking a visible object. Each cue has one keyboard-accessible and touch-friendly action. An inspection pauses the camera and narration. Escape and the close control return to the same reading position and return focus to the action. The text, lessons and controls are available with reduced motion or without WebGL.

See the [interaction inventory](interaction-inventory.md) and [bilingual coverage matrix](content-coverage.md) for implemented and planned work. Three of 17 objects and 21 of 85 objective groups are implemented. The future readiness checklist will share the chapter's compatible session-scoped state. Bitkit and Lightning content remains as shipped.

## Software WebGL performance

Comparable local production builds before and after implementation. Edge 158, SwiftShader, DPR 1, two fresh browser contexts at each width. First draw is the renderer startup to first frame submission marker. Values exclude route download and cannot establish GPU presentation time.

| Viewport | Baseline, two samples | 22C.2, two samples |
|---|---|---|
| 390 × 844 | 6.32 s, 4.43 s | 7.40 s, 4.21 s |
| 1440 × 900 | 6.95 s, 7.71 s | 5.35 s, 7.08 s |

The mobile samples varied in both directions, and both desktop samples were below their baseline counterparts. This sample size supports no reliable speedup claim. The original 4.5 s and 10.4 s observations were single software-WebGL measurements from the previous review.

- Renderer construction in 22C.2 ranged from 33 to 2,780 ms. WebGL context acquisition accounted for most of the longest construction times. The size-setup stack repeatedly appeared in CPU samples at approximately 2.9–3.6 s of attributed sampled time. Sampling attribution and elapsed stage times overlap.
- Book geometry and procedural texture creation together took 150–249 ms. Startup textures are generated canvases. Synchronous texture uploads totalled about 0–3 ms at the measured API boundary. The external opening poster resource took 18–53 ms in the after runs. Its image decode and presentation were not measured separately.
- The initial render submission took 732–2,712 ms. Synchronous shader compile and link calls accounted for about 0–2 ms after the change, and program queries for roughly 2–15 ms. Those call timings cannot isolate deferred shader work on the graphics process.
- Discovery geometry is built after the existing market path, once per mounted scene. There is one render loop, cue-level React state, and an on-demand raycast for object selection. The immersive renderer remains lazy and route-local.

Physical mobile and desktop GPU validation is pending. Test a cold entry, scroll through the market into each discovery, repeat transitions and dismissals, and observe the first frame, sustained frame pacing and heat under normal browser settings. Check mobile Safari and Chrome on hardware and repeat with reduced motion and the reading fallback.

## Browser references

Production-build browser checks used Edge with a desktop mouse and keyboard at 1440 × 900 and simulated touch at 390 × 844. They covered object picking, hotspot activation, modal autofocus and Escape, position and focus restoration, and a swipe without accidental activation. Both locales opened all three discoveries. The checks also exercised the receipts comparison, nine milestone buttons and source links, and the ledger verification step. The two tested viewports had no document-level horizontal overflow or uncaught application errors during the walkthrough.

Separate 390 px runs opened each discovery with the keyboard under reduced motion and with WebGL context creation deliberately blocked. Both passed.

| Viewport | World | Discovery overlays |
|---|---|---|
| Mobile · 390 × 844 | [Market](references-22c2/390-market.jpg), [counter](references-22c2/390-receipts-world.jpg), [archive](references-22c2/390-archive-world.jpg), [ledger](references-22c2/390-ledger-world.jpg) | [Receipts](references-22c2/390-receipts.jpg), [timeline](references-22c2/390-archive.jpg), [verification](references-22c2/390-ledger.jpg) |
| Desktop · 1440 × 900 | [Market](references-22c2/1440-market.jpg), [counter](references-22c2/1440-receipts-world.jpg), [archive](references-22c2/1440-archive-world.jpg), [ledger](references-22c2/1440-ledger-world.jpg) | [Receipts](references-22c2/1440-receipts.jpg), [timeline](references-22c2/1440-archive.jpg), [verification](references-22c2/1440-ledger.jpg) |

[Continuous browser walkthrough](references-22c2/walkthrough.webm)
