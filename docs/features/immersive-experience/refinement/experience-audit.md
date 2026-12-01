# Runtime audit

Beyond the Pages · Feature 22F.1 · implementation checkpoint `c9e1f05d3bb8022069407f76169362a8514d0989`.

## Method and findings

Audited the running local production preview at `/experience` using Edge/Playwright and SwiftShader, 390×844 with touch emulation and 1440×900 desktop. Sampled 37 beats at each size by driving native scroll and checking the canvas’s progress. Opened each of 23 mobile discoveries by keyboard and exercised a representative control where available. Repeated Archive, Ledger, Journey, Message and Review on desktop, including Escape and focus restoration. This is a sampled interaction audit, with individual branches and real-device evidence from earlier reviews distinguished below. Images are from the local application.

- The initial book and final key are recognizable anchors. Many middle beats use similar brown surfaces, stands and rail-framed objects. Changes in teaching purpose register in the caption sooner than in the silhouette.
- The camera usually travels in the closing part of a beat; alternating sides over repeated fixtures makes several beats feel alike. The current holds around chapter transitions and the finale are useful. Portrait generally opens the field of view, which can shrink paired visual comparisons.
- Captions used an estimated **1–7 lines on mobile and 1–6 on desktop**, including archival date where present. Dense mobile samples include 2024 and Backup at seven. This is an estimate from rendered caption box and computed line height, not a count of distinct spoken phrases.
- Native HTML controls and localized feedback are retained strengths. Several already update the environment, particularly ledger, custody, staged transfers and security consequences. Archive, receipts, conversion and habits lean more heavily on reading. In the finale, credits occupy a conventional panel with links. The book and key offer a stronger visual resolution than the credits transition.

## Visual evidence

Contact sheets pair the same samples at each width. The detailed images show typical HTML and finale treatments.

| Series | Mobile 390px | Desktop 1440px |
| --- | --- | --- |
| Opening, archive and invitation | [Mobile](evidence/390-archive.jpg) | [Desktop](evidence/1440-archive.jpg) |
| Fundamentals and custody | [Mobile](evidence/390-fundamentals.jpg) | [Desktop](evidence/1440-fundamentals.jpg) |
| Wallet and recovery | [Mobile](evidence/390-wallet.jpg) | [Desktop](evidence/1440-wallet.jpg) |
| Transactions | [Mobile](evidence/390-transactions.jpg) | [Desktop](evidence/1440-transactions.jpg) |
| Security and finale | [Mobile](evidence/390-security-finale.jpg) | [Desktop](evidence/1440-security-finale.jpg) |
| Interactive detail | [Readiness](evidence/390-review-detail.jpg) | [Ledger](evidence/1440-ledger-detail.jpg) |
| Credits | [Mobile](evidence/390-credits.jpg) | [Desktop](evidence/1440-credits.jpg) |

## Scene-by-scene assessment

Lines below are approximate at 390px. “Option” names an optional HTML discovery. Its current constraints, keyboard/fallback alternative and proposed feedback are in [Game UX strategy](game-ux-strategy.md). For every beat, retain silent text and the full transcript, a keyboard route independent of spatial projection and non-WebGL equivalents. Maintain original wording and the [85 original objective groups and additional approved objectives](../content-coverage.md). Test both locales. Replace repetitive scenery selectively. In portrait, keep a focal subject above the HUD, with comparisons and states independently legible in HTML. Performance needs hardware verification. Reuse materials, cap simultaneous meshes and prefer silhouette over new texture downloads until measured.

