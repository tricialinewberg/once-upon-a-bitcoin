# Figma ↔ React contract

Figma file: https://www.figma.com/design/ymk8mOreSYNOhCAarhuQ6F/?node-id=97-2

| Figma family | Source | Workshop / evidence |
|---|---|---|
| Actions/Signature CTA | src/SignatureCTA.tsx | Actions/Signature CTA PT/EN |
| Navigation/Header, Chapter Dropdown, Footer, Destination | src/main.tsx | Real route QA; App-local |
| Inputs/Numeric Field, Learning Context Field/Preset, Fee Range, Data/Results Group | src/interactions.tsx Calculator | Converter and fee valid/invalid PT/EN; hypothetical fees |
| Inputs/Radio, Feedback/Outcome Panel, Learning/Backup Scenario, Device Loss Scenario, Scam Scenario | src/interactions.tsx Scenario; src/FeedbackIcon.tsx | Three real scenarios; feedback icon stories |
| Inputs/Checkbox, Learning/Readiness Checklist | src/interactions.tsx Checklist | Initial/partial/complete, session persistence |
| Learning/History Explorer | src/ChapterOne.tsx, src/TimelineArt.tsx | Chapter I PT/EN |
| Learning/Custody Experiment, Recovery Figure | src/CustodyChapters.tsx | Chapters III/IV PT/EN |
| Learning/Guided Transfer | src/ChapterFive.tsx | Chapter V PT/EN |
| Data/Security Habits Table, Learning/FAQ Disclosure | src/FinalChapters.tsx | Chapters VI/VII PT/EN |
| Audio/Chapter Player, Trigger, Speed, Progress, Status | src/ChapterAudio.tsx, src/speech.ts | Open/closed, keyboard speed and source behavior; local voice not guaranteed |
| Immersive/HUD, Caption, Transcript, Discovery, Finale | src/experience/Experience.tsx and DiscoveryDialog.tsx | Actual runtime, reduced-motion fallback in route matrix |

Component masters may use representative samples and variants, not exact exported prop names. Confirm authored and browser-computed values in tokens.json and current CSS; the Figma token normalization is not a CSS migration. Record discrepancies in the changelog rather than silently changing product behavior. All approved raster assets remain in the repo; Figma References & Assets provides direct links. Screenshot parity and physical-device/manual assistive validation are not yet established.
