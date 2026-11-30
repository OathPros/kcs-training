# KCS Knowledge Worker Training / Scene-by-Scene Implementation Storyboard

**Scene implementation contract for the interactive HTML learning experience**

## 1. How to use this storyboard

| Document | Authority |
|---|---|
| `KCS_Knowledge_Worker_Training_Content_Outline.md` | Curriculum, original slide numbers, teaching points, examples, demonstrations, exercises and methodology references. |
| `KCS_Interactive_Digital_Learning_Design_Prompt.md` | Experience design, visual system, architecture, interaction conventions, accessibility and delivery requirements. |
| This storyboard | Concrete scene-level compositions, audience-facing copy, state changes, facilitation, fixtures and scene-level acceptance tests. |
| `KCS_Style_Guide.md` | Mandatory brand, language, layout and content integrity requirements. |
| `KCS_York_Halo_Release_Inputs.md` | Verified local configuration and release dependencies; never invent missing facts. |

Build exactly 64 numbered scenes across nine modules. Do not add unnumbered mandatory slides, merge scenes, replace exercises with explanatory text, or change the sequence. The scene titles below are the original titles; the **canvas headline** is the audience-facing editorial headline. Quoted canvas copy and labels are proposed final wording for implementation, not new institutional policy. The complete original slide section must remain accessible through the scene's detail layer, with facilitator instructions and answer keys in facilitator mode. Do not display the source section as a wall of text on the main canvas. Preserve source tables and examples verbatim in the detail layer, even when a visual transformation is used on the canvas.

The source curriculum specifies 3 hours 45 minutes including a break; use that schedule, not a compressed 90-minute interpretation. Timing is a suggested delivery allocation, not a navigation timer. The course is operational training, not certification. No real production data or live write integrations are required.

## 2. Shared implementation contract

- **Shell:** retain module name, scene title, scene number, progress, previous/next, module overview, fullscreen, details and notes. Use the design prompt's three modes and keyboard mappings. Use `#scene-01` through `#scene-64` as stable deep links. Space advances a reveal before advancing a scene; explicit Next moves to the next scene. Re-entering a scene restores progress unless the facilitator resets it. Inputs intercept typing/navigation shortcuts when focused.
- **Canvas:** use the CIO palette and semantic practice accents defined in the mandatory style guide (Capture `#AF0D1A`, Structure `#31566D`, Reuse `#176B52`, Improve `#9A5B12`); use labels and shapes as well as colour. Primary headlines and visuals carry the message. Use the dark canvas for major conceptual moments and warm white for reading, editing and simulations. Prefer editorial splits, purposeful diagrams, full-width comparisons and annotated documents; not uniform cards. All copy must wrap without clipping.
- **Reveals:** each numbered sequence below is a presenter-controlled reveal, not a timed animation. Non-essential exploration never blocks navigation. A scene with a simple composition may need only one reveal. All essential instructions are either in the initial view or explicitly exposed in the normal reveal path. Avoid gratuitous motion or required clicks for basic reading.
- **Details and notes:** each scene imports its exact source section by slide number. Use the detail panel for supporting teaching points, examples and reference material; use facilitator notes for demonstration steps, discussion prompts, expected answers, timing, and debrief. Exercise answers are hidden from the projected view until the facilitator selects **Reveal debrief**. In Explore mode, allow feedback after submission and retry. Do not use modal nesting.
- **Simulations:** all fictional interfaces carry a discreet persistent “Training workspace” label. Local deterministic data only, no backend, no real accounts, no actual technical operations. Search matches seeded keywords and aliases, supports filter and reset, and displays a no-results state. Article views, edits, flags, links, statuses, and ticket completion update local state; visibly confirm successful saves. Each exercise has instruction, working, submission and debrief states, plus reset. Never imply that mock controls represent actual tool buttons.
- **Accessibility:** keyboard alternatives for all diagrams and classification actions, explicit state labels, screen-reader descriptions, visible focus, reduced motion, accessible feedback, responsive layouts and sufficient contrast. Use select-to-classify as the baseline instead of requiring drag-and-drop.
- **Local configuration:** actual tool navigation/screenshots, approved content standard and fields, naming, metadata, states, audience, roles and permissions, publication, feedback, duplicates, escalation and closure rules, coach contacts and measurement policy must be supplied by the organization. Store these centrally. Record absent values in the developer-only release input register. Implement complete standalone fictional exercises, but do not release institutional instruction until required local values have been verified. Never render a placeholder or guessed production button. Required safety and permission rules must still be taught. Keep organization-specific mappings distinct from generic KCS concepts.

## 3. Reusable components (build once, adapt per scene)

| ID | Component | Core behavior | Scenes using it |
|---|---|---|---|
| `network` | Collective knowledge network | Nodes for agents, tickets, articles; reveal capture, reuse, improvement and shared learning; no fictional statistics. | 1, 3–4, 6, 8, 13, 59, 64 |
| `double-loop` | Double Loop explorer | Nested Solve and Evolve loops around shared knowledge; select loops and practices, reset to overview. Practices are not sequential. | 10–12, 60 |
| `workflow` | Ticket workflow | Branching search/evaluate/reuse/improve/create and resolve/link/close; loop back to search; highlight current stage; persistent course-wide reference. | 14, 18, 22–23, 30–32, 47, 51–54, 58, 63 |
| `decision` | Knowledge decision engine | Contextual choices, consequences and reasoning; distinguishes reuse, improve, create, flag and continue investigating. | 21, 26, 29–31, 46–48, 55–57 |
| `workspace` | Virtual ticket workspace | Ticket, findings, search, article reader/editor, action history, linked knowledge, resolution confirmation; use same layout throughout. | 15–17, 19–24, 25, 28–29, 32, 44–45, 51–54, 57 |
| `article` | Article anatomy explorer | One persistent article document with six independently selectable sections; field-specific highlights, comparisons, editing and review. | 27, 33–45, 49–50 |
| `maturation` | Knowledge maturation model | Context-driven states and audience/permission overlays; no mandatory linear path or implied external publication. | 46–48, 52–54, 59 |
| `comparison` | Comparison canvas | Aligned statements/documents with contextual highlights and accessible toggle; retain full comparison in Details. | 7, 17, 21, 27, 33, 36, 42, 43, 60 |
| `exercise` | Exercise controller | Instructions, interactive work, submit, independent review or presenter reveal, retry/reset; deterministic feedback, no leaderboard. | 5, 24, 29, 31, 45, 50, 55–57, 63 |

## 4. Storyboard notation

Every scene specifies type and time, objective, exact initial/reveal copy (quoted strings), layout and component, interaction and state, facilitator delivery, and a testable exit condition. The source's full detail and original numbering apply to every scene, even where not repeated below. Suggested times are in minutes and include discussion or tool switching where appropriate.



---

# Module 1 / Introduction to KCS

**Scenes 1–8 · 15 minutes**


## Scene 01 / Welcome to KCS

**Type:** Opening · **Time:** 2 min · **ID:** `scene-01`

**Learning objective:** Understand the purpose of the training and why it changes daily work.

**Canvas headline:** Solve today, help the next person

**Audience-facing copy and visual labels:** “Knowledge-Centered Service (KCS)” · “A new way of working with knowledge in our ticketing environment.” · “Search. Reuse. Improve. Capture.”

**Composition and assets:** Dark full-bleed network: one requestor ticket at left, one agent at centre, shared article and three other agents at right; no decorative background.

**Interaction and reveal sequence:** Reveal 1: agent resolves ticket. Reveal 2: reusable article enters shared knowledge. Reveal 3: other agents reuse it; show the four action words. No counters.

**Facilitator notes and delivery:** Introduce the methodology and new tool together; explain each person's role, and promise practical ability by the end.

**Acceptance test:** Final state shows both immediate resolution and benefit to the next agent; all four action words are legible.

**Source mapping:** Curriculum Slide 1 / Welcome to KCS. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 02 / Learning objectives

**Type:** Orientation · **Time:** 2 min · **ID:** `scene-02`

**Learning objective:** Recognize the competencies the course develops.

**Canvas headline:** What you'll be able to do

**Audience-facing copy and visual labels:** “Understand KCS” · “Work with knowledge in tickets” · “Search, evaluate, reuse and link” · “Improve or flag” · “Create usable knowledge” · “Navigate the tool”

**Composition and assets:** Wide horizontal course journey with six labeled milestones grouped under Understand / Practise / Apply, not a numbered workflow.

**Interaction and reveal sequence:** Reveal each group; selecting a milestone opens its corresponding objectives and module references in Details. No mandatory interaction.

**Facilitator notes and delivery:** Explain the training is not certification; read the concrete competencies and emphasize independent operation.

**Acceptance test:** All nine source objectives are mapped to the six labels and reachable; no competency is omitted.

**Source mapping:** Curriculum Slide 2 / Learning objectives. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 03 / The problems we are trying to solve

**Type:** Discussion · **Time:** 3 min · **ID:** `scene-03`

**Learning objective:** Recognize duplicated effort and fragmented knowledge as operational problems.

**Canvas headline:** Where does the answer live

**Audience-facing copy and visual labels:** “Tickets” · “Documents” · “Chats” · “Personal notes” · “Experienced colleagues” · “Where do you go when you don't know?”

**Composition and assets:** Fragmented network: three agents face the same issue; disconnected information sources occupy the far side. Warm white canvas.

**Interaction and reveal sequence:** Reveal scattered sources; then highlight each agent independently repeating investigation; selecting source labels exposes issues such as outdated or inaccessible answers and lost context.

**Facilitator notes and delivery:** Ask the source discussion question. Draw out repeated investigation, inconsistency, reliance on experts, onboarding and information loss; no invented cost or time figures.

**Acceptance test:** All source pain points are in detail; final canvas shows separate duplicated work without suggesting fabricated metrics.

**Source mapping:** Curriculum Slide 3 / The problems we are trying to solve. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 04 / What is KCS?

**Type:** Concept · **Time:** 2 min · **ID:** `scene-04`

**Learning objective:** Define KCS as knowledge work embedded in problem solving.

**Canvas headline:** What is KCS

**Audience-facing copy and visual labels:** “Knowledge-Centered Service” · “Solve the immediate issue while making it easier for the next person to solve a similar issue.”

**Composition and assets:** Reuse network in a single before/after transformation: ticket resolution yields a shared article; a future ticket reuses it.

**Interaction and reveal sequence:** Reveal the solved ticket, capture a reusable discovery, then show review and improvement on subsequent reuse. Final definition stays visible.

**Facilitator notes and delivery:** Distinguish methodology from software; explain shared asset, by-product of work, continuous improvement.

**Acceptance test:** Learners see creation and reuse as part of service delivery, not an isolated documentation phase.

**Source mapping:** Curriculum Slide 4 / What is KCS?. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 05 / What KCS is not

**Type:** Knowledge check · **Time:** 2 min · **ID:** `scene-05`

**Learning objective:** Recognize what KCS is not.

**Canvas headline:** KCS is not a documentation project

**Audience-facing copy and visual labels:** “A new tool alone?” · “Write an article for every ticket?” · “Only when there is spare time?” · “Knowledge work during resolution?”