| Beat / educational objective | Observed scene and choreography | Caption and discovery | Proposed treatment / mobile constraint |
| --- | --- | --- | --- |
| Opening · orient | Book in warm pool of light, restrained opening movement | 3, scroll instruction | Retain book and visual fallback; protect page silhouette above caption. |
| 2008 · whitepaper | Paper and early computer on archival furniture, lateral approach | 6, Archive browses years and source links | Keep source detail; use tighter paper-to-screen insert, avoid tiny paired objects. |
| 2009 · genesis | Computer and block forms, continuation of archival track | 5, core | Retain first-record form; detach it from pedestal and hold. |
| 2010 · pizza purchase | Two pizza objects on stand, recurring approach | 6, core | Keep pair as readable silhouette; vary distance and move once. |
| 2012 · first halving | Hardware and compared heights, similar stand | 6, core | Hold both subsidy states in one frame and support with numbers. |
| 2017 · public attention and price growth | Tall comparative forms on same rail | 5, core | Keep comparison scale; give height/space its own composition. |
| 2018 · drawdown | Lower comparative forms repeat earlier footprint | 5, core | Match 2017 intentionally and give its reversal a stable hold. |
| 2021 · El Salvador | Civic sign silhouette, familiar stand | 4, core | Keep neutral context and use a stronger iconic crop. |
| 2022 · custody failures | Cabinet shows custody as an object; same approach | 6, core | Narrow light and attention to who controls access. |
| 2024 · fourth halving | Compared block stacks on stand | 7, core | Echo 2012 deliberately, keep exact units readable. |
| Invitation · continue | Small node sculpture opens into next section | 1, core | Let a functional network link introduce the next environment. |
| Receipts · distinguish payment models | Two small slips on one display, near-field approach | 2, side-by-side HTML comparison | Retain semantic comparison; stage larger corresponding records. |
| Ledger · independent checks | Nodes, links and record pieces, state changes in place | 4, proposal/validation/duplicate steps | Refine network depth and directional record motion; retain HTML outcomes. |
| Issuance · validation and halving | Array and discrete stacks, visible state changes | 5, proposal/reduction | Decrease furniture, keep the before/after quantities adjacent. |
| Coin · sats and BTC | Gold token and small display objects, close framing | 4, exact input and presets | Preserve exact result and show a scale change independent of price. |
| Scale · volatility vs network | Abstract indicator rises or falls; network rail remains | 6, demand choices | Hold ledger framing while only value indicator moves. |
| Community · shared participation | Connected globe-like structure, broad framing | 5, core | Retain connected silhouette; prioritize a recognizable concept over glow. |
| Keys · custody and autonomy | Key near two contrasting containers, moves with selected control | 6, custody choice | Preserve named responsibility; tighten crop on key’s destination. |
| Wallet · compare options | Three device silhouettes on a raised surface | 6, comparison and notes | Reserve useful work surface, use depth to avoid tiny triptych. |
| Labels · address vs secrets | Paired key/card objects, accent on chosen group | 6, sharing choices | Retain privacy nuance, make categories distinct by shape and text. |
| Backup · order, secrecy and creation | Masked plate, case and procedural props, close view | 7, explanatory stages | Keep all slots masked; isolate plate and split caption clauses. |
| Materials · storage conditions | Paper/steel forms lift with choice | 5, scenario | Preserve choice, make environment reflect storage condition. |
| Incident · loss vs disclosure | Device/backup states shown on familiar work surface | 6, fictional responses | Separate the outcomes spatially and keep a neutral restoration path. |
| Setup · six steps | Generic device and staged tokens on work surface | 4, six HTML options | Use same device, highlight a single meaningful step at a time. |
| Receive · prepare a request | Generic device and flat labels, stages switch emphasis | 6, five steps | Preserve fixed unusable visual; make compatibility prominent. |
| Send · verify and approve fictional send | Similar device; staged rows highlight | 5, six steps | State-specific moves around amount, destination check and feedback. |
| Journey · propagation and confirmation | Record advances through peers, queue and blocks | 5, seven stages | Track once and hold at distinct checkpoints. |
| Fees · estimate | Pointer and rate panel in familiar display | 5, input/slider/presets | Keep math in HTML; align pointer to chosen value and label units. |
| Lightning · payment channels | Channel nodes versus entries, changed materials | 6, two modes | Give separate paths distinct shapes and endpoints. |
| Message · scam response | Fictional phone, warning clue and result flags | 5, response choices | Keep calm, local feedback and independently legible clue. |
| Sources · official source verification | Abstract ad/computer and result state, near-field | 4, source choices | Hold original claim next to independent check; no functional impersonation. |
| Verification · compare the request | Documents and mismatching information, result flag | 5, pause/verify | Put the mismatch in focal frame and include equivalent text. |
| Habits · seven practices | Props with short labels, fixed comparison | 5, reasons in HTML | Preserve seven pairs and let one practice change the scene. |
| Review · readiness reflection | Folio and projected action before return | 5, ten checkboxes | Keep session-state/reset. Preserve portrait hotspot gap above caption. |
| Return · connect learning | Camera returns to the book, reduced speed | 1, core | Retain warmer lighting and use a match cut from the protected record. |
| Closing · key message | Book and page in close composition, with key visible by the credits sample | 1, core | Hold the key, then keep breathing room for final text. |
| Credits · attribution and exits | Readable credit panel, mobile stacks | 1-line underlying caption, plus credit controls | Retain links, restart and accessible reading; explore credit reveals in still space. |

## Technical issues and validation limits

1. **Stale history selector and real reset.** Reproduce on the educational site: open Chapter I, choose 2012, proceed to Chapter II and return using the previous chapter link. The test at [site.spec.ts](../../../../tests/site.spec.ts#L36) expects `.timeline-detail`, used by an inactive Timeline. Chapter I uses `.history-event`. The test cannot detect the active content through the obsolete locator. Using the active markup separately reproduced a reset to 2008 on both isolated 22C.7 and 22C.8. Expected: 2012 survives the chapter round trip. A newly mounted History starts at index zero in local state. Fix independently: write a semantic assertion for the active year and persist the selected year in the existing activity model if chapter return should preserve it. Verify previous-link, browser history, language changes and direct URL separately. [22C.8 validation](../22c8-review.md#validation)
2. **Startup.** New local sample, one per size, reported first draw 6.15 s mobile / 6.33 s desktop, renderer 1.91 s / 1.67 s and first submit 0.75 s / 1.43 s. The earlier 22C.8 paired sample shows 6.41→4.29 s mobile and 6.33→7.52 s desktop. Environment contention and software rendering limit comparison. Separate downloads, module evaluation, renderer creation/compilation, submission and visible fallback in a hardware profile before moving any work. [22C.8 review](../22c8-review.md)
3. **Assistive technology, physical performance and speech remain open.** Browser focus and accessibility semantics were exercised, but native screen-reader navigation and announcements, hardware render performance and installed PT-BR/EN voice quality were not verified. Test on physical mobile and desktop with OS/version, GPU, assistive tech, voice name and locale recorded. Keep silent captions and full transcript available regardless of installed voices.
4. **Licensing.** Reviewed the [asset licensing record](../../../../ASSET-LICENSES.md). Current rights-reserved project art and original procedural geometry stay in place. Inter and Manrope use OFL notices. Existing official Bitkit links do not confer redistribution permission for screenshots. This audit adds only screenshots of the project runtime and no reference-site media.

See [art direction](art-direction.md), [storyboard](cinematic-storyboard.md), [caption/HUD proposal](caption-hud-strategy.md) and [roadmap](refinement-roadmap.md) for proposed changes and measurable gates.
