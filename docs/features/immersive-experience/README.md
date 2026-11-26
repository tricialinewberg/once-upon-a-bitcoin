# Beyond the Pages · Feature 22A

An optional story alongside the approved chapters. Informal feedback suggested a stronger storytelling path, optional voice and dimensional environments. The prototype asks whether one original market scene can make exchange easier to understand. It introduces no learning gates, Chapter VIII, wallet integration or real transactions.

## Storyboard and direction

| Frame | Visual | Interaction |
|---|---|---|
| Prologue | Closed illustrated leather book. Warm paper field and restrained shadow. | Read or opt into the localized draft narration. Open the book or skip the opening to Scene 01. |
| Opening | A layered, hinged cover rotates to reveal page curvature. Two stalls rise from the spread as the camera tightens. | Normal document scroll stays available. No scroll locking. Use the scene button to restart or return to the prologue. |
| Scene 01 | Bread and fruit at the rust canopy. Cloth rolls and vessels at the sage canopy. A hand-laid path connects them. | Narration captions follow the present voice passage. A modest camera cue accompanies the second passage. Pause freezes scene movement; scene changes cancel speech. |
| Alternative | Static render from the same Three.js market geometry. | HTML descriptions, controls and expandable transcript remain available without WebGL and with reduced motion. |

The book geometry and procedural material source come from the project’s approved hero, with a separate camera and scene. The stalls, scalloped fabric, baskets, vessels, loaves and stone path are original Three.js geometry. No external marketplace assets or recognizable film assets are used. The existing logo and hero artwork rights remain as documented in [asset licensing](../../../ASSET-LICENSES.md). The captured market still is a project derivative from the new scene.

## Architecture and components

- **Scene Navigation / Exit** native buttons switch between the prologue and first scene without a route lock; header and in-page links return to the chapter route. The feature is independently accessible at /experience. On compact viewports its destination lives in the existing menu. Desktop shows it alongside self-custody.
- **Loading / WebGL Fallback** the lazy route ships its copy and UI independently. The Three.js market loads only after scene entry and intersection with its stage. The first live draw releases the poster. Failure and motion preference retain the static state. No WebGL-driven controls are required for the learning content.
- **Narration Toggle / Playback / Volume / Captions** separate original script and locally selected demonstration voice. Sound begins only on Play. Native range changes the utterance volume, with current passage replay when already playing. Captions show the same passage as the voice. Pause or stop is available immediately. No third-party voice imitation.
- **Accessible Transcript** always available in HTML and independent of voices, interactive rendering and caption preference. It includes the full bilingual prototype script, with the current scene disclosed.

A scroll-driven timeline would tie the reveal to reading position, making revisiting the transcript and synchronizing optional audio harder on short screens. This prototype uses explicit scene buttons and leaves scrolling to the browser. Intersection controls loading and rendering without controlling the story clock.

## Performance approach

The existing hero boot remains unchanged. Market code is a separate dynamic entry, with generated geometry and reused book materials. Renderer setup is measured with a browser performance entry through the first draw. Intersection and document visibility gate rendering. The coarse-pointer branch caps pixel ratio at 1.2 and ends continuous rendering after the initial reveal. Mesh, material, texture, context, observer and event resources are disposed when leaving the route. The rendered poster carries no external asset calls.

## Narration decision and next phase

The draft voice has the same local privacy gate as chapter reading, with separate script, scene cues, caption and transcript. Voice timbre is OS-dependent, and cues are passage-level. Authorized recorded narration would allow a stable voice, timecoded captions, deterministic seek and exact audio/visual edits, at the expense of asset distribution, cost and licensing review. No media vendor account or credential is required now.

Creator review should confirm camera composition, scene legibility, pacing, artifact likeness and contemporary educational treatment on real mobile and desktop. After approval, evaluate custom market assets or a specialized geometry pipeline if refinements demand greater detail, and audition an authorized bilingual performer. The remaining scenes are narrative planning only. See [narrative outline and scripts](narrative.md).