**Composition and assets:** One large statement at a time with two response choices “KCS” / “Not KCS”; statement remains legible.

**Interaction and reveal sequence:** Four statements initially unanswered. Select response, record choice, reveal reasoning on cue; include all nine misconceptions in Details. Correct responses: Not KCS, Not KCS, Not KCS, KCS.

**Facilitator notes and delivery:** Ask for quick group votes; emphasize no article-count target and no perfection requirement.

**Acceptance test:** No automatic answer reveal in presentation mode; reasons explain why and link to the source misconceptions.

**Source mapping:** Curriculum Slide 5 / What KCS is not. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 06 / Why we are adopting KCS

**Type:** Interactive explanation · **Time:** 2 min · **ID:** `scene-06`

**Learning objective:** Connect KCS to outcomes for agents, requestors and the organization.

**Canvas headline:** Who benefits from shared knowledge

**Audience-facing copy and visual labels:** “Agents / less repeated work” · “Requestors / more consistent answers” · “Organization / knowledge that stays”

**Composition and assets:** Three branches from shared knowledge, each with a stakeholder label and a short outcome.

**Interaction and reveal sequence:** Reveal branches on cue; select each stakeholder to show its full source benefits, including future self-service, onboarding and recurring problems.

**Facilitator notes and delivery:** Discuss expected outcomes rather than guarantees; connect benefits to staff experience.

**Acceptance test:** Each stakeholder exposes all source benefits without numerical promises.

**Source mapping:** Curriculum Slide 6 / Why we are adopting KCS. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 07 / From traditional support to KCS

**Type:** Comparison · **Time:** 1 min · **ID:** `scene-07`

**Learning objective:** Contrast traditional support and KCS behaviours.

**Canvas headline:** Same ticket, different way of working

**Audience-facing copy and visual labels:** “Solve the ticket” versus “Solve the ticket and improve collective knowledge”

**Composition and assets:** Two aligned lanes showing the same ticket in traditional support and KCS; first row large, seven additional pairs below via progressive replacement.

**Interaction and reveal sequence:** Reveal pairs in groups: search/ask/document; ownership/maintenance; demand/output. Toggle “All comparisons” opens original eight-row table.

**Facilitator notes and delivery:** Avoid portraying existing staff as doing poor work; identify what will change.

**Acceptance test:** All eight pairs are available verbatim; the contrast distinguishes anticipated documentation from demand-driven knowledge.

**Source mapping:** Curriculum Slide 7 / From traditional support to KCS. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 08 / Your role as a knowledge worker

**Type:** Recap · **Time:** 1 min · **ID:** `scene-08`

**Learning objective:** Accept responsibility as both consumer and contributor.

**Canvas headline:** Knowledge is part of the job

**Audience-facing copy and visual labels:** “Use what others know. Leave useful knowledge for others.” · “Work within your permissions.”

**Composition and assets:** Agent in the centre of network with two labeled directions “Consume” and “Contribute”; coaching connection appears alongside.

**Interaction and reveal sequence:** Reveal search/reuse on Consume, improve/capture on Contribute, then permission/coaching guidance.

**Facilitator notes and delivery:** Emphasize team success, not individual queue counts; transition to methodology.

**Acceptance test:** Both roles and permission guardrail remain visible; original role expectations are accessible.

**Source mapping:** Curriculum Slide 8 / Your role as a knowledge worker. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 2 / The KCS methodology

**Scenes 9–13 · 15 minutes**


## Scene 09 / The core KCS principles

**Type:** Concept · **Time:** 3 min · **ID:** `scene-09`

**Learning objective:** Explain the four KCS principles and their effect on work.

**Canvas headline:** Four principles guide our decisions

**Audience-facing copy and visual labels:** “Abundance / sharing increases value” · “Create value / outcomes over volume” · “Demand driven / respond to real needs” · “Trust / empower demonstrated competency”

**Composition and assets:** Four sectors around shared knowledge; each is a labeled selectable SVG region.

**Interaction and reveal sequence:** Reveal one principle at a time; each opens a practical example: reuse across agents, useful correction rather than count, new ticket demand, edit within competency. Return to overview.

**Facilitator notes and delivery:** Explain collective ownership and accountability; invite a staff example of demand-driven work.

**Acceptance test:** Each principle has a correct definition and example; trust is not unrestricted access.

**Source mapping:** Curriculum Slide 9 / The core KCS principles. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 10 / The KCS Double Loop

**Type:** Signature model · **Time:** 4 min · **ID:** `scene-10`

**Learning objective:** Distinguish Solve Loop from Evolve Loop and see their relationship.

**Canvas headline:** Two loops, one learning system

**Audience-facing copy and visual labels:** “Solve Loop / individual interactions” · “Evolve Loop / organizational learning and improvement” · “Shared knowledge”

**Composition and assets:** Dark SVG: inner Solve Loop surrounding shared knowledge, outer Evolve Loop enclosing it; four practice nodes connect to knowledge, outer path connects patterns to service/process/knowledge improvements and back.

**Interaction and reveal sequence:** Reveal Solve Loop, practices, shared knowledge, Evolve Loop, feedback. Select each loop or node to show purpose and example; “Overview” restores model. No sequence arrows among four practices.

**Facilitator notes and delivery:** Walk from a single ticket to recurring demand, then improvements that help future tickets; frontline emphasis on Solve Loop.

**Acceptance test:** Both loops and feedback remain understandable with motion off; four practices are not a prescribed sequence.

**Source mapping:** Curriculum Slide 10 / The KCS Double Loop. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 11 / The four Solve Loop practices

**Type:** Signature model · **Time:** 3 min · **ID:** `scene-11`

**Learning objective:** Understand Capture, Structure, Reuse and Improve as interrelated practices.

**Canvas headline:** Four practices in one workflow

**Audience-facing copy and visual labels:** “Select a practice to explore how it fits into your work.” · “Not four strictly sequential steps.”

**Composition and assets:** Use exact radial dark-canvas example from design prompt: Capture top, Structure right, Reuse bottom, Improve left; practice colours and central Solve Loop.

**Interaction and reveal sequence:** Default Reuse selected. Selection highlights connector and updates contextual headline/explanation/example from design prompt; facilitator can cycle all four without leaving scene.

**Facilitator notes and delivery:** Explain each using the source definitions; emphasize searching early and multiple practices per ticket.

**Acceptance test:** All four controls update text and focus state; default Reuse; no automatic linear progression.

**Source mapping:** Curriculum Slide 11 / The four Solve Loop practices. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 12 / The key KCS behaviours

**Type:** Interactive explanation · **Time:** 3 min · **ID:** `scene-12`

**Learning objective:** Recall seven behaviours and apply them to everyday tasks.

**Canvas headline:** Seven behaviours to practise

**Audience-facing copy and visual labels:** “Search early, search often” · “Reuse is review” · “Flag it or fix it” · “Capture in the moment” · “Capture the requestor's context” · “Sufficient to solve” · “Collective ownership”

**Composition and assets:** Vertical typographic index beside a persistent ticket excerpt; active behaviour reveals one annotated action in the excerpt.

**Interaction and reveal sequence:** Select or reveal one behaviour at a time. Use the fictional VPN case: search on symptom, review prerequisites, flag ambiguity, capture error, retain user words, verify instructions, share article.

**Facilitator notes and delivery:** Explain each behaviour with the matching example; highlight that the seven are not a prescribed order.

**Acceptance test:** Seven distinct behaviours and examples are present; no unsupported action is implied.

**Source mapping:** Curriculum Slide 12 / The key KCS behaviours. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 13 / The knowledge mindset

**Type:** Concept recap · **Time:** 2 min · **ID:** `scene-13`

**Learning objective:** Move from individual expertise to collective problem solving.

**Canvas headline:** What we know grows through use

**Audience-facing copy and visual labels:** “Share what you know. Use what others know. Improve what can be better.”

**Composition and assets:** Network with one article evolving from initial text to a clarified article and several agents reusing it.

**Interaction and reveal sequence:** Reveal original, reuse, correction and future use; select a revision to see why useful knowledge matters more than polish.

**Facilitator notes and delivery:** Normalize editing others' articles, collaboration, reporting gaps and avoiding personal duplicate versions.

**Acceptance test:** Article improvement is qualitative, no fake measures; all mindset points accessible.

**Source mapping:** Curriculum Slide 13 / The knowledge mindset. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 3 / KCS in our ticketing workflow

**Scenes 14–17 · 20 minutes**


## Scene 14 / The new ticket-handling workflow

**Type:** Signature workflow · **Time:** 6 min · **ID:** `scene-14`

**Learning objective:** Locate knowledge activities in the ticket lifecycle.

**Canvas headline:** Knowledge work inside ticket work

**Audience-facing copy and visual labels:** “Understand and capture” · “Search” · “Relevant knowledge?” · “Reuse and review / Investigate and re-search” · “Confirm resolution” · “Link” · “Close”

**Composition and assets:** Wide branching SVG using source Mermaid topology; use two lanes for existing knowledge and gap, reunite at resolution; visible return connection to search.

**Interaction and reveal sequence:** Reveal initial ticket, search, branches, resolution and link/close. Stage click opens purpose and example; show re-search during investigation and fix/flag as needed; persistent workflow reference remains accessible in later scenes.

**Facilitator notes and delivery:** Emphasize illustrative, non-rigid workflow; normal escalation/ownership remains applicable. Explain linking after contribution to resolution.

**Acceptance test:** All original stages present; no link requirement for irrelevant articles; re-search loop visible; model accessible by keyboard.

**Source mapping:** Curriculum Slide 14 / The new ticket-handling workflow. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 15 / Introducing our new knowledge tool

**Type:** Live demo · **Time:** 8 min · **ID:** `scene-15`

**Learning objective:** Locate knowledge features and return to a ticket independently.

**Canvas headline:** Meet your new knowledge tool

**Audience-facing copy and visual labels:** “Open a ticket” · “Find knowledge” · “Read article details” · “Check available actions” · “Return to your ticket”

**Composition and assets:** Warm white workspace schematic with ticket pane, search/results pane and article detail. Use approved screenshot only if supplied.

**Interaction and reveal sequence:** Hotspots highlight each area; button “Live demonstration” changes to a pause state with return instruction, retaining scene and reveal state. In Explore mode use the generic workspace, not fabricated production UI.

**Facilitator notes and delivery:** Follow original navigation demo steps, including standalone interface if applicable, suggested articles where available, status/audience/metadata, create/edit/feedback and permissions. Use controlled records. Return to scene after showing actual tool.

**Acceptance test:** All demo steps in notes; no simulated screen presented as actual production; resume restores state.

**Source mapping:** Curriculum Slide 15 / Introducing our new knowledge tool. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 16 / Understanding the issue before searching

**Type:** Interactive explanation · **Time:** 3 min · **ID:** `scene-16`

**Learning objective:** Gather sufficient issue context before search.

**Canvas headline:** Understand before you search

**Audience-facing copy and visual labels:** “VPN not working” → “VPN disconnects immediately after connecting on Windows 11 following a password change.”

