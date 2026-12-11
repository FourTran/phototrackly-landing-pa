import type { Insight } from './insights';

// Retained editorial draft. Integrate into public catalog only after public image delivery and publication eligibility are verified.
export const openJobCutoverDraft: Insight = {
  "slug": "reconcile-open-real-estate-photography-jobs-before-switching-software",
  "category": "Buying guide",
  "title": "How to Reconcile Open Real Estate Photography Jobs Before Switching Software",
  "description": "Protect active shoots, editor assignments, approvals and promised deliveries when switching property-media software with a cutover register and reconciliation checklist.",
  "answer": "Before switching real estate photography software, inventory every undelivered order, assign an authoritative system and owner to each, capture open service states and client commitments, verify a small test batch, and reconcile all remaining jobs before changing the workflow of record. Keep a tested recovery copy and a written rollback decision. Do not treat an imported order as a completed handoff.",
  "intro": "On Friday afternoon your studio has bookings for Monday, files waiting on two editors and several jobs with approved photos but unfinished video. A new software demo looks promising, yet migrating the address list alone could silently lose delivery commitments and revision decisions. The risk is not just missing records: it is two teams believing different systems own the same job. This guide covers the cutover itself, not a general recommendation to abandon spreadsheets or an assumption that a new platform has an importer.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/reconcile-open-real-estate-photography-jobs-before-switching-software-v1.webp",
  "imageAlt": "Property-media planning desk with job cards, calendar and camera during an open-job reconciliation",
  "readingMinutes": 6,
  "sections": [
    {
      "heading": "Freeze the definition of an open job before moving any data.",
      "paragraphs": [
        "Count every order with an outstanding service, promised appointment, client approval, delivery commitment or unresolved exception. Separate historical delivered orders from active jobs. For each active record collect stable source ID, property reference, services, appointment and time zone, assigned photographer, production owner, due time, source location, revision state, approved version and authorized delivery status. Keep the minimum necessary information in the cutover register; avoid copying access codes or confidential client data into demo tools. Confirm export scope, retained attachments and external links with the incumbent vendor. Omnivou’s public site, for example, advertises migration of clients, orders, history and media links; it is a vendor claim to validate, not proof that all providers move every field. Australia's ACSC recommends backing up important business information and testing restores. A readable export and a tested recovery procedure are more valuable than an unverified export button."
      ]
    },
    {
      "heading": "Assign one system of record and compare a pilot batch.",
      "paragraphs": [
        "Pick three fictional or low-risk jobs representing scheduled capture, production in progress and pending review. Record the source system, target ID if applicable, owning coordinator, original service state, expected state and unresolved differences. Test appointment changes and a revision without sending real client notifications. A migration that imports three orders but silently marks incomplete services delivered has not passed. Spiro’s published task-builder documentation distinguishes job-level and service-level tasks; the cutover register should retain both, regardless of whether your chosen platform uses the same terms. Confirm permissions, time zones, file links and due dates with their actual owners. Keep old and new records readable, but name only one authority for changes to each pilot job. Never have two dispatch calendars issuing conflicting updates."
      ]
    },
    {
      "heading": "Reconcile the first-day register with a concrete go/no-go rule.",
      "paragraphs": [
        "Illustrative studio: 18 open orders before Monday. Seven are scheduled, six in production, three in review and two awaiting agreed delivery. The target contains 17 distinct orders and one duplicate. Two of the 17 orders have missing service-level states: an unfinished video and a floor-plan revision. Counts alone would incorrectly suggest 18/18. The coordinator must reconcile unique IDs, compare service and ownership records, restore the missing order from the verified source, remove the duplicate in a controlled test context, and resolve the two missing states. Keep the old system authoritative until all open jobs have an assigned owner, current next action, due time and confirmed client commitment. For late arrivals during the freeze, maintain a separate delta register and reconcile those IDs too. If a promise cannot be verified, leave the job under the old process and tell the responsible coordinator, rather than announcing a successful switch."
      ]
    },
    {
      "heading": "Test the handoff in a personalized demo and decide whether to proceed.",
      "paragraphs": [
        "Before the switch, bring an anonymized example of the pilot and ask the vendor to demonstrate how one property brief, manually assigned photographer, editor handoff, human review and delivery readiness could remain connected. Distinguish a demonstrated capability from a planned feature or a manual workaround; request written answers about data export, permissions and migration scope. PhotoTrackly’s intended workflow connects job context and handoffs. Before: the coordinator opens a calendar, a sheet and chat to find which system owns the next action. After applying the proposed operating process: the cutover register points to one authoritative record and a named next owner for every open service. This is a fictional operating example, not a verified PhotoTrackly importer, integration or customer result. Book a personalized PhotoTrackly demo to discuss how your current job states could be represented; if you prefer to talk later, request a callback. Do not use a demo to upload confidential client records or assume production access."
      ]
    }
  ],
  "closing": "A safe software switch is complete when the team can reconcile every outstanding appointment, service and delivery promise, not when a vendor says the import finished.",
  "sources": [
    {
      "label": "Omnivou — published migration description",
      "url": "https://omnivou.com/"
    },
    {
      "label": "Spiro — job and service workflow tasks",
      "url": "https://support.spiro.media/en/articles/8380904-how-to-create-a-workflow-task-in-the-task-builder"
    },
    {
      "label": "Australian Signals Directorate — small business cyber security handbook",
      "url": "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook"
    }
  ],
  "related": [
    {
      "href": "/insights/move-real-estate-photography-business-from-spreadsheets-dropbox-chat",
      "label": "Plan the broader move from spreadsheets and shared folders"
    },
    {
      "href": "/insights/evaluate-property-media-workflow-software",
      "label": "Evaluate property-media workflow software"
    }
  ]
};
