# KCS Interactive Digital Learning Experience: Design and Development Specification

The experience should feel like a **bespoke interactive learning website that happens to function as a presentation**, rather than PowerPoint recreated in HTML.

This is the experience and technical specification for the Codex development package. Read `AGENTS.md` at the repository root, `KCS_Style_Guide.md` and the storyboard before implementing. The style guide governs all rendered content and visual decisions.

## 1. Project objective

Design and develop a premium, interactive, web-based training experience using HTML5, CSS3 and JavaScript.

Use the accompanying `KCS_Knowledge_Worker_Training_Content_Outline.md` as the authoritative source for the curriculum, content, sequencing and learning objectives.

The experience will replace a traditional PowerPoint presentation for instructor-led KCS knowledge worker training. It should leverage the capabilities of a digital experience to make complex information more understandable, engaging, memorable and consumable.

Do not simply recreate PowerPoint slides as web pages.

Create an immersive, presentation-led learning experience that combines the best qualities of:

- A professionally designed presentation.
- An interactive editorial website.
- A modern digital learning platform.
- An interactive product demonstration.
- A visual knowledge explorer.
- A facilitator-led workshop.

The experience should feel intentionally designed, not automatically generated.

---

## 2. Audience and context

The audience consists of frontline knowledge workers, service desk agents, analysts and operational support staff.

They are:

- Completely new to KCS.
- Learning a new methodology and supporting technology simultaneously.
- Encountering the knowledge tool within their production ticketing environment for the first time.
- Expected to apply their learning immediately.
- Participating in instructor-led training rather than pursuing formal KCS certification.

The experience must make KCS approachable, practical and directly relevant to everyday ticket handling.

Prioritize understanding and practical application over theoretical depth.

---

## 3. Core design philosophy

### Visual first. Text second.

Every screen should communicate its central concept visually before relying on explanatory text.

Where possible, transform traditional bullet-point content into:

- Interactive diagrams.
- Conceptual models.
- Process flows.
- Decision trees.
- Visual comparisons.
- Interactive timelines.
- Layered information.
- Simulated application interfaces.
- Connected systems.
- Illustrated scenarios.
- Interactive examples.
- Before-and-after transformations.
- Progressive reveals.
- Explorable frameworks.

Treat the digital medium as an opportunity to communicate information in ways that traditional presentations cannot.

Do not use a grid of generic cards as the default solution for every screen.

Select a visual composition that is appropriate to the information being communicated.

### Progressive disclosure

Separate information into three levels.

**Level 1 / Immediate understanding**

- The primary message.
- A concise headline.
- A dominant visual.
- Minimal supporting text.
- Information understandable at a glance.

**Level 2 / Interactive exploration**

- Clickable diagram elements.
- Expandable explanations.
- Contextual examples.
- Supporting details.
- Definitions and practical implications.
- Interactive comparisons.

**Level 3 / Comprehensive detail**

- Full source content.
- Facilitator guidance.
- Additional explanations.
- Reference information.
- Detailed instructions.
- Supporting learning material.

The original content outline must be preserved without displaying every detail simultaneously.

Essential instructions, safety requirements and core learning messages must remain visible or be explicitly revealed during the normal presentation sequence.

---

## 4. Visual identity and art direction

Create a sophisticated, contemporary enterprise learning experience.

The visual style should be:

- Premium.
- Minimalist.
- Confident.
- Highly legible.
- Modern.
- Purposeful.
- Spacious.
- Editorial.
- Technically sophisticated without appearing overly futuristic.

Draw visual inspiration from:

- Apple product storytelling.
- Stripe's visual explanations and diagrams.
- Linear's interface design.
- Modern editorial infographics.
- High-end interactive product documentation.
- Professionally designed conference presentations.

Use these as quality and design references, not templates to imitate directly.

### Typography

- Use a modern sans-serif typeface such as Inter, Geist or Manrope.
- Establish strong typographic hierarchy.
- Use large, impactful headlines.
- Use concise supporting statements.
- Ensure text is readable from the back of a training room.
- Reserve smaller text for secondary details and expanded content.
- Avoid long paragraphs on the primary presentation canvas.

### Colour system

