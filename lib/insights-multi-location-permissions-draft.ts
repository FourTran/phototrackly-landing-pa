// Unpublished editorial draft. Do not import into the public catalog until runtime, asset, review and exact-build gates pass. Set truthful publishedAt at the authorized release checkpoint.
import type { Insight } from './insights';

export const multiLocationPermissionsDraft: Insight = {
  "slug": "multi-location-property-media-studio-permissions",
  "category": "Team operations",
  "title": "How to manage team permissions across real estate photography studio locations",
  "description": "Set branch-scoped access for photographers, editors and coordinators, approve temporary cross-branch coverage, and test permission boundaries before adopting studio software.",
  "answer": "Give each team member the smallest combination of job access and action permissions that lets them finish their work. Separate branch ownership from individual assignments, grant cross-branch coverage for a specific job and time window, and verify that an unrelated property job remains inaccessible. Record who approves exceptions and when temporary access ends.",
  "intro": "A studio operating in two cities has one coordinator handling bookings, a shared editing team and photographers covering their own markets. When someone in the second city calls in sick, forwarding the entire job spreadsheet to a substitute may expose unrelated client instructions and pricing. The problem is not where the photographer travels; it is which records the person can see, which actions they can take, and when that authority ends.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/multi-location-property-media-studio-permissions-v1.webp",
  "imageAlt": "Studio coordinator reviewing regional maps and property job sheets",
  "readingMinutes": 6,
  "sections": [
    {
      "heading": "Define the branch boundary before assigning roles",
      "paragraphs": [
        "Start with a stable job ID, originating branch, client commitment owner, assigned service and responsible person. Branch membership establishes a normal scope for coordinators; assignments establish the narrower scope needed by photographers and editors. Do not assume that the ability to accept a job grants authority to cancel it, change pricing or access every client record.",
        "HDPhotoHub documents separate account types and configurable team-member permissions. Its guidance is useful evidence that different roles may receive different powers, not proof that its platform or any other vendor implements this exact branch policy. Write your studio's boundaries independently of the tool you intend to use."
      ],
      "bullets": [
        "Keep business-wide settings and financial approvals with named authorized staff.",
        "Limit capture and editing access to the current job brief and relevant files.",
        "Separate the right to see an order from the right to modify or cancel it."
      ]
    },
    {
      "heading": "Create an access matrix with explicit decisions",
      "paragraphs": [
        "Use a simple role-and-scope matrix before selecting software. For each role, list records needed, actions allowed, actions denied and the person who can approve exceptions. A shared editor can be assigned jobs in both cities without becoming a branch administrator. A local coordinator can manage local assignments without seeing another branch's entire client list.",
        "Review the matrix with the people who perform the work. If someone needs to copy sensitive details into a second system just to complete a normal handoff, change the workflow or assess whether the tool offers a narrower way to share context. Avoid sharing login credentials or creating a single administrator account for convenience."
      ],
      "table": {
        "headers": [
          "Role",
          "Normal scope",
          "Restricted action"
        ],
        "rows": [
          [
            "Branch coordinator",
            "Own branch's jobs and schedules",
            "Change other branch commitments"
          ],
          [
            "Photographer",
            "Assigned property brief and capture tasks",
            "Cancel or reprice an order"
          ],
          [
            "Shared editor",
            "Assigned service instructions and source set",
            "Browse unrelated jobs or client accounts"
          ],
          [
            "Business owner",
            "Approved cross-branch oversight",
            "Delegate only recorded authority"
          ]
        ]
      }
    },
    {
      "heading": "Worked example: cover a job in another city without broad access",
      "paragraphs": [
        "Imagine an Australian studio with Melbourne and Geelong branches. The Geelong coordinator owns a photos-and-floor-plan appointment. On Friday, the assigned photographer becomes unavailable. Before: a Melbourne substitute receives a forwarded spreadsheet containing the entire week's jobs, and the coordinator has no clear way to revoke access after the shoot.",
        "After: the Geelong coordinator approves a temporary assignment for fictional job G-024, with access to the appointment, service requirements and necessary capture instructions. The substitute can acknowledge the assignment and submit the agreed source set, but cannot change the client price or browse unrelated Geelong jobs. The shared editor receives only the relevant editing assignment. At handoff, the coordinator records who accepted coverage, the deadline and when temporary access should end. If the software cannot enforce the boundary, use a controlled separate brief or decline the unsafe workaround. This is an illustrative operating policy, not a report of a real customer or a verified PhotoTrackly feature."
      ]
    },
    {
      "heading": "Test permission boundaries during a software demo",
      "paragraphs": [
        "Ask the presenter to demonstrate two fictional branches with an unrelated job in each, using separate test roles. Start with the local coordinator and assigned photographer. Demonstrate the required action, then attempt an unrelated read or unauthorized order change. A correctly denied action is useful evidence. Test whether an approved temporary assignment can be removed and whether the previous user loses access after expiry or removal. Record what the system actually shows and any manual step still needed.",
        "For a United States or Australian studio, include local operating arrangements, approved contractors and relevant privacy expectations in the evaluation, but verify your own obligations before sharing real client information. Use fictional property IDs and dummy materials rather than private customer records."
      ],
      "bullets": [
        "Record role, branch, job ID, action, expected allow/deny and observed outcome.",
        "Distinguish observed functionality from vendor documentation or planned features.",
        "Ask how access changes are recorded, how removed users lose access and what the team must do manually."
      ]
    }
  ],
  "closing": "Book a personalized PhotoTrackly demo to discuss a cross-branch coverage scenario and ask which access and handoff steps can be demonstrated. PhotoTrackly is in development; do not assume branch permissions, temporary grants or a production deployment are available until demonstrated.",
  "sources": [
    {
      "label": "HDPhotoHub — Team Member Permissions",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/37651439945748-Team-Member-Permissions"
    },
    {
      "label": "HDPhotoHub — Understanding Account Types",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/49745666138900-Understanding-Account-Types"
    }
  ],
  "related": [
    {
      "href": "/insights/track-every-active-property-media-job",
      "label": "Track active jobs and their accountable next owners"
    },
    {
      "href": "/insights/evaluate-property-media-workflow-software",
      "label": "Evaluate software using a fictional property job"
    }
  ]
};
