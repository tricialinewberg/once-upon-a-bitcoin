# Audio reading mode · Feature 22A

The creator received informal feedback suggesting an optional listening path. This prototype supplements the existing seven chapters. It leaves visible educational copy and activities in place. Physical-device voice quality and assistive technology usability are open discovery items.

## Technology decision

| Approach | Quality and compatibility | Privacy, licensing and operations |
|---|---|---|
| Browser synthesis, local voices only | PT-BR requires a matching local voice. English accepts regional English. Voice timbre and availability vary by browser, OS, device and language pack. Paragraph queue supports progress, restart and pause/resume without relying on native pause timing. | No project service, credentials, royalties, network audio assets or recurring costs. The browser and OS control delivery. Only voices marked localService are selected. Downloaded OS voice availability and offline operation vary. |
| Pre-generated authorized recording | Deterministic voice, timing and playback. Media elements provide seek and generally broad support when format is appropriate. Local language recording, editing and QA are required. | Need rights for public distribution and derivative editing. Media adds transfer, storage and update costs. Offline use needs download/cache policy. |
| Bundled local speech model | Devices may generate speech consistently given an appropriate PT-BR/EN model. Mobile memory, CPU, initial download, voice quality and accessibility require verification. | User-side processing can keep text local, while model and voice redistribution licensing still requires review. Highest app-weight and integration risk for this phase. |

Use local browser synthesis for chapter reading. No network voices or unrelated languages are used. If no suitable voice is available, the chooser stays readable and playback provides a localized fallback. Core HTML remains usable offline subject to the site itself being cached. No spoken text is sent to a project backend. The project relies on the browser's report that the selected voice is local. [Web Speech API](https://webaudio.github.io/web-speech-api/)

## Components and states

- **Reading trigger** below the chapter introduction. Localized collapsed disclosure, inline icon and label, native click, keyboard and tap behavior, current chapter color context.
- **Player and playback** play, pause, resume, restart and stop. Pausing cancels the utterance. Resume repeats the current passage. Navigation, language change, closing and route exit cancel pending speech. Closing keeps browser focus on the trigger. Fallback and error use a localized status.
- **Rate and section** native labeled selects. Speed is .75×, 1×, 1.25× or 1.5×. Changing the rate during playback restarts the current passage at the new speed. If paused, the new speed applies when resuming. Selecting a new section during playback starts there. While paused, selecting a section ends the paused session and prepares the next play.
- **Progress** native progress by passage count. No timestamp or fabricated total duration. Audio is always opt-in.
- **Content selection** gathers chapter headings, paragraphs, lists, figure captions, table content with column labels, relevant disclosures and choice prompts in DOM order. Excludes chrome, dynamic result/status repetitions, decorative SVG and masked card. The Chapter I timeline uses its complete historical list; mobile and desktop benefits share one spoken representation. Calculator and scenario interaction remains in HTML, with reading focused on instructions and educational text.

Browser-native playback requires OS/browser quality testing with genuine local voices in both languages before a public claim. Keyboard, the accessibility tree, and fallback path can be validated independently of installed voices.
