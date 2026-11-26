# Feature 22A · local validation

## Preview

Use Node 24. On branch `feature/audio-and-immersive-experience`, install dependencies with `npm ci` if needed, then run `npm run build` and `npm run preview -- --port 4191`. Visit [experience](http://127.0.0.1:4191/experience) or [Chapter I](http://127.0.0.1:4191/chapter/1). Use the local preview for product-owner review.

## Browser and build results

| Check | Result |
|---|---|
| TypeScript and Vite production build | Passed. Existing Vite chunk size and router-module warnings remain. |
| Seven chapters in both locales | Fourteen browser cases passed. The local-voice mock played every queued passage, including 21–63 passages per chapter. Keyboard disclosure and playback, language change and chapter transition cancellation passed. Initialization produced no speech. A focused follow-up passed speed, resume, section jump, stop and narration volume. |
| Approved chapter activities | History selection, satoshi conversion, custody comparison, backup feedback, wallet practice, scam feedback and checklist passed focused checks. |
| Existing homepage | The normal-motion hero reached the live or settled state, and the original CTA remained visible. The production hero worker filename and build size are unchanged. |
| New navigation and locale | Compact menu touch entry, scene buttons, in-page exit, direct URL, refresh and English locale persistence passed. |
| Responsive experience | 320, 390, 430, 768, 1024 and 1440 CSS px passed the overflow check in desktop-hosted Edge. Normal motion rendered at 390 and 1440. |
| Scene narration | Mock playback started after an explicit action. Caption text followed the spoken passage. Skipping stopped playback. The transcript remained available. |
| Fallback and preferences | Simulated WebGL failure, reduced-motion static view and rejection of a remote-only speech list passed. |
| Targeted accessibility | Zero axe violations in the tested audio and experience subtrees for control names, labels, contrast and valid ARIA values. Keyboard and focus behavior checked in Edge. |

Speech tests use mock synthesis. Installed PT-BR and EN voices, playback quality, physical smartphones, assistive-technology announcements and broader WCAG review still need validation. Tests used a desktop host with Edge and software WebGL where noted. No external voice vendor, wallet service or transaction path was introduced.

## Performance method

First frame timing starts at the scene intersection callback and ends after its initial WebGL draw. It includes dynamic import and renderer startup. Before batching meshes by material, the local production preview software-rendered first frames at 5.12s at 390px and 6.02s at 1440px. This is diagnostic lab evidence, and the browser harness was shared with other checks. Compare isolated physical-device traces before treating these readings as representative. Chapter II laboratory findings remain open.

After merging the static market geometry by material, a follow-up run measured 5.60s at 390px and 6.58s at 1440px. These runs did not demonstrate a first-frame speedup. Batching reduces per-frame dispatch, and deferred initialization keeps it isolated. Before expanding the concept, profile first-draw cost and motion cadence on real devices and confirm acceptable budgets.

The same reduced-motion request comparison recorded 11→11 requests on the homepage, 12→12 in Chapter I and 8→8 in Chapter II, counting same-origin requests through the fonts-ready and network-idle point. The application bundle filenames changed, and none of these routes requested the experience route code, market code or market image. The local experience loaded its market code only on scene entry.

## Proof captures

- [Desktop live market](references/desktop.png)
- [Mobile live market](references/mobile-webgl.png)
- [Mobile reduced-motion view](references/mobile.png)
- [Mobile chapter audio controls](references/chapter-audio-mobile.png)
- [Silent browser recording of the prologue and opening](references/book-opening.webm)

These are local preview artifacts in desktop-hosted Edge. The recording shows software-renderer playback and loading. The product owner should review before any preview deployment or scene expansion.
