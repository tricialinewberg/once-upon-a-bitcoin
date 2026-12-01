# Caption and HUD strategy

## Implementation in 22F.2

Three layers share the original PT-BR and English narrative. The [22F.1 runtime audit](experience-audit.md) documents the previous paragraph-sized treatment.

## Layers

1. **Cinematic typography.** Archival dates, the scarcity figure, a finale question and the signature line use the Manrope heading treatment. These marks repeat facts in the captions, transcript or reading fallback and stay outside the interactive tab order.
2. **Captions.** The [segmenter](../../../../src/experience/captions.ts) splits authored paragraphs on word boundaries, preferring nearby clause breaks and keeping common value–unit pairs together where practical. Joining units reconstructs the original localized paragraph after whitespace normalization. Inter is 16–18 CSS px at normal settings, weight 450 and line-height 1.35. The localized scrim feathers outside the caption. Text can wrap at large zoom.
3. **Transcript.** The closed-by-default panel keeps all source paragraphs, headings and historical citations. It locates and focuses the active passage on opening. The current-passage action repeats this without moving the camera. The panel scrolls independently and Escape restores trigger focus.

## Playback and recovery

- Silent playback waits at least 2 seconds per unit or the equivalent of 155 words per minute, whichever is longer. It holds the last unit at a given passage. The caption disclosure provides visibility, pause/resume and previous/next controls for that passage. Earlier and missed passages remain available in the complete transcript.
- Forward and reverse scroll immediately select the current authored passage and reset its cursor to the first unit. Crossed passages do not queue. A locale change resets the localized cursor while keeping the camera position. Opening a discovery or the transcript interrupts audio and preserves the displayed unit. Restart returns to the beginning.
- Speech remains opt-in. Existing local speech synthesis receives one utterance per caption unit and advances on utterance completion. A seek, language switch, discovery, transcript or route exit cancels pending audio. Pause/resume restarts the current unit because native pause and word boundaries vary across engines. Browser buffering can start audible playback after the corresponding caption appears. Voice quality and latency depend on an installed local voice.
- The bottom dock groups speech, caption settings and restart, with the transcript visible as a separate action. The top row keeps language and exit; the bottom progress rail represents scroll position. Targets are at least 44 CSS px, and the discovery clamp accounts for the measured caption/HUD height.
- Captions have no automatic live-region announcements. The transcript is semantic text and short feedback about playback availability is a separate status.

See the [validation report](../22f2-review.md) for measured results and outstanding physical-device, installed-voice and native screen-reader checks. See the [roadmap](refinement-roadmap.md) for the prototype gates.
