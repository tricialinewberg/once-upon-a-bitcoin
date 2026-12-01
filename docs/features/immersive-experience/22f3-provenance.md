# Asset provenance for Feature 22F.3

The slice uses original project geometry and the existing dependency licenses. The project’s [asset licensing record](../../../ASSET-LICENSES.md) governs approved art and publication. No third-party footage, models, downloaded textures, audio assets, or paid assets were added.

| Asset | Source and treatment |
| --- | --- |
| Book, hinge and materials | Existing `makeBook` implementation in [hero-scene.ts](../../../src/hero-scene.ts), reused with an adjusted opening camera. The same asset still returns at the finale. |
| Whitepaper set | Project-authored Three.js surfaces, original document graphics, and reused computer construction in [history-world.ts](../../../src/experience/history-world.ts). The terminal and desk are symbolic. No person, real room, or facsimile is depicted. The existing Archive discovery links to the source and states the interpretation boundary. |
| Genesis record | Original procedural block, floor rings and generated type in the same module. Block 0 and its date match the existing educational record. The rings establish scale. They do not represent peers present at genesis. |
| Peer verification | Original meshes and symbols in [practice-world.ts](../../../src/experience/practice-world.ts). The graphite grid, routes, pass marks and rejection marks are schematic. They use fictional state and contain no address, wallet operation or imported media. |
| Evidence | In-browser screenshots and recordings of the project builds. Recordings are review artifacts and do not ship as runtime replacements. |

Geometry uses shared primitives for repeated shapes. Small existing CanvasTexture helpers render archival labels. Adaptive pixel ratio and existing directional lighting are reused. The scene introduces no shadow maps, downloaded texture atlases, post-processing, or new dependency. History and practice modules still load after the initial book frame.