Use the YorkU CIO visual system in `KCS_Style_Guide.md`. York Red, charcoal, warm neutrals and white form the brand palette. Use the four semantic practice accents defined there only for instructional models. Do not use navy or indigo as a dominant brand treatment. Apply accessible text and state combinations; labels and shape must reinforce colour.

### Composition

- Use generous negative space.
- Establish one dominant visual focal point per screen.
- Use deliberate alignment and spacing.
- Combine large typography with meaningful visual elements.
- Alternate compositions to maintain visual interest.
- Use asymmetrical layouts where appropriate.
- Avoid unnecessary borders, containers and decorative elements.
- Avoid excessive gradients, glassmorphism and shadows.

---

## 5. Presentation architecture

Build the experience around the nine modules and 64 slides defined in the source Markdown document.

Retain the original learning sequence and identifiable slide numbering.

Treat each slide as an interactive scene rather than a conventional presentation slide.

### Application shell

Create a consistent presentation interface containing:

- Module number and title.
- Current scene title.
- Main interactive presentation canvas.
- Previous and next controls.
- Overall course progress.
- Current scene number.
- Module navigation.
- Fullscreen control.
- Facilitator notes control.
- Contextual detail control.
- Course overview control.

Navigation should be available without dominating the visual experience.

### Presentation modes

Provide three complementary modes.

**Presentation mode**

- Fullscreen-first experience.
- Large visual compositions.
- Minimal interface chrome.
- Optimized for instructor-led delivery.
- Keyboard and click-through navigation.
- Progressive reveals controlled by the presenter.

**Explore mode**

- Independent learner navigation.
- Access to additional explanations.
- Interactive examples and activities.
- Ability to revisit previous content.
- Expanded access to supporting information.

**Facilitator mode**

- Complete instructional notes.
- Source content for the current scene.
- Suggested talking points.
- Demonstration instructions.
- Discussion questions.
- Exercise instructions.
- Expected answers and debrief guidance.
- Suggested timing.

Provide a separate synchronized presenter window for private notes and debrief controls, with an explicit presenter-only view as a recovery path. Never expose answer keys in ordinary projected presentation mode. This separation is a presentation safeguard, not security for static client-side data.

---

## 6. Screen content rules

Apply the following rules throughout the experience:

- One primary learning objective per scene.
- One dominant visual composition per scene.
- Prefer headlines of approximately 4–10 words.
- Prefer short supporting statements over paragraphs.
- Target approximately 20–45 words of primary explanatory copy on conceptual screens.
- Use concise visual labels.
- Reveal additional information on demand.
- Avoid presenting more than three to five competing concepts simultaneously.
- Break complex models into progressive stages.
- Use the original outline as the detail layer rather than the default screen content.
- Allow practical examples, simulated tickets and article templates to contain the text necessary for realistic learning.
- Do not remove important curriculum content simply to satisfy a word limit.

Every scene should answer:

1. What is the learner supposed to understand?
2. What is the most effective way to visualize it?
3. What information needs to be immediately visible?
4. What information can be explored interactively?
5. What should the facilitator explain?
6. How does this connect to everyday work?

---

## 7. Interaction design system

Create a reusable interaction vocabulary that feels consistent throughout the course.

### Interactive hotspots

Allow users to select meaningful parts of a model, diagram or illustration.

Examples:

- Selecting a Solve Loop practice.
- Selecting a stage in the ticket lifecycle.
- Selecting an article field.
- Selecting a knowledge lifecycle state.

Selecting a hotspot should reveal:

- A concise explanation.
- Its purpose.
- Its practical implications.
- A relevant example.
- Additional detail where appropriate.

Visually distinguish interactive elements from static elements.

### Contextual detail panels

Use anchored popovers, side panels or lightweight modal overlays to reveal additional information.

These should:

- Maintain the context of the original visual.
- Be easy to open and dismiss.
- Support keyboard interaction.
- Avoid unnecessary navigation away from the current scene.
- Contain the relevant detail from the source outline.

Use side panels for substantial explanations and popovers for short contextual information.

Do not create popups within popups.

### Progressive reveals

Allow concepts to unfold in a logical sequence.

For example:

