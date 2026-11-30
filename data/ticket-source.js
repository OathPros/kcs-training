export const source = {
  "14": {
    "sourceTitle": "The new ticket-handling workflow",
    "headline": "Knowledge work inside ticket work",
    "durationMinutes": 6,
    "objective": "Locate knowledge activities in the ticket lifecycle.",
    "details": [
      "Where knowledge activities fit into the existing ticket lifecycle.",
      "Knowledge search as part of initial investigation.",
      "Decision points for reuse, improvement and creation.",
      "Knowledge activities during troubleshooting.",
      "Knowledge linking and ticket closure.",
      "Existing escalation and resolution responsibilities remain applicable."
    ],
    "facilitator": [
      "Emphasize illustrative, non-rigid workflow; normal escalation/ownership remains applicable. Explain linking after contribution to resolution"
    ],
    "sourceSection": "```mermaid\nflowchart TD\n    A[Receive or open ticket] --> B[Understand and capture the issue]\n    B --> C[Search the knowledge base]\n    C --> D{Relevant knowledge available?}\n    D -->|Yes| E[Reuse and review]\n    E --> F[Apply relevant knowledge]\n    F --> G[Fix or flag as needed]\n    D -->|No| H[Capture and resolve]\n    H --> I[Investigate and re-search]\n    I --> J[Create if gap remains]\n    G --> K[Confirm the resolution]\n    J --> K\n    K --> L[Link relevant resolution knowledge]\n    L --> M[Complete and close ticket]\n```\n\n*Illustrative workflow. Searching, capturing and improving can happen repeatedly throughout an interaction.*\n\n- Where knowledge activities fit into the existing ticket lifecycle.\n- Knowledge search as part of initial investigation.\n- Decision points for reuse, improvement and creation.\n- Knowledge activities during troubleshooting.\n- Knowledge linking and ticket closure.\n- Existing escalation and resolution responsibilities remain applicable."
  },
  "15": {
    "sourceTitle": "Introducing our new knowledge tool",
    "headline": "Meet your new knowledge tool",
    "durationMinutes": 8,
    "objective": "Locate knowledge features and return to a ticket independently.",
    "details": [
      "Where the knowledge tool is located within the ticketing environment.",
      "Accessing knowledge directly from a ticket.",
      "Opening the standalone knowledge interface, if applicable.",
      "Understanding the search panel and recommended articles.",
      "Viewing article details.",
      "Identifying article status, audience and metadata.",
      "Locating article creation, editing and feedback functions.",
      "Understanding available actions based on user permissions.",
      "Returning to the ticket without losing work."
    ],
    "facilitator": [
      "Follow original navigation demo steps, including standalone interface if applicable, suggested articles where available, status/audience/metadata, create/edit/feedback and permissions. Use controlled records. Return to scene after showing actual tool",
      "Where the knowledge tool is located within the ticketing environment.",
      "Accessing knowledge directly from a ticket.",
      "Opening the standalone knowledge interface, if applicable.",
      "Understanding the search panel and recommended articles.",
      "Viewing article details.",
      "Identifying article status, audience and metadata.",
      "Locating article creation, editing and feedback functions.",
      "Understanding available actions based on user permissions.",
      "Returning to the ticket without losing work."
    ]
  },
  "16": {
    "sourceTitle": "Understanding the issue before searching",
    "headline": "Understand before you search",
    "durationMinutes": 3,
    "objective": "Gather sufficient issue context before search.",
    "details": [
      "Listen to or read the request carefully.",
      "Identify what the requestor is trying to accomplish.",
      "Capture symptoms and exact error messages.",
      "Identify the affected product, service or application.",
      "Establish the relevant environment and circumstances.",
      "Ask clarifying questions where necessary.",
      "Distinguish observed symptoms from assumed causes.",
      "Avoid jumping immediately to a familiar solution.",
      "Insufficient context: VPN not working.",
      "Useful context: VPN disconnects immediately after connecting on Windows 11 following a password change."
    ],
    "facilitator": [
      "Discuss reading emailed tickets as well as calls; distinguish observations from assumed cause and clarify intended outcome"
    ],
    "sourceSection": "- Listen to or read the request carefully.\n- Identify what the requestor is trying to accomplish.\n- Capture symptoms and exact error messages.\n- Identify the affected product, service or application.\n- Establish the relevant environment and circumstances.\n- Ask clarifying questions where necessary.\n- Distinguish observed symptoms from assumed causes.\n- Avoid jumping immediately to a familiar solution.\n\n**Example:**\n\n- Insufficient context: VPN not working.\n- Useful context: VPN disconnects immediately after connecting on Windows 11 following a password change."
  },
  "17": {
    "sourceTitle": "Ticket information versus knowledge information",
    "headline": "A ticket is not a knowledge article",
    "durationMinutes": 3,
    "objective": "Separate individual ticket history from reusable knowledge.",
    "details": [
      "Both records serve different purposes.",
      "An article should not simply duplicate ticket notes.",
      "Maintain required ticket documentation.",
      "Extract reusable knowledge from the experience.",
      "Preserve relevant technical context while removing sensitive details."
    ],
    "facilitator": [
      "Preserve required ticket documentation; do not copy ticket notes wholesale; generalize technical context and strip sensitive details"
    ],
    "sourceSection": "| Ticket | Knowledge article |\n|---|---|\n| Individual request or incident | Reusable problem and resolution |\n| Customer-specific information | Generalized context |\n| Ticket history and communications | Relevant symptoms and environment |\n| Investigation timeline | Useful diagnostic findings |\n| Individual actions taken | Repeatable resolution steps |\n| Customer identity and identifiers | No unnecessary personal information |\n| Record of a particular event | Resource for future events |\n\n- Both records serve different purposes.\n- An article should not simply duplicate ticket notes.\n- Maintain required ticket documentation.\n- Extract reusable knowledge from the experience.\n- Preserve relevant technical context while removing sensitive details.",
    "comparison": [
      [
        "Ticket",
        "Knowledge article"
      ],
      [
        "Individual request or incident",
        "Reusable problem and resolution"
      ],
      [
        "Customer-specific information",
        "Generalized context"
      ],
      [
        "Ticket history and communications",
        "Relevant symptoms and environment"
      ],
      [
        "Investigation timeline",
        "Useful diagnostic findings"
      ],
      [
        "Individual actions taken",
        "Repeatable resolution steps"
      ],
      [
        "Customer identity and identifiers",
        "No unnecessary personal information"
      ],
      [
        "Record of a particular event",
        "Resource for future events"
      ]
    ]
  }
};
