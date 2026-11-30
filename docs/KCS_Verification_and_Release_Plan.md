# Verification and release plan

## Definition of done

A complete application contains all 64 scenes and nine modules, fully working shared models, authored exercises, facilitator mode, independent learning mode, reference library and verified local instruction. A screenshot, rendered component or generated code alone does not establish completion. The course is ready only after functional, content, design, accessibility and institutional release checks pass.

## Evidence requirements

Maintain `docs/scene-coverage.json` or an equivalent checked-in ledger preserving every original scene ID. Update each status only after actual work. Record test names, evidence paths, date, reviewer, failures and remediation. Use `not_started`, `implemented`, `verified` and `blocked` for implementation status; track institutional release dependencies separately. Do not mark an entire scene verified from a single render check. Store final browser screenshots and test output in reports. The initial ledger in this package is intentionally unexecuted project tracking, never learner-facing content.

## Test matrix

| ID | Verification | Required result |
|---|---|---|
| T01 | Source coverage | Exactly 64 scenes, nine modules, original ordering and full source mapping; no missing example, comparison, exercise, or supporting resource |
| T02 | Timing | Scene durations total 215 minutes; ten-minute break after Module 6; course total 225 minutes; no automatic navigation |
| T03 | Navigation | Prev/next, deep links, Home/End, Space reveal, module overview, search, bookmarks, reset, resume and fullscreen all operate |
| T04 | Mode separation | Projected mode hides notes and answer keys; presenter window synchronizes; explicit recovery; independent mode debrief after submission |
| T05 | Models | All hotspots, comparisons, branches and reveals work, support keyboard alternatives and accessible descriptions |
| T06 | Search | Broad query, exact error, aliases, refinement, filters, no results, wrong match and appropriate article selection produce meaningful outcomes |
| T07 | Reuse | Viewing alone does not link; applying requires applicability, verified outcome and relevant association; wrong links removable; multi-link only when genuinely relevant |
| T08 | Improve | Authorized confident fix saves revision; uncertain or unauthorized fix routes to actionable feedback; unsafe content follows verified procedure; no duplicate workaround |
| T09 | Create | Search precedes creation; distinguish reuse/improve/gap; preserve required fields and metadata; reject unauthorized actions and inappropriate audience; save, find and associate article |
| T10 | Information security | No secrets or unnecessary personal data; sanitize records and screenshots; distinguish audience and publication from confidence; no production writes |
| T11 | Unresolved cases | Work-in-progress and escalation paths do not imply confirmed resolution; existing handoff and closure rules preserved |
| T12 | Exercise state | Instructions, work, submit, debrief, retry and reset work; local data changes persist appropriately and restore baseline on reset |
| T13 | Assessment | All independent cases have expected evidence and rubrics; free-text review supports human assessment; no unjustified numerical pass threshold; no early answer reveal |
| T14 | Responsive design | 1920×1080, 1440×900, 1366×768 and 390×844; no clipped headings or important controls; no unnecessary main-canvas scrolling at standard presentation sizes |
| T15 | Accessibility | Keyboard-only completion, visible focus, logical tab order, names and roles, focus restoration, readable contrast, reduced motion, screen-reader feedback and alternatives to visual/drag-only tasks |
| T16 | Offline and reliability | Core runtime loads with internet disconnected on local static server; all local assets resolve; refresh resumes, state version changes recover safely; no uncaught browser errors |
| T17 | Brand and language | CIO tokens, semantic accents, concise headings without terminal punctuation, no em dashes in rendered copy, no generic AI wording, no placeholder content or inert controls |
| T18 | References | All required supporting materials complete, correct, accessible, printable where applicable and linked; verified local resources available |
| T19 | Institutional validation | Every applicable Y01–Y16 item verified with current evidence; no invented controls or policies, role-specific expectations tested |
| T20 | Full rehearsal | Instructor runs all nine modules, including tool switching, examples, exercises, debrief and break; audience view remains stable and usable |

## Scene verification procedure

For each scene, navigate directly to its stable ID; verify initial composition and exact intended meaning against the storyboard; execute every reveal and interaction in normal presentation and explore paths; open relevant details and verify source preservation; check facilitator notes and hidden answer states; test keyboard and reduced-motion behavior; inspect standard viewport and narrow layout; record scene-specific acceptance results and any associated global test evidence. Confirm navigation back and forward does not erase work unexpectedly.

## Test implementation guidance

Automate schema checks, scene uniqueness, timings, fixture references, local links, missing required fields, deterministic search and workflow logic. Use browser tests for navigation, reveal state, workspace actions, exercise lifecycle, keyboard controls, viewport overflow, offline runtime and presenter separation. Add a visual review for all 64 scenes; automated screenshots are evidence, not a substitute for evaluating readability or composition. Audit accessibility with automated checks plus manual keyboard, screen-reader and contrast review. WCAG 2.2 AA is the design target, not a conformance claim without assessment.

## Release gates

| Gate | Pass condition |
|---|---|
| G1 Curriculum | All 64 scene records verified; all source materials preserved; schedule and learning objectives accounted for |
| G2 Functionality | All relevant T03–T13 checks pass; every exercise has a working path and feedback; no inert controls |
| G3 Experience | T14–T17 pass with visual evidence and manual review; no placeholders, clipping or unintended answer exposure |
| G4 Resources | T18 pass; approved materials and printable resources complete |
| G5 Institutional readiness | All applicable release-register items verified; safe demonstrations rehearsed; no unresolved policy or permission dependency |
| G6 Operational readiness | Reproducible local run, offline core, full rehearsal, documented known issues and maintenance steps |

Any failed required gate blocks a York-ready release. Log issues in developer reports with severity, affected scenes, reproduction, owner, remediation and retest. Do not render failure notices as substitute learning content. Unresolved institutional inputs do not prevent completing independent software components, but do prevent declaring the complete institutional course ready. No public deployment or production modification without authorization.

## Handoff artifacts

Deliver working application and source files, approved local assets, source-to-scene coverage ledger, automated test commands and results, scene review evidence, resolved release register, known-issue and decision log, accessible learning resources, and a maintenance README. State explicitly what was implemented, what was verified, what remains blocked, and why. No invented pass counts, screenshots or test results.
