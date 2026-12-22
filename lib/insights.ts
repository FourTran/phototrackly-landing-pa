import { multiUnitJobIdentityDraft } from './insights-multi-unit-job-identity-draft';
import { listingAgentHandoffDraft } from './insights-listing-agent-handoff-draft';
import { weeklyCapacityDraft } from './insights-weekly-capacity-draft';
import { workflowTemplateChangeDraft } from './insights-workflow-template-change-draft';
import { multiLocationPermissionsDraft } from './insights-multi-location-permissions-draft';
import { openJobCutoverDraft } from './insights-open-job-cutover-draft';
import { dayOneInsights } from './insights-day-one';
import { dayTwoInsights } from './insights-day-two';
import { dayThreeInsights } from './insights-day-three';
import { dayFourInsights } from './insights-day-four';
import { dayFiveInsights } from './insights-day-five';
import { daySixInsights } from './insights-day-six';
import { daySevenInsights } from './insights-day-seven';
import { commercialGrowthInsights } from './insights-commercial-growth';
import { seoCommercialInsights } from './insights-seo-commercial-2026-11';

export type Insight = {
  slug: string;
  category: string;
  title: string;
  description: string;
  answer: string;
  intro: string;
  image: string;
  imageAlt: string;
  readingMinutes: number;
  publishedAt?: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    table?: { headers: [string, string, string]; rows: [string, string, string][] };
  }[];
  closing: string;
  sources?: { label: string; url: string }[];
  vendorEvidence?: { vendor: string; publishedCapability: string; testQuestion: string; sourceUrl: string }[];
  related: { href: string; label: string }[];
};