**Composition and assets:** Large incoming email excerpt; three annotations “Symptom”, “Environment”, “Circumstance” appear in the improved description.

**Interaction and reveal sequence:** Reveal question “What happens?”, “On what system?”, “What changed?” then highlight resulting context; keep source before/after exact. Select each annotation for its meaning.

**Facilitator notes and delivery:** Discuss reading emailed tickets as well as calls; distinguish observations from assumed cause and clarify intended outcome.

**Acceptance test:** The original example appears verbatim; annotations identify symptom, OS and trigger without asserting cause.

**Source mapping:** Curriculum Slide 16 / Understanding the issue before searching. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 17 / Ticket information versus knowledge information

**Type:** Comparison · **Time:** 3 min · **ID:** `scene-17`

**Learning objective:** Separate individual ticket history from reusable knowledge.

**Canvas headline:** A ticket is not a knowledge article

**Audience-facing copy and visual labels:** “Ticket / record of this event” · “Article / resource for future events”

**Composition and assets:** Two document panes with a ticket excerpt and structured reusable article; below, extract chips for symptoms, environment, resolution, identity, timestamp and communications.

**Interaction and reveal sequence:** Reveal matching content; choose “Keep in ticket”, “Reuse in article”, or “Both if relevant” for each chip. Debrief highlights reusable facts and removed personal data; full source comparison in Details.

**Facilitator notes and delivery:** Preserve required ticket documentation; do not copy ticket notes wholesale; generalize technical context and strip sensitive details.

**Acceptance test:** Personal identifiers never migrate into article; both records retain their distinct purposes and all seven comparison rows accessible.

**Source mapping:** Curriculum Slide 17 / Ticket information versus knowledge information. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 4 / Reusing existing knowledge

**Scenes 18–24 · 25 minutes**


## Scene 18 / Search early, search often

**Type:** Interactive explanation · **Time:** 3 min · **ID:** `scene-18`

**Learning objective:** Recognize when to search and re-search.

**Canvas headline:** Search is not a one-time event

**Audience-facing copy and visual labels:** “Search when you understand the issue.” · “Search again when the facts change.” · “Search before creating.”

**Composition and assets:** Workflow zoom into three moments: initial issue, discovered error, newly understood environment; search pulses at each moment.

**Interaction and reveal sequence:** Reveal moments sequentially, updating sample query from “VPN disconnects” to “VPN disconnects password change” to “VPN Windows 11 saved credentials”. Final reveal shows that failed search is not proof of a gap.

**Facilitator notes and delivery:** Explain search as investigation aid, not a last resort; ask when participants typically search now.

**Acceptance test:** Three searches appear in context, not three arbitrary repeated searches.

**Source mapping:** Curriculum Slide 18 / Search early, search often. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 19 / How to search effectively

**Type:** Search simulation · **Time:** 4 min · **ID:** `scene-19`

**Learning objective:** Construct and refine useful search terms.

**Canvas headline:** Search the symptom, not the ticket number

**Audience-facing copy and visual labels:** “Start with the requestor's words.” · “Add meaningful context.” · “Broaden or refine.”

**Composition and assets:** Workspace search bar and three example articles from fixture V; requestor email to left, results to right.

**Interaction and reveal sequence:** Initial query “VPN not working” returns broad results. Enter terms or choose sample queries; “VPN disconnects after password change” surfaces the matching article; Windows 11 filter narrows; clear filter broadens; no-result guidance offers synonyms. Show matched fields; search does not automatically select article.

**Facilitator notes and delivery:** Explain product names, exact errors, alternative language, abbreviations and filter tradeoffs; demonstrate why ticket number alone is poor.

**Acceptance test:** Query and filter changes actually update results; empty search state and reset work; relevance remains a learner decision.

**Source mapping:** Curriculum Slide 19 / How to search effectively. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 20 / Searching: live tool demonstration

**Type:** Live demo · **Time:** 5 min · **ID:** `scene-20`

**Learning objective:** Perform search and refine results in the actual tool.

**Canvas headline:** Watch a search evolve

**Audience-facing copy and visual labels:** “Initial description” · “Suggested results, where available” · “Refined query” · “Compare articles”

**Composition and assets:** Large search journey strip above the generic workspace preview; no fake screenshot. Live demo pause/resume control.

**Interaction and reveal sequence:** Presenter reveals a before/after query and then pauses for actual demonstration; explore fallback supports same searches, filters, open/compare results.

**Facilitator notes and delivery:** Run source demo on controlled ticket, including suggested results if available, filters on/off, add product/error, open similar results, identify best match, re-search with new info. If suggested results unavailable, use manual search and explain limitation.

**Acceptance test:** Notes contain all steps and fallback; no unverified search behavior described as live; resume returns here.

**Source mapping:** Curriculum Slide 20 / Searching: live tool demonstration. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 21 / Evaluating whether an article is relevant

**Type:** Decision exercise · **Time:** 4 min · **ID:** `scene-21`

**Learning objective:** Evaluate relevance rather than trusting result rank.

**Canvas headline:** The first result is not always right

**Audience-facing copy and visual labels:** “Match the issue, environment and resolution.” · “Check confidence, prerequisites and authorization.”

**Composition and assets:** Ticket at left, two article previews at right: V1 VPN disconnect after password change (Windows 11) and V2 VPN setup (new device); selectable comparison rows for symptom, environment, prerequisite, resolution, status.

**Interaction and reveal sequence:** Click article to highlight matches/mismatches; select applicable article then reveal feedback. V1 fits symptoms/environment but approved credential-removal procedure is required before acting; V2 addresses setup, not this issue.

**Facilitator notes and delivery:** Cover versions, warnings, status and competence; do not equate validated with universally applicable.

**Acceptance test:** Correct choice justified by matching conditions, not ordering; safety caveat stays visible.

**Source mapping:** Curriculum Slide 21 / Evaluating whether an article is relevant. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 22 / Applying existing knowledge

**Type:** Interactive walkthrough · **Time:** 3 min · **ID:** `scene-22`

**Learning objective:** Apply applicable knowledge and verify outcome.

**Canvas headline:** Reuse means apply and verify

**Audience-facing copy and visual labels:** “Understand → Apply safely → Confirm outcome → Review” · “If it doesn't work, keep investigating.”

**Composition and assets:** Ticket workflow zoom: selected article, action, requestor response and review branch; small visible safety strip.

**Interaction and reveal sequence:** Reveal read article, apply approved procedure, choose outcome “Resolved” or “Not resolved”. Resolved highlights review; not resolved loops back to investigate/search; choose share only if audience permits.

**Facilitator notes and delivery:** Explain communication adaptation, accessible knowledge, normal security controls, verification and potential improvement.

**Acceptance test:** Failure never closes ticket or implies successful resolution; share and link remain distinct.

**Source mapping:** Curriculum Slide 22 / Applying existing knowledge. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 23 / Linking knowledge to tickets

**Type:** Live demo + concept · **Time:** 3 min · **ID:** `scene-23`

**Learning objective:** Link knowledge that contributed to resolution.

**Canvas headline:** Viewing is not linking

**Audience-facing copy and visual labels:** “View / read knowledge” · “Share / send appropriate knowledge” · “Link / record the contribution to resolution”

**Composition and assets:** One ticket and one article with three distinguishable connection states, then ticket association list.

**Interaction and reveal sequence:** Reveal each action; link V1 in training workspace, verify association, unlink wrong V2, replace with correct association; multiple genuine links supported without duplicates.

**Facilitator notes and delivery:** Demonstrate actual link, verify saved association, remove/replace incorrect link; explain why irrelevant linking distorts insights.

**Acceptance test:** Link list changes and persists on save; viewing/sharing do not implicitly link in generic simulation; if production differs, explain approved behavior in demo.

**Source mapping:** Curriculum Slide 23 / Linking knowledge to tickets. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 24 / Practical exercise: Search, reuse and link

**Type:** Practical exercise · **Time:** 3 min · **ID:** `scene-24`

**Learning objective:** Search, evaluate, reuse and link the correct article.

**Canvas headline:** Your turn: resolve an access ticket

**Audience-facing copy and visual labels:** “Find the applicable article. Explain your choice. Describe the resolution. Link what you used.”

**Composition and assets:** Full workspace with fixture A; no answer highlighted; ticket, query, results, article details, outcome and link list.

**Interaction and reveal sequence:** Instruction → work → Submit → debrief. Search and compare A1/A2/A3; select A1, describe approved support route, confirm simulated outcome and link A1. Reject irrelevant links. Debrief compares evidence and query terms; reset available.

**Facilitator notes and delivery:** Ask what made article easier or harder to find; allow pairs or independent work as delivery permits.

**Acceptance test:** Submission records query, selection, reasoning, resolution and association; A1 with relevant evidence passes; no answer before reveal.

**Source mapping:** Curriculum Slide 24 / Practical exercise: Search, reuse and link. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 5 / Improving existing knowledge

**Scenes 25–29 · 20 minutes**


## Scene 25 / Reuse is review

**Type:** Interactive review · **Time:** 4 min · **ID:** `scene-25`

**Learning objective:** Assess article quality whenever it is used.

**Canvas headline:** Reuse is review

**Audience-facing copy and visual labels:** “Does it work? Does it make sense? Could the next agent use it?”

**Composition and assets:** Readable A1-style article with annotations on title, issue, environment, instructions and verification; compare an unchanged correct article with a meaningful gap.

**Interaction and reveal sequence:** Reveal quality lenses accuracy, clarity, context, completeness, currency, findability and reuse. Toggle “No meaningful change” vs “Missing prerequisite”; only latter requires action.

**Facilitator notes and delivery:** Review source questions; explain review does not mean edit every time.

**Acceptance test:** A correct sufficient article may be reused unchanged; visible gap triggers decision not forced edit.

**Source mapping:** Curriculum Slide 25 / Reuse is review. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 26 / Flag it or fix it

**Type:** Decision model · **Time:** 4 min · **ID:** `scene-26`

**Learning objective:** Choose fix or flag based on confidence and authorization.

**Canvas headline:** Flag it or fix it

**Audience-facing copy and visual labels:** “Confident in the correction?” · “Authorized to edit?” · “Fix it / Flag it” · “Escalate high-risk content promptly.”

**Composition and assets:** Decision engine with two distinct yes/no gates and two outcome paths; example article at left.

**Interaction and reveal sequence:** Select confidence then permission. Yes/yes → fix, save, verify; any no → flag with actionable feedback. Unsafe content presents explicit escalation guidance. Reset returns gates; don't create duplicate workaround.

**Facilitator notes and delivery:** Explain what specific actionable feedback looks like, and why uncertainty is a reason to flag rather than guess.

**Acceptance test:** All four combinations resolve correctly; safety/escalation guardrail visible; no duplicate option.

**Source mapping:** Curriculum Slide 26 / Flag it or fix it. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 27 / What meaningful improvement looks like

**Type:** Comparison · **Time:** 4 min · **ID:** `scene-27`

**Learning objective:** Identify meaningful improvements that improve reuse.

**Canvas headline:** Small changes can make knowledge more useful