- Start with an incoming ticket.
- Reveal issue capture.
- Reveal knowledge search.
- Introduce the knowledge decision.
- Reveal the reuse and creation branches.
- Reconnect the branches at resolution.

The facilitator should control the pace.

### Interactive comparisons

Use visual transitions, toggles, split screens and highlighted differences to compare:

- Traditional support versus KCS.
- Ticket information versus knowledge information.
- Requestor language versus responder language.
- Poor versus effective articles.
- Reuse versus creation.
- Fixing versus flagging.

Make differences immediately understandable through visual emphasis.

### Interactive decision trees

Allow learners to navigate realistic decisions.

The model should respond to their choices and explain the appropriate action.

Examples:

- Does applicable knowledge exist?
- Is the article sufficient?
- Can you confidently correct it?
- Are you authorized to edit it?
- Should you create new knowledge?
- Which article status is appropriate?

Provide explanations rather than simply marking choices correct or incorrect.

### Simulated interfaces

Create illustrative ticketing and knowledge management interfaces for practical learning.

Allow users to:

- Open simulated tickets.
- Enter search terms.
- Select search results.
- Evaluate article applicability.
- Link articles.
- Edit article fields.
- Submit feedback.
- Create articles.
- Select metadata and lifecycle states.

These simulations should reinforce the real workflow.

Do not invent organization-specific interface details or present fictional functionality as an accurate representation of the production system.

Identify the simulation once using the persistent “Training workspace” label. Keep live Halo demonstrations distinct. The instructor demonstrates actual Halo outside the application; simulations teach generic KCS workflows.

### Knowledge checks

Include lightweight learning checks throughout the course.

Use:

- Scenario-based decisions.
- Select-the-correct-article exercises.
- Identify-the-missing-information activities.
- Fix-or-flag decisions.
- Article field classification.
- Search term exercises.
- Workflow sequencing.
- Article quality assessments.

Avoid turning the experience into a heavily gamified quiz platform.

The objective is competency, not entertainment.

---

## 8. Motion and animation

Use animation as an instructional tool.

Motion should communicate:

- Sequence.
- Relationships.
- Cause and effect.
- State changes.
- Information movement.
- Decision outcomes.
- Knowledge maturation.
- System connections.

Examples:

- Information moving from a ticket into a knowledge article.
- A search query revealing relevant results.
- Knowledge being reused across multiple tickets.
- A knowledge article evolving as improvements are contributed.
- A decision tree expanding in response to a selection.
- A lifecycle state changing after a successful resolution.
- Repeated demand becoming visible through aggregated knowledge reuse.

Use subtle transitions, generally between 150 and 400 milliseconds.

Avoid:

- Decorative animations without purpose.
- Continuous background movement.
- Excessive parallax.
- Slow page transitions.
- Bouncing components.
- Unnecessary spinning elements.
- Animations that interrupt the instructor.

Respect reduced-motion preferences.

No essential information should depend on animation alone.

---

## 9. Module-specific creative direction

### Module 1 / Introduction to KCS

**Slides 1–8**

Establish the purpose and relevance of KCS.

Suggested visual experiences:

- An impactful opening composition showing individual knowledge becoming collective knowledge.
- A fragmented knowledge ecosystem illustrating today's operational challenges.
- Disconnected information sources transforming into a shared knowledge system.
- A repeated-ticket visualization demonstrating duplicated effort.
- A traditional-support-versus-KCS interactive comparison.
- A knowledge network showing the contribution of individual agents.
- A stakeholder model illustrating benefits for agents, customers and the organization.
- An interactive misconception exercise for what KCS is and is not.

Emphasize the transformation from individual problem solving to collective problem solving.

### Module 2 / The KCS methodology

**Slides 9–13**

Make the methodology visually understandable.

Suggested visual experiences:

- An interactive model of the four KCS principles.
- A bespoke interactive Double Loop diagram.
- A connected model of Capture, Structure, Reuse and Improve.
- A visual distinction between individual interactions and organizational learning.
- Selectable KCS behaviours with practical examples.
- An animated representation of knowledge becoming more valuable through reuse.

The Double Loop should be a signature visual of the course.

