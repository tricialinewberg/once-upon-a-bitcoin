# Refinement roadmap

Status: proposed after the [22F.1 runtime audit](experience-audit.md). Preserve the approved 22C.8 checkpoint and the 85 original educational objective groups plus approved additions. Changes require a separate implementation phase.

| Priority | Phase and work | Exit criteria |
| --- | --- | --- |
| P0 | Lock content and reproduce independent technical issues | Bilingual objective trace remains intact, capture history stale-selector and genuine reset independently. Baseline startup with hardware/renderer noted. Set native assistive technology and installed voice test owners. |
| P1 | Prototype the cinematic vertical slice | Owner approves motion pacing, portrait framing, environmental response and silent path against evidence below. |
| P1 | Establish shared caption/HUD and interaction behavior | Keyboard, touch and fallback run through the same factual outcomes; verify native screen readers, scaling, reduced motion, and transcript access. |
| P2 | Produce original environments in narrative waves | Origins/history and digital world first, then custody/wallets, transactions/security, and final return. Retain published technical content and phase gates. |
| P2 | Refine budget and release validation | Measure real physical devices and installed voices, reconcile content coverage, navigate complete journey and run regressions. |

## Vertical slice

Prototype the adjacent 2008 whitepaper → 2009 first record in an isolated development scene, plus a short independent excerpt of the later peer-verification sequence as a transition test. Preserve the intervening milestones in the production narrative. Aim for 30–50 seconds at a comfortable guided pace. Cover paper and CRT detail, a wider layered peer network, one optional **Verify** action, localized concise captions, transcript, original camera fallback and equivalent non-WebGL HTML response. Reuse existing asset identity. Permit only silhouettes and material work needed to distinguish the two environments. No production deployment is part of this proposal.

## Acceptance gates

- **Content:** Compare all 85 original objective groups plus additions with the [source trace](../content-coverage.md). For the slice, each scoped fact is obtainable with audio off and WebGL off, and each optional interaction has the same outcome in both languages.
- **Art and motion:** Supply comparable 1440px and 390px captures and a continuous recording. Show a close shot, a wide shot and stillness around verification. At 320/360/390 CSS px, verify focal geometry, labels and HUD never obstruct the only way to act.
- **Interaction:** Complete Verify by mouse, real touch, keyboard and HTML fallback. Confirm repeatable visible and written outcomes, reachable close, restored focus and stable scroll within 1 CSS px at the same viewport. Preserve natural back behavior, neutral outcomes and independent optional review.
- **Captions:** Aim for one or two lines at 390px at normal zoom. Verify rapid traversal, reverse scroll, silent access, 200% text zoom and transcript recovery. Verify that slow speech, missing voice events, language switching and modal interruption cannot queue stale audio.
- **Performance:** Run at least five cold and five warm paired loads on named desktop and mid-tier physical mobile devices. Report environment, first usable fallback, first scene draw, renderer initialization, frame-time p95 and memory changes. Provisional targets: p95 at or below 33 ms on selected mobile and 16.7 ms on selected desktop during the slice, with no new blocking initial download. Profile first before setting zone payload budgets.
- **Accessibility:** Test on NVDA, VoiceOver and TalkBack. Verify audible reference voices for PT-BR and EN separately. Retain 44 CSS px targets where possible, same text results, visible focus, no forced autoplay, and no meaningful information conveyed by color alone.
- **Rights:** Record origin, reuse permission and attribution for every candidate. No borrowed geometry, publicity imagery or audio from the references. Keep MIT inactive and Bitkit media out unless separately cleared.

Prototype approval precedes environment replacement. Keep audit failures visible as independent work items and validate fixes with behavior-based assertions, not by removing existing tests.
