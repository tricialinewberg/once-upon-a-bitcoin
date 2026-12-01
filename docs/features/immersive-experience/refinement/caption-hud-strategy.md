# Caption and HUD strategy

## Current presentation

Bottom fixed captions compete with the visual focal area on portrait. The current experience exposes a transcript, optional browser speech, opening instructions, progress, audio and exit. An archival date can occupy an additional line above the narrative caption. The [runtime audit](experience-audit.md) records actual measurements and limitations.

## Proposed layers

1. **Cinematic typography.** Use sparse dates, quantities or questions at camera holds, anchored to a region with sufficient contrast. Use current interface typography and approved brand tokens. Never introduce a fact exclusively in canvas or an animated heading.
2. **Captions.** Keep complete PT/EN narration in ordered units addressed by stable beat and unit IDs. Time each unit to its spoken phrase when audio is enabled. Prefer one or two short lines at 390px, checking both translations and 200% zoom. Split at natural clauses, keep quantities and their units together, and allow extra lines when scaling requires them. Use localized scrim only when needed for contrast. Captions remain available in silent and reduced-motion modes.
3. **Transcript.** Keep all approved copy, dates, credible sources and learning outcomes in semantic headings and paragraphs. Mark the current beat on demand. Provide a way to recover the current or previous caption without forcing camera motion, stealing focus or exposing a new scene selector.

## Playback and recovery

- Prototype dwell at roughly 145–170 words per minute, with a 2-second floor for short units if the viewer remains in the same beat. Treat these values as tuning targets. Essential facts and simulation requirements must stay in the transcript and HTML alternatives when scroll speed exceeds the dwell budget.
- On rapid scroll, cancel pending units and show the active beat immediately. Do not queue every crossed caption. On reverse scroll restore current-beat captions in readable order. Do not restart speech unless playback remains enabled and the viewer has settled.
- Speech stays opt-in. Keep a single playback owner, cancel on language switch, modal entry and route exit, and suppress stale browser voice events by playback ID. If speech boundary events are missing, fall back to explicit unit starts and a visible transcript. Verify installed PT-BR and EN voices before promising timings.
- Keep progress, audio/captions, transcript and exit discoverable. Maintain visible keyboard focus and aim for 44×44 CSS px controls, with full safe-area and zoom checks. Avoid moving essential controls on scroll. Suspend competing motion in interactive overlays and return focus to the trigger on close.
- Do not announce each changing decorative phrase through a live region. Use semantic transcript content and narrowly scoped announcements for action outcomes. Verify native NVDA, VoiceOver and TalkBack, including dialog discovery and exit.

Prototype checks: stable bottom spacing, 4.5:1 normal text contrast or the applicable large-text threshold, no obscured controls at 320/360/390 CSS px, recoverable skipped lines, and no duplicate speech or announcements after repeated navigation. See [roadmap](refinement-roadmap.md) for gates.
