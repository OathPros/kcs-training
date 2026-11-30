# Codex project instructions

Build the complete York University CIO KCS knowledge worker training experience. This repository is an implementation brief, not an existing application. Inspect the repository before changing files; preserve any existing work and adapt the proposed architecture to it.

## Read before coding

Read every document in `docs/` in full, including all 64 scene specifications and appendices. Do not rely on headings or summaries. Use `docs/scene-coverage.json` to track work and `README.md` for the delivery sequence.

## Source of truth

- Curriculum outline: authoritative for teaching coverage, source sequence, 64 slide IDs, nine modules and 225-minute schedule including the break.
- Style guide: authoritative for audience-facing wording, CIO palette, typography, interaction and visual quality. It overrides all legacy visual or copy suggestions.
- Design and development specification: authoritative for application functionality, architecture and experience requirements.
- Scene storyboard: authoritative for per-scene visual composition, interaction, authored training fixtures, feedback and acceptance criteria. Keep its scene IDs stable.
- York/Halo release inputs: authoritative register for the production details requiring verification. Confirm locally before making claims about actual workflows, permissions or controls. Do not invent missing institutional facts.
- Verification plan: authoritative for completion evidence. Resolve conflicts by domain, document substantive decisions, and never silently delete curriculum content.

## Non-negotiable rules

- Build every scene, not a prototype. Preserve the exact original curriculum in the source archive; transform it into concise, accessible, layered presentation content. Do not expose raw source Markdown as a default learner screen.
- Use the CIO palette. No generic AI wording, em dashes, terminal punctuation on section headings, empty or unfinished screens, generic card grids, redundant text, clipping, truncation, placeholder content or inert controls.
- Use complete purpose-built fictional training records, with one persistent Training workspace label. Never perform production writes, use real personal data or pass fictional controls off as Halo.
- Never render missing local values as placeholders, disclaimers, development notes or unverified instructions. Record dependencies in the release register. Continue independent implementation and mark the affected institutional release gates blocked until verified.
- Build actual reusable diagrams, search, article editing, decision paths, flags, linking and exercise state. No fake interactions. Keep assessment feedback and facilitator notes out of ordinary projected mode. Static assets do not provide access security.
- Work in vertical, verifiable increments. Run tests, record evidence, fix regressions, then proceed. Keep the coverage manifest truthful. A generated file or a checked box is not proof of functionality.
- No network dependencies for core runtime. Use semantic HTML, CSS, JavaScript modules and SVG unless a justified existing stack is already present. No backend, auth or live production integration required.

## Completion

Do not describe work as complete until all 64 scenes, shared functionality, resources, responsive/accessibility tests and release dependencies are verified. Report implemented versus verified versus blocked work distinctly. Deliver the working application, reproducible setup, coverage manifest and test evidence. Follow the release checklist in `docs/KCS_Verification_and_Release_Plan.md`.
