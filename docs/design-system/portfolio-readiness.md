# Portfolio readiness — release gate

No Figma Community publication. No public portfolio or LinkedIn release from this branch.

- [x] Current case narrative and documentation synchronized to the verified 100-check baseline; preserve historical results explicitly.
- [ ] Confirm latest public Storybook deploy; prior public version is not proof of current revision.
- [x] Renewed Chapter II performance measurements: three normal-motion cold contexts, Chromium software WebGL, 390×844, 4× CPU slowdown. Live coin in all three. Observed blocking sums 814/790/838 ms (median 814 ms); longest-task median 286 ms. This is not Lighthouse TBT or INP and does not establish that the historical Lighthouse issue is resolved.
- [x] Captured eight first-party immersive screenshots (four per 1440×900 and 390×844), with runtime reporting ready rather than fallback.
- [ ] Visually inspect capture archive and insert approved captures into the case; runtime ready is not itself a visual review.
- [ ] Review public sharing rights (Bitkit reference screenshots remain unverified); use a view-only Figma file free of unapproved third-party assets, not Community.
- [ ] Test public links in an anonymous visitor session.
- [ ] Approve portfolio release PR only after the above gates. LinkedIn remains a separate publication decision.

The case is a professional individual-product design system, not a claim of measured organizational adoption or user impact.

Evidence: [performance and capture workflow](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47377799348), [product QA](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47377799155), [Storybook QA](https://github.com/tricialinewberg/once-upon-a-bitcoin/actions/runs/47377799436), all successful on revision 2b28a671. The Figma session could not be opened; no Figma changes or sharing permissions were applied in this preparation round.
