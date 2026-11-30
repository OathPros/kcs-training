# Development log

## Opening checkpoint

- Completed scene 01, including the three network reveals, Explore view, exact source details and facilitator notes. Added persistent course state, bookmarks, searchable overview, keyboard and fullscreen controls, and a synchronized presenter window with a same-tab recovery route
- Verified the 64-scene source map and 225-minute schedule. Both checkpoint tests passed in Cloud Chromium with only the staged Pages files under the repository subpath. Reviewed final-state captures at 1366 and 390 pixels and corrected a grid selector that caused intermediate-width overflow
- Added Actions validation and an explicit Pages artifact allowlist. GitHub reports Pages is configured to use Actions. Check the workflow and live site after pushing
- Next action: implement scenes 02–08 in curriculum order, starting with the six milestones and nine mapped objectives in scene 02

## Module 1 checkpoint

- Completed scenes 02–08, including nine mapped objectives, fragmented knowledge, the first shared article, presenter-controlled misconceptions, stakeholder outcomes, eight exact comparisons and the knowledge worker recap
- Cloud Chromium verified both staged tests and reopened source details. Module 1 passed projector and narrow layout checks after correcting an oversized inner grid track in the network model
- Initial GitHub validation stopped at browser installation on Ubuntu 26.04. Pinned validation to Ubuntu 24.04 in c4823f5
- Next action: implement scene 09's selectable principles and the reusable Double Loop model for scenes 10–12, then complete scene 13 and verify Module 2

## Module 2 checkpoint

- Completed scenes 09–13 with selectable principles, nested Solve and Evolve Loops, four practice spokes, seven behaviours and an article revision example
- Both Cloud tests passed against the Pages artifact. Tested all Module 2 selections and standard viewport sizes. Corrected projector overflow on scene 10 and reviewed the resulting layout
- GitHub Actions run 46424050704 verified and deployed Module 1. The live site served the Module 1 scene registry under /kcs-training/
- Next action: build the recurring ticket workflow in scene 14, live Halo handoff in scene 15 and issue-context comparison and classification in scenes 16–17

## Module 3 checkpoint

- Completed scenes 14–17, including the persistent ticket workflow, first live demonstration pause and resume, generic workspace orientation, requestor context and classification
- Both staged Cloud tests passed. Verified scene 15 pause recovery after refresh, article navigation in Explore, scene 17 classifications and source table, and standard viewport sizes. Fixed layout overflow at 1366×768 in scene 17
- GitHub Actions run 46424497007 verified and deployed Module 2
- Next action: extend the generic workspace with deterministic article search and filtering for scenes 18–21, then add applicability, confirmation, linking and the fixture A exercise in scenes 22–24

## Module 4 checkpoint

- Completed scenes 18–24 with VPN search and environment filtering, two live walkthrough cues, applicability and outcome branches, correction of a mistaken link, and the fixture A search, reuse and link exercise
- Both staged Cloud tests passed, including failed search, wrong match, pause across refresh, link persistence and successful exercise submission and reset. Checked horizontal layout at desktop and mobile widths
- GitHub Actions run 46424913353 verified and deployed Module 3
- Next action: build scenes 25–29 from fixture B, starting with review lenses and the confidence and permission gates, then add revision and feedback workflows

## Module 5 checkpoint

- Completed scenes 25–29 with review lenses, confidence and permission gates, ten revision comparisons, a live handoff and three fictional improvement cases
- Both staged tests passed. Verified the four gate combinations, revision preview and persistence, permission restrictions, feedback, debrief and reset
- GitHub Actions run 46425500868 verified and deployed Module 4
- Next action: implement the reusable creation decision, capture timeline and article anatomy in scenes 30–35, then extend the model and editor through scene 45

## Module 6 article anatomy checkpoint

- Completed scenes 30–35 with creation gates, eight decisions, live capture timeline, requestor and responder language, standalone article and six-field anatomy model
- Both staged Cloud tests passed, including the eight decision situations, all six anatomy fields and desktop and mobile overflow checks
- GitHub run 46425820403 found an opening-scene vertical overflow on the CI browser at 1366×768. Added a compact projection layout for short desktop viewports and will verify it on the next Actions run
- Next action: implement article field practice, structure comparisons and fixture C's search, draft, verification, save and link flow in scenes 36–45