**Audience-facing copy and visual labels:** “Improve findability.” · “Improve applicability.” · “Improve usability.” · “Correct verified errors.”

**Composition and assets:** One article with inline before/after diff; selectable change list, not cards.

**Interaction and reveal sequence:** Cycle through source improvement types: add error, requestor terms, clarify step, update navigation, prerequisite, environment, verified correction, diagnostic step, remove irrelevant text, title/format. Show concrete examples in fixture B; only selected diff highlighted.

**Facilitator notes and delivery:** Explain benefit of each change; ask which gap would cause another ticket or failed search.

**Acceptance test:** All ten types accessible; before/after visibly differ; no fabricated production instruction.

**Source mapping:** Curriculum Slide 27 / What meaningful improvement looks like. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 28 / Improving knowledge: live tool demonstration

**Type:** Live demo · **Time:** 5 min · **ID:** `scene-28`

**Learning objective:** Edit or flag existing knowledge using permitted actions.

**Canvas headline:** Watch knowledge improve in the tool

**Audience-facing copy and visual labels:** “Open → Review → Edit or flag → Save → Return to ticket”

**Composition and assets:** Workspace with version comparison and feedback panel; pause state for actual demonstration.

**Interaction and reveal sequence:** Demo fallback edits B1 error alias, previews/saves with before/after history; then flags B2 uncertain step and shows local training feedback confirmation.

**Facilitator notes and delivery:** Follow source steps: show editable fields, preview if supported, lifecycle, version/audit if available, feedback and routing, return to ticket. Use authorized controlled records.

**Acceptance test:** All notes steps present; local save/flag confirmation distinct; production routing not invented.

**Source mapping:** Curriculum Slide 28 / Improving knowledge: live tool demonstration. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 29 / Practical exercise: Fix or flag

**Type:** Practical exercise · **Time:** 3 min · **ID:** `scene-29`

**Learning objective:** Choose fix or flag and verify submission.

**Canvas headline:** Choose the right action

**Audience-facing copy and visual labels:** “A: Missing common error” · “B: Suspected incorrect instruction” · “C: No editing permission”

**Composition and assets:** Three scenarios shown one at a time in workspace, fixture B; confidence/permission facts visible.

**Interaction and reveal sequence:** A: confident and allowed, add exact error and save. B: unsure, flag with suspected step and uncertainty. C: correction known but no edit access, flag with proposed change. Submit reasoning and saved action; reveal explanation by case.

**Facilitator notes and delivery:** Compare decisions; reinforce specific feedback and no duplication; verify results.

**Acceptance test:** Each case records action, reason and saved revision/flag; permission gate disables editing for C with explanation.

**Source mapping:** Curriculum Slide 29 / Practical exercise: Fix or flag. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 6 / Capturing and structuring new knowledge

**Scenes 30–45 · 45 minutes**


## Scene 30 / When should I create a new article?

**Type:** Decision model · **Time:** 3 min · **ID:** `scene-30`

**Learning objective:** Recognize when a new article adds reusable value.

**Canvas headline:** Create only when a real gap remains

**Audience-facing copy and visual labels:** “Reusable discovery?” · “Already covered?” · “Can existing knowledge be improved?”

**Composition and assets:** Decision engine as three large gates beside one article/search context.

**Interaction and reveal sequence:** Reveal gates; no reusable value → no article; appropriate existing → reuse; adaptable existing → improve/flag; remaining reusable gap → create if authorized. Sensitive info → exclude/restrict under local policy; investigate if uncertain.

**Facilitator notes and delivery:** Discuss distinct resolutions and materially different environments; search first, no personal-only variants.

**Acceptance test:** Every source create/do-not-create criterion mapped to a branch or detail; no unconditional creation.

**Source mapping:** Curriculum Slide 30 / When should I create a new article?. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 31 / Improve or create?

**Type:** Decision practice · **Time:** 3 min · **ID:** `scene-31`

**Learning objective:** Choose reuse, improve, create or flag across realistic variations.

**Canvas headline:** Reuse, improve or create

**Audience-facing copy and visual labels:** “Same problem, same solution?” · “Useful new context?” · “Different verified solution?”

**Composition and assets:** One situation at a time from the original eight-row decision table; horizontal labeled actions and contextual reasoning.

**Interaction and reveal sequence:** Reveal first example, then select actions for all rows. Expected: reuse; improve; improve; improve; consider create; create; flag; reuse/reference per local standard. “Consider create” feedback asks for applicability and duplicate checks.

**Facilitator notes and delivery:** Discuss edge cases and judgment, including maintained external resources and restricted edits.

**Acceptance test:** All eight exact situations and answers preserved; distinct resolution is not automatically a new article.

**Source mapping:** Curriculum Slide 31 / Improve or create?. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 32 / Capture knowledge in the moment

**Type:** Interactive transformation · **Time:** 3 min · **ID:** `scene-32`

**Learning objective:** Capture facts and discoveries during work rather than afterward.

**Canvas headline:** Capture while the context is fresh

**Audience-facing copy and visual labels:** “Request → Search → Findings → Confirmed resolution” · “Capture useful details as they emerge.”

**Composition and assets:** Two aligned columns: ticket timeline and growing article draft; issue, environment and resolution fields populated progressively from the seeded ticket.

**Interaction and reveal sequence:** Reveal requestor words, exact search terms, troubleshooting discovery, colleague input, confirmed resolution; each moves reusable facts into article draft while ticket history stays intact.

**Facilitator notes and delivery:** Contrast end-of-day recall with live capture; WIP rules depend on approved workflow.

**Acceptance test:** Information enters appropriate article fields at the moment it is learned; no invented cause or resolution before verification.

**Source mapping:** Curriculum Slide 32 / Capture knowledge in the moment. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 33 / Capturing the requestor's context

**Type:** Comparison · **Time:** 3 min · **ID:** `scene-33`

**Learning objective:** Distinguish requestor language from technical responder understanding.

**Canvas headline:** Write in the language people search

**Audience-facing copy and visual labels:** “Requestor: My VPN keeps disconnecting.” · “Responder: Outdated stored credentials.” · “Both matter. Put them in the right fields.”

**Composition and assets:** Two aligned speech/text columns feeding Issue and Cause/technical understanding areas of one article.

**Interaction and reveal sequence:** Reveal the four source pairs (email, screen, report, VPN). Select each side to highlight likely article field; remind cause requires verification.

**Facilitator notes and delivery:** Discuss symptoms, intended outcomes, alternative terminology and error messages; don't replace symptoms with diagnosis.

**Acceptance test:** All four original pairs available; technical causes labeled as verified only when evidence exists.

**Source mapping:** Curriculum Slide 33 / Capturing the requestor's context. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 34 / What is a KCS article?

**Type:** Concept · **Time:** 2 min · **ID:** `scene-34`

**Learning objective:** Define an independently reusable KCS article.

**Canvas headline:** Knowledge that stands on its own

**Audience-facing copy and visual labels:** “Issue + applicable context + usable resolution” · “A shared resource that can evolve.”

**Composition and assets:** One article page lifts away from its source ticket, with identifiers visibly remaining behind.

**Interaction and reveal sequence:** Reveal issue/context, answer/workaround, structure, shared ownership and evolution; article remains readable independently.

**Facilitator notes and delivery:** Explain what distinguishes article from a particular ticket or personal note.

**Acceptance test:** Final document has sufficient context to stand independently; source detail covers all eight points.

**Source mapping:** Curriculum Slide 34 / What is a KCS article?. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 35 / Our KCS article structure

**Type:** Signature model · **Time:** 4 min · **ID:** `scene-35`

**Learning objective:** Understand generic article fields and their purposes.

**Canvas headline:** Anatomy of a KCS article

**Audience-facing copy and visual labels:** “Title” · “Issue” · “Environment” · “Resolution” · “Cause (if known)” · “Attributes”

**Composition and assets:** Large article document (fixture V) on left; active field detail in right column; use consistent typography and distinct field focus, not six separate cards.

**Interaction and reveal sequence:** Default Title selected. Each section reveals purpose, what belongs/doesn't, good/poor example and relevant content standard. Mandatory/conditional status derived from local configuration; generic template clearly marked illustrative.

**Facilitator notes and delivery:** Explain how structure supports findability, applicability, usability, accuracy and confidence; show actual template only when supplied.

**Acceptance test:** Six fields interactive, accessible, and mapped to correct source purpose; no claim that generic fields are exact production fields.

**Source mapping:** Curriculum Slide 35 / Our KCS article structure. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 36 / Writing an effective title

**Type:** Comparison practice · **Time:** 2 min · **ID:** `scene-36`

**Learning objective:** Write concise, specific and findable titles.

**Canvas headline:** A useful title is searchable

**Audience-facing copy and visual labels:** “VPN issue” → “VPN disconnects after password change”

**Composition and assets:** Large type before/after title pair; highlight service and symptom; five source pairs selectable below.

**Interaction and reveal sequence:** Cycle all five exact pairs; ask learner to improve “Access fix” before revealing source answer. Highlight removal of vague language and unnecessary identifiers.

**Facilitator notes and delivery:** Discuss naming conventions only if confirmed; distinguish symptom-based vs how-to titles.

**Acceptance test:** All five pairs shown verbatim; no customer name/ticket number in improved title.

**Source mapping:** Curriculum Slide 36 / Writing an effective title. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 37 / Writing the issue field

**Type:** Field practice · **Time:** 2 min · **ID:** `scene-37`

**Learning objective:** Write issue statements from observed requestor context.

**Canvas headline:** Issue: what is happening

**Audience-facing copy and visual labels:** “VPN disconnects immediately after connecting.” · “User is prompted repeatedly to authenticate.” · “Issue began after the network password was changed.”

**Composition and assets:** Anatomy model zooms to Issue field; ticket text and three selected observations shown side by side.

**Interaction and reveal sequence:** Classify observed symptom, exact error, assumed cause, irrelevant history; accept symptom/error, reject assumption/history; show source example verbatim.

**Facilitator notes and delivery:** Explain actual question, synonyms and independently understandable wording.

**Acceptance test:** Issue contains observed experience, not guessed cause; all examples readable.

**Source mapping:** Curriculum Slide 37 / Writing the issue field. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 38 / Writing the environment field

**Type:** Field practice · **Time:** 2 min · **ID:** `scene-38`

**Learning objective:** Identify conditions that affect applicability.

**Canvas headline:** Environment: where does this apply

**Audience-facing copy and visual labels:** “Corporate VPN client” · “Windows 11” · “Saved VPN authentication credentials”

**Composition and assets:** Anatomy zoom to Environment; incoming ticket attributes appear beside article field.

**Interaction and reveal sequence:** Select applicable details: VPN client, Windows 11, saved credentials; exclude unrelated desk location and wallpaper (fictional distractors). Show why conditions matter.

**Facilitator notes and delivery:** Discuss versions, device, configurations, access method; exclude trivia.

**Acceptance test:** Selected relevant details populate field; no unnecessary customer-specific data.

**Source mapping:** Curriculum Slide 38 / Writing the environment field. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 39 / Writing the resolution field

