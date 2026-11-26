# Feature 22B · local implementation review

The attachment ends at the heading “7. New creative”. This pass covers the complete instructions through section 6, using the existing bilingual prologue and market narrative as the scope boundary.

## Reference review

- [Woodlight](https://www.woodlight.fr/) rendered in Edge after its loading phase. Scrolling into the field exposed a ground-height path, foreground parallax, atmosphere and unobtrusive corner branding. Those principles informed the market’s lower camera, connected street and edge-mounted controls.
- [Mecha Corporation](https://www.mechacorp.ai/) loaded enough for a browser attempt, but live capture timed out. The [gallery preview](https://mesh3d.gallery/website/mecha-corporation) displayed its spatial title and contrasting materials in Edge. Embedded video playback attempts were inconclusive. The [gallery](https://mesh3d.gallery/websites) and [Woodlight entry](https://mesh3d.gallery/website/woodlight) supplied additional context. No reference assets or code are included.

## Implementation

The immersive route renders a dedicated shell. The existing site header, footer and chapter layout are used only on existing routes. One lazy Three.js renderer stays mounted as the user scrolls. Native scroll drives normalized progress, which determines a reversible spline for camera position and gaze, the book hinge, market emergence, street depth and color transition. No scroll interception, orbit or new dependency is needed.

The original project book opens into a continuous space. Material-batched stalls and a longer original street with paneled facades, roof lines, paving and a distant arch give the camera near and far geometry. Marketplace geometry is built on demand after the scroll crosses the opening threshold. The route uses a reduced-motion still or static poster on renderer failure. The matching 22A market poster is an illustration of the scene's subject. It does not reproduce all new camera angles.

Narration remains explicit and uses only matching local voices. It plays the current scroll passage. Crossing a passage stops the old audio and exposes the new caption. Users can replay, pause, stop, toggle captions, start again, change language, open the native transcript disclosure, or exit to Chapter I. The native transcript includes the existing bilingual draft. No film or reference-site assets are used.

Chapter Audio keeps the approved reading extraction and language/cancellation behavior. The compact trigger opens a layered player with a circular playback action, current section, real passage position, compact speed control and secondary SVG actions. Section labels use a native radio group inside a disclosure and can wrap. Resume repeats the current passage.

## Validation and preview

Use Node 24 and run the build, then npm run preview -- --port 4192. The local route is [Beyond the Pages](http://127.0.0.1:4192/experience). [Chapter I](http://127.0.0.1:4192/chapter/1) contains the chapter audio player.

The production build passed. Edge checks covered a single full-width live canvas, forward and reverse camera motion at 390 and 1440 CSS px, scene narration cancellation at scroll boundaries, caption synchronization with mocked speech, restart, locale switch and exit. Reduced motion and transcript disclosure passed at 320, 390, 430, 768, 1024 and 1440 CSS px. WebGL failure retained an illustrated route. The expanded audio list passed with wrapping in PT-BR and English, and the targeted audio axe rules returned no violations. Keyboard playback, speed and cancellation used mocked local voices.

Software WebGL remains a performance concern. A textured-scene run took about 5.9 seconds at 390px and 14.2 seconds at 1440px from renderer setup to its first draw. Marketplace construction was subsequently deferred until the opening threshold. Host conditions varied across runs, so these timings do not establish a real-device estimate or performance improvement. The initial poster and HTML controls display while the renderer prepares. Hardware, real voices and assistive-technology testing remain open.
