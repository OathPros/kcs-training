# KCS interactive learning course

Codex development package for a complete instructor-led and independent-learning browser application. The published course has nine modules and 63 scenes, with 223 minutes including a ten-minute break. The archived source retains its 64-scene, 225-minute schedule. The curriculum teaches KCS through practical ticket work, not certification preparation.

## Start here

Place the contents of this package at the root of the development repository. Keep `AGENTS.md` at the root so Codex can apply it throughout the project. If merging into an existing repository, inspect and reconcile its existing instructions instead of overwriting them blindly. Supply any verified local assets and policies alongside the documents, without including credentials or real customer data.

| File | Purpose |
|---|---|
| `AGENTS.md` | Persistent Codex instructions and precedence |
| `docs/KCS_Knowledge_Worker_Training_Content_Outline.md` | Unmodified curriculum and source material |
| `docs/KCS_Interactive_Digital_Learning_Design_Prompt.md` | Revised experience and architecture specification |
| `docs/KCS_Interactive_Training_Scene_by_Scene_Build_Specification.md` | Complete storyboard, fictional fixtures, feedback and scene acceptance criteria |
| `docs/KCS_Style_Guide.md` | Mandatory CIO art direction and copy standards |
| `docs/KCS_York_Halo_Release_Inputs.md` | Institutional implementation dependencies and verification register |
| `docs/KCS_Implementation_Plan.md` | Sequenced build plan, content contracts and delivery milestones |
| `docs/KCS_Verification_and_Release_Plan.md` | Test strategy, evidence requirements and release gates |
| `docs/scene-coverage.json` | Initial machine-readable coverage ledger for all 64 scenes |

## Initial Codex prompt

```text
Read AGENTS.md and every document in docs/ in full, including the scene storyboard appendices. Inspect the current repository and preserve existing work. Build the complete KCS interactive training application, not a design mockup or partial prototype.

Use the curriculum for content, the revised design specification for functionality, the scene storyboard for exact scene implementation, and the mandatory style guide for all visual and wording decisions. Follow the implementation plan and maintain scene-coverage.json with real test evidence.

First validate the 64-scene source mapping and identify the existing stack and approved local inputs. Build the shared shell and models, then implement and test the course in module-sized increments. Continue through all nine modules, practical exercises, assessment, facilitator mode and resources. Do not invent Halo screens, permissions, procedures, contacts or production policies. Record unresolved inputs as release blockers outside the learner experience; continue work that does not depend on them.

Perform the verification plan, fix issues, and deliver the running application, maintenance documentation and coverage/test reports. Do not stop after an opening scene or sample module. Clearly distinguish completed, tested and blocked work. Do not deploy to production without explicit authorization.
```

## Delivery sequence

1. Source audit and release input register
2. Design tokens, presentation shell and navigation
3. Reusable visual models and virtual ticket workspace
4. Modules 1 through 9 and scene-level checks
5. Reference materials, facilitator controls and assessment
6. Accessibility, responsiveness, regression and rehearsal
7. Verified institutional configuration and release handoff

## Package decisions

The original curriculum is retained byte-for-byte. The design specification and storyboard were revised to replace the older navy/indigo palette, remove placeholder allowances, align rendered headlines with the style guide and require private presenter controls. This package retains the source's 225-minute schedule, rather than compressing it into a 90-minute session. It defines complete fictional training cases, not a verified replica of Halo. The institution-specific configuration and actual demonstration assets must be confirmed before release. No application code has been generated or tested by assembling this package.

## Running the application in Codex Cloud

The site has no runtime dependencies. Serve the repository from a static server for development. GitHub Actions packages only the files listed in `scripts/stage-pages.sh`, which use relative paths under `/kcs-training/`.

For matching CI checks, use Node 24, run `npm ci` and `npx playwright install chromium`, then run `npm test`. In Codex Cloud with system Chromium, use `KCS_CHROMIUM=/usr/bin/chromium npm test`. Set `KCS_SCREENSHOTS` to an existing output directory to retain the opening review captures. The course overview lists completed runtime scenes. The full curriculum and implementation evidence are in `docs/`.

## Maintaining the course

The runtime registry is in `data/course.js`. Module data defines each scene's headline, reveals, examples and facilitator guidance. Shared DOM renderers are in `js/models/`. The extracted source data in later modules can be regenerated with `python3 scripts/extract-scene-source.py FIRST LAST DESTINATION` after curriculum updates. Review changes against the storyboard and keep authored exercises and acceptance tests in sync.

Use **Explore** for independent practice. Use **Facilitator notes** to open the synchronized presenter window on a private screen. Presenter mode also works as an explicit same-tab recovery route. Notes and answers are kept off the projected canvas until the appropriate action. This display separation is client-side. All simulations use fictional information and save locally in the browser. Halo opens independently for the instructor's live demonstrations.

Deployment evidence is available in GitHub Actions. The [verification report](reports/VERIFICATION.md) describes the configuration, browser checks and visual evidence. The scene ledger and development log stay outside the Pages artifact.
