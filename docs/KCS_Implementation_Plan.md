# Implementation plan

## Delivery contract

Build the complete 64-scene course. Maintain one coherent design system and one consistent fictional workspace. Work in verifiable increments without turning the initial increment into the final deliverable. Preserve the source schedule of 225 minutes including the ten-minute break after Module 6. No timer should advance scenes automatically.

## Build sequence

| Increment | Build | Exit evidence |
|---|---|---|
| 0. Audit | Inspect repo, read complete docs, map source slides, verify timings, identify institutional dependencies | 64 unique IDs; source titles mapped; release register updated; no unresolved architectural conflict |
| 1. Foundation | Local server, tokens, typography, shell, routing, keyboard and fullscreen, progress, overview, notes, mode switch, storage and accessible panels | Working navigation, refresh recovery, private presenter path, viewport checks |
| 2. Models | Network, Double Loop, workflow, decision engine, article anatomy, maturation, comparison | Each renders independently, accepts scene parameters, supports keyboard and reset |
| 3. Workspace | Search index and fixture data, ticket viewer, article reader/editor, feedback, linking, permission checks, exercise controller | All representative action paths work locally; deterministic outputs; no production effects |
| 4. Modules 1–3 | Scenes 01–17 | Complete content and interactions, including demonstration orientation; module tests |
| 5. Modules 4–5 | Scenes 18–29 | Search/reuse/link and fix/flag exercises verified |
| 6. Module 6 | Scenes 30–45 | Article anatomy, construction, quality and creation exercise verified |
| 7. Modules 7–8 | Scenes 46–57 | Lifecycle, permissions, privacy, all four scenarios and assessment verified |
| 8. Module 9 | Scenes 58–64 | Adoption, FAQ, coach resources, desk aid and closing verified |
| 9. Integration | Reference library, approved local assets, presenter rehearsal, assessment evidence | Complete local resources, all applicable local inputs verified, no visible missing content |
| 10. Release | Run verification plan, fix regressions, assemble handoff | 64 scene records verified, release gates satisfied, reproducible test evidence |

For each increment, inspect what already exists, implement the smallest coherent functional unit, test it, record evidence in the coverage ledger, then continue. Do not generate placeholder views to mark progress. Use checkpoints and commits only in accordance with the repository workflow and user permissions.

## Suggested repository structure

```text
AGENTS.md
README.md
docs/                       # Development package and coverage ledger
index.html
css/
  tokens.css
  base.css
  layout.css
  components.css
  scenes.css
js/
  app.js
  navigation.js
  renderer.js
  interactions.js
  presenter.js
  workspace.js
  assessment.js
  models/                    # Reusable diagram renderers
  storage.js
data/
  course.js                  # Scene registry and teaching content
  source-sections.js          # Exact source sections, indexed by ID
  fixtures.js                # Authored fictional records
  local-config.js            # Verified local mappings only
  references.js              # Reference library index
assets/                      # Local approved images, SVGs, font assets
source/                      # Unmodified original curriculum
resources/                   # Printable and accessible learning resources
tests/                       # Unit, browser and integration tests
reports/                     # Evidence, audit and release results
```

Use the existing stack if suitable. If no stack exists, use semantic HTML, vanilla JavaScript ES modules, CSS and SVG. A static local server is sufficient. Automated browser testing may use a development-only dependency such as Playwright; runtime must not need internet access or a paid service. Document actual setup and test commands.

## Content contract

Each scene record must contain the following information. Field names are suggested implementation identifiers; use a consistent schema and validate it automatically.

| Field | Meaning |
|---|---|
| `id`, `slide`, `module` | Stable `scene-01` through `scene-64`, original slide number and module ID |
| `sourceTitle`, `headline`, `durationMinutes` | Original title, concise rendered headline and delivery allocation |
| `objective`, `type`, `primaryMessage` | Learning outcome, scene category and main teaching point |
| `composition`, `component`, `visibleContent` | Exact storyboard design intent, renderer and audience-facing content |
| `reveals`, `interactions` | Ordered presenter states and meaningful selectable elements |
| `detailSource`, `details` | Source slide mapping and accessible supporting content |
| `facilitator` | Timing, demonstration steps, discussion, answer key, debrief |
| `fixtureId`, `exercise` | Associated fictional data, instructions, choices, outcomes, reset and assessment rules where applicable |
| `localDependencies` | Applicable Y-register IDs, never unresolved values displayed to the learner |
| `acceptance` | Scene-specific assertions from storyboard |

Load source content into structured data or generate it at build time. Never require a remote Markdown parser at runtime. Preserve original examples and tables; render readable accessible HTML rather than raw source markup. Use short rendered section labels that conform to the style guide. Keep the original source file separately for audit. Data validation must reject duplicate IDs, missing required content, invalid fixture references and broken reference links.

## State contracts

- **Course:** current scene, mode, progress, bookmarks, per-scene reveal index and versioned persisted state. Navigation changes location hash without reloading. Keyboard shortcuts must not fire while typing or when an overlay captures focus.
- **Presenter:** active scene, reveal, debrief permission and private notes. Use a same-origin browser communication channel for a synchronized window, with a tested recovery path; audience window never renders notes or answers before an intentional reveal. Do not describe client-side separation as access control.
- **Workspace:** immutable fixture baseline plus a local working copy; ticket, search query/filters, selected article, findings, authorized operations, revisions, feedback, links, confirmation and completion state. Reset restores the baseline. Training data has no external side effects.
- **Exercise:** instruction, work, submission, feedback and reset states; presenter controls debrief, independent learners receive feedback after submission. Preserve work during navigation. Do not automatically mark free-text articles technically correct using superficial string matching.
- **Local inputs:** keep verified institutional facts separate from fictional data. Unverified items remain in developer-only release tracking. Do not publish secrets or customer data in a static application.

## Shared component contracts

| Component | Input | Output and tests |
|---|---|---|
| Network | Nodes, edges, reveal, selected node | Contributions and reuse revealed in order; no fabricated counts |
| Double Loop | Selected loop/practice, reveal | Non-linear Solve Loop practices and Evolve feedback; accessible descriptions |
| Workflow | Active stage, scenario, choice | Branches and re-search, resolution/link/close context; no rigid practice sequence |
| Decision engine | Context, confidence, permissions, availability | Deterministic choice and rationale; reject unauthorized changes |
| Article anatomy | Field data, selected field, revision | Relevant examples, context, before/after and quality checks |
| Maturation | Confidence, status, audience, permissions | Distinct dimensions and permitted transitions, no mandatory linear path |
| Comparison | Two source representations, focus | Aligned differences; complete accessible comparison |
| Workspace | Fixture ID, permissions, initial state | Real search/filter, revision, feedback, link, confirmation and reset in local data |
| Exercise controller | Instructions, fixture, expected evidence, mode | Submit/retry/debrief, facilitator rubric, no answer leaks in presentation |

## Resource delivery

Build every resource listed in storyboard Appendix C. Generate desk aids, workflow diagrams and article checklists from shared source data to prevent drift. Print styles must omit application chrome. Use approved local copies and links for institutional procedures; do not substitute generic guides for actual Halo instruction. Keep the independent assessment records separate from earlier practice exercises and ordinary learner reference navigation.

## Change control

A change to a scene must update the corresponding record and tests. A change to an institutional fact requires evidence and impact review against the release register. Record material deviations in the implementation report with rationale and affected scenes; do not silently change the course's sequence, audience, role expectations or duration. Keep technical decisions in a developer report rather than embedding them in the training experience.
