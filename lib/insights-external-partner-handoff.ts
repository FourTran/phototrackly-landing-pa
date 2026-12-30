import type { Insight } from './insights';

export const externalPartnerHandoff: Insight = {
  "slug": "external-property-photography-partner-handoff",
  "category": "Team operations",
  "title": "How to hand a real estate shoot to an outside photographer",
  "description": "Give an outside property photographer a brief they can accept, route on-site changes to the right person, and check the files before releasing the job.",
  "answer": "Before dispatch, have the partner accept a specific property, capture list, upload deadline and contact for exceptions. After the shoot, someone at the studio must open the files and reconcile them against that list before the editor takes ownership.",
  "intro": "An agent calls at 4 p.m. asking for the detached studio photos. The photographer you hired remembers the main house and says the upload finished. Your editor never knew there was a second building. The expensive part is getting someone back through the door. A short, two-way handoff gives each person a chance to catch the omission while the photographer is still there.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/external-property-photography-partner-handoff-v1.webp",
  "imageAlt": "Studio coordinator reviewing a shoot checklist with a visiting photographer at a property entrance.",
  "readingMinutes": 4,
  "publishedAt": "2026-12-30",
  "sections": [
    {
      "heading": "Give the partner a brief they can accept or decline",
      "paragraphs": [
        "Send one assignment with the job reference, local appointment time, spaces to capture, services excluded, expected source files and upload deadline. Use a private channel for access details. Ask for a reply confirming the whole brief or naming the part the photographer cannot take. Until that reply arrives, the coordinator still owns coverage.",
        "Fourth Wall Production describes a US arrangement in which a freelance photographer follows the studio’s shot list, sends the raw files and leaves editing and client delivery to the studio. Australian provider Michael Blyde Photography describes briefing associate photographers when subcontracting work. Put your own division of responsibility in the assignment so the partner knows where their job ends."
      ]
    },
    {
      "heading": "Decide who can change the shoot at the property",
      "paragraphs": [
        "Suppose an agent asks the visiting photographer for a twilight exterior. The partner can record the request and flag the light window. The studio coordinator checks the booking, confirms any change with the client and issues a revised brief. Give the partner a decision deadline and a fallback they can follow if nobody answers."
      ],
      "table": {
        "headers": [
          "What the partner encounters",
          "Who decides",
          "What the editor receives"
        ],
        "rows": [
          [
            "Detached studio locked",
            "Coordinator checks access with the agent before departure",
            "Missing space, decision time and agreed next action"
          ],
          [
            "Extra twilight exterior requested",
            "Studio confirms scope and a return time with the client",
            "A separate assignment if approved"
          ],
          [
            "A room is unsafe to enter",
            "Photographer stops and informs the coordinator",
            "An exception against the shot list"
          ]
        ]
      }
    },
    {
      "heading": "Accept the source files while a return visit is still avoidable",
      "paragraphs": [
        "Use two acknowledgments. First the partner names the job, the uploaded sets and any gaps. Then the receiving coordinator opens a sample from each required set, checks the property identity and compares coverage with the accepted brief. A file count alone cannot distinguish two sets of kitchen brackets from the missing outbuilding.",
        "In the detached-studio example, the partner flags the locked door before leaving. The coordinator gets access while the photographer is nearby. Production can begin on the main house, and the editor knows exactly which set is still due. If access fails, leave the exception open with a named owner and a time for the next client update."
      ]
    },
    {
      "heading": "Keep one person accountable for the client handback",
      "paragraphs": [
        "When the source sets pass intake, the editor accepts the available work. The coordinator retains the client conversation and decides how to handle any outstanding capture. Before releasing a gallery, reconcile the outstanding list with what the client agreed to receive. Keep the partner’s upload confirmation and the client delivery record as separate entries.",
        "Try this with a past job that needed a return visit. Give a colleague only the brief and handoff record. Can they tell which building is missing, who can authorize another visit, and whether the agent was told? If they need the owner’s chat history, put that missing decision in the handoff."
      ]
    }
  ],
  "closing": "Bring an anonymized partner brief to a PhotoTrackly demo and ask to walk through a locked-room exception from capture to client update. You can also request a callback to discuss how your studio works.",
  "sources": [
    {
      "label": "Fourth Wall Production — what a freelance shoot includes",
      "url": "https://www.fourthwallproduction.com/real-estate-photographer-jobs"
    },
    {
      "label": "Michael Blyde Photography — associate photographers and subcontracting, section 10",
      "url": "https://www.michaelblyde.com/real-estate/tos/"
    }
  ],
  "related": [
    {
      "href": "/insights/complete-property-shoot-job-instructions",
      "label": "Write the property shoot brief"
    },
    {
      "href": "/insights/files-to-send-real-estate-photo-editor",
      "label": "Check what the editor needs at intake"
    }
  ]
};
