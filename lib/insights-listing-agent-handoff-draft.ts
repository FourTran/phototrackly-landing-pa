import type { Insight } from './insights';

// Publication date assigned only during eligible catalog integration.
export const listingAgentHandoffDraft: Insight = {
  "slug": "real-estate-photography-listing-agent-change-handoff",
  "category": "Delivery",
  "title": "When a Property Changes Listing Agents: A Media Handoff Guide",
  "description": "Keep property media, client authorizations, active orders and delivery access separate when a listing changes agents, without losing the original job history.",
  "answer": "Keep the property identity separate from the client account and order. Pause any disputed release, establish who can authorize existing media use, reconcile each open service and payment with its original order, then give the new client access only to the approved package under the agreed terms.",
  "intro": "A studio has delivered photographs for a listing, is editing a video and has a floor-plan appointment booked. The property changes listing agents on Thursday. A new agent asks for the existing files and the old agent asks to cancel the remaining work. Treating the change as a quick client-name edit can mix payment records, assignment instructions and delivery permissions. The coordinator needs to resolve those separately before anyone sends files or confirms a new visit.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-listing-agent-change-handoff-v1.webp",
  "imageAlt": "Studio coordinator reviewing separate client folders beside a printed property photo",
  "readingMinutes": 6,
  "sections": [
    {
      "heading": "Separate property identity from the client and commissioned work",
      "paragraphs": [
        "Start with the studio's stable property or site reference, the original commissioning party, order identifiers, service states and delivered versions. An address match is useful for locating records, but it is not proof that two agents have the same access or that the existing media can be reused. Keep the original client and order history intact while a coordinator verifies the change.",
        "Ask the requestor for the appropriate authorization through your established client-contact process. Check the agreed service and media-use terms; if permission or ownership is unclear, route the question to the appropriate decision-maker rather than assuming transfer rights. The studio should not treat a change in agent as automatic permission to distribute another client's files."
      ],
      "bullets": [
        "Identify the original job and exact services before editing any record.",
        "Name one coordinator to resolve the change and communicate the next update.",
        "Hold disputed access or delivery while continuing only work that is clearly authorized."
      ]
    },
    {
      "heading": "Reconcile orders, payments and production separately",
      "paragraphs": [
        "For each unfinished service, decide whether the original order continues, is amended, is canceled under its terms, or requires a separate new order. Record approvals and the applicable payment or credit decision against the original order. Do not silently move a charge or invoice to a different customer.",
        "Published HDPhotoHub documentation illustrates why this is not just a contact update: its site-transfer workflow requires handling outstanding orders before moving the site, and its cancellation guide distinguishes cancellation of individual products from an entire order. The details are specific to that vendor; your own system may implement different steps. Follow its supported workflow and your agreed terms."
      ],
      "table": {
        "headers": [
          "Record",
          "Decision to make",
          "Owner"
        ],
        "rows": [
          [
            "Property/site",
            "Keep the stable reference and history",
            "Coordinator"
          ],
          [
            "Original order",
            "Continue, amend or cancel each service",
            "Original order owner"
          ],
          [
            "Payments",
            "Resolve invoice, credit or refund separately",
            "Authorized billing owner"
          ],
          [
            "New order",
            "Confirm client, scope and schedule",
            "Booking coordinator"
          ]
        ]
      }
    },
    {
      "heading": "Approve the exact media and access package",
      "paragraphs": [
        "Distinguish raw capture, work in progress, studio-approved exports and already delivered media. Confirm which assets may be shared, their intended recipient and any agreed use restrictions. Create a controlled release record for the new client rather than copying all historical client materials into a new folder.",
        "Review old and new access paths separately. Where your tools and agreements permit, update access and notifications without erasing evidence of previous delivery. Ask the recipient to verify the approved package through the normal handoff process. If a new branded video or revised floor plan is needed, make it an explicitly owned service with a deadline rather than labeling the old package complete."
      ]
    },
    {
      "heading": "Work through a fictional change of listing agent",
      "paragraphs": [
        "Suppose a job includes three services: photos already delivered, a video in editing and a floor plan scheduled for Friday. Before the agent change, the team has one order with three service states. If the coordinator simply renames the client, all three states may appear to belong to the new agent, even though the original payment and approval evidence still belongs to the original order.",
        "Instead, retain the old delivery record, obtain a documented decision about reuse of the photo package, agree whether to finish or cancel the original video and confirm who commissions the floor plan. If the new agent requests two new services, create a separate confirmed order for those two only after scope and authorization are agreed. The expected result is one traceable original order, one explicitly authorized new order if needed, and no unowned tasks or ambiguous file release. This is a fictional operating example, not measured customer performance."
      ],
      "bullets": [
        "Confirm who receives the next update and when.",
        "Review each service's next owner and due time.",
        "Check that every release links to an approved media version and recipient."
      ]
    }
  ],
  "closing": "If client changes expose gaps in your current job and delivery records, bring an anonymized example to a personalized PhotoTrackly demo. We can discuss the intended workflow and identify which parts can be demonstrated today. PhotoTrackly remains in development; the demo is not production SaaS access or a claim that account transfers, billing or access automation already exist. If you prefer, request a callback.",
  "sources": [
    {
      "label": "HDPhotoHub documentation: moving a property site to another client",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/48231095441300-Moving-a-Property-Site-to-Another-Client"
    },
    {
      "label": "HDPhotoHub documentation: cancelling an order",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/51748614877460-Cancelling-an-Order"
    }
  ],
  "related": [
    {
      "href": "/insights/manage-real-estate-photography-order-changes",
      "label": "Manage changes to commissioned property-media services"
    },
    {
      "href": "/insights/prevent-wrong-property-images-client-delivery",
      "label": "Check the correct approved media package before delivery"
    }
  ]
};