Allow the facilitator to introduce each component individually, reveal its relationship to other components and return to the complete model.

Avoid presenting the four Solve Loop practices as a rigid sequential process.

### Module 3 / KCS in the ticketing workflow

**Slides 14–17**

Translate methodology into operational behaviour.

Suggested visual experiences:

- An interactive end-to-end ticket-handling flow.
- Selectable workflow stages.
- A branching knowledge decision model.
- A simulated ticketing workspace.
- Progressive issue discovery.
- An interactive ticket-versus-knowledge comparison.
- A transformation showing reusable information being extracted from ticket notes.

Make the workflow a recurring reference throughout subsequent modules.

Include a persistent way to revisit the complete workflow.

### Module 4 / Reusing existing knowledge

**Slides 18–24**

Make search, evaluation, reuse and linking tangible.

Suggested visual experiences:

- A simulated knowledge search interface.
- Interactive search refinement.
- Search results changing as additional context is introduced.
- Side-by-side article evaluation.
- Clickable relevance indicators.
- Visual matching between ticket symptoms and article content.
- A ticket-to-article linking animation.
- A practical search and reuse exercise.

Show why an article is applicable, rather than merely showing which search result to select.

### Module 5 / Improving existing knowledge

**Slides 25–29**

Demonstrate how knowledge improves through use.

Suggested visual experiences:

- An article evolving across multiple support interactions.
- An interactive Fix It or Flag It decision tree.
- Before-and-after article comparisons.
- Highlighted changes within article content.
- A simulated editing experience.
- An interactive feedback submission.
- Scenario-based decisions involving confidence and permissions.

Show that even small, meaningful improvements increase collective knowledge value.

### Module 6 / Capturing and structuring knowledge

**Slides 30–45**

Make this the most hands-on and visually detailed module.

Suggested visual experiences:

- An interactive Reuse, Improve or Create decision model.
- A ticket-to-article transformation.
- An article anatomy explorer.
- Selectable article fields.
- Interactive title improvement examples.
- Requestor-language-versus-responder-language comparisons.
- Drag-and-drop or select-to-classify information exercises.
- A live article construction experience.
- Before-and-after structured article comparisons.
- A visual content standard checklist.
- An interactive article quality review.
- A simulated article creation workflow.

The article anatomy model should become another signature visual of the course.

Use a single reusable article template that can be explored field by field:

- Title.
- Issue.
- Environment.
- Resolution.
- Cause.
- Attributes and metadata.

When a field is selected, reveal:

- Its purpose.
- What belongs in it.
- What does not belong in it.
- Good examples.
- Poor examples.
- Relevant content standard requirements.

Use realistic examples throughout.

### Module 7 / Governance, lifecycle and quality

**Slides 46–50**

Make governance understandable without making it feel bureaucratic.

Suggested visual experiences:

- An interactive knowledge lifecycle model.
- State transitions based on confidence and permissions.
- A visual competency and permissions matrix.
- A knowledge worker progression model.
- Audience and visibility layers.
- An interactive information security review.
- A selectable content quality checklist.

Clearly distinguish:

- Knowledge confidence.
- Article audience.
- User competency.
- Editing permissions.
- Publication permissions.

Do not imply that every article follows one mandatory linear lifecycle.

### Module 8 / End-to-end application

**Slides 51–57**

Shift the experience from instruction to practical application.

Create realistic, interactive ticket scenarios covering:

- Known issue.
- Known issue with incomplete knowledge.
- New issue.
- Escalated issue.

Each scenario should use a consistent simulated workspace containing:

- Ticket information.
- Requestor context.
- Investigation findings.
- Knowledge search.
- Available articles.
- Relevant knowledge actions.
- Resolution confirmation.

Allow participants to make decisions and experience the consequences of those decisions.

Include contextual feedback explaining:

- Why a decision is appropriate.
- Why an alternative is less appropriate.
- Which KCS behaviours are demonstrated.
- What the learner should do next in the generic training workflow; the instructor explains actual Halo behaviour live.

Provide facilitator-controlled answer reveals.

Include a practical competency assessment that evaluates decision-making and application rather than simple factual recall.

### Module 9 / Adoption and ongoing support

