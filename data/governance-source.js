export const source = {
  "46": {
    "sourceTitle": "Understanding the knowledge lifecycle",
    "headline": "Knowledge matures with confidence",
    "durationMinutes": 4,
    "objective": "Distinguish confidence states from publication and understand maturation.",
    "details": [
      "Explain the purpose of article confidence.",
      "Explain how knowledge matures over time.",
      "Identify the lifecycle states configured in our tool.",
      "Understand when each state should be used.",
      "Explain who can change article states.",
      "Distinguish validation from external publication.",
      "Understand that validated knowledge may still require improvement."
    ],
    "facilitator": [
      "Explain configured states, who can transition, and validation vs external publication; validated knowledge can still improve"
    ],
    "sourceSection": "```mermaid\nflowchart TD\n    W[Work in progress] --> N[Not validated]\n    N --> V[Validated]\n```\n\n| State | Meaning |\n|---|---|\n| **Work in progress** | The issue is captured; resolution is not yet known. |\n| **Not validated** | A resolution exists, but confidence or contributor permissions limit validation. |\n| **Validated** | High confidence in accuracy and alignment with the content standard. |\n| **Archived** | Removed from active use when appropriate. |\n\n*Illustrative maturation path. Articles do not necessarily pass through every state in sequence.*\n\n- Explain the purpose of article confidence.\n- Explain how knowledge matures over time.\n- Identify the lifecycle states configured in our tool.\n- Understand when each state should be used.\n- Explain who can change article states.\n- Distinguish validation from external publication.\n- Understand that validated knowledge may still require improvement.",
    "comparison": [
      [
        "State",
        "Meaning"
      ],
      [
        "**Work in progress**",
        "The issue is captured; resolution is not yet known."
      ],
      [
        "**Not validated**",
        "A resolution exists, but confidence or contributor permissions limit validation."
      ],
      [
        "**Validated**",
        "High confidence in accuracy and alignment with the content standard."
      ],
      [
        "**Archived**",
        "Removed from active use when appropriate."
      ]
    ]
  },
  "47": {
    "sourceTitle": "What if I don't know the resolution yet?",
    "headline": "What if we don't know the answer yet",
    "durationMinutes": 3,
    "objective": "Capture unresolved knowledge appropriately without presenting it as a solution.",
    "details": [
      "Capture the issue and environment when appropriate.",
      "Create work-in-progress knowledge according to the workflow.",
      "Make unresolved knowledge discoverable to appropriate internal teams.",
      "Continue troubleshooting or escalate the ticket.",
      "Collaborate with other knowledge workers.",
      "Add the resolution once it becomes known.",
      "Update the article state appropriately.",
      "Avoid presenting incomplete knowledge as a confirmed solution.",
      "Follow the local process for unresolved or abandoned work-in-progress articles."
    ],
    "facilitator": [
      "Discuss visibility to appropriate internal teams and local abandoned-WIP process; never offer incomplete article as confirmed answer"
    ],
    "sourceSection": "- Capture the issue and environment when appropriate.\n- Create work-in-progress knowledge according to the workflow.\n- Make unresolved knowledge discoverable to appropriate internal teams.\n- Continue troubleshooting or escalate the ticket.\n- Collaborate with other knowledge workers.\n- Add the resolution once it becomes known.\n- Update the article state appropriately.\n- Avoid presenting incomplete knowledge as a confirmed solution.\n- Follow the local process for unresolved or abandoned work-in-progress articles."
  },
  "48": {
    "sourceTitle": "Knowledge roles and permissions",
    "headline": "Competency determines responsibility",
    "durationMinutes": 3,
    "objective": "Distinguish competency roles from tool permissions.",
    "details": [
      "Introduction to the KCS competency and licensing model.",
      "What permissions agents will have at go-live.",
      "What agents can create, edit and validate.",
      "What agents cannot do without additional permissions.",
      "How permissions develop through demonstrated competency.",
      "Who to contact when an action is restricted.",
      "Difference between KCS competency and software access."
    ],
    "facilitator": [
      "Explain competency/licensing, go-live access, development and whom to contact. Avoid mapping role names to actual access without evidence"
    ],
    "sourceSection": "| KCS role | Typical responsibility |\n|---|---|\n| Candidate | Learning KCS and developing proficiency under guidance |\n| Contributor | Independently contributing and validating knowledge within assigned permissions |\n| Publisher | Managing publication to appropriate external audiences |\n| Coach | Developing knowledge worker competency |\n| Knowledge Domain Expert | Improving knowledge health within a domain |\n\n- Introduction to the KCS competency and licensing model.\n- What permissions agents will have at go-live.\n- What agents can create, edit and validate.\n- What agents cannot do without additional permissions.\n- How permissions develop through demonstrated competency.\n- Who to contact when an action is restricted.\n- Difference between KCS competency and software access.",
    "comparison": [
      [
        "KCS role",
        "Typical responsibility"
      ],
      [
        "Candidate",
        "Learning KCS and developing proficiency under guidance"
      ],
      [
        "Contributor",
        "Independently contributing and validating knowledge within assigned permissions"
      ],
      [
        "Publisher",
        "Managing publication to appropriate external audiences"
      ],
      [
        "Coach",
        "Developing knowledge worker competency"
      ],
      [
        "Knowledge Domain Expert",
        "Improving knowledge health within a domain"
      ]
    ]
  },
  "49": {
    "sourceTitle": "Article audience and information security",
    "headline": "Who can see this knowledge",
    "durationMinutes": 3,
    "objective": "Choose appropriate audiences and remove restricted information.",
    "details": [
      "Understand internal, partner and external audiences where applicable.",
      "Select the appropriate audience.",
      "Understand which articles can be shared with requestors.",
      "Do not expose internal-only procedures externally.",
      "Do not include passwords, tokens or authentication secrets.",
      "Remove unnecessary personal and customer-specific information.",
      "Avoid confidential business information.",
      "Sanitize screenshots and attachments.",
      "Follow existing information classification requirements.",
      "Flag knowledge that exposes sensitive information.",
      "Apply mandatory security and compliance review requirements."
    ],
    "facilitator": [
      "Cover classification, sanitized attachments, sharing, confidentiality and mandatory review; don't display real secrets"
    ],
    "sourceSection": "- Understand internal, partner and external audiences where applicable.\n- Select the appropriate audience.\n- Understand which articles can be shared with requestors.\n- Do not expose internal-only procedures externally.\n- Do not include passwords, tokens or authentication secrets.\n- Remove unnecessary personal and customer-specific information.\n- Avoid confidential business information.\n- Sanitize screenshots and attachments.\n- Follow existing information classification requirements.\n- Flag knowledge that exposes sensitive information.\n- Apply mandatory security and compliance review requirements."
  },
  "50": {
    "sourceTitle": "Quality and the content standard checklist",
    "headline": "Would another agent be able to use this",
    "durationMinutes": 2,
    "objective": "Self-review quality before saving and support coaching.",
    "details": [
      "Is the title descriptive?",
      "Is the issue understandable?",
      "Is the requestor's context captured?",
      "Is the environment relevant and sufficient?",
      "Is the resolution accurate and actionable?",
      "Is the cause included where appropriate and known?",
      "Is the article appropriately formatted?",
      "Is the correct status selected?",
      "Is the audience appropriate?",
      "Has sensitive information been removed?",
      "Have I avoided unnecessary duplication?",
      "Could another knowledge worker successfully reuse this?"
    ],
    "facilitator": [
      "Explain use in coaching; ask another agent to assess article quality; reference actual checklist when supplied"
    ],
    "sourceSection": "Before completing an article, ask:\n\n- Is the title descriptive?\n- Is the issue understandable?\n- Is the requestor's context captured?\n- Is the environment relevant and sufficient?\n- Is the resolution accurate and actionable?\n- Is the cause included where appropriate and known?\n- Is the article appropriately formatted?\n- Is the correct status selected?\n- Is the audience appropriate?\n- Has sensitive information been removed?\n- Have I avoided unnecessary duplication?\n- Could another knowledge worker successfully reuse this?\n\nIntroduce how the checklist will be used in coaching and competency development."
  }
};
