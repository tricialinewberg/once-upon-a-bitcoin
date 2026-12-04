# Storybook workshop

The workshop uses production React components and the actual production CSS import order, not recreated lookalikes. The core baseline is b7d9835; the current implementation baseline is 11d1fd4. Node 24 and npm are required. Storybook 10.3.0 supports Vite 8. Workshop packages are explicitly pinned in the setup command and installed without altering the production manifest dependency graph or lockfile. Their transitive dependency lock is not yet frozen; do not treat this as a hermetic workshop installation.

```sh
npm ci
npm run storybook:setup
npm run storybook
````

Open http://127.0.0.1:6006. Build with `npm run storybook:build`. Run `npx playwright install chromium` once, then `npm run storybook:test` and `npm run design-system:qa`. Run `npm run build` to ensure the existing product still builds. The QA configs use Chromium separately from the existing Windows Edge test suite. Run tests on a clean checkout; Storybook test fixtures set fictional values, and the checklist restores its prior session storage on unmount.

## Scope

Actions, feedback, calculator, three scenarios, checklist, chapter audio, all seven chapter body excerpts in PT/EN and the actual immersive runtime. Header, footer and chapter dropdown remain App-local and are assessed on product routes; no fake extraction. Component interaction stories exercise the actual controls. Default/error/selected specimen values are examples, not new functionality. The story iframe is a separate browser document; use a fresh iframe URL for independent activity tests. Production voices and GPU behavior are device-dependent. Do not supply real recovery words, addresses or wallet balances.

## Evidence gate

Build and test results must be recorded from actual CI/local execution. No result is inferred from story source. The route QA matrix covers eight core routes × two locales × three widths, targeted contrast/label rules and keyboard disclosure; immersive fallback checks cover two widths and two locales. Manual screen-reader, zoom/reflow, contrast in scene overlays and physical device testing remain mandatory before broad accessibility claims. This workshop is not a full visual-regression comparator; compare screenshots against the approved reference pack at 390/1440 in both Figma and browser.

## QA correction · 2026-12-04

First CI run 47333479519: product build passed; 53 product route tests passed; Storybook build exited zero but React preset failed to load (`react-docgen-typescript` expects the legacy TypeScript API; production uses TypeScript 7). All 26 Storybook smoke tests timed out. Workshop setup now installs TypeScript 5.9.3 temporarily, after the unchanged production build. Run the Storybook build before `npm run storybook:test`; the tests serve the built output and check the actual story index. Reinstallation via `npm ci` restores the production dependency graph. Second-run outcomes require actual CI evidence.