**Slides 58–64**

Reinforce confidence and practical expectations.

Suggested visual experiences:

- A visual representation of the first day using KCS.
- A knowledge base growing through daily contributions.
- A conceptual adoption and maturity visualization.
- A distinction between activity indicators and value outcomes.
- An interactive coaching support model.
- An expandable FAQ explorer.
- A practical daily workflow checklist.
- A strong closing composition reinforcing collective knowledge.

Conclude with three memorable actions:

1. Reuse what exists.
2. Improve what can be better.
3. Capture what is new.

The closing experience should connect back to the opening visual, completing the learning narrative.

---

## 10. Signature interactive experiences

Invest additional design effort in the following reusable models.

### The collective knowledge network

Show individual agents contributing knowledge into a shared system.

Demonstrate how:

- One agent resolves an issue.
- Knowledge is captured.
- Other agents reuse it.
- Improvements accumulate.
- Collective capability increases.
- Repeated investigation decreases.

### The Double Loop explorer

Build an interactive SVG-based representation of the KCS Double Loop.

Allow users to explore:

- The Solve Loop.
- The Evolve Loop.
- The four Solve Loop practices.
- Relationships between knowledge work and organizational improvement.
- The feedback between individual experience and collective learning.

### The ticket-handling workflow

Create an interactive branching workflow model that illustrates:

- Issue understanding.
- Search.
- Evaluation.
- Reuse.
- Improvement.
- Creation.
- Resolution.
- Linking.
- Closure.

Allow individual stages to be highlighted when referenced elsewhere in the course.

### The knowledge decision engine

Create a scenario-driven interactive model that guides learners toward:

- Reuse.
- Improve.
- Create.
- Flag.
- Continue investigating.

Use this as a practical decision aid and recurring teaching device.

### The article anatomy explorer

Create a realistic visual representation of a KCS article.

Make every major field independently interactive.

Show the relationship between:

- Findability.
- Applicability.
- Usability.
- Accuracy.
- Knowledge confidence.

### The knowledge maturation model

Demonstrate how an article can develop over time.

Illustrate:

- Initial issue capture.
- Resolution discovery.
- Knowledge contribution.
- Validation.
- Subsequent reuse.
- Continuous improvement.
- Appropriate publication.

### The virtual ticket workspace

Create a reusable simulated environment for demonstrations and practical exercises.

Use this consistently across the course rather than introducing disconnected mock interfaces.

---

## 11. Navigation and presentation controls

Support familiar presentation controls enhanced for a digital experience.

### Keyboard controls

- Right arrow: advance.
- Left arrow: return.
- Space: next reveal or advance.
- Escape: dismiss overlays or exit fullscreen.
- Home: first scene.
- End: final scene.
- F: toggle fullscreen.
- N: toggle facilitator notes.
- M: open module navigation.

Keyboard shortcuts must not interfere with typing inside simulations or interactive form fields.

### Navigation features

- Previous and next scene.
- Jump directly to a module.
- Jump directly to a specific slide.
- Search scene titles and course content.
- View course overview.
- Bookmark important scenes.
- Resume from the last viewed scene.
- Restart the course.
- Deep-link to individual scenes.

Display progress discreetly.

Clearly distinguish between advancing a progressive reveal and advancing to the next scene.

---

## 12. Practical training and facilitation

The experience must support a trainer delivering a live session.

Provide dedicated scene types for:

- Teaching.
- Interactive explanation.
- Live production demonstration.
- Group discussion.
- Individual exercise.
- Scenario walkthrough.
- Knowledge check.
- Debrief.
- Module recap.

Each demonstration scene should provide:

- Demonstration objective.
- Relevant workflow context.
- A concise audience-facing visual.
- Facilitator-only demonstration steps.
- Key teaching points.
- Expected outcome.
- A clear transition back to the presentation.

Where actual production demonstrations are required, make it easy for the facilitator to switch to the ticketing environment and return to the same scene without losing progress.

Exercises should have separate instruction, participation and debrief states.

Do not automatically reveal answers.

Use fictional or sanitized training records. Do not connect simulations to production systems or modify real customer records.

---

## 13. Content preservation and management

