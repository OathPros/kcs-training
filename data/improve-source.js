export const source = {
  "25": {
    "sourceTitle": "Reuse is review",
    "headline": "Reuse is review",
    "durationMinutes": 4,
    "objective": "Assess article quality whenever it is used.",
    "details": [
      "Is the article accurate?",
      "Is the language understandable?",
      "Does the article match the requestor's experience?",
      "Are instructions complete and usable?",
      "Is important context missing?",
      "Are any steps outdated?",
      "Could the article be easier to find?",
      "Would another agent be able to resolve the same issue using it?",
      "Improve knowledge when a meaningful opportunity is identified.",
      "Do not edit an article unnecessarily when it already serves its purpose."
    ],
    "facilitator": [
      "Review source questions; explain review does not mean edit every time"
    ],
    "sourceSection": "Every interaction with knowledge is an opportunity to assess its quality.\n\n- Is the article accurate?\n- Is the language understandable?\n- Does the article match the requestor's experience?\n- Are instructions complete and usable?\n- Is important context missing?\n- Are any steps outdated?\n- Could the article be easier to find?\n- Would another agent be able to resolve the same issue using it?\n\n- Improve knowledge when a meaningful opportunity is identified.\n- Do not edit an article unnecessarily when it already serves its purpose."
  },
  "26": {
    "sourceTitle": "Flag it or fix it",
    "headline": "Flag it or fix it",
    "durationMinutes": 4,
    "objective": "Choose fix or flag based on confidence and authorization.",
    "details": [
      "Fix when you understand the required change and have permission.",
      "Flag when you are uncertain or lack editing permissions.",
      "Flag potentially unsafe or technically incorrect instructions promptly.",
      "Provide sufficient information for another person to investigate.",
      "Follow designated escalation routes for high-risk content.",
      "Do not ignore known inaccuracies.",
      "Do not create a duplicate article as a workaround for editing restrictions."
    ],
    "facilitator": [
      "Explain what specific actionable feedback looks like, and why uncertainty is a reason to flag rather than guess"
    ],
    "sourceSection": "```mermaid\nflowchart TD\n    A[You identify a problem with an article] --> B{Are you confident in the correction and authorized to make it?}\n    B -->|Yes| C[Fix it]\n    C --> D[Make the appropriate update and save it.]\n    B -->|No| E[Flag it]\n    E --> F[Provide actionable feedback for someone who can correct it.]\n```\n\n- Fix when you understand the required change and have permission.\n- Flag when you are uncertain or lack editing permissions.\n- Flag potentially unsafe or technically incorrect instructions promptly.\n- Provide sufficient information for another person to investigate.\n- Follow designated escalation routes for high-risk content.\n- Do not ignore known inaccuracies.\n- Do not create a duplicate article as a workaround for editing restrictions."
  },
  "27": {
    "sourceTitle": "What meaningful improvement looks like",
    "headline": "Small changes can make knowledge more useful",
    "durationMinutes": 4,
    "objective": "Identify meaningful improvements that improve reuse.",
    "details": [
      "Adding a missing error message.",
      "Adding terminology that requestors commonly use.",
      "Clarifying ambiguous instructions.",
      "Correcting outdated navigation steps.",
      "Adding a missing prerequisite.",
      "Improving environmental details.",
      "Correcting a verified technical error.",
      "Adding a useful diagnostic step.",
      "Removing irrelevant or misleading information.",
      "Improving the title or formatting to support findability."
    ],
    "facilitator": [
      "Explain benefit of each change; ask which gap would cause another ticket or failed search"
    ],
    "sourceSection": "- Adding a missing error message.\n- Adding terminology that requestors commonly use.\n- Clarifying ambiguous instructions.\n- Correcting outdated navigation steps.\n- Adding a missing prerequisite.\n- Improving environmental details.\n- Correcting a verified technical error.\n- Adding a useful diagnostic step.\n- Removing irrelevant or misleading information.\n- Improving the title or formatting to support findability."
  },
  "28": {
    "sourceTitle": "Improving knowledge: live tool demonstration",
    "headline": "Watch knowledge improve in the tool",
    "durationMinutes": 5,
    "objective": "Edit or flag existing knowledge using permitted actions.",
    "details": [
      "Open an existing article from a ticket.",
      "Locate the editing function.",
      "Review editable fields.",
      "Make a meaningful improvement.",
      "Preview the revised article, if supported.",
      "Save the change according to the applicable lifecycle.",
      "Show version history or audit information, where available.",
      "Demonstrate how to flag an article.",
      "Enter specific and actionable feedback.",
      "Demonstrate where feedback is routed.",
      "Return to the ticket workflow."
    ],
    "facilitator": [
      "Follow source steps: show editable fields, preview if supported, lifecycle, version/audit if available, feedback and routing, return to ticket. Use authorized controlled records",
      "Open an existing article from a ticket.",
      "Locate the editing function.",
      "Review editable fields.",
      "Make a meaningful improvement.",
      "Preview the revised article, if supported.",
      "Save the change according to the applicable lifecycle.",
      "Show version history or audit information, where available.",
      "Demonstrate how to flag an article.",
      "Enter specific and actionable feedback.",
      "Demonstrate where feedback is routed.",
      "Return to the ticket workflow."
    ],
    "sourceSection": "- Open an existing article from a ticket.\n- Locate the editing function.\n- Review editable fields.\n- Make a meaningful improvement.\n- Preview the revised article, if supported.\n- Save the change according to the applicable lifecycle.\n- Show version history or audit information, where available.\n- Demonstrate how to flag an article.\n- Enter specific and actionable feedback.\n- Demonstrate where feedback is routed.\n- Return to the ticket workflow."
  },
  "29": {
    "sourceTitle": "Practical exercise: Fix or flag",
    "headline": "Choose the right action",
    "durationMinutes": 3,
    "objective": "Choose fix or flag and verify submission.",
    "details": [
      "Identify the problem with each article.",
      "Decide whether to fix or flag it.",
      "Make the permitted correction or submit feedback.",
      "Explain their decision.",
      "Verify that the update or feedback was saved."
    ],
    "facilitator": [
      "Compare decisions; reinforce specific feedback and no duplication; verify results"
    ],
    "sourceSection": "**Scenario A:** An article is correct but missing a common error message.\n\n**Scenario B:** An article contains instructions that appear incorrect, but the agent is unsure of the correct procedure.\n\n**Scenario C:** An article requires an update that the agent does not have permission to make.\n\nParticipants must:\n\n- Identify the problem with each article.\n- Decide whether to fix or flag it.\n- Make the permitted correction or submit feedback.\n- Explain their decision.\n- Verify that the update or feedback was saved."
  }
};