**Type:** Field practice · **Time:** 3 min · **ID:** `scene-39`

**Learning objective:** Write actionable, safe and verifiable resolution steps.

**Canvas headline:** Resolution: how do we solve it

**Audience-facing copy and visual labels:** “Prerequisites → Numbered actions → Verify outcome” · “Use approved procedures. Distinguish workarounds.”

**Composition and assets:** Anatomy zoom to Resolution: numbered fixture V steps and persistent caveat that actual credential-removal procedure must be supplied.

**Interaction and reveal sequence:** Reveal prerequisite, action sequence, verification, escalation/warnings. Learner identifies missing exact approved procedure/link; mark draft insufficient until supplied. No runnable technical instruction beyond source example.

**Facilitator notes and delivery:** Explain clear instructions, locations/settings, warnings, escalation, verified steps and intended audience; discuss permanent vs workaround.

**Acceptance test:** Missing approved procedure cannot be marked sufficient; all source resolution requirements accessible.

**Source mapping:** Curriculum Slide 39 / Writing the resolution field. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 40 / Writing the cause field

**Type:** Field practice · **Time:** 2 min · **ID:** `scene-40`

**Learning objective:** Separate verified cause from symptom and unknowns.

**Canvas headline:** Cause: what do we actually know

**Audience-facing copy and visual labels:** “Symptom: VPN disconnects.” · “Verified cause: previously stored credentials.” · “Unknown is acceptable.”

**Composition and assets:** Anatomy zoom; observed symptom, hypothesis and evidence separated visually.

**Interaction and reveal sequence:** Reveal symptom, possible hypothesis, verified training finding, then cause field. Toggle “Not verified” clears cause and labels it unknown according to local policy; resolution may remain known.

**Facilitator notes and delivery:** Explain how-to articles may not need cause; do not delay known resolution solely for unknown cause.

**Acceptance test:** No assumption stored as fact; unknown branch does not block valid known resolution.

**Source mapping:** Curriculum Slide 40 / Writing the cause field. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 41 / Our knowledge content standard

**Type:** Reference orientation · **Time:** 2 min · **ID:** `scene-41`

**Learning objective:** Locate and understand the actual content standard.

**Canvas headline:** Our standard for usable knowledge

**Audience-facing copy and visual labels:** “Findable. Applicable. Actionable. Safe.” · “Use the approved content standard.”

**Composition and assets:** Editorial annotated article with four quality anchors; actual standard and checklist open in one detail/reference area.

**Interaction and reveal sequence:** Select anchors to expose grouped source requirements: fields/naming/style, formatting/steps/acronyms, attachments/links/accessibility, metadata/privacy/sufficient-to-solve. If local doc absent, display generic checklist with explicit status; no fictional URL.

**Facilitator notes and delivery:** Show where approved standard and desk aid will be accessed; explain requirements from supplied standard only.

**Acceptance test:** All source categories present; actual standard link is configurable and verified or clearly not supplied.

**Source mapping:** Curriculum Slide 41 / Our knowledge content standard. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 42 / What good knowledge looks like

**Type:** Article comparison · **Time:** 3 min · **ID:** `scene-42`

**Learning objective:** Identify why structured knowledge is more reusable.

**Canvas headline:** Same discovery, two different articles

**Audience-facing copy and visual labels:** “VPN problem” vs “VPN disconnects after network password change” · “Structure makes knowledge reusable.”

**Composition and assets:** Full-width side-by-side readable source examples, poor narrative left and structured article right; allow focus expansion of either.

**Interaction and reveal sequence:** Reveal title, issue/environment, steps, cause. Highlight missing context and unclear instructions on left; highlight source caveat on right: exact approved credential-removal procedure or link still needed. Keep full original examples available.

**Facilitator notes and delivery:** Ask which is easier to find/use and what remains missing; structured does not automatically mean production-ready.

**Acceptance test:** Both source articles verbatim in canvas or expanded view; caveat visible on normal reveal; no false “perfect” status.

**Source mapping:** Curriculum Slide 42 / What good knowledge looks like. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 43 / Sufficient to solve, not perfect

**Type:** Quality decision · **Time:** 2 min · **ID:** `scene-43`

**Learning objective:** Balance sufficiency with accuracy, not perfection.

**Canvas headline:** Sufficient to solve, not perfect

**Audience-facing copy and visual labels:** “Enough context. Verified actions. A clear outcome.” · “Never trade accuracy for speed.”

**Composition and assets:** Three article versions aligned by usefulness: sparse, sufficient when approved procedure supplied, excessive narrative; not a numeric score.

**Interaction and reveal sequence:** Select versions to inspect why sparse fails, sufficient works, excess obscures. Include unknown cause as acceptable when permitted, but missing necessary step is not.

**Facilitator notes and delivery:** Explain practical usability, future improvement, known/unknown, and content standard without overengineering.

**Acceptance test:** Sufficiency is not a word-count target; unsafe/unverified advice never passes.

**Source mapping:** Curriculum Slide 43 / Sufficient to solve, not perfect. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 44 / Creating knowledge: live tool demonstration

**Type:** Live demo · **Time:** 4 min · **ID:** `scene-44`

**Learning objective:** Create a knowledge article from a ticket and verify association.

**Canvas headline:** Watch a new article take shape

**Audience-facing copy and visual labels:** “Search first → Create → Structure → Check → Save → Verify link”

**Composition and assets:** Workspace with fixture C ticket and empty article template; large demonstration progress strip.

**Interaction and reveal sequence:** Pause for live demo; Explore fallback requires search, confirms gap, opens editor, fills six generic fields, metadata/status/audience, sanitizes content, previews and saves, links where applicable, locates new article.

**Facilitator notes and delivery:** Follow all 15 source steps, including autofill only if supported, actual template, mandatory metadata, permissions and verified association; use controlled records.

**Acceptance test:** Every action in source demonstrable or marked not applicable; save and link distinct states; no real write integration.

**Source mapping:** Curriculum Slide 44 / Creating knowledge: live tool demonstration. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 45 / Practical exercise: Create an article

**Type:** Practical exercise · **Time:** 5 min · **ID:** `scene-45`

**Learning objective:** Create an independently useful structured article from ticket evidence.

**Canvas headline:** Your turn: build reusable knowledge

**Audience-facing copy and visual labels:** “Search first. Extract reusable facts. Create a structured article. Review, save and link.”

**Composition and assets:** Full workspace with fixture C; raw notes and editor side by side; search and quality checklist accessible.

**Interaction and reveal sequence:** Instruction → search → gap decision → draft → metadata/status/audience → checklist → save/link → submit. Allow free text; evaluate required fields, selected evidence, known resolution, no private details, status/audience and link; provide model article after reveal; manual facilitator review for semantics.

**Facilitator notes and delivery:** Compare participant articles for findability, accuracy and usability; no exact-word matching for prose; confirm local standard when available.

**Acceptance test:** All source exercise steps captured; invalid/missing necessary content flagged; saved article and ticket association visible; reset clears draft.

**Source mapping:** Curriculum Slide 45 / Practical exercise: Create an article. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


**Facilitator break / 10 minutes.** Pause at Scene 45 after debrief; resume with Scene 46. Do not create a new numbered scene.


---

# Module 7 / Knowledge lifecycle, quality and governance

**Scenes 46–50 · 15 minutes**


## Scene 46 / Understanding the knowledge lifecycle

**Type:** Signature model · **Time:** 4 min · **ID:** `scene-46`

**Learning objective:** Distinguish confidence states from publication and understand maturation.

**Canvas headline:** Knowledge matures with confidence

**Audience-facing copy and visual labels:** “Work in progress / resolution unknown” · “Not validated / resolution exists” · “Validated / high confidence” · “Archived / removed from active use”

**Composition and assets:** Maturation model with three connected but non-mandatory active states; archived off active path; separate audience band and permission annotation.

**Interaction and reveal sequence:** Reveal each state, then optional illustrative transition WIP → Not validated → Validated. Select state for meaning and allowed actions from config; show that direct entry/changes depend on evidence and local rules. Audience toggle independent of state.

**Facilitator notes and delivery:** Explain configured states, who can transition, and validation vs external publication; validated knowledge can still improve.

**Acceptance test:** All four states accessible; no mandatory sequence, no auto-publication, no invented actual states.

**Source mapping:** Curriculum Slide 46 / Understanding the knowledge lifecycle. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 47 / What if I don't know the resolution yet?

**Type:** Decision walkthrough · **Time:** 3 min · **ID:** `scene-47`

**Learning objective:** Capture unresolved knowledge appropriately without presenting it as a solution.

**Canvas headline:** What if we don't know the answer yet

**Audience-facing copy and visual labels:** “Capture what is known.” · “Continue investigation or escalate.” · “Add the resolution when confirmed.”

**Composition and assets:** Workspace shows article with Issue and Environment completed; Resolution area labeled “Not yet known”; ticket remains open, investigation continues.

**Interaction and reveal sequence:** Reveal unresolved capture, WIP if permitted, collaboration/escalation, then confirmed resolution and permitted state change. If WIP not permitted, retain ticket findings and follow approved route.

**Facilitator notes and delivery:** Discuss visibility to appropriate internal teams and local abandoned-WIP process; never offer incomplete article as confirmed answer.

**Acceptance test:** No confirmed-resolution label or ticket closure while outcome unknown; state choice respects permissions.

**Source mapping:** Curriculum Slide 47 / What if I don't know the resolution yet?. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 48 / Knowledge roles and permissions

**Type:** Matrix explorer · **Time:** 3 min · **ID:** `scene-48`

**Learning objective:** Distinguish competency roles from tool permissions.

**Canvas headline:** Competency determines responsibility

**Audience-facing copy and visual labels:** “Candidate” · “Contributor” · “Publisher” · “Coach” · “Knowledge Domain Expert” · “Software access is not the same as competency.”

**Composition and assets:** Horizontal role matrix with typical responsibilities column and separate local permission area; not a linear promotion ladder.

**Interaction and reveal sequence:** Select role for exact source responsibility; compare action rights (create/edit/validate/publish) only from supplied local configuration; unknown marked unconfirmed. Example action restricted → request guidance.

**Facilitator notes and delivery:** Explain competency/licensing, go-live access, development and whom to contact. Avoid mapping role names to actual access without evidence.

**Acceptance test:** All five source roles and responsibilities accessible; actual permission matrix distinct; no implicit publishing right.

**Source mapping:** Curriculum Slide 48 / Knowledge roles and permissions. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 49 / Article audience and information security

**Type:** Security exercise · **Time:** 3 min · **ID:** `scene-49`

**Learning objective:** Choose appropriate audiences and remove restricted information.

**Canvas headline:** Who can see this knowledge

**Audience-facing copy and visual labels:** “Internal / Partner / External / where applicable” · “Remove secrets and unnecessary personal information.”

**Composition and assets:** Article editor with simulated sensitive markers and audience selector; two independent overlays for confidence and visibility.

**Interaction and reveal sequence:** Select risky text: simulated credential token marker, customer name, confidential details, internal-only procedure, screenshot with personal info. Redact or restrict; choose appropriate audience based on fictional exercise permissions. Flag existing exposure; show review requirement.

