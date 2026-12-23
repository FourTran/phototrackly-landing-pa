import type { Insight } from './insights';

export const duplicateOrderReconciliationDraft: Insight = {
  "slug": "reconcile-duplicate-property-media-orders",
  "category": "Operations",
  "title": "How to Reconcile Duplicate Real Estate Photography Orders",
  "description": "Prevent duplicate shoots when agents and studio staff submit the same property request. Confirm the intended order, preserve its history and release only verified work.",
  "answer": "Treat two similar booking requests as a possible duplicate, not an automatic cancellation. Compare the client, property and unit, requested services, shoot window and commissioning reference. Have one coordinator confirm whether the requests represent one job or separate work before changing assignments, payment or delivery records.",
  "intro": "An agent books listing photos through your online order form while a coordinator enters the same request from an earlier email. Both orders look legitimate, and two photographers may receive assignments before anyone notices. The owner then has to reconcile the calendar, client promises and potentially duplicate charges. This is a daily intake problem, distinct from reconciling records during a software migration or managing two genuinely separate units at the same address.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/reconcile-duplicate-property-media-orders-v1.webp",
  "imageAlt": "Studio coordinator comparing two paper order forms beside a printed property photograph",
  "readingMinutes": 5,
  "sections": [
    {
      "heading": "Make every intake channel part of the same review",
      "paragraphs": [
        "List where work enters your studio: client order forms, coordinator-entered requests, email and phone. Give each received request its own reference and retain its original channel and received time. Search open and recently confirmed jobs before creating a second confirmed assignment. An address alone is not a reliable match; repeat shoots and separate units can legitimately share it.",
        "HDPhotoHub documents both a client-facing order form and staff placing orders for clients. Those two documented paths illustrate why a studio needs an intake reconciliation policy. They do not establish the frequency of duplicate bookings or a platform's deduplication behavior."
      ],
      "bullets": [
        "Compare the commissioning client, property/unit and requested service scope.",
        "Check the shoot window and any client reference against existing confirmed work.",
        "Mark ambiguous requests pending review instead of confirming a second crew."
      ]
    },
    {
      "heading": "Assign one decision owner and protect existing commitments",
      "paragraphs": [
        "Ask one coordinator to verify whether the later request is a repeat, an approved change, or genuinely new work. Contact the authorized client when scope is ambiguous. Keep both source references and record the reason, decision time and responsible person. Do not remove a live appointment or charge based solely on a similarity match.",
        "If a confirmed duplicate exists, identify which record holds the agreed services, appointment and current instructions. Reconcile the duplicate's notes and any downstream assignments in your existing systems; have the responsible staff acknowledge changes. Check payments and invoices separately with the authorized billing owner before taking any financial action."
      ],
      "table": {
        "headers": [
          "Decision",
          "Required evidence",
          "Next action"
        ],
        "rows": [
          [
            "Possible duplicate",
            "Matching brief, unclear intent",
            "Coordinator reviews"
          ],
          [
            "Confirmed duplicate",
            "Client or agreed order reference",
            "Keep one authoritative job; reconcile linked records"
          ],
          [
            "Approved change",
            "Confirmed revised scope",
            "Update the existing job and brief"
          ],
          [
            "Separate order",
            "Distinct commissioned work",
            "Retain both jobs and assignments"
          ]
        ]
      }
    },
    {
      "heading": "Worked example: two bookings for one commissioned shoot",
      "paragraphs": [
        "Imagine an agent emails a request for 25 photos and a floor plan at Unit 3C for Tuesday at 10:00. The coordinator enters J-201, then the agent submits the same scope online as J-202. Before: the schedule shows two assignments and the editor plans for two packages, even though the studio has only one confirmed commission.",
        "After: the intake coordinator flags J-202, checks the client's instruction and confirms one shoot. The agreed appointment and services remain on J-201; both intake references and the duplicate decision are retained. The scheduler withdraws the extra assignment only after confirming it is unnecessary, and the billing owner checks whether any payment or invoice needs reconciliation. The production team expects one photo set and one floor plan. This is a fictional example, not a measured customer outcome."
      ]
    },
    {
      "heading": "Test duplicate handling when evaluating a studio workspace",
      "paragraphs": [
        "Run a fictional duplicate request through your current tools. Can staff identify the possible match before dispatch, distinguish a genuine separate order, and find the agreed appointment without losing history? Check that the editor and delivery owner see the correct service scope after reconciliation. A searchable job list alone does not prove a safe merge or cancellation workflow.",
        "PhotoTrackly is in development around connected property jobs, manual assignment and production handoffs. Bring an anonymized example of an order received through two channels to a personalized demo and ask which steps can be demonstrated today. Automated matching, transactional order merging, billing reversal and external integrations are not confirmed capabilities."
      ]
    }
  ],
  "closing": "If duplicate bookings or intake changes interrupt your team's schedule, book a personalized PhotoTrackly demo to discuss how your studio identifies and owns the authoritative job record. A demo is not production SaaS access. You can also request a callback.",
  "sources": [
    {
      "label": "HDPhotoHub documentation — staff order creation",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/37575924376212-How-do-I-place-an-order-for-my-client"
    },
    {
      "label": "HDPhotoHub documentation — client order form setup",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/49373580375188-How-do-I-set-up-my-order-form"
    }
  ],
  "related": [
    {
      "href": "/insights/multi-unit-property-media-job-identity",
      "label": "Distinguish genuine orders at a shared property address"
    },
    {
      "href": "/insights/manage-real-estate-photography-order-changes",
      "label": "Handle approved changes to an existing order"
    }
  ]
};