## Module 6 creation checkpoint

- Completed scenes 36–45, from title and field practice through the creation demonstration and fixture C exercise
- Both staged Cloud tests passed. Tested missing information and private-data rejection, search before draft, required metadata, saved article discovery, linking, debrief, refresh and reset
- GitHub Actions run 46426315669 verified the compact projection layout and deployed scenes 01–35
- Next action: complete scenes 46–50 with independent confidence and audience controls, unresolved knowledge, competency permissions, privacy review and article quality checks

## Module 7 checkpoint

- Completed scenes 46–50 with confidence and audience, unresolved work, roles and permissions, privacy and review. Added the manual ten-minute break after scene 45
- Both staged Cloud tests passed. Checked break recovery, independent audience controls, privacy guardrails, review corrections and reset
- GitHub Actions run 46426776759 verified and deployed scenes 01–45
- Next action: finish the four end-to-end rehearsals, ten decisions, thirteen mistake corrections and isolated three-case assessment in scenes 51–57

## Module 8 checkpoint

- Implemented scenes 51–57, including four Halo handoffs, four fictional rehearsals, ten decision situations, thirteen workflow mistakes and three independent assessment cases with facilitator rubric
- Staged browser tests passed for handoffs, known and escalated ticket closure, permission branches, assessment separation, evidence persistence and presenter-only debrief. The full save and close path for scene 53 and complete submissions for E2 and E3 remain final integration checks
- GitHub Actions run 46427283080 verified and deployed scenes 01–50
- Next action: finish scenes 58–64, printable desk aid and the Appendix C library, then exercise the remaining scenarios and run full integration checks

## Module 9 and resources checkpoint

- Implemented scenes 58–64, the searchable FAQ, printable desk aid, closing network and 14 offline learning resources with optional external methodology links
- Both staged Cloud tests passed, including all resource panels, assessment separation, 13 FAQ entries, ten persisted desk-aid checks, print styling and the closing link
- Next action: verify complete scene 53, E2 and E3 action paths, run a final presentation and accessibility sweep, correct issues and verify the deployed artifact

## Final integration

- Confirmed Actions run 46428037732 deployed the 64-scene checkpoint, and matched its live registry to commit edc5aea. Checked the four external methodology links and confirmed the live Pages artifact excludes the coverage ledger
- Exercised all three assessment submissions, full scene 53 save and close, resolving-team record association, and the four-viewport presentation sweep. Corrected early reveals and search button contrast. Added automated accessibility checks and recorded Cloud, browser and print evidence in reports
- Next action: confirm this integration commit deploys, then use the private presenter window to rehearse live Halo delivery

## Presentation UI revision

- Removed the masthead identity and retired scene 05. Progress counts the 63 published scenes, and old scene 05 links open scene 06.
- Removed programmatic heading outlines, retained neutral focus indicators on controls and hid navigation menus in fullscreen. Widened and top-aligned the presentation canvas and rebuilt scene 12 around the requestor report and applied examples.
- Cloud Chromium passed the staged suite, including arrow navigation, fullscreen controls, redirect, all seven behaviour selections, viewport coverage and representative accessibility checks.
- Next action: confirm the GitHub Pages run and compare the published UI files with this commit.

- The first CI run sampled menu visibility before Chromium had entered fullscreen. The test now waits for the fullscreen-only exit control before asserting that both menus are hidden.
- CI also found vertical overflow in the behaviours layout on a shorter projection viewport. The compact typography and spacing now cover desktop heights up to 950 pixels.

## Projection composition revision

- Rebuilt the opening network around the shared article. Expanded the fullscreen canvas and made the diagram and action words legible at 1920×1080.
- Differentiated shared layouts for workflows, live demos, comparisons, knowledge exercises and lifecycle decisions. Preserved scene order, reveals and interactive controls.
- Cloud Chromium passed the full staged suite and the viewport sweep. Visually reviewed the opening at 1920×1080 and representative workflow, revision and lifecycle scenes.
- Next action: verify the Pages workflow and the new live assets.