**Facilitator notes and delivery:** Cover classification, sanitized attachments, sharing, confidentiality and mandatory review; don't display real secrets.

**Acceptance test:** No sensitive content saved in exercise article; internal-only procedure cannot be shared externally; status does not change audience.

**Source mapping:** Curriculum Slide 49 / Article audience and information security. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 50 / Quality and the content standard checklist

**Type:** Checklist practice · **Time:** 2 min · **ID:** `scene-50`

**Learning objective:** Self-review quality before saving and support coaching.

**Canvas headline:** Would another agent be able to use this

**Audience-facing copy and visual labels:** “Review for findability, applicability, usability, accuracy and safety.”

**Composition and assets:** One sample article with a side-by-side 12-item source checklist; group by discover, apply, govern.

**Interaction and reveal sequence:** Toggle checks; select a failing item to jump to the corresponding field. Sample has vague title and missing verification; reveal model corrections. “Review complete” indicates checklist completed, not automatic approval.

**Facilitator notes and delivery:** Explain use in coaching; ask another agent to assess article quality; reference actual checklist when supplied.

**Acceptance test:** All 12 original checks present; incomplete or failing checks visibly distinguished; no automatic validation.

**Source mapping:** Curriculum Slide 50 / Quality and the content standard checklist. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 8 / Putting it all together

**Scenes 51–57 · 45 minutes**


## Scene 51 / Demonstration: Known issue

**Type:** End-to-end demonstration · **Time:** 6 min · **ID:** `scene-51`

**Learning objective:** Handle a known issue using existing knowledge from start to closure.

**Canvas headline:** Known issue: reuse what exists

**Audience-facing copy and visual labels:** “Understand → Search → Evaluate → Apply → Confirm → Link → Close”

**Composition and assets:** Full workspace plus compact workflow strip highlighting current phase; fixture A with initial state reset.

**Interaction and reveal sequence:** Facilitator advances through source steps, pauses before article choice for learner prediction; choose A1, review it, confirm simulated success, link, close. Incorrect path A2 prompts reassessment; no immediate answer.

**Facilitator notes and delivery:** Demonstrate full known-issue flow in actual tool when safe, or simulate; narrate review and why selected article fits.

**Acceptance test:** Final action log includes successful outcome and A1 link, no article creation, all ten source steps represented.

**Source mapping:** Curriculum Slide 51 / Demonstration: Known issue. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 52 / Demonstration: Known issue with incomplete knowledge

**Type:** End-to-end demonstration · **Time:** 6 min · **ID:** `scene-52`

**Learning objective:** Improve existing knowledge without creating a duplicate.

**Canvas headline:** Known issue: leave it better

**Audience-facing copy and visual labels:** “Relevant article found. A meaningful gap remains.” · “Fix or flag, then verify and link.”

**Composition and assets:** Same workspace with fixture B1 ticket; inline missing error alias diff and permission selector.

**Interaction and reveal sequence:** Search and compare; confirm missing alias using observed evidence; permitted fix saves revision; alternate restricted role sends flag. Verify outcome, link B1, complete. Show that different wording alone is not new article.

**Facilitator notes and delivery:** Pause to ask fix or flag; show source steps including confirmation, improvement or feedback, outcome and association.

**Acceptance test:** Both role branches work; original article ID retained; no duplicate creation.

**Source mapping:** Curriculum Slide 52 / Demonstration: Known issue with incomplete knowledge. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 53 / Demonstration: New issue

**Type:** End-to-end demonstration · **Time:** 7 min · **ID:** `scene-53`

**Learning objective:** Create new knowledge when a verified reusable gap exists.

**Canvas headline:** New issue: capture what we discover

**Audience-facing copy and visual labels:** “No applicable knowledge yet.” · “Investigate. Re-search. Structure. Save and link.”

**Composition and assets:** Workspace with fixture C, article draft and maturation overlay.

**Interaction and reveal sequence:** Open, capture issue/environment, search alternate terms, confirm gap; optionally WIP if permitted; reveal investigation findings and confirmed resolution, re-search, complete metadata/status, review, save/link and close. If relevant result appears on re-search, reuse/improve instead.

**Facilitator notes and delivery:** Show why a gap is not established by one failed query; emphasize permissions and lifecycle. Use controlled record only.

**Acceptance test:** All source phases represented; new article saved only after gap confirmed; appropriate status independent of audience.

**Source mapping:** Curriculum Slide 53 / Demonstration: New issue. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 54 / Demonstration: Escalated issue

**Type:** End-to-end demonstration · **Time:** 6 min · **ID:** `scene-54`

**Learning objective:** Maintain knowledge responsibility during escalation.

**Canvas headline:** Escalation is not the end of knowledge work

**Audience-facing copy and visual labels:** “Capture findings → Handoff → Collaborate → Confirm resolution → Link”

**Composition and assets:** Two team lanes with ticket ownership indicator and shared article between them; fixture D, unresolved ticket begins with frontline agent.

**Interaction and reveal sequence:** Reveal escalation packet (symptom, environment, searches, findings), transfer according to local procedure, resolving-team response, confirmed knowledge, permitted update/link, final closure under assigned ownership. Keep ticket open before confirmation.

**Facilitator notes and delivery:** Discuss who captures/updates knowledge, handoff and closure obligations; local process required, not a new rule.

**Acceptance test:** Shared knowledge remains connected across handoff; no closure by wrong owner or unsupported resolution; no guessed escalation route.

**Source mapping:** Curriculum Slide 54 / Demonstration: Escalated issue. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 55 / Common KCS scenarios and decisions

**Type:** Scenario practice · **Time:** 5 min · **ID:** `scene-55`

**Learning objective:** Make appropriate choices in frequent ambiguous situations.

**Canvas headline:** What would you do next

**Audience-facing copy and visual labels:** “Choose the best next knowledge action.”

**Composition and assets:** Decision engine displays one source scenario at a time, context beside response options; allow all ten to be reviewed in a compact index.

**Interaction and reveal sequence:** Use all ten exact rows from source with expected behaviours. Include memory → search; failed search → refine; duplicate → approved process; incorrect → fix/flag; failed solution → investigate; no edit → feedback; colleague answer → capture/improve; unresolved → WIP if appropriate; confidential → exclude/generalize; no reusable value → no forced article. Reveal rationale on cue.

**Facilitator notes and delivery:** Ask learners to explain why, especially duplicates and no reusable opportunity; avoid volume incentives.

**Acceptance test:** All ten decisions and explanations represented; no forced action when no reusable value; reset and revisit available.

**Source mapping:** Curriculum Slide 55 / Common KCS scenarios and decisions. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 56 / Common mistakes to avoid

**Type:** Error recognition · **Time:** 3 min · **ID:** `scene-56`

**Learning objective:** Recognize behaviours that undermine knowledge quality.

**Canvas headline:** Spot the mistakes before they repeat

**Audience-facing copy and visual labels:** “Search late? Copy the ticket? Link everything?”

**Composition and assets:** One simulated ticket history with 13 selectable error markers distributed through search, article and closure; grouped by stage for readability.

**Interaction and reveal sequence:** Reveal a flawed sequence; select errors, then show corrective action. Include all 13 source mistakes, with no numeric score needed. Toggle corrected workflow for contrast.

**Facilitator notes and delivery:** Discuss which mistakes are most likely in early adoption; frame correction as learning, not punishment.

**Acceptance test:** All 13 mistakes and corrected alternatives available; no irrelevant linking or quotas presented as good practice.

**Source mapping:** Curriculum Slide 56 / Common mistakes to avoid. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 57 / Independent practical assessment

**Type:** Independent assessment · **Time:** 12 min · **ID:** `scene-57`

**Learning objective:** Demonstrate practical competency on three previously unseen tickets.

**Canvas headline:** Show that you can work with knowledge

**Audience-facing copy and visual labels:** “A / Find, evaluate, reuse and link” · “B / Improve or flag” · “C / Identify a gap and create” · “Work independently.”

**Composition and assets:** Workspace with three independent assessment tabs and neutral progress indicator; fixture E1–E3 not reused in prior demonstrations. No highlighted hints.

**Interaction and reveal sequence:** Participants search, decide, enter reasoning, perform local actions and submit each case. Save attempt log and assessment checklist; keep answers hidden until facilitator reveals debrief. Allow reset only as explicit action; provide manual review for article semantics and safe decisions. No automatic competency certification.

**Facilitator notes and delivery:** Assess effective search, decision, tool use, linking, standard, status/audience, permissions; debrief after independent work. If 12 minutes insufficient, allow continued assessment separately rather than cut tasks.

**Acceptance test:** Three unseen cases present; submitted actions and reasoning retained; answer key facilitator-only until reveal; outcome based on quality, not counts.

**Source mapping:** Curriculum Slide 57 / Independent practical assessment. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Module 9 / Go-live expectations and ongoing adoption

**Scenes 58–64 · 15 minutes**


## Scene 58 / What we expect from you starting today

**Type:** Operational recap · **Time:** 3 min · **ID:** `scene-58`

**Learning objective:** Know go-live behaviours and when to seek help.

**Canvas headline:** What we expect starting today

**Audience-facing copy and visual labels:** “Search early. Reuse and link what applies. Fix or flag. Capture new knowledge.” · “Follow the standard and your assigned permissions.”

**Composition and assets:** Workflow condensed to three memorable decisions; compact supporting strip for confirmation, linking and guidance.

**Interaction and reveal sequence:** Reveal expected behaviours in workflow order, not as a rigid KCS practice sequence. “My permissions” opens the verified local scope for the selected audience. Missing scope is a release blocker recorded outside the application.

**Facilitator notes and delivery:** Explain adoption responsibilities, seek guidance, workflow feedback and ongoing development. Do not imply everyone can create/edit/publish.

**Acceptance test:** All 12 source expectations covered and permission boundary visible.

**Source mapping:** Curriculum Slide 58 / What we expect from you starting today. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 59 / What to expect during the initial rollout

**Type:** Concept · **Time:** 2 min · **ID:** `scene-59`

**Learning objective:** Set realistic expectations for early adoption and maturation.

**Canvas headline:** We build the knowledge base through use

**Audience-facing copy and visual labels:** “Coverage starts limited.” · “Useful knowledge grows as we work.” · “Benefits develop over time.”

**Composition and assets:** Network shows sparse knowledge and evolving articles, then a denser useful network; qualitative only, no axes/numbers or promised dates.

**Interaction and reveal sequence:** Reveal initial gaps, contribution/coaching, improving coverage and reuse. Select “No results” to show refine search/identify gap; “More time initially” to explain learning curve.

**Facilitator notes and delivery:** Explain limited initial coverage, tool/process feedback, coaching and noninstant efficiency benefits.

**Acceptance test:** No invented adoption curve or success data; all rollout expectations in Details.

**Source mapping:** Curriculum Slide 59 / What to expect during the initial rollout. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 60 / How KCS success will be measured

**Type:** Comparison · **Time:** 2 min · **ID:** `scene-60`

**Learning objective:** Distinguish knowledge activity indicators from actual outcomes.