The supplied Markdown outline is the authoritative curriculum.

Preserve:

- All nine modules.
- All 64 slides.
- All learning objectives.
- All substantive teaching points.
- All demonstration instructions.
- All practical exercises.
- All discussion prompts.
- All key messages.
- All comparison tables.
- All article examples.
- All governance considerations.
- All assessment requirements.
- All supporting reference material.

Do not treat the visible presentation canvas as the only place where content exists.

Distribute the source content across:

- Primary presentation content.
- Visual labels.
- Interactive explanations.
- Contextual detail panels.
- Facilitator notes.
- Exercise instructions.
- Supporting references.
- Downloadable resources.

Maintain a clear mapping between each original slide and its corresponding interactive scene.

Separate content from presentation logic.

Create a structured content model containing fields such as:

- Scene ID.
- Original slide number.
- Module ID.
- Title.
- Learning objective.
- Scene type.
- Primary message.
- Visible content.
- Visual model.
- Interactive elements.
- Progressive reveal stages.
- Expanded explanations.
- Facilitator notes.
- Discussion prompts.
- Exercise configuration.
- Expected answers.
- Source references.

This should allow content to be updated without redesigning the application.

Include a comprehensive reference library for supporting materials that do not belong on the primary presentation canvas.

---

## 14. Technical architecture

Build a complete, functioning browser-based application.

### Technology

Use:

- Semantic HTML5.
- Modern CSS3.
- Vanilla JavaScript using ES modules where appropriate.
- SVG for interactive diagrams and conceptual models.
- CSS transitions and animations.
- Browser-native APIs.

Use JavaScript, not Java.

Avoid unnecessary frameworks, build tools and external dependencies.

The application should be capable of running from a simple local static web server without requiring a backend, database, authentication system or paid service.

### Suggested project structure

- `index.html` / Application entry point.
- `css/tokens.css` / Design tokens.
- `css/base.css` / Foundational styling.
- `css/layout.css` / Presentation architecture.
- `css/components.css` / Reusable interface components.
- `css/scenes.css` / Scene-specific compositions.
- `js/app.js` / Application initialization.
- `js/navigation.js` / Navigation and presentation controls.
- `js/renderer.js` / Scene rendering.
- `js/interactions.js` / Interactive behaviour.
- `js/simulations.js` / Training simulations.
- `js/presenter.js` / Facilitator functionality.
- `data/course.js` / Structured curriculum content.
- `assets/` / Icons, illustrations and diagrams.
- `source/` / Original Markdown curriculum.
- `README.md` / Setup and maintenance instructions.

Adjust the architecture where necessary, while maintaining separation of concerns.

### Functional requirements

- Fully functional navigation.
- Dynamic scene rendering.
- Interactive diagrams.
- Contextual detail panels.
- Progressive reveal functionality.
- Persistent course progress using local storage where appropriate.
- Functional keyboard shortcuts.
- Fullscreen support.
- Responsive layouts.
- Facilitator notes.
- Scenario and exercise state management.
- Accessible interaction states.
- Reliable reset functionality.
- Graceful handling of missing assets.

Avoid placeholder controls that do not perform their advertised function.

No runtime internet connection should be necessary for the core training experience. Live Halo demonstrations require their separately approved environment and connectivity. The application must provide a complete local simulation for each practical exercise.

---

## 15. Responsive presentation design

Design primarily for desktop and large-screen instructor-led delivery.

Optimize for:

- 16:9 presentation displays.
- 1920 × 1080.
- 1440 × 900.
- 1366 × 768.
- Standard conference room projection.
- Individual laptop use.

The main presentation canvas should generally fit within the viewport without requiring scrolling.

Allow scrolling within expanded detail panels and facilitator notes.

Support smaller screens through responsive layout adaptation rather than simply shrinking the entire presentation.

Maintain readable text sizes.

Do not allow important controls or content to become clipped when the browser is resized or zoomed.

---

## 16. Accessibility

Build accessibility into the experience from the beginning.

Include:

