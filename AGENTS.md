# Codex project instructions

Build the complete York University CIO KCS knowledge worker training experience in this GitHub repository using Codex Cloud. No local computer work is required from the owner. Inspect the repository and preserve existing work.

## Read before coding

Read README.md and every document in docs/ in full, including all 64 scene specifications and appendices. Use docs/scene-coverage.json to track evidence. Do not duplicate the existing planning documents or spend an entire task planning.

## Source of truth

- The curriculum governs teaching coverage, sequence, scene IDs and the 225-minute schedule including the break.
- The style guide governs all rendered copy, CIO palette, composition and interaction design.
- The design specification governs application functionality and architecture.
- The storyboard governs individual scenes, authored fictional cases, interactions and acceptance criteria.
- KCS_York_Halo_Release_Inputs.md now defines the live demonstration boundary, not an input collection exercise. It supersedes any residual references to required local inputs in other files. The facilitator handles Halo and York-specific procedures live. No screenshots, mappings, production credentials, local policy files or Halo configuration will be supplied to Codex.
- The implementation and verification plans govern checkpoints, cloud delivery, tests and deployment. Preserve source teaching objectives; deliver organization-specific objectives via facilitator cues, not guessed application functionality.

## Non-negotiable rules

- Deliver the 63 published scenes across nine modules. Scene 05 was retired at the owner’s direction. Keep its source record for history and preserve the URLs of the remaining scenes. Build polished, complete scenes in curriculum order. Never publish unfinished scenes, inert controls, placeholders or fake functionality.
- Use CIO colours, Canadian English, short effective headings without terminal punctuation, no em dashes, generic AI copy, card soup, unnecessary chrome, truncation or clipping.
- Use complete fictional training fixtures with one persistent Training workspace label. Never connect to Halo, write production records, invent York policies or recreate the real Halo interface. Live demonstration scenes show a clear instructional objective, concise observation cues, presenter-only run sheet, and pause/resume controls. The instructor switches to Halo independently.
- Teach generic KCS principles, article anatomy, permissions and lifecycle through complete examples; local procedures and configurations are discussed live. No missing-input notices, empty local configuration controls or institutional evidence gates. Never represent a simulated action as a real technical resolution.
- Use static semantic HTML, CSS, JavaScript modules and SVG unless an existing stack justifies an alternative. Development-only test dependencies are allowed. Core runtime must work without external network dependencies. No backend or authentication required.
- Keep answers and facilitator notes out of projected mode. Client-side hiding is not access control. Do not put sensitive data in the public repository or runtime.

## Cloud delivery and checkpoints

Work in small deployable vertical increments, starting with the application shell and complete opening scene. Establish GitHub Actions deployment to GitHub Pages early. Publish only allowlisted runtime files, not repository root, docs, source archives, internal logs or test artifacts. Use relative asset paths and test /kcs-training/ hosting. Deploy from main after successful checks; pull requests run validation without publishing. A Pages preview is a public sanitized development preview, not an official York release. Never change repository visibility, bypass branch protections, obtain credentials or force-push.

At each coherent checkpoint: implement, run targeted tests, fix failures, update coverage and DEVELOPMENT_LOG.md with actual evidence and exact next step, commit, then push/open a PR if the available environment and permissions support it. Verify remote persistence and deployment separately; do not claim local commits are pushed. If the environment only supports exporting a PR at task completion, finish a reviewable checkpoint and return it for merge rather than risking many unexported milestones. Continue automatically when remote persistence is genuinely available. Preserve existing good work and never reset the ledger on continuation.

Avoid repeated full-repo planning and expensive repeated redesigns. Reuse components, run focused checks at every checkpoint and full verification before final completion. Keep logs concise. All work and tests run in the cloud environment or GitHub Actions.

## Completion

Software completion means all 63 published scenes, nine modules, resources, simulations, presenter controls and required tests are verified. The instructor's live Halo demonstration and teaching rehearsal are separate human delivery responsibilities, not software blockers. Partial preview deployment requires a functioning subset, accurate navigation and passed checkpoint checks. Report completed, tested, remotely saved, deployed and remaining work separately with real evidence. Never invent results.