**Canvas headline:** Measure value, not article counts

**Audience-facing copy and visual labels:** “Behaviours inform coaching.” · “Outcomes show whether service improves.”

**Composition and assets:** Two connected editorial columns: behaviours (reuse/linking quality, standard, decisions, workflow) and outcomes (less repetition, efficiency, consistency, proficiency, availability, experience); no charts.

**Interaction and reveal sequence:** Reveal each side and relationship. Select “More articles” to show why count alone is insufficient; contrast appropriate link vs irrelevant link. Local measurement/feedback plan via config.

**Facilitator notes and delivery:** Explain coaching use and no individual volume quotas; distinguish indicator from outcome; do not invent current targets.

**Acceptance test:** All five behaviour and six outcome categories present; count-only success explicitly rejected.

**Source mapping:** Curriculum Slide 60 / How KCS success will be measured. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 61 / KCS coaching and support

**Type:** Support orientation · **Time:** 2 min · **ID:** `scene-61`

**Learning objective:** Know how to obtain coaching, tool support and guidance.

**Canvas headline:** You are not learning alone

**Audience-facing copy and visual labels:** “KCS coach” · “Tool support” · “Content standard feedback” · “Competency development”

**Composition and assets:** Support pathway diagram around agent; select issue type (decision, create, quality, tool problem, standard suggestion).

**Interaction and reveal sequence:** Each selection displays the approved contact or route and what information to provide. Verify each contact and destination before release; never render an inert resource link.

**Facilitator notes and delivery:** Introduce actual coaches and routes if supplied; cover review, adherence, feedback, permission development.

**Acceptance test:** All ten source support points accessible; configured contacts work, unknown contacts not invented.

**Source mapping:** Curriculum Slide 61 / KCS coaching and support. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 62 / Frequently asked questions

**Type:** Q&A · **Time:** 3 min · **ID:** `scene-62`

**Learning objective:** Address real operational concerns about adoption.

**Canvas headline:** Questions you may already have

**Audience-facing copy and visual labels:** “Choose a question, or ask your own.”

**Composition and assets:** Searchable FAQ index, grouped Workload, Knowledge decisions, Permissions and accountability. One expanded answer at a time; question stays visible.

**Interaction and reveal sequence:** Include all 13 exact source questions and concise answer text defined in FAQ appendix below; filter on input, select to expand, reset; local-dependent answers marked and linked to confirmed policy if supplied.

**Facilitator notes and delivery:** Invite live questions and distinguish methodological answers from local policy questions; capture unresolved items for follow-up outside application.

**Acceptance test:** All 13 questions searchable and answerable; no fabricated policy or claims; no private information recorded.

**Source mapping:** Curriculum Slide 62 / Frequently asked questions. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 63 / Your everyday KCS checklist

**Type:** Desk aid · **Time:** 2 min · **ID:** `scene-63`

**Learning objective:** Use a practical ticket-handling checklist after training.

**Canvas headline:** Keep this beside your next ticket

**Audience-facing copy and visual labels:** “Understand and search” · “Reuse, improve or create” · “Before completing the ticket”

**Composition and assets:** Three sequential sections of a single checklist with exact ten source checkboxes; compact print-friendly layout, no cards.

**Interaction and reveal sequence:** Toggle individually; “Reset checklist” clears state; “Print / Save as PDF” invokes print view of standalone desk aid, omits navigation. Mark nonapplicable creation/change check conditionally, not as failed action.

**Facilitator notes and delivery:** Walk through each phase; reinforce link only resolution knowledge and no forced creation; distribute desk aid.

**Acceptance test:** All ten items preserved, accessible; print version usable without application chrome; reset works.

**Source mapping:** Curriculum Slide 63 / Your everyday KCS checklist. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


## Scene 64 / Key takeaways and closing

**Type:** Closing · **Time:** 1 min · **ID:** `scene-64`

**Learning objective:** Retain three practical decisions and shared knowledge mindset.

**Canvas headline:** Solve today, capture for tomorrow, improve for everyone

**Audience-facing copy and visual labels:** “Reuse what exists.” · “Improve what can be better.” · “Capture what is new.”

**Composition and assets:** Return to the dark network from Scene 1, now populated with meaningful article and agent connections; three action statements dominate.

**Interaction and reveal sequence:** Reveal three actions, then closing line and network overview. Optional “Open desk aid” and “Course overview” link to actual scenes; no mandatory exit survey.

**Facilitator notes and delivery:** Reinforce knowledge as work, demand-driven, collective ownership and next-ticket behavior; thank participants and refer to support.

**Acceptance test:** Opening visual narrative completes; all three actions and exact source closing statement visible; navigation remains usable.

**Source mapping:** Curriculum Slide 64 / Key takeaways and closing. Preserve the complete original slide section in the detail/notes model, including its examples, tables, discussion prompts and demonstrations where present.


---

# Appendix A / Seeded training data and assessment key

Use the following fictional records in the generic workspace. These are authored instructional fixtures, not actual organizational procedures or real technical incidents. All actions are simulated. Do not instruct participants to perform a real account change, delete credentials, alter access, or publish content. A “confirmed outcome” below is a predetermined result within the simulation, not a promise about a real service. For production demonstrations substitute approved training records and procedures.

## A.1 Search fixture V / VPN context (scenes 16, 18–22, 32–43)

Ticket `V-T01`:

- Request: “My VPN keeps disconnecting. It connects, then drops immediately. It keeps asking me to sign in. This started after I changed my network password.”
- Environment: Corporate VPN client; Windows 11; saved VPN authentication credentials. Saved credentials are only established after investigation.
- Initial search terms: `VPN not working`, `VPN disconnects`, `VPN password change`. Subsequent context: `Windows 11`, `saved credentials`, `repeated authentication prompts`.
- V1: use the complete structured VPN article from source Slide 42 verbatim. Aliases: VPN disconnect, password change, repeated authentication, Windows 11, credentials. Generic confidence: not validated. Internal. Note: the approved credential-removal procedure or link is missing; the example is not sufficient to execute until supplied.
- V2: “Set up VPN on a new device.” Issue: first-time setup. Environment: new device, no previous configuration. Resolution: consult approved VPN setup procedure; verify connection. Aliases: VPN, install, setup, new device. Internal.
- V3: “VPN disconnects after device sleeps.” Issue: disconnect after resume from sleep, not immediately on sign-in. Environment: laptop waking from sleep. Resolution: follow approved reconnection guidance; verify. Aliases: VPN, disconnect, sleep, resume. Internal.

Search behavior: broad query with VPN shows all three; add “password change” and V1 leads; `sleep` returns V3, `setup` returns V2; use query-token synonym handling, not a fake result animation. For scene 21, show V2 ranked first initially to demonstrate why rank alone is unreliable; after refinement V1 leads. Search is not proof of applicability. For scene 22, simulated outcomes are only available after the facilitator supplies an approved procedure or explicitly switches to the predetermined outcome demonstration; never portray the source's missing step as executable.

## A.2 Fixture A / Known application access issue (scenes 24 and 51)

Ticket `A-T01` (incoming email): “I can sign in to the fictional Reporting Portal, but when I open the reports page it says ‘Report viewer access not assigned’. I could use it last week.” Environment: Reporting Portal, authenticated account, report viewer access not assigned. No account identifiers in the knowledge article.

| ID | Title | Issue/environment | Simulated resolution and constraints |
|---|---|---|---|
| A1 | Reporting Portal shows “Report viewer access not assigned” | User signs in successfully but cannot open reports; missing viewer entitlement. | Confirm the exact error and successful sign-in. Follow the locally approved access-request and authorization procedure; do not grant access directly. Once authorized access is confirmed in the simulation, ask requestor to reopen reports and verify. Internal; validated in the fictional dataset. |
| A2 | Reporting Portal sign-in fails | Cannot authenticate to the portal at all. | Use approved authentication support procedure. Internal; validated. |
| A3 | Reports fail to export to Excel | User can view report; export produces an error. | Use approved export troubleshooting guidance. Internal; not validated. |

Search aliases: reporting portal, report viewer, access not assigned, permission, entitlement; A2 sign-in/authentication; A3 Excel/export. Expected: A1, because sign-in succeeds and exact access error matches. Action is describe/route using approved access procedure, not grant unauthorized access. Simulation supplies “Access authorized and restored; report opens” after facilitator/learner verification action. Link A1 only; do not create or edit a sufficient article. If learner selects A2/A3, explain mismatch and permit retry.

## A.3 Fixture B / Improvement and flagging (scenes 25, 27–29, 52)

- `B-T01` / `B1`: Article A1's equivalent in a separate training repository, initially titled “Reporting Portal / viewer access missing”. Issue currently says “Reports are unavailable to signed-in users without viewer access”. Ticket quotes “Report viewer access not assigned”; investigation confirms it is the same symptom and route. Agent has edit rights in scenario A. Correct fix: add exact error as an alternative observable symptom, keep environment and approved route unchanged, save revision and verify. No duplicate. Scene 52 uses same case with a choice of allowed versus restricted edit access.
- `B-T02` / `B2`: “Reporting Portal / export fails”. Existing resolution says “Use the previous export option.” Ticket indicates that option appears absent, but correct replacement is unknown. Agent may edit technically but lacks confidence in correction. Correct flag: “The instruction ‘Use the previous export option’ may be outdated; the option was not visible in the current interface. Please verify the approved procedure.” No guessing. Keep investigating or refer to support if needed.
- `B-T03` / `B3`: “Reporting Portal / report viewer access not assigned”. Missing verified prerequisite: access authorization must be confirmed before restoration. Agent has view/feedback rights but not edit. Correct flag: “Add a prerequisite to confirm approved access authorization before restoration.” Do not edit or create duplicate. If correction is security-sensitive, follow local escalation process.

Before/after examples for Scene 27 (show individually as illustrative editorial corrections, not invented production instructions): add exact error from B1; add “reports won't open” as requestor wording; replace “check access” with “confirm approved access authorization”; flag outdated navigation in B2 until verified; add B3 prerequisite; add “user already signed in” to environment; replace verified false assertion “user cannot authenticate” with “user authenticates but cannot view reports”; add diagnostic “confirm whether the reports page or sign-in page fails”; remove “as per yesterday's ticket”; replace vague title with A1's title. Show permission gate for any actual edit.

## A.4 Fixture C / New issue and article construction (scenes 44–45 and 53)

Ticket `C-T01` (fictional application: Example Forms):

- Incoming message: “When I open a shared Example Forms draft in Preview mode, Submit is unavailable. I need to send the form.”
- Relevant context: Example Forms web application; shared draft; Preview mode; requester has confirmed edit entitlement.
- Irrelevant context: requestor's fictional name “Taylor Example”, ticket ID, desk location, conversation timestamps. Use fake personal details only; exclude them from article.
- Investigation: search `Example Forms submit unavailable`, `shared draft submit`, `preview submit`; existing articles C1 “Example Forms / request editing access” (user lacks access) and C2 “Example Forms / submitted form confirmation missing” (submit already succeeded) do not apply. Confirm edit entitlement, establish Preview mode, consult the simulated application guide.
- Confirmed fictional resolution: switch from Preview mode to Edit mode using the fictional mode selector; confirm Submit becomes available, then use a non-production sample draft and verify submission confirmation. Do not attempt this in a real application.
- Simulated diagnostic finding: Preview mode is read-only; the issue was verified in the training environment.