- Semantic document structure.
- Accessible buttons and controls.
- Visible keyboard focus.
- Logical tab order.
- Appropriate accessible names and labels.
- Screen-reader-compatible explanations of visual models.
- Keyboard-accessible interactive diagrams.
- Accessible modal focus management.
- Sufficient contrast.
- Reduced-motion support.
- Alternatives to drag-and-drop interactions.
- Non-colour indicators of state.
- Responsive text sizing.
- Accessible exercise feedback.

Aim for WCAG 2.2 AA alignment.

Visual-first must not mean visually dependent.

---

## 17. Performance and reliability

The experience must be reliable during live training.

Prioritize:

- Fast initial loading.
- Immediate navigation.
- Smooth interactions.
- Minimal external dependencies.
- Optimized SVG assets.
- Efficient DOM rendering.
- Predictable browser behaviour.
- Offline-capable core content.
- Preservation of presentation state.
- Reliable recovery after refreshing the browser.

Avoid large libraries for simple interactions.

Do not require external APIs or AI services for core functionality.

---

## 18. Avoid generic AI-generated design patterns

Explicitly avoid:

- A uniform card grid on every scene.
- Repeated icon-and-text layouts.
- Long walls of text.
- Excessive bullet lists.
- Generic dashboard aesthetics.
- Decorative illustrations unrelated to learning.
- Emoji as the primary visual language.
- Excessive pill-shaped badges.
- Excessive rounded containers.
- Random gradients.
- Decorative charts using invented data.
- Meaningless animations.
- Stock photography added merely to fill space.
- Unnecessary interface chrome.
- Conventional e-learning templates.
- PowerPoint layouts reproduced directly in HTML.

Visual variety should come from the nature of the information, not arbitrary decoration.

---

## 19. Implementation process

Before implementing the complete experience:

1. Read and understand the entire source Markdown document.
2. Create a content-to-scene mapping for all 64 slides.
3. Identify the primary learning objective of each scene.
4. Select an appropriate visual and interaction pattern for each scene.
5. Establish the design system and reusable components.
6. Identify recurring models that should be reused throughout the experience.
7. Develop the presentation shell.
8. Build the signature interactive experiences.
9. Implement the full curriculum.
10. Integrate practical simulations and exercises.
11. Add facilitator content.
12. Test navigation, accessibility, responsiveness and reliability.
13. Verify complete coverage against the original outline.

Do not stop after creating a prototype, opening screen or sample module.

Deliver the complete training experience.

Follow the live demonstration boundary in `KCS_York_Halo_Release_Inputs.md`. No actual Halo screenshots, configuration, local policy or institutional inputs are required. Teach local objectives through presenter cues for the instructor and implement complete generic learning content. Never render missing values, placeholders, guessed procedures or development notes. Live demonstration readiness is the instructor’s responsibility, not a software blocker.

---

## 20. Required deliverables

Deliver:

- The complete HTML, CSS and JavaScript application.
- All 64 interactive training scenes.
- All nine training modules.
- A reusable visual design system.
- Interactive KCS models.
- Simulated ticketing workflows.
- Practical exercises.
- Knowledge checks.
- Facilitator notes.
- Presentation controls.
- Course overview and navigation.
- Supporting reference library.
- Editable structured content.
- Original source curriculum.
- Content coverage mapping.
- Setup and maintenance documentation.

The application must be usable for an actual instructor-led training session.

---

## 21. Acceptance criteria

The experience is successful when:

- It communicates concepts more effectively than a conventional PowerPoint.
- The primary screens are concise and visually driven.
- Every major KCS concept has an appropriate visual representation.
- Interaction meaningfully improves understanding.
- Detailed information remains accessible without overwhelming the screen.
- The entire original curriculum is preserved.
- The facilitator can confidently control the learning sequence.
- Learners can explore concepts and practise realistic decisions.
- Knowledge workflows are understandable without previous KCS experience.
- The interface feels cohesive and professionally designed.
- All advertised interactions work.
- The course can run reliably without an internet connection.
- The experience is accessible and readable.
- The application is maintainable and adaptable.
- No unverified production functionality is presented as fact.

## Final creative direction

Do not think of this project as building 64 web-based slides.

Think of it as designing a connected, interactive learning environment containing 64 carefully orchestrated scenes.

Use visual storytelling to introduce concepts.

