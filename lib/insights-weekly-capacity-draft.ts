import type { Insight } from './insights';

// Unregistered editorial draft. Assign actual publication date only on release.
export const weeklyCapacityDraft: Insight = {
  "slug": "balance-photographer-editor-weekly-capacity",
  "category": "Team operations",
  "title": "How to Balance Photographer and Editor Capacity Across a Property Media Week",
  "description": "Use a weekly capture, editing and QC capacity budget to manage carryover, assess new property orders and avoid overcommitting delivery deadlines.",
  "answer": "Plan next week's commitments against separate photographer, editor and reviewer hour budgets. Subtract fixed obligations and recovery reserves, include unfinished work from this week, and accept new orders only when the relevant skills and delivery windows fit every stage.",
  "intro": "Friday afternoon, the booking calendar still has open slots for next week, but two editors already have unfinished jobs and the only video reviewer is unavailable on Thursday. Accepting more shoots because a photographer is free can turn next week's sales into late deliveries. A weekly commitment budget connects booking decisions to the capacity available after capture, before the client promise is made.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/balance-photographer-editor-weekly-capacity-v1.webp",
  "imageAlt": "Two studio workers comparing weekly schedules and property job sheets",
  "readingMinutes": 7,
  "sections": [
    {
      "heading": "Build separate weekly budgets for capture, editing and QC",
      "paragraphs": [
        "At the end of each week, list the hours each person can actually commit during the next seven days. For photographers, exclude travel, setup, breaks, training and recovery time before allocating capture hours. For editors and reviewers, exclude leave, meetings, recurring administrative work and a reserve for corrections. Do not count an individual who works in two roles twice: allocate their shared hours once across the stages.",
        "Then divide the available hours by skill and working window. Video editing time cannot automatically substitute for floor-plan review, and a contractor who works on Tuesday cannot resolve a Monday delivery promise. Use recent comparable studio jobs to estimate effort for each ordered service, with a range when the scope is uncertain. Tonomo's service documentation explicitly separates its on-site scheduling estimates from editing and project management. Its photographer skillset documentation also describes restricting bookings to people qualified for the selected services. Use these as examples of why capture availability, service skills and post-production capacity are separate planning inputs; neither document establishes that a vendor calculates a studio's complete weekly capacity."
      ],
      "bullets": [
        "Capture: estimate booked service work and protect route feasibility.",
        "Editing: separate standard photo sets, video and other specialist output.",
        "QC: reserve review time by service, owner and delivery window.",
        "Subtract normal recovery reserves before using the capacity figures."
      ]
    },
    {
      "heading": "Carry unfinished commitments into the next week before accepting more orders",
      "paragraphs": [
        "Create a small weekly ledger with the property or synthetic job identifier, outstanding service, next owner, remaining effort, due window and dependency. Count only the remaining work for a partially completed task, but include the time needed for a known correction or unresolved review. Do not reset the queue on Monday or count an already approved deliverable as new work.",
        "Group carryover, already accepted orders and tentative requests separately. For each date window, the total remaining demand from the first two groups is committed capacity. Tentative bookings are an additional demand scenario, not confirmed orders. HDPhotoHub's help center describes setting task due times at the property level and notifying the responsible team member. Use that type of due-time evidence to place the work in the correct planning window rather than treating a weekly total as a guarantee."
      ],
      "table": {
        "headers": [
          "Demand group",
          "What belongs in it",
          "Booking decision"
        ],
        "rows": [
          [
            "Carryover",
            "Unfinished edits, reviews and known corrections",
            "Reserve time first"
          ],
          [
            "Confirmed",
            "Remaining work for accepted orders",
            "Protect existing promises"
          ],
          [
            "Tentative",
            "New requests not yet accepted",
            "Check the stage budgets"
          ],
          [
            "Reserve",
            "Unallocated recovery time",
            "Release only by explicit decision"
          ]
        ]
      }
    },
    {
      "heading": "Worked example: the field calendar fits but editing does not",
      "paragraphs": [
        "Imagine a fictional studio with net weekly capacity of 48 capture hours, 24 editing hours and 12 QC hours after fixed obligations and recovery reserves. Carryover requires six editing hours and two QC hours. Confirmed new-week orders require 30 capture hours, 18 editing hours and eight QC hours. Four prospective multi-service orders would add 12 capture hours, eight editing hours and two QC hours. These are illustrative planning inputs, not industry productivity benchmarks.",
        "Accepting all four requests would bring demand to 42 capture hours, 32 editing hours and 12 QC hours. Capture fits, but editing is eight hours over its budget and QC has no additional unallocated capacity. Instead of promising all four immediately, the coordinator could defer them, secure eight compatible editing hours from already approved backup coverage, or negotiate later delivery dates that move the affected editing and review work into a genuinely available window. Recalculate the skills and deadlines after each decision. If the four orders are indivisible packages, do not split the client promise without consent."
      ],
      "table": {
        "headers": [
          "Stage",
          "Hours if all accepted",
          "Net capacity / decision"
        ],
        "rows": [
          [
            "Capture",
            "0 carryover + 30 confirmed + 12 tentative = 42",
            "48; fits weekly total"
          ],
          [
            "Editing",
            "6 carryover + 18 confirmed + 8 tentative = 32",
            "24; 8 hours short"
          ],
          [
            "QC",
            "2 carryover + 8 confirmed + 2 tentative = 12",
            "12; no extra slack"
          ]
        ]
      }
    },
    {
      "heading": "Approve a weekly booking limit and recheck delivery windows",
      "paragraphs": [
        "Have a named studio coordinator own the weekly commitment decision. Review tentative work in order of agreed customer priority, feasible service combinations and delivery dates. A job only passes when the photographer can reach the property, the source handoff can finish in time, and the appropriate editor and reviewer have compatible working windows. In the worked example, even eight extra editing hours would not justify a Thursday promise if the relevant QC person is unavailable until Friday.",
        "Record accepted, deferred and reassigned work with the reason and next review time. Review the plan when a booking changes, a specialist becomes unavailable or carryover estimates increase. At the next weekly review, compare actual hours and missed promises with the plan; improve the estimates without turning the exercise into individual surveillance. The weekly budget is a decision tool, not a substitute for day-level routing or the operational editing queue.",
        "During a personalized PhotoTrackly demo call, bring an anonymized weekly demand ledger and a fictional new order. Ask the team to demonstrate which job, ownership, deadline and production-stage information is currently available and how your coordinator could use it. Discuss any remaining capacity forecasting, automatic admission control or assignment capabilities as planned or unverified rather than assuming the system provides them today."
      ]
    }
  ],
  "closing": "Book a personalized PhotoTrackly demo to discuss how your studio can connect next week's booking commitments to the work still owed by photographers, editors and reviewers. If you prefer a follow-up, request a callback through the website contact form.",
  "sources": [
    {
      "label": "Tonomo — Service setup and scheduling estimates",
      "url": "https://support.tonomo.io/articles/4626978536-how-do-i-set-up-the-services-i-offer"
    },
    {
      "label": "Tonomo — Photographer skillsets",
      "url": "https://support.tonomo.io/articles/1132603066-how-do-i-set-up-photographer-skillsets"
    },
    {
      "label": "HDPhotoHub — Workflow task due dates",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/37685937820820-Using-Workflow-Task-Due-Dates"
    }
  ],
  "related": [
    {
      "href": "/insights/photographer-daily-shoot-capacity",
      "label": "Calculate a photographer's feasible daily schedule"
    },
    {
      "href": "/insights/prevent-property-editor-bottlenecks-busy-season",
      "label": "Respond to editing and QC bottlenecks during busy season"
    }
  ]
};