Model article (do not reveal before exercise debrief):

**Title:** Example Forms / Submit is unavailable in Preview mode

**Issue:** Submit is unavailable when opening a shared draft; requestor needs to submit the form.

**Environment:** Example Forms web application; shared draft; Preview mode; existing edit entitlement.

**Resolution:**

1. Confirm the user has approved edit access to the draft. If they do not, follow the approved access process.
2. In the fictional training application, switch the mode selector from Preview to Edit.
3. Confirm Submit is available.
4. For the simulated sample draft only, submit and confirm the submission confirmation appears.

**Cause:** Preview mode is read-only in the fictional application.

**Attributes (training defaults only):** internal audience; not validated when a new contributor is not authorized to validate; classification Application support; tags Example Forms, Submit unavailable, Preview mode. Actual mandatory metadata and permissible state depend on local configuration. Validated may be appropriate only if permitted and confidence/content standard requirements met. Associate with `C-T01` once article contributes to resolution.

Acceptance: learner searches before creating, identifies actual reusable gap, includes meaningful issue/environment, confirmed actions and verification, excludes ticket-specific details, chooses permitted state/audience, saves and links. Accept equivalent wording. A human facilitator judges accuracy and usability; automated checks may check required fields, explicit selected facts and saved actions, not certify technical correctness.

## A.5 Fixture D / Escalated issue (scene 54)

Ticket `D-T01`: “Example Reports opens normally, but shared report templates load as blank pages.” Environment: fictional Example Reports; shared templates only; personal templates display normally. Search `shared report blank`, `template blank`, `shared template`; existing D1 “Personal report opens blank” and D2 “Report export produces blank file” don't match. Capture these findings, including what was tried and the difference between shared and personal templates. Do not create a confirmed solution yet.

Escalation response (reveal only after handoff): “Resolving team reproduced the issue in the training system. A shared template rendering configuration was corrected under the team's authorized procedure. The requestor verified that the shared template displays correctly.”

Correct action: follow approved handoff; preserve evidence; collaborate with resolving team to capture a reusable article or update an applicable article if one emerges, with authorized team procedure or reference where appropriate. Link relevant resolution knowledge and close only under local ticket ownership rules once verified. No invented configuration change or escalation queue. If procedure is not provided, treat the draft as needing completion rather than sufficient to solve.

## A.6 Fixture E / Independent assessment (scene 57; never expose during earlier instruction)

Use a separate dataset so search results and prior practice states do not reveal answers.

| Ticket | Initial request and findings | Seeded articles | Expected action (facilitator-only) |
|---|---|---|---|
| E1 / Library Search | “I can open Library Search, but saved searches are missing because I'm in Guest mode.” Training facts: account is eligible; user is browsing anonymously. | E1a “Library Search / saved searches unavailable in Guest mode”; E1b “Library Search / search results empty”; E1c “Library Search / authentication error”. E1a states that the user must use the approved sign-in flow, then confirm saved searches are visible. | Search relevant terms, evaluate Guest mode vs unrelated results, apply approved sign-in guidance, simulate verified outcome, review and link E1a only. |
| E2 / Example Calendar | “Shared calendar opens, but says ‘View-only calendar’.” Existing relevant article omits exact message. Training findings confirm same read-only sharing condition; agent has no edit permission. | E2a “Example Calendar / shared calendar cannot be edited”; E2b “Example Calendar / invitation not received”. | Reuse applicable E2a if it supports permitted resolution; flag E2a with exact message and confirmed applicability, explain restricted edit rights, verify saved flag and relevant association if resolution used. No duplicate. |
| E3 / Example Archive | “Export is unavailable when viewing an archived workspace.” Training facts: archived workspace, read-only mode, requestor is authorized to export only active workspaces; fictional guide confirms selecting an authorized active copy enables export and does not change archived record. | E3a “Example Archive / export file format”; E3b “Example Archive / open archived workspace”. Neither addresses export from archived workspace. | Search twice with refined terms; document gap, create article with title, observed issue, environment, safe fictional resolution (use authorized active copy; verify export; no change to original), verified cause if known (archived workspaces read-only), appropriate metadata/status/audience and link. Exclude personal details. |

Assessment record: per case capture search attempts and rationale, selected knowledge, decision and permission basis, any saved article/feedback, confirmation, links, and review outcomes. Review rubric uses **Demonstrated / Needs coaching / Not observed** for each criterion: search and refinement, relevance evaluation, appropriate action, correct workspace execution, linking, content accuracy/standard, appropriate status/audience, permissions and responsibilities. Mark nonapplicable criteria N/A, not failed. A missing necessary authorization check, unverified instruction, sensitive disclosure, or irrelevant link requires correction and coaching before the corresponding competency can be marked demonstrated. No arbitrary percentage pass threshold or automatic KCS licensing decision.

---

# Appendix B / FAQ answer copy (scene 62)

These are generic instructional answers. Local policy, permissions and contacts require configuration and must not be invented.

| Question | Answer |
|---|---|
| What if I already know the answer? | Search anyway. Existing knowledge may be useful, and using it lets you review it rather than relying solely on memory. |
| What if I cannot find any knowledge? | Refine the search as you learn more. If a reusable gap remains, capture or create within your permissions and continue investigating as needed. |
| What if I do not have time? | Integrate search and capture into the work itself. If workload or workflow makes that difficult, raise the issue with your coach; do not invent extra documentation or skip required controls. |
| Does every ticket need a knowledge article? | No. Reuse applicable knowledge and link what actually contributed; create only when a reusable gap exists. |
| What if someone else has already created an article? | Reuse it if applicable. Improve or flag it if needed rather than creating a personal copy. |
| Can I edit someone else's article? | Knowledge is collectively owned. Edit if confident and authorized; otherwise flag it. Exact permissions depend on local rules. |
| What if I accidentally create a duplicate? | Follow the approved duplicate reporting or consolidation process. Do not delete or merge records without authorization. |
| What if I make a mistake? | Correct it if confident and authorized, or flag it with useful context. Escalate unsafe information promptly through the approved route. Seek coaching. |
| What if I cannot resolve the ticket? | Continue investigating or escalate as appropriate. Capture work-in-progress knowledge if permitted; never present incomplete knowledge as a verified solution. |
| What if another team owns the technical knowledge? | Collaborate and follow existing escalation and ownership processes. Capture reusable findings and work with the resolving team on verified knowledge. |
| Who approves or validates articles? | Validation depends on demonstrated competency, assigned permissions, confidence and the local workflow. Check the approved permissions and publication process. |
| Will customers see everything I create? | No. Audience and publication are distinct from confidence. Share only content approved for the intended audience; exclude restricted information. |
| How will KCS affect my performance assessment? | Appropriate behaviours and quality inform coaching; article counts alone are not success. Specific performance and feedback arrangements must be confirmed locally. |

---

# Appendix C / Supporting materials and handoff

Deliver the following as a reference library within the learning application, accessible offline for core content. Reuse exact source material and the models from the specified scenes. Actual local documents must be provided and approved; do not pass generic samples off as official.

| Resource | Build from |
|---|---|
| KCS quick-reference guide | Scenes 11–12, 58, 63–64 |
| Ticket workflow diagram | Scene 14, printable/static accessible equivalent |
| Reuse, improve or create decision tree | Scenes 26, 30–31 |
| Approved content standard | Local configuration; scene 41 orientation |
| Quality checklist | Scene 50, exact source checklist |
| Article template | Scene 35 conceptual template and verified local template |
| Good and poor article examples | Scene 42 verbatim, including caveat |
| Tool navigation guide | Scenes 15, 20, 23, 28, 44 with approved screenshots and instructions; do not substitute a fictional interface for production guidance |
| Practice ticket pack | Appendix A fixtures V, A–D; assessment E separate and facilitator-only until delivery |
| Competency checklist | Scene 57 rubric and source assessment criteria |
| Coaching guide | Scenes 48, 50, 60–61; local coaching arrangements |
| Go-live FAQ | Scene 62 / Appendix B |
| Support and escalation guide | Scenes 54, 61; approved local routes |
| Methodology references | Preserve links from the curriculum's Recommended methodology references; external links optional, not needed for core experience |

## Pre-build verification and release gates

1. Confirm the course source contains all 64 unique original slide IDs, all nine modules, all source tables and examples; map each ID to a renderer, data record, detail payload, notes, visual, reveal states and tests. Store a source-to-scene coverage manifest.
2. Build shared shell, models and generic workspace before completing the scenes; no placeholder scenes or nonfunctional controls. Test scene deep links, prev/next, reveal sequencing, resume, reset, bookmarks, search, overview, notes, fullscreen and separate presenter window if implemented. Verify a private presenter window plus a presenter-only recovery view; log failures in the test report, not on the learner canvas.
3. Test all fixture paths including no results, wrong match, re-search, failed resolution, prohibited edit, successful flag, duplicate avoidance, required fields, private information, valid status/audience, incorrect link removal and exercise reset. Keep assessment answers hidden in normal projection.
4. Test 1920×1080, 1440×900, 1366×768, narrow/mobile, zoom and keyboard; verify content is readable, no clipping/truncation, all interactive elements accessible and no essential information depends on motion or colour. Test with reduced motion and screen-reader labels. Use local assets; no external runtime dependencies.
5. Run the full course with facilitator and learner paths. Test pause/resume for actual demonstrations. Validate that every exercise and assessment has its expected evidence and feedback, and that saved actions persist/reset appropriately.
6. Before production training, obtain the approved workflow, screenshots, template and mandatory fields, content standard/naming, lifecycle and permission matrix, sharing/publication, feedback/duplicates, escalation, closure/linking, coaches, measurement, and safe training records. Record each as verified or unresolved. Generic storyboard is implementable immediately; institution-specific production instruction is not considered approved until these are supplied.
7. Deliver the application, original source documents, structured course data, coverage manifest, reference materials, test results and maintenance README as required by the design prompt. A prototype or partial module is not completion.

## Known constraints and decisions

- The 64-scene structure and 225-minute schedule are taken directly from the supplied curriculum; the ten-minute break occurs after Module 6. Individual scene durations are proposed allocations; longer hands-on activities may require follow-on coaching or separate assessment time, especially Scene 57.
- The storyboard defines exact proposed presentation copy, original titles and implementation behavior. Fictional examples and answer keys are newly authored design decisions, not institutional rules. Use verified production records and instructions for live demonstration.
- The source gives a generic article schema, generic confidence states and typical KCS roles, not the actual configured ticketing tool or permissions. The build must retain the generic methodology while mapping actual production controls only after local confirmation. The source VPN example explicitly lacks an approved procedure; it must not become production-ready guidance by implication.
- The curriculum remains authoritative for teaching coverage. The revised design specification, storyboard, style guide and verified local inputs govern implementation in their respective domains. No production verification has been performed.