const originalInsights: Insight[] = [
  {
    "slug": "real-estate-photography-client-proof-approval",
    "category": "Operations",
    "title": "How to manage client proof approvals in real estate photography",
    "description": "Build a property-media proof approval workflow with named approvers, version-specific decisions, review deadlines and a controlled final handoff.",
    "answer": "Separate the studio's internal quality check from the client's proof approval. Agree on an authorized approver, review deadline and proof scope before editing begins; record each decision against the exact version, and release final files only after the agreed approval and delivery conditions are met.",
    "intro": "Your video editor finishes a listing film on Thursday, but the agent forwards the proof to the seller and receives conflicting comments. The photographer has already moved to another job. On Friday morning, the owner is chasing three message threads instead of assigning next week's shoots. For property-media studios that offer client proofing, this is a production ownership problem: internal QC, client decisions, extra work and release must stay separate.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-client-proof-approval-v1.webp",
    "imageAlt": "Two studio colleagues reviewing a property video proof on an editing monitor",
    "readingMinutes": 5,
    "publishedAt": "2026-12-08T13:22:00Z",
    "sections": [
      {
        "heading": "Agree on the approval gate before production",
        "paragraphs": [
          "Not every real estate photography order needs proofs. Routine photo packages may be delivered after internal QC under the agreed service terms, while a custom property film or architectural shoot may include client review. Decide at booking which services require approval, which person has authority to give it, and when the review must be returned. Keep the deadline in the job record rather than relying on a forwarded email.",
          "Published provider terms illustrate why this matters. US provider Snyder Real Estate Media describes a proof and revision process for video production before final payment and high-resolution delivery. Australian provider Real Estate Pics explains that delays in required client input can delay media delivery. These are examples of individual businesses' terms, not standard rules for the industry. Use your own agreed conditions and applicable obligations."
        ],
        "bullets": [
          "Record the service, proof scope, named approver and backup contact.",
          "Agree on the review window, included revision scope and final release conditions.",
          "Tell the client how an overdue decision affects the committed delivery time."
        ]
      },
      {
        "heading": "Give each proof a version and a decision owner",
        "paragraphs": [
          "An internally approved file is ready for client review, not necessarily approved for release. Assign a coordinator to send the correct proof, record its identifier and due time, and consolidate feedback into one actionable request. An editor should never have to infer which version a comment refers to.",
          "If comments arrive from several people, ask the authorized approver to reconcile them before assigning new work. A request that corrects a studio error, a change within scope and an additional service are different decisions. Confirm any scope or price change before scheduling extra work; don't treat silence as approval unless the agreed terms actually support that procedure."
        ],
        "table": {
          "headers": [
            "State",
            "Evidence",
            "Next owner"
          ],
          "rows": [
            [
              "Internal QC passed",
              "Version and reviewer recorded",
              "Coordinator sends proof"
            ],
            [
              "Awaiting client",
              "Proof reference and deadline",
              "Authorized client approver"
            ],
            [
              "Changes requested",
              "Consolidated version-specific notes",
              "Coordinator assigns editor"
            ],
            [
              "Client approved",
              "Approval of exact version",
              "Delivery owner checks release conditions"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: a video proof blocks one service, not every job",
        "paragraphs": [
          "Imagine a studio with eight orders in production. One property has 25 edited photos, an approved floor plan and a 60-second listing video requiring client proof approval. The photos and floor plan are ready; the video is waiting for the agent to reconcile two conflicting requests. Before: all three services show 'editing complete', and the owner discovers the video is blocked only when the client asks about delivery.",
          "After: the coordinator records the video proof as v1, sets Friday noon as the agreed response deadline, and leaves the editor unassigned until a consolidated decision arrives. At 11:30 the agent requests a revised opening sequence within scope. The editor produces v2, the internal reviewer checks it, and the agent approves v2. The delivery owner confirms the agreed release conditions. If the client explicitly agrees to receive the other services first, the coordinator records that partial handoff while the video stays open. This is a fictional example, not actual customer performance."
        ],
        "bullets": [
          "Keep seven other orders moving without reopening the blocked job repeatedly.",
          "Do not mark the property fully delivered while an agreed service remains outstanding.",
          "Record the approved version, decision time, recipient and actual release."
        ]
      },
      {
        "heading": "Evaluate approval ownership when choosing workflow software",
        "paragraphs": [
          "Run the example in your current tools before buying anything. Can a coordinator see which proofs need attention, who may approve them, what the editor should do next and whether the release conditions have been satisfied? Test a late approval and a rejected version without losing the audit trail. If the only answer is to ask the owner, the tool is not resolving that handoff.",
          "PhotoTrackly is in development for studios coordinating bookings, manual photographer assignments, editing, human quality review and delivery around a property job. Its planned connected workflow could make the responsible person, current version and outstanding approval visible together. This is a direction for job coordination, not a promise of a live client proof portal, automatic reminders, payment processing or contractual enforcement. Keep client approval and delivery decisions under human control."
        ]
      }
    ],
    "closing": "If your studio manages several photographers or editors and client proof approvals are interrupting production, express interest in PhotoTrackly early access. Share your approximate monthly job volume, the tools you use and which approval handoff takes the most coordinator time. Registration is free and does not guarantee immediate access.",
    "sources": [
      {
        "label": "Snyder Real Estate Media — Legal terms, proof review and final delivery",
        "url": "https://www.snyderrealestatemedia.com/legal"
      },
      {
        "label": "Real Estate Pics and Floor Plans — Terms and conditions, client approval",
        "url": "https://www.realestatepics.com.au/t-c/"
      }
    ],
    "related": [
      {
        "href": "/insights/handle-client-delivery-revisions-property-media",
        "label": "Manage revisions after client delivery"
      },
      {
        "href": "/real-estate-photography-business-software",
        "label": "Explore the planned PhotoTrackly workflow"
      }
    ]
  },
  {
    "slug": "real-estate-photography-virtual-staging-handoff",
    "category": "Operations",
    "title": "How to manage virtual staging handoffs in real estate photography",
    "description": "Keep original and virtually staged property photos paired, review edits against the real property, and deliver disclosure-ready files to listing teams.",
    "answer": "Treat each virtual staging request as a separate production task linked to its original image. Confirm the intended listing channel, preserve the original, review the edited version against the actual property, and send the agent a paired delivery manifest with disclosure instructions.",
    "intro": "Your editor sends six beautifully staged rooms just as the agent is preparing to publish a listing. Two originals are buried in a different folder, one staged image shows a window that does not exist, and nobody knows which photos need a disclosure. The owner must stop managing tomorrow’s shoots to reconstruct the package. For property-media studios selling virtual staging alongside photography, a fast edit is not a finished job: the original, the approved variant and the listing handoff must remain connected.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-virtual-staging-handoff-v1.webp",
    "imageAlt": "Monitor comparing an empty living room with a virtually furnished version",
    "readingMinutes": 5,
    "publishedAt": "2026-12-07T13:29:00Z",
    "sections": [
      {
        "heading": "Capture the listing destination before assigning the editor",
        "paragraphs": [
          "Ask the client where the finished media will be published and what changes they want. An MLS, property portal, social advertisement and printed brochure may have different rules. Do not assume that a disclosure accepted by one destination is sufficient for another.",
          "In the US, CRMLS guidance updated December 1, 2026 describes pairing the original image immediately adjacent to the digitally altered one and identifying the alteration in the listing photo description. It also prohibits certain changes to actual property features. In Australia, NSW Government advertising guidance warns against editing property photos so they no longer fairly represent the property, including adding or removing features. These are jurisdiction- and channel-specific examples, not a universal permission to stage a room. Confirm current requirements with the agent or broker before accepting an edit."
        ],
        "bullets": [
          "Record the listing channel, intended use and client-approved brief.",
          "Identify the unchanged physical features that must remain visible.",
          "Escalate ambiguous or potentially misleading requests before editing; a label alone does not make a deceptive image acceptable."
        ]
      },
      {
        "heading": "Create a paired image task, not a replacement file",
        "paragraphs": [
          "Give every selected photo a stable image identifier within its property job. Preserve the original unaltered capture and produce a separately named staged variant. If a channel requires an unaltered version for publication, agree with the client what export meets that requirement; do not overwrite it with a staged image or assume that a RAW file is usable in the listing.",
          "The editor receives the original reference, the permitted changes, the requested output sizes and the deadline. The coordinator records who owns the next action and which variant is awaiting review. Revisions should retain the same original reference but receive a new version number."
        ],
        "bullets": [
          "Example original: JOB-104_LIVING-01_ORIGINAL.jpg.",
          "Example staged version: JOB-104_LIVING-01_STAGED_v2.jpg.",
          "Record whether the original and approved variant are both available; do not mark the task ready merely because the editor uploaded a file."
        ]
      },
      {
        "heading": "Give human quality review a property-accuracy gate",
        "paragraphs": [
          "Compare each proposed staged output with its source side by side. Verify the room layout, windows, doors, fixtures, visible condition and perspective. Check that furniture does not obscure material conditions or imply changes beyond the brief. If the image cannot be used truthfully under the relevant channel requirements, withhold it or return it for correction.",
          "Ordinary exposure or white-balance correction is not the same decision as adding furniture or changing a physical feature. Ask the reviewer to classify the change, confirm the relevant policy and record the outcome rather than relying on an AI tool’s output label."
        ],
        "table": {
          "headers": [
            "Review item",
            "Evidence",
            "Decision"
          ],
          "rows": [
            [
              "Source pairing",
              "Original image ID and file",
              "Hold if missing"
            ],
            [
              "Physical accuracy",
              "Side-by-side comparison",
              "Return misleading edits"
            ],
            [
              "Channel requirements",
              "Current agent/MLS instructions",
              "Escalate unclear use"
            ],
            [
              "Release",
              "Approved variant and disclosure handoff",
              "Deliver only approved files"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: six staged rooms and how to evaluate the workflow",
        "paragraphs": [
          "Imagine a studio photographing a vacant house and receiving six staging requests for the same listing. Four variants pass review, one lacks its original export and one changes a window. Before: the editor marks all six complete and sends a folder link; the coordinator cannot tell which files are safe to release. The agent then has to chase the studio for missing originals.",
          "After: the coordinator marks four pairs ready, assigns the missing original to the photographer and sends the inaccurate window edit back to the editor. The client receives a clear status update. If the client agrees to partial delivery and the channel permits the approved material, the four complete pairs can be sent with their disclosure notes while the two unresolved pairs remain on hold. The final manifest records what was actually delivered. This is a fictional operational example, not a measured customer outcome.",
          "A staging tool may create an attractive variant, but it does not necessarily coordinate photographers, external editors, human reviewers and client commitments. PhotoTrackly is in development for studios managing bookings, assignments, editing, human quality review and delivery in a connected property-job workflow. The planned job context could help a coordinator keep the original reference, editing task, approval and outstanding deliverables visible together.",
          "When evaluating software, ask a vendor to demonstrate the six-room scenario with two blocked tasks and a partial release. Can the team identify the approved version and responsible person without asking the owner? This is an intended workflow direction, not a claim that PhotoTrackly generates staging images, enforces MLS rules, detects alterations automatically or publishes listings. The client remains responsible for confirming applicable listing requirements; seek qualified guidance when uncertain."
        ],
        "bullets": [
          "Six tasks requested; four pairs approved and two held.",
          "Record the approved revision and corresponding original for each released pair.",
          "Give the listing team the intended image order and accurate disclosure wording for its channel, and ask it to confirm the listing was published appropriately."
        ]
      }
    ],
    "sources": [
      {
        "label": "CRMLS — Digitally Altered Image Guidance & FAQs",
        "url": "https://kb.crmls.org/knowledgebase/digitally-altered-image-guidance-faqs/"
      },
      {
        "label": "NSW Government — Advertising guidelines for property agents",
        "url": "https://www.nsw.gov.au/housing-and-construction/property-professionals/working-as-an-agent/advertising-guidelines"
      }
    ],
    "closing": "If your studio handles photography and virtual staging across multiple photographers or editors, express interest in PhotoTrackly’s early access. Tell us your monthly order volume, how you track staged-image approvals and which handoffs consume the most coordinator time. Registration is free and does not guarantee immediate access.",
    "related": [
      {
        "href": "/insights/track-property-media-revisions-and-versions",
        "label": "Track property-media revisions and versions"
      },
      {
        "href": "/insights/real-estate-media-delivery-readiness",
        "label": "Check delivery readiness across services"
      }
    ]
  },
  {
    "slug": "real-estate-photography-media-archive-workflow",
    "category": "Operations",
    "title": "How to manage real estate photography media archives and client re-delivery",
    "description": "Build a property-media archive workflow that separates download expiry, source-file retention, approved deliverables and authorized client re-delivery.",
    "answer": "Record retention and download terms against each property job, preserve a verified inventory of approved deliverables, and assign an owner to review archive and re-delivery requests before sharing or deleting files.",
    "intro": "An agent asks for the floor plan and edited photos from a shoot completed six months ago. Your coordinator finds an expired gallery, a folder containing two versions of the floor plan and a photographer who no longer works with you. The owner has to stop scheduling today's shoots to investigate. For growing real estate photography studios in the US and Australia, an archive is not just a storage problem: it is a handoff and customer-service problem that starts before the original delivery.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-media-archive-workflow-v1.webp",
    "imageAlt": "External storage drives and property photo contact sheets on a studio desk",
    "readingMinutes": 5,
    "publishedAt": "2026-12-06T13:58:00Z",
    "sections": [
      {
        "heading": "Separate three commitments before you close a job",
        "paragraphs": [
          "A client download window, the studio’s retention of finished media and the retention of source material are different commitments. A property website or virtual tour may have a separate hosting term. Record each applicable agreement rather than assuming a live gallery means every source file is recoverable.",
          "Published provider policies illustrate why the distinctions matter. California Real Estate Media describes listing-related hosting and possible archive retrieval charges. In Brisbane, RealScope describes archiving edited JPEGs after one month while deleting RAW files at that point. Property Shoots Australia describes a limited download window and does not guarantee archival storage. These are individual business policies, not industry-wide rules or recommended durations."
        ],
        "bullets": [
          "Record the download expiry and client notification date.",
          "Record separate retention review dates for final exports, RAW files, project files and hosted tours.",
          "Keep the agreed license and permitted recipient details attached to the job. Confirm contractual, privacy and legal obligations before disposing of files."
        ]
      },
      {
        "heading": "Make an archive manifest part of the delivery handoff",
        "paragraphs": [
          "Before closing an order, have a coordinator record the property ID, client, approved file versions, delivery date, storage locations and the next retention review. A manifest can be a small table in your existing job tracker. The reviewer should verify the approved files can actually be opened, not simply that a folder exists.",
          "Retain only the files and records justified by your agreed policy and applicable obligations. Use controlled storage and tested backups for material you have committed to retain; a folder sync alone is not a verified restore. Keep sensitive access instructions and unnecessary personal information out of the archive manifest."
        ],
        "bullets": [
          "Separate final web and print images, video exports, floor plans and other contracted deliverables.",
          "Record the final approved revision and any delivery exceptions.",
          "Assign an archive owner and periodically test recovery using a representative closed job."
        ]
      },
      {
        "heading": "Handle archive requests as a small service workflow",
        "paragraphs": [
          "When a request arrives, confirm the requester is authorized and locate the original property job. Check what was delivered, what remains available, and whether the requested use is covered by the existing agreement. If an agent requests a new edit or a new license, distinguish that from simply re-sending existing files. Confirm any agreed fee and realistic turnaround before promising retrieval.",
          "If an asset is missing, do not substitute an earlier draft or another property’s files. Explain the limitation, assign any approved recovery work, and record what was actually sent. Use an access-controlled delivery link appropriate to the authorized recipient."
        ],
        "table": {
          "headers": [
            "Request",
            "Evidence to check",
            "Next action"
          ],
          "rows": [
            [
              "Expired photo link",
              "Approved JPEG set and recipient",
              "Re-deliver verified files"
            ],
            [
              "Floor plan from older job",
              "Approved revision and archive location",
              "Verify and send exact version"
            ],
            [
              "New video edit",
              "Source retention and agreed scope",
              "Confirm feasibility and quote if appropriate"
            ],
            [
              "Tour link renewal",
              "Hosting term and provider status",
              "Confirm renewal options"
            ]
          ]
        }
      },
      {
        "heading": "Worked example: recover an old package and evaluate the workflow",
        "paragraphs": [
          "Imagine a studio that delivered 25 photos, one floor plan and one video for a property. Six months later the original authorized client asks for all three services. The download link has expired. The manifest identifies the approved JPEG set and floor plan revision 2 in retained storage, but the video export has reached its documented retention limit and is no longer available.",
          "Before: the owner searches three inboxes and asks two contractors to locate files. The coordinator cannot tell whether floor plan revision 1 or 2 was delivered. After: the coordinator checks the manifest, verifies 26 available approved files (25 photos plus one floor plan), confirms the client's entitlement to receive them and explains that the video cannot be retrieved. The client can decide whether to commission new work. This fictional example is a process illustration, not a measured customer outcome.",
          "PhotoTrackly is in development for property-media teams coordinating bookings, photographer assignments, editing, human quality review and delivery. Its planned connected job workflow is intended to make the relationship between a service, its responsible person and approved deliverable clearer. A studio could use that job context to maintain its own archive manifest and make a more informed re-delivery decision.",
          "This is a proposed workflow, not a claim that PhotoTrackly currently hosts archives, automatically enforces retention periods, restores deleted files or integrates with your storage provider. When evaluating any workflow software, test whether a coordinator can find the correct approved version and delivery history for an old job without relying on the owner's memory."
        ],
        "bullets": [
          "Confirm the original job ID and requester.",
          "Check the final approved version of each available asset.",
          "Record the 26 files sent and the unavailable video separately.",
          "Close the request with the actual outcome, not an assumption that the entire package was restored."
        ]
      }
    ],
    "sources": [
      {
        "label": "California Real Estate Media — Terms and Conditions",
        "url": "https://www.calrealestatemedia.com/terms-conditions/"
      },
      {
        "label": "RealScope — Terms and Conditions, storage of files",
        "url": "https://realscope.com.au/terms-and-conditions/"
      },
      {
        "label": "Property Shoots Australia — Terms and Conditions",
        "url": "https://www.propertyshoots.com.au/terms-and-conditions/"
      }
    ],
    "closing": "If your studio handles recurring property orders and archive requests keep interrupting your owner or production manager, express interest in PhotoTrackly’s early access. Tell us how many jobs you handle, where approved deliverables are stored and which handoffs create the most manual work. Registration is free and does not promise immediate access.",
    "related": [
      {
        "href": "/insights/track-property-media-client-delivery-event",
        "label": "Track the original property-media delivery event"
      },
      {
        "href": "/insights/track-property-media-revisions-and-versions",
        "label": "Keep approved media versions connected to the job"
      }
    ]
  },
  {
    "slug": "real-estate-photography-team-offboarding",
    "category": "Operations",
    "title": "How to offboard a real estate photographer or editor without losing active jobs",
    "description": "A practical offboarding checklist for property-media studios: reassign active jobs, secure source files, revoke access and protect client delivery deadlines.",
    "answer": "Inventory the departing team member’s open assignments, transfer business-owned files and responsibilities, remove unnecessary access promptly, and verify each replacement handoff against the confirmed property job and delivery commitment.",
    "intro": "A contract photographer finishes on Friday, but three shoots next week are still assigned to them. Their editor has a folder link, a client is waiting for a video revision, and nobody knows whether the latest raw files have reached the studio. Removing a user from one booking tool does not necessarily remove their access to shared folders or move their work to another person. For a growing US or Australian property-media studio, offboarding is both a delivery-continuity problem and an access-control problem.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-team-offboarding-v1.webp",
    "imageAlt": "Photographer handing a storage device to a studio coordinator holding a checklist",
    "readingMinutes": 5,
    "publishedAt": "2026-12-05T13:15:00Z",
    "sections": [
      {
        "heading": "Start with a job inventory and an access inventory",
        "paragraphs": [
          "Assign a coordinator to list future appointments, captured-but-not-uploaded media, editing tasks, revisions and client deliveries for the departing photographer or editor. Use the property job identifier, confirmed service, due time, current evidence and next responsible person for each line. Do not treat a completed shoot as proof that the source files have been transferred.",
          "Build a separate inventory of the person’s accounts and shared resources: booking platform, cloud storage, editing tools, delivery galleries, team communication and any property-access information. HDPhotoHub documents configurable team permissions, while Spiro describes separate active status for different roles and removal from scheduling and task assignment when a role is deactivated. These are documented vendor behaviours to test, not guarantees that your entire offboarding workflow is automated."
        ],
        "bullets": [
          "Identify a coordinator and an authorized administrator before the departure.",
          "Keep property access codes and client details out of broadly shared checklists.",
          "Agree how business-owned files and records will be transferred under the applicable contract."
        ]
      },
      {
        "heading": "Transfer responsibilities without keeping unnecessary access alive",
        "paragraphs": [
          "For a planned departure, arrange a controlled transfer of business-owned files before the authorized access cutoff. If access must be revoked immediately, have an authorized administrator recover business-controlled material through approved channels. Never prolong unnecessary access just because a delivery is late. The Australian Signals Directorate’s small business cybersecurity guidance recommends individual accounts, access limited to job requirements and prompt removal when staff leave.",
          "Reassign future appointments only after checking the replacement’s availability, service skills, travel and client requirements. For captured jobs, ask the new editor or reviewer to confirm the correct source files and latest instructions. If a file is missing, assign a named recovery owner and communicate a revised delivery estimate when necessary. Keep the original assignment history and any agreed compensation separate from the new assignment."
        ],
        "bullets": [
          "Disable or remove access in every relevant system at the appropriate cutoff; verify sessions and shared links separately.",
          "Rotate shared credentials where necessary, and arrange changes to property access credentials with the authorized party.",
          "Confirm the new owner has acknowledged the work, not merely received a notification."
        ]
      },
      {
        "heading": "Worked example: a Friday departure with five unfinished jobs",
        "paragraphs": [
          "Consider a fictional studio with three future property shoots, one captured job awaiting source-file intake, and one video revision due Monday. The coordinator assigns two still-photo appointments to a qualified replacement and moves the aerial appointment only after confirming a suitable photographer and conditions. The production lead verifies the captured files are in business-controlled storage and assigns the video revision using the latest approved edit.",
          "Before: deleting a team member from the booking platform leaves the owner reconstructing five jobs from calendar entries and messages, with separate storage permissions still to check. After: each of the five jobs has a new owner or an explicit exception, a delivery commitment and a recorded completion signal. The administrator independently verifies that unnecessary account and folder access has been removed. The numbers are illustrative, not a customer outcome."
        ],
        "table": {
          "headers": [
            "Open work",
            "Replacement action",
            "Proof to close handoff"
          ],
          "rows": [
            [
              "2 still-photo shoots",
              "Confirm replacement capacity",
              "Accepted appointments and briefs"
            ],
            [
              "1 aerial shoot",
              "Confirm qualified replacement",
              "Accepted scope or approved reschedule"
            ],
            [
              "1 captured property",
              "Verify source-file intake",
              "Correct files available to assigned editor"
            ],
            [
              "1 video revision",
              "Assign latest edit and feedback",
              "Reviewer accepts revised version"
            ]
          ]
        }
      },
      {
        "heading": "Test the departure scenario before buying team workflow software",
        "paragraphs": [
          "Ask every shortlisted vendor to demonstrate a fictional departing user with more than one role and an active property job. Can you identify all open work, assign a replacement, preserve the prior activity and restrict access to unrelated clients? Confirm how the tool handles existing sessions, shared file links, externally hosted storage and export. Do not assume removing a user in one system removes access elsewhere.",
          "PhotoTrackly is in development for growing property-media teams. Its planned connected workflow links confirmed services, manual assignments, editing, human review and delivery to a property job. That could make unfinished work easier to identify and hand over. Automated offboarding, centralized identity management, session revocation and cloud-storage integrations are not promised initial capabilities; your authorized administrators must manage access in each actual system.",
          "If the studio owner still has to reconstruct every open job whenever a contractor changes, express interest in PhotoTrackly. Describe your team size, monthly order volume and current handoff tools in the early-access form so the planned workflow can be evaluated against a real operational need."
        ],
        "bullets": [
          "Record the cutoff, responsible administrator and verification result for each system.",
          "Review remaining jobs and unresolved file exceptions at the next production meeting.",
          "Use a fictional job and test account in vendor demonstrations, never live customer access details."
        ]
      }
    ],
    "closing": "A successful departure leaves no unowned jobs and no unnecessary access. Keep the operational handoff and the security checklist separate but coordinated. PhotoTrackly is pre-launch; registering interest is free and does not create an account or guarantee immediate access.",
    "sources": [
      {
        "label": "HDPhotoHub — Team member permissions",
        "url": "https://support.hdphotohub.com/hc/en-us/articles/37651439945748-Team-Member-Permissions"
      },
      {
        "label": "Spiro — Team member login and role status",
        "url": "https://support.spiro.media/en/articles/17173756-why-can-t-my-team-member-log-in"
      },
      {
        "label": "Australian Signals Directorate — Securing accounts and identities",
        "url": "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities"
      }
    ],
    "related": [
      {
        "href": "/insights/onboard-real-estate-photographer",
        "label": "Build a photographer onboarding checklist"
      },
      {
        "href": "/real-estate-photography-business-software",
        "label": "Explore PhotoTrackly’s planned workflow"
      }
    ]
  },
  {
    "slug": "real-estate-photography-contractor-payout-reconciliation",
    "category": "Operations",
    "title": "How to reconcile real estate photographer contractor payouts by job",
    "description": "Build a weekly contractor payout reconciliation workflow for real estate photography teams, including split-service assignments, approved extras and payment evidence.",
    "answer": "Reconcile contractor invoices against confirmed service assignments, agreed rates, verified work and approved exceptions before releasing payments. Keep the operational record separate from the accounting payment status.",
    "intro": "Friday arrives and your photographers send invoices for the week's shoots. One property had two shooters, another included an approved return visit, and an editor was reassigned after the original booking. Your calendar says the jobs are finished, but it cannot tell you which person earned which amount. The studio owner must reconstruct the week from messages and folders before paying the team. A job-level reconciliation routine can make that work repeatable without turning a scheduling board into a payroll system.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-contractor-payout-reconciliation-v1.webp",
    "imageAlt": "Calculator and job reconciliation worksheet beside printed property photographs",
    "readingMinutes": 5,
    "publishedAt": "2026-12-04T13:10:00Z",
    "sections": [
      {
        "heading": "Keep the agreed compensation separate from the client order",
        "paragraphs": [
          "A client's package price is revenue, not necessarily the amount owed to a photographer. Maintain a written rate agreement and record the applicable version for each assignment. Spiro's photographer payout documentation describes service-, area- and photographer-specific rates, while its payment tracking is separate from the actual transfer. Tonomo's service setup documentation also describes contractor payouts by service tier. These examples show why a calendar entry alone cannot establish the amount owed.",
          "For a US or Australian property-media studio, define the compensation basis in your own applicable agreement: per service, per visit, hourly or another agreed basis. Confirm whether travel, approved extras or return visits are included. This guide assumes legitimate contractor arrangements; it does not determine worker classification, wages, tax, superannuation or payment obligations. Obtain local professional guidance where needed."
        ],
        "bullets": [
          "Record job ID, service, assignee and agreed rate version.",
          "Record currency and invoice or payment period; do not combine different currencies.",
          "Separate the original agreed amount from approved adjustments and the actual payment record."
        ]
      },
      {
        "heading": "Reconcile delivered work and exceptions before approving an invoice",
        "paragraphs": [
          "Assign a coordinator to confirm work performed for each service. A photographer may finish capture while the editor or reviewer still has work outstanding. The contractor agreement, not a generic job status, determines when compensation is due. In Australia, realestate.com.au's published Photography Panel terms distinguish an agreed package from separately approved additional services and specify invoice requirements for that particular commercial arrangement. That is an example of explicit scope and invoice rules, not a universal contractor payment policy.",
          "At each reconciliation cutoff, compare the contractor invoice lines to assignments, confirmed capture or other agreed completion evidence, and approved changes. Flag duplicate invoice numbers and unmatched service lines. Record the reason and responsible person for discrepancies; pay undisputed amounts according to applicable terms rather than using an unrelated client delivery delay as an automatic reason to withhold payment."
        ],
        "bullets": [
          "Confirm each service was assigned to the person claiming it.",
          "Check whether a multi-person assignment uses separate rates or an explicitly agreed split.",
          "Match approved expenses and adjustments to a dated decision.",
          "Keep private rate and invoice details limited to authorized staff."
        ]
      },
      {
        "heading": "Worked example: two photographers and an approved return visit",
        "paragraphs": [
          "Imagine a fictional studio with one property job. Photographer A is owed $90 for still photography and photographer B $60 for aerial capture under their agreed rates. A later approved return visit adds $35 for A. An external editor earns $25 under a separate agreement. All amounts in this example are in the same hypothetical currency and exclude any applicable taxes.",
          "The expected total is $210: $125 for A, $60 for B and $25 for the editor. If the studio mistakenly credits both photographers with the combined $150 capture amount, plus the return visit and editing, the total becomes $360. The $150 discrepancy requires reconciliation before payment; it is not a suggested rate or a measured customer saving.",
          "Before: the owner sees two names on one calendar event and has to reconstruct the split from chats. After: the coordinator uses the confirmed service assignments and return-visit approval to reconcile each invoice line, while the finance owner records actual payment references separately. A correction is documented rather than silently overwriting the agreed scope."
        ],
        "table": {
          "headers": [
            "Line item",
            "Agreed amount",
            "Evidence"
          ],
          "rows": [
            [
              "Photographer A — stills",
              "$90",
              "Assigned service and capture confirmation"
            ],
            [
              "Photographer B — aerial",
              "$60",
              "Assigned aerial service and confirmation"
            ],
            [
              "Photographer A — return",
              "$35",
              "Approved extra visit"
            ],
            [
              "Editor — production",
              "$25",
              "Agreed editing task and acceptance"
            ],
            [
              "Total",
              "$210",
              "Reconciled invoice lines"
            ]
          ]
        }
      },
      {
        "heading": "Create a repeatable weekly close and test your workflow software",
        "paragraphs": [
          "At the end of each period, export or review the completed assignments, compare them to invoices, resolve exceptions with the coordinator and hand the approved totals to finance. Record the payment reference and date in the accounting system. A payment marked approved in an operations tracker is not proof that funds were transferred.",
          "PhotoTrackly is in development for property-media studios. Its planned connected job workflow brings confirmed services, manual photographer assignments, editing and human review together. That operational evidence could help a coordinator prepare a reconciliation, but automated contractor payouts, payroll, tax calculations and accounting integrations are not promised first-release capabilities. Keep rates, payment approval and transfers in your existing authorized finance process.",
          "When comparing real estate photography workflow software, ask a vendor to demonstrate one property with two photographers, an approved extra and a later reassignment. Can your team identify who performed each service and preserve the changed scope without double-counting? Test the actual export and access restrictions rather than assuming they exist."
        ],
        "bullets": [
          "Track unmatched invoice lines, unresolved adjustments and reconciliation time.",
          "Keep a reviewed record of who approved each change.",
          "If your team needs to reconstruct assignments every week, express interest in PhotoTrackly's planned connected workflow. Share your order volume, team size and current tools through the early-access form."
        ]
      }
    ],
    "closing": "Start with one weekly reconciliation worksheet and a single property job identifier. Connect the work performed to the agreed compensation, while keeping financial approvals and actual transfers separate. If assignment handoffs are your bottleneck, register your interest in PhotoTrackly's planned workflow; registration is free and does not create an account or guarantee immediate access.",
    "sources": [
      {
        "label": "Spiro Help Center — Setting photographer payout",
        "url": "https://support.spiro.media/en/articles/9318483-setting-photographer-payout-in-spiro"
      },
      {
        "label": "Tonomo Help Center — Setting up services and contractor payouts",
        "url": "https://support.tonomo.io/articles/4626978536-how-do-i-set-up-the-services-i-offer"
      },
      {
        "label": "realestate.com.au — Photography Panel terms of service",
        "url": "https://about.realestate.com.au/photography-panel-terms-of-service/"
      }
    ],
    "related": [
      {
        "href": "/insights/real-estate-photography-job-profitability",
        "label": "Calculate profitability per property-media job"
      },
      {
        "href": "/real-estate-photography-business-software",
        "label": "Explore PhotoTrackly's planned workflow"
      }
    ]
  },
  {
    "slug": "real-estate-photography-brokerage-package-workflow",
    "category": "Operations",
    "title": "How to manage recurring brokerage photography packages without missed deliverables",
    "description": "Standardize recurring real estate agency media packages, preserve approved exceptions and hand off the correct services to photographers, editors and reviewers.",
    "answer": "Create a versioned service template for each recurring agency account, confirm the actual property-specific order before dispatch, assign field and production tasks from that confirmed scope, and check the final delivery against the booked version rather than the latest account defaults.",
    "intro": "A brokerage books ten listings this week. Its standard package includes photos and a floor plan, but two agents have added aerial coverage and one has negotiated a different delivery deadline. The owner knows the agreement, the photographer has a calendar entry, and the editor receives a generic folder. When the wrong files arrive, the studio pays for rework and risks losing a repeat client. A repeat-account workflow should make the agreed scope visible to everyone without requiring the owner to explain it on every shoot.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-brokerage-package-workflow-v1.webp",
    "imageAlt": "Camera bag beside a floor plan, property contact sheet and assignment checklist",
    "readingMinutes": 5,
    "publishedAt": "2026-12-03T13:10:00Z",
    "sections": [
      {
        "heading": "Separate the account template from the actual property order",
        "paragraphs": [
          "A recurring client template is a starting point, not proof that every property has the same requirements. Tonomo's published documentation describes brokerage-specific packages with negotiated service combinations and prices; Australian provider Vue Digital exposes client-specific package options in its real estate booking flow. These are examples of real commercial practices, not evidence that any particular software eliminates missed deliverables.",
          "Create a named template with a version, effective date, included services, optional extras, turnaround expectations, approved delivery formats and an account owner. Keep pricing authorization and contractual exceptions with the people entitled to see them. Capture the selected template version and explicit deviations on each confirmed job. Do not retroactively apply a template edit to already agreed orders."
        ],
        "bullets": [
          "Name the responsible account coordinator and backup.",
          "Record service quantities, capture requirements, editing instructions and expected delivery format.",
          "Confirm property-specific details and client-approved changes before assigning work."
        ]
      },
      {
        "heading": "Translate the confirmed scope into field and production tasks",
        "paragraphs": [
          "A coordinator should check property size, travel, access and photographer skill before reserving capacity. A booking labelled 'Agency standard' is not an adequate shot list. Give the photographer the actual capture requirements and the editor the expected outputs, reference style and due date. The review owner needs the same confirmed scope, not a separate list reconstructed from messages.",
          "For each service, identify the responsible person, required input, acceptance criteria and dependency. An aerial add-on may require a suitably authorized photographer and suitable conditions; do not assume it can be completed simply because it appears in the package. Record an approved change or defer the affected work if it cannot be completed safely."
        ],
        "bullets": [
          "Capture: confirmed photo count, floor plan, aerial or video scope.",
          "Production: expected files, editor assignment, delivery deadline and review owner.",
          "Delivery: correct approved asset versions, permitted recipients and client-specific format."
        ]
      },
      {
        "heading": "Work through a repeat-account exception before it becomes rework",
        "paragraphs": [
          "Consider a fictional studio handling six orders for one agency. The usual package contains 20 photos and one floor plan; five jobs use that scope. One agent approves six additional aerial photos. Across the six jobs, the expected output is 120 standard photos, six floor plans and six aerial images. If the extra service remains in an email thread, the team may release the standard package and need another visit to complete the missing aerial work.",
          "Before: the owner forwards the email, the photographer sees only a generic booking and the editor checks a standard delivery folder. After: the coordinator records the approved exception on the affected job, assigns the additional capture and editing work, adjusts capacity and asks the reviewer to confirm all three deliverable types before release. The other five jobs retain their original scope.",
          "If the agency changes its default package next week, apply that version to newly confirmed work only unless existing clients explicitly agree to a change. This makes disputes easier to resolve and prevents accidental scope creep."
        ]
      },
      {
        "heading": "Make recurring account quality measurable without micromanagement",
        "paragraphs": [
          "Review missed deliverables, scope-related rework, late deliveries and owner interventions by account each month. For example, divide jobs requiring scope-related rework by completed jobs for that account; compare the rate over successive periods, using consistent definitions. Do not confuse a client-requested new service with a production error.",
          "PhotoTrackly is being developed around a connected property job, with planned coordination of scheduling, photographer assignments, production tasks, review and delivery. A useful future workflow would let the team work from the same confirmed job requirements rather than copying instructions into unrelated tools. Automated brokerage contract pricing or template versioning is not a promised live capability.",
          "If your studio manages recurring agency accounts and repeatedly resolves package exceptions through chat, express your interest in PhotoTrackly's early access and tell us how many jobs your team handles, which tools you use and where the handoff breaks. That helps shape the planned workflow around real operating needs."
        ]
      }
    ],
    "closing": "Start with one repeat client, write down the agreed package and its exceptions, and run the next five orders through a single confirmed scope and review checklist. Keep the template useful, but always deliver against the actual approved property order.",
    "sources": [
      {
        "label": "Tonomo — Custom packages and negotiated client combinations",
        "url": "https://support.tonomo.io/articles/4264279077-how-do-i-create-packages-and-custom-packages"
      },
      {
        "label": "Vue Digital — Australian real estate booking and custom packages",
        "url": "https://www.vuedigital.com.au/real-estate-booking"
      }
    ],
    "related": [
      {
        "href": "/insights/manage-real-estate-photography-order-changes",
        "label": "Manage approved order changes after booking"
      },
      {
        "href": "/insights/real-estate-media-delivery-readiness",
        "label": "Check property media delivery readiness"
      }
    ]
  },
  {
    "slug": "real-estate-photography-cancellation-recovery",
    "category": "Operations",
    "title": "How to recover photographer capacity after real estate photography cancellations",
    "description": "A practical cancellation and no-show workflow for property-media studios: release capacity, coordinate editors, document fee decisions and safely fill open shoot slots.",
    "answer": "Record the cancellation against the original property job, confirm which services are no longer required, release only the affected field and editing capacity, review any agreed charges separately, and offer the vacant slot to a suitable client only after checking travel, access and production readiness.",
    "intro": "A client cancels a 1 pm property shoot at 11 am. Your photographer has already reserved the afternoon, an outsourced editor expects another batch tonight, and a different agent is waiting for an appointment. Removing the calendar event does not resolve the lost capacity or the promises attached to that job. A growing studio needs a cancellation workflow that closes the old commitments and makes the available time useful again.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-cancellation-recovery-v1.webp",
    "imageAlt": "Studio photographer reviewing a changed appointment calendar and laptop",
    "readingMinutes": 5,
    "publishedAt": "2026-12-02T13:45:57Z",
    "sections": [
      {
        "heading": "Separate cancellation decisions from calendar changes",
        "paragraphs": [
          "Record the time the request arrived, the original appointment, the affected services and whether travel or production has started. A cancellation of the entire order differs from an agent dropping one service or requesting a new appointment. The coordinator should confirm the client's instruction before releasing a reserved slot.",
          "US provider SHINE Photography publishes distinct late-cancellation and no-show categories, with exceptions and a rule against stacking the two fees. Australia's Key Real Estate Photography publishes a short-notice fee and a separate approach to work that can still be completed on site. These examples demonstrate why the decision must preserve the circumstances of the original job, not just a cancelled calendar entry.",
          "Apply the terms actually agreed with your client and any applicable legal requirements. Do not copy another studio's fee schedule, automatically charge a saved card, or treat a safety-related cancellation as a client no-show. Record authorized exceptions, refunds or fee waivers separately from the operational status."
        ],
        "bullets": [
          "Confirm the cancellation or scope reduction in writing and preserve the original booking record.",
          "Notify the assigned photographer, coordinator and affected editor; obtain acknowledgment where necessary.",
          "Assign one person to review contractual charges and communicate any agreed revised invoice."
        ]
      },
      {
        "heading": "Calculate the capacity that can genuinely be reused",
        "paragraphs": [
          "In a fictional studio, a 90-minute shoot and 30 minutes of reserved travel are cancelled before departure. That releases a two-hour field block. A waiting client needs a 60-minute shoot, 35 minutes of incremental travel and a 15-minute buffer: 110 minutes in total. The replacement fits with ten minutes remaining, provided access, skills, service equipment and the next appointment are confirmed.",
          "If a different replacement needs 135 minutes, decline that slot or offer another appointment. Do not treat the entire released calendar block as revenue: contractor commitments, cancellation charges, travel and editing costs can differ. Calculate actual contribution separately using your normal job-costing method.",
          "If the original photographer has already departed, recalculate from their actual location and next assignment rather than assuming the original travel allocation is recoverable. These figures are hypothetical planning inputs, not industry averages or customer outcomes."
        ],
        "table": {
          "headers": [
            "Capacity item",
            "Illustrative minutes",
            "Decision"
          ],
          "rows": [
            [
              "Released shoot and travel",
              "120",
              "Confirm photographer availability"
            ],
            [
              "Replacement shoot and travel",
              "95",
              "Confirm job scope and route"
            ],
            [
              "Contingency buffer",
              "15",
              "Protect next appointment"
            ],
            [
              "Unallocated time",
              "10",
              "Do not promise another shoot"
            ]
          ]
        }
      },
      {
        "heading": "Close the abandoned production commitments",
        "paragraphs": [
          "A cancelled shoot may still appear in the editor's queue, especially when the studio uses a separate calendar and file-sharing system. Remove only tasks that are truly no longer required. If some media was already captured, retain the correct source files and confirm what the client has authorized for editing and delivery before closing the job.",
          "Maintain a small exception register with the reason category, notice period, field minutes lost, minutes recovered, outstanding costs and next owner. Review it weekly to distinguish repeated client-side issues from internal scheduling errors or unavoidable disruption. This is more useful than judging coordinators solely by the number of cancellations.",
          "For replacement jobs, check the property brief, service requirements, approved access arrangements and editing capacity before offering a revised deadline. Never send a replacement client's details to the wrong photographer or editor."
        ],
        "bullets": [
          "Mark cancelled deliverables as no longer owed only after scope confirmation.",
          "Confirm remaining work and costs with external editors or contractors.",
          "Track whether a vacant slot was filled, not simply whether it was deleted."
        ]
      },
      {
        "heading": "Keep the job history and the replacement decision connected",
        "paragraphs": [
          "Before: a coordinator deletes the calendar event, messages the photographer, and later discovers the editor is still expecting files. The owner must reconstruct the cancellation and decide whether a waiting client can fit.",
          "After: the coordinator records the client's decision on the original job, releases confirmed capacity, reviews any agreed charge with the authorized person, updates affected production tasks and creates a separate replacement job only after readiness checks. A spreadsheet and calendar can support this process today.",
          "PhotoTrackly is being developed to connect property job instructions, services, scheduling, manual photographer assignments, editing, review and delivery. The planned workspace is intended to help teams keep context visible when commitments change. Automatic waitlist filling, payments and fee calculation are not promised features. If cancelled appointments routinely consume your coordination time, express early-access interest and describe how your studio handles them."
        ]
      }
    ],
    "closing": "Test the workflow on your next cancellation: can a coordinator account for the original job, released capacity, outstanding costs and the replacement commitment without asking the owner? PhotoTrackly early access is free and does not require payment or a meeting.",
    "sources": [
      {
        "label": "SHINE Photography — Appointment cancellation and no-show terms (US)",
        "url": "https://shinephotograph.com/terms-conditions/"
      },
      {
        "label": "Key Real Estate Photography — Cancellation and rescheduling terms (Australia)",
        "url": "https://keyphotography.com.au/terms"
      }
    ],
    "related": [
      {
        "href": "/insights/real-estate-photography-job-profitability",
        "label": "Calculate profitability per property-media job"
      },
      {
        "href": "/insights/real-estate-photography-property-access-readiness",
        "label": "Confirm property access before dispatch"
      }
    ]
  },
  {
    "slug": "real-estate-photography-weather-rescheduling",
    "category": "Operations",
    "title": "How to manage weather-related real estate photography rescheduling without losing track of orders",
    "description": "Create a weather decision workflow for real estate photography teams that protects safe capture, photographer capacity, editing queues and client deadlines.",
    "answer": "Review weather-dependent services before dispatch, let the responsible capture professional make the safety decision, confirm any revised scope and delivery dates with the client, and track incomplete exterior or aerial work separately within the original property job until it is approved and delivered.",
    "intro": "Your photographer can safely capture the interior at 10 am, but the drone pilot cannot fly. The agent still expects a complete listing package tomorrow, the editor is expecting files tonight, and the calendar shows the appointment as finished. A weather delay becomes an operations problem when the team loses track of which services are still owed.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-weather-rescheduling-v1.webp",
    "imageAlt": "Photographer checking a revised calendar beside a rain-covered window",
    "readingMinutes": 5,
    "publishedAt": "2026-12-01T13:23:00Z",
    "sections": [
      {
        "heading": "Make weather decisions by service, not just by appointment",
        "paragraphs": [
          "A property order may include interior and exterior photos, floor plans, video and aerial images. Each has different dependencies. Decide whether to proceed, split the visit or postpone the whole order only after considering safe access, equipment limits, the client's needs and the actual conditions. Never assume interiors are safe just because they are indoors.",
          "US provider Atlantic Exposure publishes a policy that separates weather-sensitive photography and aerial work from other services. Australian studio Meldon Media offers clients the option of completing interiors and returning for exteriors on a clearer day. These are examples of operating policies, not universal contract terms.",
          "For aerial work, the responsible pilot must follow applicable rules, approvals, manufacturer limits and local conditions. The FAA's Part 107 overview addresses visibility and visual line of sight; Australia's CASA drone rules also require visual line of sight under standard conditions and warn against flight through cloud, fog or smoke. A coordinator cannot override a pilot's safety decision."
        ],
        "bullets": [
          "Review the forecast and service dependencies before dispatch; reassess actual conditions on site.",
          "Record the decision, reason, responsible person and affected deliverables.",
          "Confirm whether the client accepts a split visit, revised scope or full reschedule; document any agreed fees."
        ]
      },
      {
        "heading": "Reserve a return visit without disrupting the rest of the calendar",
        "paragraphs": [
          "Consider a fictional studio with a 90-minute mixed-service appointment: 60 minutes of interior photography and floor-plan capture, then 30 minutes of exterior and aerial work. Weather makes the latter unsuitable. The team completes the indoor work with client approval and reserves another visit rather than marking the entire order captured.",
          "If the return requires 30 minutes on site and 40 minutes of additional round-trip travel, reserve 70 minutes of field capacity before accepting another appointment in that slot. The editor can start the available files while the coordinator confirms the remaining capture date. These are illustrative estimates, not customer results or a rule for shoot durations."
        ],
        "table": {
          "headers": [
            "Service",
            "Current state",
            "Next action"
          ],
          "rows": [
            [
              "Interior photos and floor plan",
              "Captured",
              "Check source files and assign editing"
            ],
            [
              "Exterior and aerial work",
              "Deferred",
              "Confirm safe return slot and responsible photographer/pilot"
            ],
            [
              "Complete package",
              "Not ready",
              "Confirm client release plan and revised due date"
            ]
          ]
        }
      },
      {
        "heading": "Keep deferred work visible through production and delivery",
        "paragraphs": [
          "A completed appointment is not the same as a completed order. Keep a separate checklist for each ordered service, with a named owner, capture status, expected source arrival, production deadline and review status. Use an explicit deferred state so missing files are not mistaken for an editor error.",
          "If the client needs available photos for a listing launch, agree which reviewed outputs may be delivered first and communicate what is still outstanding. Keep the original job reference on the return visit and verify the outstanding deliverables before final release. Do not promise a weather-dependent date before the team can reasonably confirm it."
        ],
        "bullets": [
          "Update assignments and editing expectations whenever a capture decision changes.",
          "Record partial delivery separately from complete delivery.",
          "Review extra travel, return visits and outstanding commitments weekly to improve capacity planning and weather terms."
        ]
      },
      {
        "heading": "Connect weather exceptions to the same property job",
        "paragraphs": [
          "Before: a weather cancellation is recorded in the calendar, an agent receives a text message, and the editor sees a folder containing only interior images. Nobody owns the return visit until the agent asks where the drone images are.",
          "After: the coordinator records the approved split visit on the original job, assigns the remaining capture work, updates the editing queue and marks each approved deliverable as released. A shared spreadsheet and calendar can implement these controls today.",
          "PhotoTrackly is being developed to connect job instructions, scheduling, photographer assignments, editing, review and delivery. The planned workflow is intended to keep the original job context visible when an appointment changes; automated weather decisions, drone compliance checks and guaranteed rescheduling are not promised capabilities. If weather exceptions are consuming your studio's coordination time, express early-access interest and tell us how you track outstanding services."
        ]
      }
    ],
    "closing": "Test this process on the next weather-affected booking: can your team identify the remaining deliverables, owner, next appointment and revised client promise without asking the business owner? PhotoTrackly early access is free and does not require a payment or meeting.",
    "sources": [
      {
        "label": "Atlantic Exposure — Weather and service terms (US)",
        "url": "https://atlanticexposure.com/terms-conditions"
      },
      {
        "label": "Meldon Media — Weather and rescheduling FAQ (Australia)",
        "url": "https://www.meldonmedia.com.au/faq"
      },
      {
        "label": "FAA — Small UAS Part 107 regulations overview",
        "url": "https://www.faa.gov/newsroom/small-unmanned-aircraft-systems-uas-regulations-part-107"
      },
      {
        "label": "CASA — Drone rules",
        "url": "https://www.casa.gov.au/knowyourdrone/drone-rules"
      }
    ],
    "related": [
      {
        "href": "/insights/manage-real-estate-photography-order-changes",
        "label": "Manage changes to a property-media order"
      },
      {
        "href": "/insights/partial-delivery-photos-before-video",
        "label": "Plan partial delivery without losing outstanding work"
      }
    ]
  },
  {
    "slug": "real-estate-photography-rush-delivery",
    "category": "Operations",
    "title": "How to offer rush delivery for real estate photography without missing other deadlines",
    "description": "Build a rush delivery approval process for property-media studios that protects editor capacity, quality review and existing client commitments.",
    "answer": "Offer rush delivery only after confirming the exact deliverables, file arrival cutoff, reserved editing and review capacity, and existing deadlines. Quote the revised scope and fee before committing, then track the rush job through the same production checks as standard work.",
    "intro": "An agent wants listing photos tonight, but your editors already have tomorrow morning’s deliveries lined up. Saying yes without checking the entire production queue can turn one urgent order into several late ones. For a growing real estate photography studio, rush delivery is a capacity decision, not just an extra item on a price list.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-rush-delivery-v1.webp",
    "imageAlt": "Photo editor reviewing a property image and upload progress at a workstation",
    "readingMinutes": 5,
    "publishedAt": "2026-11-30T14:07:00Z",
    "sections": [
      {
        "heading": "Define a rush offer that your team can actually deliver",
        "paragraphs": [
          "Start with the client’s deadline, time zone and exact outputs. Distinguish an expedited target from a guaranteed deadline. A photo-only rush order should not silently accelerate a video, floor plan or virtual tour that has a different production process.",
          "KONAH, a US property-media provider, publishes a noon shoot-completion cutoff for its guaranteed same-day photo service and distinguishes it from a priority edit. Brisbane-based Impact Media lists expedited photo delivery and video editing as separate add-ons. These are examples of provider policies, not recommended market prices or universal turnaround standards."
        ],
        "bullets": [
          "Define when the delivery clock starts: shoot completion or receipt of complete source files.",
          "Specify eligible services, file counts, time zones, cutoff times and review requirements.",
          "Name the coordinator who can approve an exception; confirm the fee and deadline with the client before acceptance."
        ]
      },
      {
        "heading": "Reserve editing and review time before promising the deadline",
        "paragraphs": [
          "Use the actual queue rather than the number of photographers available. In a fictional studio, the rush photos must reach the agent by 18:00. Complete source files are expected at 14:00. One editor is available from 15:00 to 17:00, and a reviewer has a 17:00 to 18:00 slot. The rush edit is estimated at 90 minutes, with 30 minutes for review, 15 minutes for upload and 15 minutes for contingency.",
          "The coordinator can reserve editing from 15:00 to 16:30 and review from 17:00 to 17:30, then upload by 17:45 and preserve 15 minutes of contingency. The gap before review is intentional. If files arrive after 15:30, or the reviewer is no longer available, recheck the plan rather than promising the same deadline automatically. These figures are a worked planning example, not a PhotoTrackly customer result."
        ],
        "table": {
          "headers": [
            "Stage",
            "Reserved time",
            "Acceptance evidence"
          ],
          "rows": [
            [
              "Source intake",
              "14:00–15:00",
              "Complete files and instructions"
            ],
            [
              "Editing",
              "15:00–16:30",
              "Named editor and available slot"
            ],
            [
              "Human QC",
              "17:00–17:30",
              "Named reviewer and approved files"
            ],
            [
              "Release and buffer",
              "17:30–18:00",
              "Upload, verify and contingency"
            ]
          ]
        }
      },
      {
        "heading": "Protect normal orders and quote the real cost",
        "paragraphs": [
          "Do not move another promised job out of its reserved slot without checking the consequence. If rush work requires overtime or an external editor, estimate the additional labor, supplier costs and coordination before quoting. For example, a fictional 80-unit surcharge against 50 units of incremental costs leaves 30 units of contribution before any additional overhead or displaced work; use your own currency and costs, not this example as a price recommendation.",
          "Record acceptance, deadline, actual delivery time, rework and displaced work. Review rush jobs weekly to learn which requests are profitable and reliable. Never skip human quality review merely to meet an expedited deadline."
        ],
        "bullets": [
          "Accept only when capture, transfer, editing, review and delivery capacity fit.",
          "Offer a later deadline or narrower approved scope when capacity is insufficient.",
          "Communicate changes early and follow the agreed service terms if the promise cannot be met."
        ]
      },
      {
        "heading": "Keep the rush commitment connected to the property job",
        "paragraphs": [
          "Before: an agent requests urgent photos in a message thread, the photographer uploads files to a shared folder, and the owner calls editors to find someone free. The deadline and approval are disconnected from the actual work.",
          "After: a coordinator records the client-approved deadline and scope on the job, reserves an editor and reviewer, checks source readiness and records the final delivery. A shared checklist and calendar can implement this process today, even without a dedicated application.",
          "PhotoTrackly is being developed to connect property job instructions, scheduling, manual assignments, editing, review and delivery. That planned workspace is intended to help teams keep the same operational context through handoffs; automated rush pricing, capacity forecasting and deadline guarantees are not promised features. If urgent requests regularly disrupt your studio, register your early-access interest and tell us which handoff is hardest to coordinate."
        ]
      }
    ],
    "closing": "Try this approval process on the next urgent order and compare the agreed deadline with actual delivery and its effect on other jobs. PhotoTrackly early-access registration is free and does not require payment or a meeting.",
    "sources": [
      {
        "label": "KONAH — Same-day real estate photography options and cutoff",
        "url": "https://konahmedia.com/same-day-real-estate-photography"
      },
      {
        "label": "Impact Media — Real estate photography and video add-ons",
        "url": "https://www.impact-media.com.au/real-estate"
      }
    ],
    "related": [
      {
        "href": "/insights/prioritize-property-media-production",
        "label": "Prioritize the property-media production queue"
      },
      {
        "href": "/insights/real-estate-photography-job-profitability",
        "label": "Calculate profitability per photography job"
      }
    ]
  },
  {
    "slug": "real-estate-photography-property-access-readiness",
    "category": "Operations",
    "title": "How to prevent failed property access before real estate photography shoots",
    "description": "Use a pre-shoot access readiness check to prevent wasted photographer trips, protect appointment capacity and coordinate property-media delivery.",
    "answer": "Separate a booked appointment from a shoot that is ready to dispatch. Confirm authorized access, property readiness, the assigned photographer and a fallback contact before departure; escalate missing confirmations to a coordinator.",
    "intro": "Your photographer has a full afternoon of appointments. The first property is booked, but the person responsible for opening it is unavailable. While the photographer waits, the next appointment and the editor's expected file arrival move out of sync. For studios managing several photographers, a calendar reservation alone is not evidence that a property is ready to shoot.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-property-access-readiness-v1.webp",
    "imageAlt": "Photographer checking a phone and property instructions beside a front door",
    "readingMinutes": 5,
    "publishedAt": "2026-11-29T13:35:00Z",
    "sections": [
      {
        "heading": "Add a dispatch-readiness gate to the booking",
        "paragraphs": [
          "A booking records an agreement to perform work at a planned time. Dispatch readiness answers a different question: can this assigned photographer complete the authorized work when they arrive? The coordinator should check this before committing travel time, using a configurable cutoff appropriate to the studio's schedule.",
          "Asteroom's capture-service guidance asks customers to arrange access when scheduling and remain reachable during the appointment. Australian provider Front Door Media describes unattended access as acceptable when arranged in advance. These are examples of actual provider practices, not universal rules or advice to enter a property without permission."
        ],
        "bullets": [
          "Confirm the property and unit, appointment window, agreed services and authorized access arrangement.",
          "Confirm who is responsible for obtaining any necessary occupant permission and which areas may be photographed.",
          "Record a reachable contact, any building restrictions and whether the property is ready for the agreed work.",
          "Keep sensitive access information restricted to authorized staff and the relevant appointment; never place it in a public gallery or shared listing."
        ]
      },
      {
        "heading": "Use a decision rule that protects the rest of the day",
        "paragraphs": [
          "Imagine a fictional studio with a 10:00 appointment, a 60-minute capture slot and 30 minutes of travel before the next booking at 11:30. A 20-minute wait at the first property would delay the next arrival by 20 minutes if capture and travel cannot be shortened. The owner should not assume the photographer can recover that time by rushing the work or driving faster.",
          "At a chosen checkpoint, classify each appointment as ready, awaiting confirmation or blocked. Ask a coordinator to resolve missing details, not the photographer while driving. If authorized access is unavailable, defer dispatch or agree a new appointment. If a problem arises on site, follow the studio's agreed waiting and escalation policy; never enter without authorization."
        ],
        "table": {
          "headers": [
            "Readiness",
            "Coordinator action",
            "Production action"
          ],
          "rows": [
            [
              "Ready",
              "Confirm assigned crew and approved scope",
              "Keep expected file arrival"
            ],
            [
              "Awaiting confirmation",
              "Contact authorized booking representative",
              "Flag estimated timing as uncertain"
            ],
            [
              "Blocked",
              "Agree revised appointment or cancellation",
              "Move editing expectation and update delivery promise"
            ],
            [
              "Partially accessible",
              "Confirm revised scope with client",
              "Track only authorized completed work"
            ]
          ]
        }
      },
      {
        "heading": "Record the outcome and learn from failed trips",
        "paragraphs": [
          "Make the coordinator responsible for updating the job when an access issue affects the route. Record the reason category, the agreed decision, actual waiting or travel time and any revised production deadline. Keep a separate count of failed dispatches and minutes lost per week, without retaining unnecessary access credentials in analytics or incident reports.",
          "Some Australian providers, including Melbourne Property Photography, publish terms covering unavailable access at arrival. This shows that failed access has a commercial consequence for individual providers; their policies are not recommended universal fees. Review your own agreed terms and applicable local requirements before charging or rescheduling."
        ],
        "bullets": [
          "Review the next day's bookings for unresolved access arrangements.",
          "Confirm any changed appointment with the client and assigned photographer.",
          "Update the editor's expected file arrival and communicate the revised delivery timeline.",
          "Review repeat causes weekly and improve booking questions or handoff ownership."
        ]
      },
      {
        "heading": "Connect readiness to the original property job",
        "paragraphs": [
          "Before: the coordinator has an appointment in the calendar, an access update in a message thread and an editor expecting images that afternoon. When the appointment cannot proceed, the photographer contacts the owner, who must reconstruct the job and tell everyone what changed.",
          "After: the coordinator maintains one job record with the agreed services, authorized access arrangement, assigned photographer and current operational status. If dispatch is blocked, they record the decision, update the shoot timing and communicate revised expectations to production and the client. This can be practiced today with a restricted shared checklist and calendar.",
          "PhotoTrackly is being built for this connected shoot-to-delivery workflow. Planned job instructions, scheduling, manual photographer assignment, production tracking and delivery are intended to help teams keep the same job context together. Dedicated automated access checks, credential storage and notification features are not being promised. If your studio regularly loses appointment capacity to unclear handoffs, express interest in early access and share which part of the workflow causes the most coordination work."
        ]
      }
    ],
    "closing": "Try a dispatch-readiness review on tomorrow's appointments before changing software. PhotoTrackly early-access registration is free, requires no meeting or payment and does not guarantee immediate access.",
    "sources": [
      {
        "label": "Asteroom — Access arrangements for capture services",
        "url": "https://asteroomhelp.zendesk.com/hc/en-us/articles/360057617411-Do-I-need-to-be-at-the-property-with-the-photographer-during-the-capture-service"
      },
      {
        "label": "Front Door Media — Property photography FAQ",
        "url": "https://frontdoormedia.com.au/faq/"
      },
      {
        "label": "Melbourne Property Photography — Terms and conditions",
        "url": "https://www.melbournepropertyphotography.com/terms-and-conditions"
      }
    ],
    "related": [
      {
        "href": "/insights/complete-property-shoot-job-instructions",
        "label": "Build a complete property shoot brief"
      },
      {
        "href": "/insights/reschedule-property-shoot-without-breaking-day",
        "label": "Reschedule a property shoot without breaking the day"
      }
    ]
  },
  {
    "slug": "manage-real-estate-photography-order-changes",
    "category": "Operations",
    "title": "How to manage real estate photography order changes after booking",
    "description": "Handle client-requested add-ons after booking without losing track of photographer capacity, editing requirements, approvals or delivery deadlines.",
    "answer": "Record the requested change against the original property job, assess its effect on capture, editing, price and delivery, obtain client confirmation, and assign the revised work to named owners before marking it ready.",
    "intro": "The agent booked photos and a floor plan yesterday. This morning they ask for a drone video, while the photographer already has another appointment after the shoot. A coordinator who simply replies yes may leave the crew with an impossible schedule, an editor without instructions and the client expecting a deliverable nobody owns. Growing property-media studios need a repeatable way to accept changes without losing control of the original order.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/manage-real-estate-photography-order-changes-v1.webp",
    "imageAlt": "Photographer and client discussing a tablet alongside property photo proofs",
    "readingMinutes": 5,
    "publishedAt": "2026-11-28T13:37:00Z",
    "sections": [
      {
        "heading": "Separate the request from an approved change",
        "paragraphs": [
          "Use one property job identifier and keep the original confirmed service list. Record the requested addition or cancellation, who requested it, the time received, the affected appointment and the proposed output. A request is not yet a commitment. Assign one coordinator to confirm feasibility and communicate the decision.",
          "Tonomo's service documentation illustrates why add-ons affect more than an invoice: services have scheduling, production compensation and delivery settings. Its order-details guidance also describes editing service line items and rescheduling appointments. Those examples demonstrate the categories of work a studio needs to coordinate; they do not establish that every platform has the same capabilities."
        ],
        "bullets": [
          "Requested: recorded but not promised.",
          "Approved: client has confirmed scope, revised price if applicable and timing.",
          "Assigned: capture and production owners have acknowledged the revised brief.",
          "Verified: the final delivery checklist reflects the approved scope."
        ]
      },
      {
        "heading": "Check the impact across the whole job",
        "paragraphs": [
          "Consider a fictional booking with a 60-minute photo and floor-plan appointment followed by a 30-minute travel allowance. A drone-video request needs another 25 minutes of capture and a separate editing slot. These are illustrative planning assumptions, not typical service durations or market rates. If the next appointment cannot move, the coordinator must offer a different capture time or decline the addition rather than silently compress travel.",
          "Check the actual photographer's skills, equipment, applicable drone operating requirements and availability before agreeing. Confirm the added editing task and review deadline, then communicate the revised delivery promise. If an extra service requires a separate appointment, keep it tied to the same property record."
        ],
        "table": {
          "headers": [
            "Impact",
            "Original plan",
            "Proposed change"
          ],
          "rows": [
            [
              "Capture",
              "60 minutes",
              "85 minutes if feasible"
            ],
            [
              "Travel",
              "30 minutes",
              "Preserve travel allowance"
            ],
            [
              "Production",
              "Photos and floor plan",
              "Add video editing and review"
            ],
            [
              "Delivery",
              "Original agreed deadline",
              "Confirm separate video deadline if needed"
            ],
            [
              "Commercial",
              "Original confirmed scope",
              "Confirm revised quote before work"
            ]
          ]
        }
      },
      {
        "heading": "Use a change checklist and notify each owner",
        "paragraphs": [
          "A spreadsheet or shared job record is enough to start. Keep one row per change with request time, service, decision, approver, capture owner, editing owner, revised due date and confirmation status. Link to the client confirmation rather than copying sensitive contact information into every channel.",
          "Do not overwrite completed work or imply that unchanged deliverables need to wait. If a photographer is already on site, the coordinator can still record the request and obtain approval before extra work begins. If a service is removed, notify the assigned people and remove it from the active delivery checklist while preserving the decision history."
        ],
        "bullets": [
          "Verify the revised brief was received by the photographer.",
          "Confirm the editor knows the expected file types and deadline.",
          "Record whether pricing and client approval are settled.",
          "Review the final list of approved outputs before delivery."
        ]
      },
      {
        "heading": "Connect the changed scope to production and delivery",
        "paragraphs": [
          "Before: an agent sends a message about drone video, the owner forwards it to a photographer, a calendar stays unchanged, and the editor only sees a folder of photos. The missing video is discovered at delivery. After: the coordinator records the requested service on the existing job, confirms capacity and commercial terms, updates the capture brief and assigns the editing task, then a human reviewer checks the revised list before release.",
          "PhotoTrackly is being built as a connected shoot-to-delivery workspace for property-media teams. Its planned job records, services and add-ons, manual photographer assignment, editing progress, quality review and delivery are intended to keep this operational context together. A dedicated automated change-approval or billing feature is not being promised. Studios can apply the checklist now using their existing tools.",
          "If add-ons repeatedly get lost between booking, field work and post-production, register interest in PhotoTrackly early access and tell us where the handoff breaks. Use that workflow problem to evaluate whether a connected job workspace would fit your team."
        ]
      }
    ],
    "closing": "Try the checklist on the next client-requested change before accepting it. Early-access registration is free, requires no meeting or payment and does not guarantee immediate access.",
    "sources": [
      {
        "label": "Tonomo — How do I set up the services I offer?",
        "url": "https://support.tonomo.io/articles/4626978536-how-do-i-set-up-the-services-i-offer"
      },
      {
        "label": "Tonomo — How do I use the order details section?",
        "url": "https://support.tonomo.io/articles/5708450205-order-details-redesign"
      }
    ],
    "related": [
      {
        "href": "/insights/multi-service-shoot-scheduling",
        "label": "Plan multi-service property shoots"
      },
      {
        "href": "/insights/real-estate-photography-job-profitability",
        "label": "Understand how extra work affects job profitability"
      }
    ]
  },
  {
    "slug": "real-estate-photography-job-profitability",
    "category": "Operations",
    "title": "How to calculate profitability per real estate photography job",
    "description": "Track photographer time, outsourced editing, travel and rework to understand job profitability and improve property-media operations.",
    "answer": "Compare net job revenue with direct production costs and a consistent overhead allocation. Track actual hours and rework by property job, then review the difference between estimated and actual cost before changing prices or staffing.",
    "intro": "A full calendar can hide a losing service package. When a photographer returns late, an editor needs another revision and the owner spends an hour finding missing files, the invoice stays the same while the work expands. For a growing US or Australian property-media studio, understanding where that extra work happens is essential to deciding which jobs to accept and how to staff them.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-job-profitability-v1.webp",
    "imageAlt": "Studio owner reviewing cost figures on a laptop beside a calculator",
    "readingMinutes": 5,
    "sections": [
      {
        "heading": "Separate revenue, direct job costs and overhead",
        "paragraphs": [
          "Start with revenue after discounts and refunds, excluding sales tax or GST collected on behalf of the government where applicable. Record capture labour, travel, external editing, floor-plan contractors and job-specific delivery costs. Include paid coordination and quality review when directly attributable to the job. For owner labour, use an explicit internal cost assumption for management decisions, not a claim about deductible payroll.",
          "University of Maine Cooperative Extension explains service costing through labour, materials and overhead. Xero Australia describes allocating overhead using a consistent measure such as production hours. Keep those categories separate and avoid counting a cost in both direct costs and overhead. Ask your accountant how to reconcile the management estimate with your accounts."
        ],
        "bullets": [
          "Direct job contribution = net revenue minus direct job costs.",
          "Estimated job result = direct job contribution minus allocated overhead.",
          "Estimated job margin = estimated job result divided by net revenue, when revenue is positive."
        ]
      },
      {
        "heading": "A worked example: two versions of the same property order",
        "paragraphs": [
          "Consider a fictional studio charging 450 currency units for photos and a floor plan. Use USD or AUD consistently with your own books; these numbers are not market rates or customer results. The planned order includes capture, travel, editing, floor-plan production and coordination. The actual job requires extra review and a return visit."
        ],
        "table": {
          "headers": [
            "Cost item",
            "Planned",
            "Actual"
          ],
          "rows": [
            [
              "Capture labour",
              "100",
              "140"
            ],
            [
              "Travel",
              "25",
              "45"
            ],
            [
              "Editing and floor plan",
              "95",
              "95"
            ],
            [
              "Coordination and review",
              "30",
              "60"
            ],
            [
              "Total direct cost",
              "250",
              "340"
            ],
            [
              "Revenue less direct costs",
              "200",
              "110"
            ],
            [
              "Allocated overhead (illustrative)",
              "50",
              "50"
            ],
            [
              "Estimated job result",
              "150",
              "60"
            ],
            [
              "Estimated job margin",
              "33.3%",
              "13.3%"
            ]
          ]
        }
      },
      {
        "heading": "Record the reason, not just the extra hours",
        "paragraphs": [
          "If a return visit was caused by incomplete property access instructions, changing the editing supplier will not solve it. If repeated revisions arise from an unclear service brief, make that brief part of the handoff. Distinguish client-requested extra scope from internal rework and record whether the client approved a change before invoicing.",
          "Use one job identifier across the booking, capture assignment, editing brief and delivery record. A simple spreadsheet works: one summary row per property, with a separate time and cost log for each service. Keep client addresses out of any unnecessary shared financial reports."
        ],
        "bullets": [
          "Record estimated and actual labour minutes by role.",
          "Record subcontractor invoices against the relevant service.",
          "Tag avoidable rework, approved scope changes and travel exceptions separately.",
          "Record delivery completion and the person who verified it."
        ]
      },
      {
        "heading": "Review cost overruns weekly and connect the workflow",
        "paragraphs": [
          "Review completed jobs with the largest cost overruns first. Compare similar packages, not an ordinary photo shoot with a complex multi-service order. Ask whether the variance comes from price, service mix, travel, staffing or rework. A single unusual order is a signal to investigate, not enough evidence to redesign pricing.",
          "Choose one operational change and review subsequent comparable jobs. For example, confirm floor-plan access before assigning the photographer, or require a complete editing brief before an editor starts. Measure actual minutes and exceptions rather than assuming the change saved money.",
          "When evaluating software, ask whether the booking, assigned photographer, editing handoff, review and delivery milestones can be traced to the same property job. Those records help explain cost variances even when accounting remains in a separate system.",
          "PhotoTrackly is in development. Its planned connected workflow brings scheduling, photographer and editor assignments, production coordination and client delivery together. It is not presented as a live job-costing or accounting product. If your team needs better visibility into the work behind each invoice, register interest in early access and describe the handoff that creates the most avoidable work.",
          "Illustrative before and after: in the scattered process, a coordinator discovers a missing floor-plan access note only after the shoot and books a return visit. In a connected job record, the coordinator confirms access and service scope before manual assignment; the photographer records completion, the editor receives the same job brief, and a human reviewer checks the deliverables before release. That sequence is the intended PhotoTrackly workflow, not a claim of measured savings or released functionality."
        ]
      }
    ],
    "closing": "Start with five recently completed jobs and compare estimated versus actual work. Use the findings to improve the next booking brief or handoff before buying another tool. PhotoTrackly early-access registration is free and does not guarantee immediate access.",
    "sources": [
      {
        "label": "University of Maine Cooperative Extension — Basic Pricing Strategies for Small Businesses",
        "url": "https://extension.umaine.edu/publications/3000e/"
      },
      {
        "label": "Xero Australia — Overhead costs and allocation",
        "url": "https://www.xero.com/au/guides/what-are-overheads/"
      }
    ],
    "related": [
      {
        "href": "/resources/shoot-to-delivery-checklist",
        "label": "Use the shoot-to-delivery checklist"
      },
      {
        "href": "/real-estate-media-production-management",
        "label": "Explore the planned production workspace"
      }
    ],
    "publishedAt": "2026-11-26T02:31:00Z"
  },
  {
    slug: 'property-media-job-triage',
    category: 'Operations',
    title: 'How to triage a busy property media job board',
    description: 'A practical daily triage method for real estate photography studios: find blocked jobs, name the next owner, and protect client delivery.',
    answer: 'For each active property job, identify its current stage, the next action, the person responsible, and the due time. Review blocked or due-soon jobs first. A stage label alone does not tell a coordinator what to do next.',
    intro: 'When a studio has several shoots, edits and deliveries underway, the owner can become the status database. A short daily triage works better when the team looks at the same job record and decides the next action together.',
    image: '/images/insights/property-media-job-triage.webp',
    imageAlt: 'Studio coordinator reviewing property media contact sheets beside a task board',
    readingMinutes: 5,
    sections: [
      {
        heading: 'Start with four fields, not a long status meeting',
        paragraphs: ['A useful board gives each job a stage, next action, owner and due time. Add a blocker only when something prevents that action. “Editing” is a stage; “Maya checks the missing kitchen images by 2 pm” is an actionable update.', 'Keep one row per property job. For a multi-service order, show the state of each deliverable within that job rather than marking the entire order complete when only the photos are ready.'],
        bullets: ['Stage: scheduled, shot, waiting for files, editing, review, revision, approved or delivered.', 'Next action: a verb and a specific output, such as “upload drone originals.”', 'Owner: one person who can move the job to the next stage.', 'Due time: the time the next action is needed, with its local time zone.'],
      },
      {
        heading: 'A worked example: 12 jobs on a Monday',
        paragraphs: ['This is an illustrative scenario, not PhotoTrackly customer data. Imagine a coordinator opening a board with 12 active jobs. Seven are moving normally, three need a decision, and two are due for delivery today. The coordinator reviews the two delivery jobs and three blocked jobs first.'],
        table: { headers: ['Job signal', 'Decision in the review', 'Next owner'], rows: [
          ['Photos approved; floor plan still in revision', 'Confirm the floor plan due time and whether partial delivery is agreed with the client.', 'Coordinator'],
          ['Shoot scheduled; access code missing', 'Ask the property contact for access details and confirm receipt with the photographer.', 'Coordinator'],
          ['Source files uploaded; no editor assigned', 'Assign editing ownership and confirm the full service brief.', 'Production lead'],
          ['All media approved; delivery due today', 'Open the client-facing link and verify the package before sending it.', 'Delivery owner'],
        ] },
      },
      {
        heading: 'Run the review in a repeatable order',
        paragraphs: ['Sort by promised delivery time, then look for a missing owner or blocked handoff. Ask what must happen before the next person can work. Update the job record during the discussion, not in a separate private note.', 'At the end, each exception should have an owner and a decision time. A job can remain blocked, but it should not remain ambiguous.'],
        bullets: ['Due today: is every ordered deliverable approved?', 'Blocked: what input or decision is missing, and who can provide it?', 'Unowned: who takes the next action?', 'Changed: does the photographer, editor or client need the new instruction?'],
      },
      {
        heading: 'Review the pattern weekly',
        paragraphs: ['Count recurring blockers rather than blaming a person for every delay. If access details repeatedly arrive after assignment, change the booking brief. If editing waits on incomplete files, improve the source-file handoff. This is an operating practice you can use in a spreadsheet or board today.'],
      },
    ],
    closing: 'The board succeeds when a coordinator can answer what happens next without reconstructing a conversation.',
    related: [
      { href: '/resources/property-job-status-board-template', label: 'Copy the job status board template' },
      { href: '/real-estate-media-production-management', label: 'Explore the planned production workspace' },
    ],
  },
  {
    slug: 'multi-service-shoot-scheduling',
    category: 'Scheduling',
    title: 'Scheduling a property shoot with photos, drone and floor plan',
    description: 'A real estate photography scheduling example that keeps the appointment, ordered services, access notes and photographer brief together.',
    answer: 'A multi-service property shoot is ready to schedule when the team has the property address, client contact, ordered services, requested timing and access instructions. Assign the responsible people, confirm their briefs, and record changes on the same job.',
    intro: 'A calendar event says where and when. It rarely explains every service a property-media team must produce. For a shoot with photos, drone images and a floor plan, the coordinator needs to make the service brief travel with the appointment.',
    image: '/images/insights/multi-service-shoot-scheduling.webp',
    imageAlt: 'Photographer preparing cameras, drone equipment and floor-plan tools for a property shoot',
    readingMinutes: 5,
    sections: [
      {
        heading: 'Define “ready to schedule” before offering a time',
        paragraphs: ['A confirmed appointment with an incomplete brief creates another round of messages. Separate the information needed to hold a tentative time from what must be confirmed before the photographer arrives.', 'The following is an illustrative job. An agency orders interior photos, drone images and a floor plan for one property. The coordinator records each service as its own deliverable under the same job.'],
        table: { headers: ['Field', 'Question to resolve', 'Where it belongs'], rows: [
          ['Property and access', 'Who opens the property, and what happens if the contact is late?', 'Shared job brief'],
          ['Ordered services', 'Which outputs are required and which are optional?', 'Service list on the job'],
          ['People', 'Who captures each service and who receives the source files?', 'Assignments and handoff'],
          ['Timing', 'What is the local appointment time and expected delivery date?', 'Schedule and job record'],
        ] },
      },
      {
        heading: 'Confirm service-specific instructions',
        paragraphs: ['The photographer should see the property contact, access notes and full service list in one brief. If another team member handles a floor plan or video, name that person and the sequence of work. The coordinator should confirm who will upload each source set and where it goes.', 'Drone work can be affected by conditions and permissions. The responsible operator should assess the shoot under applicable local requirements; a generic calendar checkbox is not a substitute for that decision.'],
        bullets: ['Photos: agreed areas, property readiness and any requested angles.', 'Drone: who is responsible for the aerial service and what decision may change the plan.', 'Floor plan: access to all required spaces and the agreed format.', 'Files: destination, naming convention and receiving editor or coordinator.'],
      },
      {
        heading: 'Handle a late change without losing the brief',
        paragraphs: ['Suppose the agent moves the appointment by a day and adds twilight images. Update the job time and service list, then ask each affected person to acknowledge the change. Do not assume that editing or delivery dates automatically remain valid.', 'A change log can be simple: what changed, who requested it, when it was confirmed, and who was notified. The purpose is to stop old instructions from living beside new ones.'],
      },
      {
        heading: 'Close the scheduling handoff',
        paragraphs: ['Before marking the shoot ready, check that an assigned person has the current brief and a path for reporting on-site exceptions. After the shoot, the next owner should know which files to expect. This turns scheduling into the first production handoff.'],
      },
    ],
    closing: 'The appointment is ready when the people doing the work can see the same scope and current instructions.',
    related: [
      { href: '/resources/photographer-handoff-template', label: 'Use the photographer handoff template' },
      { href: '/insights/deliver-floor-plans-with-property-photography', label: 'Plan the floor-plan review and client delivery handoff' },
    ],
  },
  {
    slug: 'real-estate-media-delivery-readiness',
    category: 'Production',
    title: 'When is a real estate media job ready to deliver?',
    description: 'A delivery-readiness decision for property media teams: ordered services, human review, revisions, package access and client handoff.',
    answer: 'A property-media job is ready to deliver when every agreed deliverable has a clear disposition, the intended files have passed human review, open revisions are resolved or explicitly agreed, and the client-facing package has been checked.',
    intro: 'An editor can finish a file while the job is still waiting on another service or a client decision. Treating “uploaded” as “approved” is an easy way to send an incomplete package.',
    image: '/images/insights/real-estate-media-delivery-readiness.webp',
    imageAlt: 'Editor checking property photos, floor plan and video frames before delivery',
    readingMinutes: 5,
    sections: [
      {
        heading: 'Track readiness by deliverable',
        paragraphs: ['Consider an illustrative order for photos, a floor plan and a short video. The photos are approved, the floor plan needs a label correction, and the video is still exporting. The job should not show one undifferentiated “complete” badge.', 'Use states that describe a decision, not merely file movement. A received source file is not a reviewed final file.'],
        table: { headers: ['State', 'Meaning', 'Next decision'], rows: [
          ['Received', 'Source material arrived for this service.', 'Is the material complete enough to edit?'],
          ['In review', 'A proposed final is awaiting a human check.', 'Approve or request a revision.'],
          ['Revision needed', 'A specific issue and owner have been recorded.', 'Recheck the corrected version.'],
          ['Approved', 'The intended final meets the agreed scope.', 'Add it to the delivery package.'],
        ] },
      },
      {
        heading: 'Make exceptions explicit',
        paragraphs: ['Sometimes the client agrees to receive photos before a video or floor plan. Record that agreement and which items remain outstanding; do not quietly mark the whole job delivered. If a required service cannot be completed, the coordinator should contact the client before sending a package that appears final.', 'A revision note should identify the exact item, the requested change, its owner and the next review time. “Fix photos” does not give the editor a usable decision.'],
      },
      {
        heading: 'Perform a client-view check',
        paragraphs: ['Before sending, open the link or package as the client would. Confirm the property identifier, agreed file types, version, access settings and any delivery instructions. This is especially useful when several property jobs are being prepared on the same day.'],
        bullets: ['Does the package contain every approved item and exclude superseded versions?', 'Does its label clearly identify the right property and client?', 'Can the intended recipient open it with the access you expect?', 'Are any remaining items and their next update explained?'],
      },
      {
        heading: 'Record the final handoff',
        paragraphs: ['Keep the delivery time, recipient and package reference attached to the job. If the client requests a change later, the team can distinguish a new revision from an unsent item. The final handoff is a job event, not just an email in one person’s inbox.'],
      },
    ],
    closing: 'Delivery readiness is a deliberate approval decision across the whole order, with any partial handoff clearly agreed.',
    related: [
      { href: '/resources/media-editing-review-checklist', label: 'Use the editing and review checklist' },
      { href: '/real-estate-media-production-management', label: 'Explore the planned production workspace' },
    ],
  },
  {
    slug: 'evaluate-property-media-workflow-software',
    category: 'Buying guide',
    title: 'Compare Real Estate Photography Software',
    description: 'Compare real estate photography software for scheduling, editing, QC and delivery, with primary-source evidence for Aryeo, Tonomo, Spiro and more.',
    answer: 'To compare real estate photography software, start with the bottleneck: booking and scheduling, photographer-to-editor production, gallery delivery or whole-business coordination. Test one property job with photos, drone and floor plans through each shortlisted tool. Check handoff ownership, actual capability, regional availability, price and migration work; a vendor-published feature is not a proven trial result.',
    intro: 'A long feature list does not show whether a coordinator can find the missing floor plan on a busy day. A realistic test job reveals where people would still need separate messages, spreadsheets and folders.',
    image: '/images/insights/evaluate-property-media-workflow-software.webp',
    imageAlt: 'Studio team comparing a property workflow with a sample job brief',
    readingMinutes: 8,
    sections: [
      {
        heading: 'Create a test job that exposes handoffs',
        paragraphs: ['Use a fictional property and no real client data. Order photos, drone imagery and a floor plan. Set an appointment, assign a photographer, upload source files, send one item back for revision, approve the others, then prepare a client handoff.', 'Add a realistic change halfway through: the agent moves the appointment or changes a service. Ask whether everyone sees the updated scope and whether the original decision remains traceable.', 'Before the call, write down two roles, the expected deliverables and one decision that your studio cannot afford to lose. For a fictional three-service order, ask the presenter to demonstrate the coordinator view and the assigned editor view separately, then record whether an unrelated job remains inaccessible to that editor. A permission denied by design is a successful negative test, not a missing feature. Never use a real client address, access code or personal contact detail in a sample job.'],
        bullets: ['Coordinator: can I see the next action and the person responsible?', 'Photographer: can I find the current access and service brief?', 'Editor: do I know what files and output are expected?', 'Reviewer: can I approve some items while requesting changes on others?', 'Delivery owner: can I tell exactly what is ready for the client?'],
      },
      {
        heading: 'Compare the same journey across tools',
        paragraphs: [
          'Run the same job in your current stack and each candidate tool. A simple 0–2 score for each handoff can make discussion concrete: 0 means the team must reconstruct it elsewhere; 1 means the information is present but awkward; 2 means the next person can act from the job record. The score is an internal decision aid, not an industry benchmark.',
          'As of October 2026, first-party documentation illustrates different priorities: Tonomo and Ubookr publish booking and scheduling workflows; HDPhotoHub documents order-level and product-level task ownership; Aryeo describes centralised listing media; Spiro documents hands-on quality review; Skyline OS describes photographer and editor portals; and Opsicom describes a job record connecting the property, services, schedule and files.',
          'These are vendor-published capabilities, not independently tested evaluations. Features can vary by subscription, region or product date. Demonstrate your exact workflow in a live trial, then verify support, billing, integrations and data portability for your country. PhotoTrackly itself is in development and cannot yet replace production tools.', 'Two concrete questions to add to the comparison: HDPhotoHub documents configurable team-member permissions, including order modification permissions; Spiro distinguishes tasks attached to the whole job from those attached to individual services. Ask a vendor to demonstrate both access boundaries and independent service progress; neither documentation page proves the complete scenario works for your studio.',
        ],
        bullets: [
          'Tonomo: demonstrate how a coordinator sees project status, photographer assignments and editor ownership.',
          'HDPhotoHub: compare task dependencies, due dates and who receives ready-to-work notifications.',
          'Aryeo: trace a listing with photos, video and floor plans, then test finding or re-delivering its media.',
          'Spiro: trace a human quality-review correction before a final client handoff.',
          'Skyline OS: trace a photographer accepting a job and handing RAW files to an editor, then an editor returning finals for human QC.',
          'Opsicom: confirm that property, services, price, schedule and assets stay attached to the same job without re-entry.',
          'Ubookr: test contractor online booking, changed appointments, storage and reporting within your actual Australian operating needs.',
          'Your current stack: include calendars, messaging and folders in the scorecard; compare real handoff problems rather than marketing checklists.',
          'For every vendor, label each capability demonstrated in a trial, documented by the provider, not verified, or only promised; record the evidence date and the feature tier actually offered.',
        ],
        table: { headers: ['Checkpoint', 'What to demonstrate', 'Evidence to record'], rows: [
          ['Brief to schedule', 'Property, services, time and access travel together.', 'Extra messages required'],
          ['Shoot to edit', 'Source sets and editing instructions are identifiable.', 'Missing context or manual copying'],
          ['Edit to review', 'Revision ownership and approval are separate states.', 'Unclear or duplicated decisions'],
          ['Review to delivery', 'Only agreed final media reaches the client.', 'Packaging and access checks'],
        ] },
      },
      {
        heading: 'Choose a software category and check migration requirements',
        paragraphs: [
          'Booking-first solutions emphasise client ordering and team calendars. Post-production-focused tools emphasise RAW files, editor queues, revisions and QC. Delivery-focused tools organise approved media for agents. Broad operations systems connect multiple stages around the same property job. These categories overlap: never infer that one tool lacks a feature just because its marketing highlights another.',
          'If you already have a booking portal but cannot tell which editor owns a revision, trial production and QC evidence first. If the team is double-booked, trial calendar and assignment controls. If every stage is disconnected, check whether the vendor stores the brief, source assets, decision history and final handoff on a common job record.',
          'A good demo can still fail during migration. Ask how existing clients, ordered services, historical deliveries, appointments and files move into the product, which integrations are live, how data is exported, and which functions stay manual. Check your actual country, currency and tax requirements before adopting pricing or payment claims.',
          'Include the people who perform the handoffs in the evaluation. A studio owner may like the dashboard while the editor still lacks the instructions needed to complete the work.',
        ],
      },
      {
        heading: 'Ten workflows to test and how to make a decision with known gaps',
        paragraphs: [
          'A buyer-intent demo should reproduce the moments where property-media work actually breaks. Use the same fictional job in every product so the comparison measures handoffs rather than presentation quality.',
          'For each test, record whether the workflow is demonstrated in the product, documented only by the vendor, requires a workaround, or remains unknown. This makes the evaluation useful to an operations buyer and keeps marketing claims separate from observed evidence.',
          'Record which problems the tool solves now, which require a workaround, and which are only planned. Set a short trial outcome such as “a coordinator can answer the next owner and readiness for every test job.” Do not choose solely on a generic AI label or a promised automation.',
          'Keep a source-and-status ledger for each comparison claim. Separate (1) vendor documentation checked on a recorded date, (2) a feature actually observed by your team in a working trial, (3) functionality only on a provider roadmap, and (4) anything still unknown. Do not promote a third-party marketing description to a demonstrated result.',
          'Use the same fictional photos-plus-drone-plus-floor-plan job to compare checkpoints. For example, note whether a missing floor-plan file blocks only that deliverable or whether the whole job appears ready: record who noticed, who owned the fix and which final version the reviewer approved. The result is a reusable evaluation method, not measured PhotoTrackly customer performance.', 'Worked acceptance example: the coordinator expects 25 photos, six drone images and a floor plan. At review, the photos pass and the drone images need one correction; the floor plan has not arrived. Before: the studio sees a single editing status and has to message three people. After a successful evaluation: the reviewer can show the approved photo version, name the drone revision owner and keep the floor-plan service open. Test reopening the record in a new session, an editor attempting an unauthorized order change, and the final delivery owner inspecting what is actually approved. Record the displayed result, role, date, workaround and unresolved question for each checkpoint; mark an unavailable action untested rather than giving it a passing score. These are illustrative acceptance criteria, not verified product functionality.',
        ],
        bullets: [
          '1. New order: create one property with photos, drone and a floor plan without duplicating the job.',
          '2. Scheduling: assign a qualified photographer and then reschedule the appointment without leaving stale instructions.',
          '3. Source intake: identify one missing source set before editing begins.',
          '4. Editor assignment: show who owns each deliverable and when it is due.',
          '5. Revision: return one item for correction while the other deliverables keep their approved state.',
          '6. QC: distinguish uploaded, reviewed, revision-needed and approved files.',
          '7. Partial delivery: release approved photos while keeping an outstanding video visibly open only when the client has agreed.',
          '8. Version recovery: locate the exact version that was previously approved and delivered.',
          '9. Exception handling: surface a blocked or overdue job without manually opening every project.',
          '10. Final handoff: verify the client-facing package, record what was sent and preserve the delivery event.',
        ],
      },
    ],
    vendorEvidence: [
      {
        vendor: 'Skyline OS',
        publishedCapability: 'Its team-management page describes photographer accept/decline assignments and RAW upload, plus an editor portal for retrieving RAW files, uploading edits and submitting work for human QC.',
        testQuestion: 'Can a real order trace photographer acceptance, RAW receipt, editor assignment, revision notes and final approval without shifting between tools?',
        sourceUrl: 'https://www.skylineos.app/features/team-management',
      },
      {
        vendor: 'Opsicom',
        publishedCapability: 'Its jobs page describes a booking becoming a job with the client, property, services, price and schedule attached, with files and history added as production progresses.',
        testQuestion: 'When a service, appointment or file version changes, does that same job record preserve the responsible owner, decision and final client handoff?',
        sourceUrl: 'https://www.opsicom.com/product/jobs',
      },
      {
        vendor: 'Ubookr',
        publishedCapability: 'Its real-estate industry page describes online contractor calendar bookings, changing bookings, mobile job details, notifications, reporting and digital asset storage.',
        testQuestion: 'Can an Australian studio schedule contractors, change a property appointment, export activity and deliver the right media without losing current job details?',
        sourceUrl: 'https://ubookr.com/industries/software-for-real-estate',
      },
      {
        vendor: 'Tonomo',
        publishedCapability: 'Its scheduling pages describe automated assignments, calendar availability, travel-aware scheduling and support for multiple photographers on a shoot.',
        testQuestion: 'Which service/skill/location rules can a coordinator override, and what happens after a late reschedule?',
        sourceUrl: 'https://www.tonomo.io/features/scheduling',
      },
      {
        vendor: 'HDPhotoHub',
        publishedCapability: 'Its help center documents order-level and product-level workflow tasks, assigned owners, due dates and ready-to-work email notifications.',
        testQuestion: 'Can editors and reviewers see which task is ready, overdue, blocked or waiting on another service?',
        sourceUrl: 'https://support.hdphotohub.com/hc/en-us/articles/37685771899668-Using-Workflow-Tasks',
      },
      {
        vendor: 'Aryeo',
        publishedCapability: 'Its content-management page describes centralized listing media including photography, video, 3D tours and floor plans, with search and re-delivery.',
        testQuestion: 'Can a team recover the correct approved file version when an agent asks for a revision after delivery?',
        sourceUrl: 'https://www.aryeo.com/products/content-management',
      },
      {
        vendor: 'Spiro',
        publishedCapability: 'Its help center describes a manual QC flow: inspect a property gallery, correct images, re-upload fixed files and initiate client delivery.',
        testQuestion: 'Can a reviewer tell exactly which assets were revised and what was approved before releasing the client package?',
        sourceUrl: 'https://support.spiro.media/en/articles/9325414-qc-and-delivery-process-in-spiro',
      },
    ],
    sources: [
      { label: 'Skyline OS — Team management and editor portals', url: 'https://www.skylineos.app/features/team-management' },
      { label: 'Opsicom — Project and job management', url: 'https://www.opsicom.com/product/jobs' },
      { label: 'Ubookr — Real estate booking and contractor scheduling', url: 'https://ubookr.com/industries/software-for-real-estate' },
      { label: 'Tonomo — Real estate photography project management', url: 'https://www.tonomo.io/features/project-management' },
      { label: 'Tonomo — Scheduling software', url: 'https://www.tonomo.io/features/scheduling' },
      { label: 'HDPhotoHub — Using Workflow Tasks', url: 'https://support.hdphotohub.com/hc/en-us/articles/37685771899668-Using-Workflow-Tasks' },
      { label: 'Aryeo — Real estate media content management', url: 'https://www.aryeo.com/products/content-management' },
      { label: 'Spiro — Real estate media business software', url: 'https://spiro.media/' },
      { label: 'Spiro — QC and delivery process', url: 'https://support.spiro.media/en/articles/9325414-qc-and-delivery-process-in-spiro' },
      { label: 'HDPhotoHub — Team Member Permissions', url: 'https://support.hdphotohub.com/hc/en-us/articles/37651439945748-Team-Member-Permissions' },
      { label: 'Spiro — Job and service workflow tasks', url: 'https://support.spiro.media/en/articles/8380904-how-to-create-a-workflow-task-in-the-task-builder' },
    ],
    closing: 'Shortlist for your real bottleneck and local market, then run the same fictional job through every candidate. Record each demo result, current tier, export options and remaining manual work. These vendor pages are sources to verify, not proof of customer outcomes. Book a personalized PhotoTrackly demo to discuss your hardest service handoff and ask which steps can be demonstrated today. PhotoTrackly remains in development; a demo is not production access.' ,
    related: [
      { href: '/resources/shoot-to-delivery-checklist', label: 'Use the shoot-to-delivery checklist' },
      { href: '/real-estate-photography-business-software', label: 'See PhotoTrackly’s planned first-release scope' },
    ],
  },
];
const published = (articles: Insight[], publishedAt: string): Insight[] => articles.map(article => ({ ...article, publishedAt: article.publishedAt ?? publishedAt }));
export const insights: Insight[] = [
  ...published(originalInsights, '2026-10-02T07:12:50Z'),
  ...published(dayOneInsights, '2026-10-02T09:42:53Z'),
  ...published(dayTwoInsights, '2026-10-02T09:50:25Z'),
  ...published(dayThreeInsights, '2026-10-03T02:38:00Z'),
  ...published(dayFourInsights, '2026-10-04T02:22:23Z'),
  ...published(dayFiveInsights, '2026-10-05T02:04:27Z'),
  ...published(daySixInsights, '2026-10-06T02:10:20Z'),
  ...published(daySevenInsights, '2026-10-07T02:00:00Z'),
  ...published(commercialGrowthInsights, '2026-11-11T09:10:00Z'),
  ...seoCommercialInsights,
  ...published([openJobCutoverDraft], '2026-12-11T14:15:00Z'),
  ...published([multiLocationPermissionsDraft], '2026-12-15'),
  ...published([workflowTemplateChangeDraft], '2026-12-16'),
  ...published([weeklyCapacityDraft], '2026-12-17'),
  ...published([listingAgentHandoffDraft], '2026-12-21'),
  ...published([multiUnitJobIdentityDraft], '2026-12-22'),
];
export const insightSlugs = insights.map(article => article.slug);
export function getInsight(slug: string) { return insights.find(article => article.slug === slug); }
