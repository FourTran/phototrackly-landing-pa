import type { Insight } from './insights';

// Draft PR for editorial review. Vendor information describes published positioning,
// not a hands-on product test. Never imply PhotoTrackly is generally available.
export const seoCommercialInsights: Insight[] = [
  {
    slug: 'tonomo-alternatives-real-estate-photography',
    category: 'Buying guide',
    title: 'Tonomo Alternatives for Real Estate Photography Teams',
    description: 'Compare Tonomo alternatives for real estate photography teams using booking, assignments, editing, client delivery and pricing evaluation questions.',
    answer: 'To compare Tonomo alternatives, identify your biggest workflow problem, then run the same fictional property order through Tonomo and shortlisted systems such as Aryeo, HDPhotoHub and Spiro. Record what each vendor documents, what you personally tested, what costs extra, and what still requires manual coordination.',
    intro: 'A studio comparing Tonomo, Aryeo, HDPhotoHub and Spiro may already have a working booking system but still spend hours clarifying production handoffs. Do not replace a functioning stack on the strength of a feature list. Check whether the alternative preserves your service rules, keeps the correct people accountable after a shoot and makes the remaining manual work visible. This guide offers comparable operational tests rather than an unverified winner.',
    image: 'https://phototrackly-assets.tranvantu4444.workers.dev/insights/tonomo-alternatives-real-estate-photography-v2.webp',
    imageAlt: 'Two studio operators reviewing a workflow checklist beside a laptop and camera',
    readingMinutes: 7,
    publishedAt: '2026-12-09T03:35:18Z',
    sections: [
      {
        heading: 'Start with the reason you are looking beyond Tonomo',
        paragraphs: [
          'Tonomo publicly positions its product around booking, scheduling, project management and media delivery. It would be inaccurate to call it just an appointment calendar. First write down the step your current stack handles poorly: incoming orders, assigning the right photographer, receiving source files, reviewing editor output, or packaging a client delivery.',
          'Tonomo\'s service setup documentation, updated December 3, 2026, explains that standalone services and add-ons behave differently and that property-size tiers can affect price and scheduled time. Use this as a concrete test of replacement risk: write down the core service, permitted extras, duration, team responsibilities and output requirements before comparing tools. For Australian studios, confirm the property measurement units and regional support; for US studios, confirm the same assumptions for their own listing and delivery requirements. A faster booking page is not enough if the production team loses the order rules.',
        ],
        bullets: ['List the three workflow failures your team encounters most often.', 'Use one fictional property with photos, drone images and a floor plan as a repeatable test.', 'Ask every vendor to demonstrate the same reschedule, revision and delivery exception.'],
      },
      {
        heading: 'Which alternative is worth a closer look?',
        paragraphs: [
          'Aryeo describes centralized listing media and publishes different delivery and business-suite plans. HDPhotoHub documents product-level and order-level workflow tasks with deadlines. Spiro documents job-level and service-level tasks with sequencing. These first-party descriptions suggest different questions for buyers, not a conclusion that one platform lacks the functions another advertises. Confirm the current edition, limitations and what the vendor can actually demonstrate.',
          'PhotoTrackly offers a personalized, presenter-led demo call. Its planned direction connects scheduling, people, production and client delivery; use the call to establish which parts can actually be demonstrated. Do not score planned capabilities as available production features or treat a demo invitation as access to a released SaaS product.',
        ],
        table: { headers: ['Candidate', 'What to investigate', 'Evidence required'], rows: [
          ['Tonomo', 'Booking, scheduling, assignments and delivery', 'Current tier and a complete demo job'],
          ['Aryeo', 'Media, listing/client experience and handoffs', 'Live demo for your services and region'],
          ['HDPhotoHub', 'Order-level workflow tasks and dependencies', 'Task-owner and delivery tests'],
          ['Spiro', 'Review, QC and final delivery sequence', 'Revision and approval demonstration'],
        ] },
      },
      {
        heading: 'Test the complete handoff, not just a booking page',
        paragraphs: [
          'Create a fictional listing with a photo package, floor plan and an optional drone service. Check that the same service selection produces an appropriate appointment duration and a clear production handoff. Then simulate a property-size correction or an add-on change before the shoot. After the shoot, leave one input missing, request an editing revision and approve only the completed deliverables. Ask each vendor to demonstrate how the coordinator can identify which service is blocked, who owns the next action and whether delivery is permitted. Use synthetic data only.',
          'For example, an illustrative four-photographer studio receives 40 orders a month. If ten orders need an extra eight-minute manual handoff because the editor cannot distinguish approved and outstanding services, that is 80 minutes of coordinator time each month. A candidate that makes the decision visible may reduce those steps; measure the actual number during your evaluation instead of assuming a saving. Score each step as demonstrated, documented only, unverified or unavailable; record the edition and test date. A screenshot alone is not acceptance.',
        ],
        bullets: ['Can a coordinator identify the next owner and due time?', 'Can photographers and editors access the latest instructions?', 'Can a reviewer distinguish uploaded, approved and revision-needed files?', 'Can the client receive an intentionally partial delivery with the exception recorded?'],
      },
      {
        heading: 'Include pricing and migration in the decision',
        paragraphs: [
          'Tonomo\'s published pricing page distinguishes plans by annual listing allowances and photographer/team arrangements. Ask for a current written quote based on your actual volume, seasonal peaks, staff seats, storage, payment fees, regional support and any additional service costs. Apply the same cost worksheet to every shortlisted platform. Do not assume the lowest advertised rate includes the same workflow or that a listing cap means the same thing as an order limit.',
          'Before switching, export a fictional job and verify what survives: client records, service definitions, historical orders, files and delivery references. Reconcile unfinished jobs, responsible people, outstanding exceptions and approved deliverables before moving live orders. Run a bounded pilot with explicit exit criteria and compare the remaining manual work, migration risk and quoted cost. A personalized PhotoTrackly demo call can help you discuss that handoff checklist and identify which relevant functions are demonstrated versus still planned.',
        ],
      },
    ],
    closing: 'Choose the system that passes your specific handoff tests at acceptable cost and migration risk. Book a personalized PhotoTrackly demo to discuss the booking-to-production gap you want to resolve; if a call is not convenient, request a callback through the contact form.',
    sources: [
      { label: 'Tonomo — project management', url: 'https://www.tonomo.io/features/project-management' },
      { label: 'Tonomo — service setup, updated December 3, 2026', url: 'https://support.tonomo.io/articles/4626978536-how-do-i-set-up-the-services-i-offer' },
      { label: 'Tonomo — published pricing and plan allowances', url: 'https://www.tonomo.io/pricing' },
      { label: 'Aryeo — content management', url: 'https://www.aryeo.com/products/content-management' },
      { label: 'Aryeo — published plan comparison', url: 'https://aryeo.com/pricing' },
      { label: 'HDPhotoHub — workflow tasks', url: 'https://support.hdphotohub.com/hc/en-us/articles/37685771899668-Using-Workflow-Tasks' },
      { label: 'Spiro — QC and delivery process', url: 'https://support.spiro.media/en/articles/9325414-qc-and-delivery-process-in-spiro' },
      { label: 'Spiro — workflow task builder', url: 'https://support.spiro.media/en/articles/8380904-how-to-create-a-workflow-task-in-the-task-builder' },
    ],
    related: [
      { href: '/insights/evaluate-property-media-workflow-software', label: 'Use the broader real estate photography software buying guide' },
      { href: '/insights/real-estate-photography-software-pricing-models', label: 'Compare software pricing models' },
    ],
  },
  {
    "slug": "real-estate-photography-software-pricing-models",
    "category": "Buying guide",
    "title": "Real Estate Photography Software Pricing: Per Job vs Subscription",
    "description": "Compare per-job and monthly real estate photography software pricing with illustrative break-even calculations and questions about hidden costs.",
    "answer": "Compare software costs at your actual monthly and annual order volumes, using the same currency and matching billing events, team access and included services. Model low, normal and peak periods, then compare the complete cost of each plan with the manual coordination it can demonstrably remove.",
    "intro": "A real estate media studio may find a low advertised software price attractive until it discovers that a standalone delivery page is billable, a second photographer requires another plan or editors still reconcile jobs manually. A useful estimate compares the whole operating cost, not simply a headline monthly rate.",
    "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/real-estate-photography-software-pricing-models-v1.webp",
    "imageAlt": "Illustration of a balance scale comparing per-job invoices with a subscription calendar",
    "readingMinutes": 7,
    "publishedAt": "2026-12-09T03:35:18Z",
    "sections": [
      {
        "heading": "Understand the billing event before comparing prices",
        "paragraphs": [
          "Per-job pricing can suit seasonal demand, but an accepted booking, completed shoot and published delivery page may count differently. Spiro's published usage-fee documentation describes charges for completed field jobs and standalone delivery pages. It also says deleted or duplicate listings may count. Treat those as vendor-specific billing rules to confirm in a current quote, not a universal definition of an order.",
          "Subscription plans can have listing allowances, team-size conditions or other limitations. Tonomo's public pricing page describes monthly plans with different annual listing allowances and photographer arrangements. Check the period to which the allowance applies, what happens after it is used, whether the quoted plan covers all of your roles and how cancellation affects unused allowance. A hybrid plan can combine a base fee with billable usage or extras."
        ],
        "bullets": [
          "Use the vendor's exact billing-event definition.",
          "Normalize annual allowances, seasonal peaks and plan upgrades.",
          "For US and Australian buyers, confirm billing currency, applicable tax and exchange or card fees before comparing quotes."
        ]
      },
      {
        "heading": "Calculate break-even and annual cost using your own order mix",
        "paragraphs": [
          "Suppose two hypothetical plans with otherwise identical limits cost US$6 per billable job or US$180 per month. The simple monthly break-even is 180 divided by 6, or 30 billable jobs. At 15 jobs the usage plan costs US$90; at 50 it costs US$300. These numbers are examples, not PhotoTrackly or competitor prices.",
          "Seasonality can reverse the monthly impression. Imagine four quiet months at 15 jobs, six normal months at 30 and two peak months at 50: 340 billable jobs per year. The example usage plan costs US$2,040 annually and twelve subscription payments cost US$2,160, before extras. If the usage plan also charges for 30 separate delivery pages, its total rises to US$2,220. Confirm that the hypothetical subscription would actually cover the volume and team size; otherwise include the relevant higher tier or additional charges."
        ],
        "table": {
          "headers": [
            "Illustrative monthly volume",
            "Hypothetical US$6/job",
            "Hypothetical US$180/month"
          ],
          "rows": [
            [
              "15 jobs",
              "US$90",
              "US$180"
            ],
            [
              "30 jobs",
              "US$180",
              "US$180"
            ],
            [
              "50 jobs",
              "US$300",
              "US$180"
            ]
          ]
        }
      },
      {
        "heading": "Price the manual handoff work alongside the license",
        "paragraphs": [
          "A cheaper plan can cost more operationally if staff must copy service details into another tool, find missing input files or reconstruct delivery decisions. Select a fictional photo-and-floor-plan job and record what the coordinator, photographer, editor and reviewer each need to do. Separate time spent on necessary creative work from avoidable administrative steps; compare only tasks that the evaluated software demonstrably changes.",
          "For example, if 30 monthly jobs each require an extra six minutes of reconciliation, that is three hours per month. At a hypothetical fully loaded labor cost of US$30 per hour, that is US$90 in additional monthly operating cost. Use your own measured time and wage assumptions; do not treat the example as a promised saving. Include migration, training, export, storage, payment processing and support costs where applicable. A lower nominal subscription is not automatically the lower total cost."
        ]
      },
      {
        "heading": "Request a comparable written quote and a job-based demonstration",
        "paragraphs": [
          "Give every shortlisted vendor the same anonymized estimate brief: monthly volume scenarios, annual listings, photographer and editor roles, service mix, number of standalone deliveries, relevant region, storage needs, payment method and any required export. Ask for the plan name, billing currency, tax treatment, included limits, overage rules, cancellation terms and what happens to records on exit. Request a current written quote before deciding; public pages may change and may not specify every charge.",
          "PhotoTrackly offers a personalized presenter-led demo call, not verified general-availability pricing or production SaaS access. Bring the same estimate brief and a fictional job to discuss which coordination steps can currently be demonstrated. Ask which workflow capabilities are planned or unverified and whether any commercial terms are available; do not assume a price, automated assignment or a guaranteed saving."
        ],
        "bullets": [
          "Record the quote date and applicable country/currency.",
          "Ask about billable events, staff access, usage limits and ancillary charges.",
          "Record demonstrated workflow behavior separately from vendor promises.",
          "Compare the low, normal and peak-volume scenarios before committing."
        ]
      }
    ],
    "closing": "Compare the full cost of a workflow at your own order volumes. Book a personalized PhotoTrackly demo to discuss the handoff effort behind your software estimate, or request a callback through the website contact form if you prefer.",
    "sources": [
      {
        "label": "Spiro — Usage fee and billable event documentation",
        "url": "https://support.spiro.media/en/articles/9149789-spiro-usage-fees"
      },
      {
        "label": "Tonomo — Published pricing and listing allowances",
        "url": "https://www.tonomo.io/pricing"
      }
    ],
    "related": [
      {
        "href": "/insights/tonomo-alternatives-real-estate-photography",
        "label": "Compare property media software alternatives"
      },
      {
        "href": "/insights/evaluate-property-media-workflow-software",
        "label": "Use the common job-based evaluation checklist"
      }
    ]
  },
  {
    slug: 'manage-real-estate-photographers-editors-jobs',
    category: 'Team operations',
    title: 'How to Manage Multiple Real Estate Photographers and Editors',
    description: 'Coordinate property photographers, editors and job deadlines with explicit ownership, source-file handoffs, QC and delivery-ready decisions.',
    answer: 'Keep one record for each property job, but track each ordered deliverable separately. Every transition from booking to photographer, editor, reviewer and delivery needs a named next owner, the current instructions, a due time and proof that the handoff is complete.',
    intro: 'When several photographers and editors are working on property orders at once, jobs do not usually disappear—they lose ownership or context between calendars, chats and folders. A repeatable handoff method helps the coordinator see what is genuinely blocked.',
    image: 'https://phototrackly-assets.tranvantu4444.workers.dev/insights/manage-real-estate-photographers-editors-jobs-v1.webp',
    imageAlt: 'Illustration of a studio coordinator connecting photographers and editors through a job board',
    readingMinutes: 7,
    publishedAt: '2026-12-09T03:35:18Z',
    sections: [
      {
        heading: 'Separate booking status from job completion',
        paragraphs: [
          'An appointment in the calendar confirms when the shoot should happen. It does not prove that the agreed photos, drone images, floor plan and video have been edited, checked and delivered. Use a shared property-job identifier and an explicit state for each service.',
          'A simple record includes client, property reference, time zone, ordered services, assigned photographer, expected file sets, editor, reviewer, promised delivery point, next action and owner. Protect private access instructions instead of putting them in unrestricted example boards.',
        ],
      },
      {
        heading: 'Define who owns every handoff',
        paragraphs: [
          'The coordinator owns the accuracy of the brief before the photographer travels. The photographer confirms capture or records an exception. The production coordinator checks that expected source files arrived. The editor hands back identifiable versions. The reviewer records approval or a specific correction. The delivery owner checks the recipient-facing package.',
          'Treat a scheduler change as the beginning of a handoff. Tonomo’s scheduler, for example, lets a coordinator move a shoot to another photographer, while removing a shoot from the calendar leaves the order in place. After a change, read the affected services back to the photographer and ask the editor to accept the revised intake time.',
          'These roles can be performed by the same person in a small studio. The point is that responsibility changes explicitly and a finished task has observable evidence.',
        ],
        table: { headers: ['Stage', 'Next owner', 'Evidence'], rows: [
          ['Booking and brief', 'Coordinator', 'Scope and access confirmed'],
          ['Shoot and file receipt', 'Photographer / production', 'Capture exceptions and files reconciled'],
          ['Editing and review', 'Editor / reviewer', 'Version identified and accepted or returned'],
          ['Client delivery', 'Delivery owner', 'Package and client access checked'],
        ] },
      },
      {
        heading: 'Run a short exception-first production review',
        paragraphs: [
          'Start the daily review with jobs due soon and jobs missing an owner. Ask which input prevents the next action rather than calling a generic status meeting. Assign a decision deadline whenever a blocker cannot be resolved immediately.',
          'Consider a fictional Tuesday job due at 4 p.m. At noon, the replacement photographer has uploaded the interiors, but the editor is still waiting for the exterior set. At 12:10 the coordinator asks the photographer to confirm whether the exteriors were captured. The editor accepts the interiors immediately. The coordinator keeps the exterior decision until a readable set arrives or the agent approves an alternative.',
          'At 12:30 the coordinator checks the exterior set against the brief. If it opens and covers the agreed views, the editor acknowledges receipt and gives the reviewer a first-proof time. If it is missing, the coordinator owns the reshoot decision and calls the agent before the delivery promise is at risk. Under the old single “uploaded” status, both people could spend the afternoon waiting for the other.',
          'For example, if the photos are approved but the floor plan needs a label correction, do not mark the entire order completed. Record the revision owner, next review time and whether the client has agreed to partial delivery.',
        ],
        bullets: ['Due soon: are all required services approved?', 'Blocked: what input or decision is missing?', 'Unowned: who will take the next action?', 'Changed: who must acknowledge the updated brief?'],
      },
      {
        heading: 'Measure whether coordination is improving',
        paragraphs: [
          'Once a week, count missing files, unowned edits, incorrect versions, late changes and incomplete client handoffs. Use the repeated failure to improve the brief or handoff rule. Do not treat invented example figures as observed customer outcomes.',
          'This process works with a spreadsheet and shared folders today. PhotoTrackly is developing a connected property-media workspace, but the practices do not require subscribing to a product.',
        ],
      },
    ],
    closing: 'Bring an anonymized job with one late file set to a PhotoTrackly demo. Ask the team to walk through who owns the missing capture, what the editor can start and when someone should contact the agent. You can also request a callback.',
    sources: [{ label: 'Tonomo — how scheduling changes affect assignments and orders', url: 'https://support.tonomo.io/articles/2633542653-how-do-i-use-the-scheduler' }],
    related: [
      { href: '/insights/schedule-multiple-property-photographers', label: 'Schedule several property photographers' },
      { href: '/insights/property-media-job-triage', label: 'Run a property job board triage' },
    ],
  },
];
