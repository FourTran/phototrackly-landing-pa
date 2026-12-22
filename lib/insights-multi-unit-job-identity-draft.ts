import type { Insight } from './insights';

export const multiUnitJobIdentityDraft: Insight = {
  "slug": "multi-unit-property-media-job-identity",
  "category": "Operations",
  "title": "How to Keep Multi-Unit Property Photography Jobs Separate",
  "description": "Prevent apartment and condo media mix-ups with unit-level job identities, confirmed service scopes, separate file references and controlled shared-area delivery.",
  "answer": "Use a building reference plus a verified unit identifier and a separate job ID for every commissioned unit. Confirm which services belong to each order, record common-area media separately, and verify each recipient's approved package before delivery. Never use the street address alone as the job key.",
  "intro": "A studio has two apartments in the same building on tomorrow's schedule. One agent orders photos and a floor plan for Unit 4B; another orders photos and video for Unit 7A. The address appears twice in the calendar, and both photographers upload into a folder named after the building. Even if the appointments are correct, the editor can no longer safely infer which source files and deliverables belong to which order. A unit-level identity convention solves a different problem from duplicate bookings: both orders are real and must remain separate.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/multi-unit-property-media-job-identity-v1.webp",
  "imageAlt": "Photographer and property coordinator checking a floor plan beside separate apartment entrances",
  "readingMinutes": 6,
  "sections": [
    {
      "heading": "Create distinct unit and job identities before dispatch",
      "paragraphs": [
        "Keep the building or site reference, unit identifier and commissioned job ID as separate fields. Verify the unit using the confirmed booking brief and authorized property contact rather than guessing from the street address, floor or agent's name. A repeat visit to the same unit can still have a different job ID. Record the client and ordered services against that job, not against the building alone.",
        "Spiro's published January 2025 update describes consistent display of unit numbers across its system. HDPhotoHub's May 2026 staff-order instructions distinguish location, client, ordered products and assigned appointment. These are examples of how separate fields can support a workflow, not evidence that any platform automatically reconciles multi-unit jobs."
      ],
      "table": {
        "headers": [
          "Identity",
          "Example",
          "Purpose"
        ],
        "rows": [
          [
            "Building reference",
            "B-042",
            "Locate shared site context"
          ],
          [
            "Unit reference",
            "B-042 / 4B",
            "Identify the physical unit"
          ],
          [
            "Job reference",
            "J-781",
            "Identify one commissioned order"
          ],
          [
            "Service reference",
            "J-781 / floor plan",
            "Identify the requested deliverable"
          ]
        ]
      }
    },
    {
      "heading": "Separate unit-specific work from shared-area media",
      "paragraphs": [
        "For every service, identify whether it covers the unit interior, an assigned exterior view or a common area. Two clients may commission similar lobby or pool photographs, but that does not establish permission to share an existing file. Record the agreed scope and authorized use of any shared-area material before linking it to a second order.",
        "Use job IDs on capture manifests and working-file references, with unit identifiers visible in the current brief. Avoid embedding personal details or access codes in filenames. If the photographer cannot verify the unit, stop that service and contact the coordinator. Do not resolve an uncertain unit by choosing whichever order happens to have the same street address."
      ],
      "bullets": [
        "Require acknowledgement of the unit and current service scope before capture.",
        "Keep original source sets separate until the correct job association is confirmed.",
        "Record shared-area material and approved usage separately from unit interiors."
      ]
    },
    {
      "heading": "Worked example: two legitimate orders at one address",
      "paragraphs": [
        "In a fictional example, J-781 covers Unit 4B with 24 photos and a floor plan, while J-782 covers Unit 7A with 18 photos and a video. The photographer also captures six lobby images. Before: the editor sees 48 still images in one building folder, cannot reliably tell which files belong to each unit, and risks releasing the wrong floor plan or interior.",
        "After: the intake coordinator reconciles 24 unit-specific stills to J-781 and 18 to J-782. The six lobby images remain a separate set until the agreed usage for each job is confirmed. The floor plan and video retain their own job and service references, versions and review decisions. A reviewer checks each approved package against the order rather than selecting every file at the address. These counts are illustrative, not an observed customer result."
      ]
    },
    {
      "heading": "Make the unit identity visible at every handoff",
      "paragraphs": [
        "Review the same sample job through booking, assignment, file intake, editing, quality review and delivery. Ask whether a coordinator can distinguish two jobs at one building, whether an editor receives the unit-specific brief, and whether a reviewer can stop a package with a mismatched unit. Confirm the final recipient and approved media scope independently for each order.",
        "A connected job record is the intended direction of PhotoTrackly, which remains in development. Bring a fictional two-unit booking to a personalized demo and ask which identity and handoff steps can be demonstrated today. Do not assume unit-specific permissions, automated deduplication, shared-area reuse or file storage are implemented."
      ]
    }
  ],
  "closing": "If your team regularly photographs apartments or condos at the same address, book a personalized PhotoTrackly demo to discuss how your unit-level job references and handoffs could fit the intended workflow. The demo is not production SaaS access. You can also request a callback.",
  "sources": [
    {
      "label": "Spiro documentation — unit-number consistency",
      "url": "https://support.spiro.media/en/articles/12323809-01-17-25-spiro-updates"
    },
    {
      "label": "HDPhotoHub documentation — staff order creation",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/37575924376212-How-do-I-place-an-order-for-my-client"
    }
  ],
  "related": [
    {
      "href": "/insights/property-media-job-information-checklist",
      "label": "Build a complete property-media job record"
    },
    {
      "href": "/insights/prevent-wrong-property-images-client-delivery",
      "label": "Check the media belongs to the right job before delivery"
    }
  ]
};