Use interaction to deepen understanding.

Use simulation to develop practical competency.

Use progressive disclosure to manage complexity.

Use consistent visual models to reinforce learning.

Use the full capabilities of the browser to create an experience that would not be possible in a traditional presentation.

The final product should feel like a premium digital learning experience designed specifically for the way knowledge workers learn and apply KCS.

**Show the concept. Let learners explore it. Demonstrate it in context. Let them practise it. Reinforce it through application.**

---

## The fundamental experience design

The following illustrates the type of transformation the prompt is intended to achieve.

### Traditional PowerPoint

#### The four Solve Loop practices

- Capture information as you discover it.
- Structure information for reuse.
- Reuse existing knowledge.
- Improve knowledge through use.
- Integrate these practices into ticket handling.
- Practices are not strictly sequential.

### Interactive digital experience / working concept

> 02 / THE KCS METHODOLOGY
>
> **Four practices in one workflow**
>
> Select a practice to explore how it fits into your work.

```mermaid
flowchart TB
    C((Capture)) --- S((Solve Loop))
    I((Improve)) --- S
    S --- T((Structure))
    S --- R((Reuse))
    classDef capture fill:#AF0D1A,color:#fff,stroke:#AF0D1A
    classDef structure fill:#31566D,color:#fff,stroke:#31566D
    classDef reuse fill:#176B52,color:#fff,stroke:#176B52
    classDef improve fill:#9A5B12,color:#fff,stroke:#9A5B12
    classDef core fill:#171717,color:#fff,stroke:#5F5F5F
    class C capture
    class T structure
    class R reuse
    class I improve
    class S core
```

**Visual and interaction specification:** A deep charcoal presentation canvas (`#171717`) with white headline typography and muted secondary text. The Solve Loop sits at the centre of a radial SVG model, with Capture above, Structure to the right, Reuse below and Improve to the left. Each practice has a distinct accent colour, circular node, connecting line and corresponding selectable control. The active practice has a stronger outline, brighter fill and solid connector; other connectors are subdued and dashed. The default active practice is Reuse.

| Practice | Accent | Icon | Contextual headline |
|---|---|---|---|
| Capture | `#AF0D1A` | File plus | Capture what you discover. |
| Structure | `#31566D` | Layout template | Make knowledge reusable. |
| Reuse | `#176B52` | Search | Use what we already know. |
| Improve | `#9A5B12` | Pencil | Leave knowledge better. |

Selecting a practice highlights its visual node and replaces the contextual explanation and example below the model. The visual remains consistent while the contextual explanation changes.

<details>
<summary>Capture / Capture what you discover.</summary>

Record the requestor's context, symptoms, environment and new findings as you work. Do not wait until the end of the day.

**In practice:** Capture the exact error message from an incoming ticket.

</details>

<details>
<summary>Structure / Make knowledge reusable.</summary>

Organize information consistently using the article template so someone unfamiliar with the original ticket can understand and apply it.

**In practice:** Separate the issue, environment, resolution and cause.

</details>

<details open>
<summary>Reuse / Use what we already know.</summary>

Search early and search often. Evaluate relevant knowledge, apply it and link it to the ticket.

**In practice:** Find an existing article instead of repeating an investigation.

</details>

<details>
<summary>Improve / Leave knowledge better.</summary>

Review knowledge whenever you use it. Correct it when confident and authorized, or flag it for someone who can help.

**In practice:** Add a newly discovered prerequisite to an existing article.

</details>

*Module 2 · Scene 11 of 64 · Previous / Next · Progress: 17.1875%*

The example above represents the interactive concept in Markdown using a diagram, expandable details and explicit interaction specifications. The implemented HTML experience should provide the actual selectable visual model and dynamically updated contextual panel.

That is the design principle I would carry throughout the entire course: **a persistent visual mental model with explorable layers of information.** Agents should remember the models and how to apply them, rather than trying to remember hundreds of bullets from a presentation.


## Cloud delivery

Follow the implementation plan and AGENTS.md for incremental GitHub checkpoints and automated Pages deployment. All development and testing take place in the cloud or CI. The owner does not need to run a local server. A static server remains useful inside Codex for tests.
