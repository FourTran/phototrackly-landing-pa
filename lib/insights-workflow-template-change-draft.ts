import type { Insight } from './insights';

// Reviewed editorial release candidate. Publication date is the actual ICT release day in the catalog.
export const workflowTemplateChangeDraft: Insight = {
  "slug": "change-property-media-workflow-templates-active-jobs",
  "category": "Operations",
  "title": "Change Property Media Workflow Templates Without Disrupting Jobs",
  "description": "A practical change-control checklist for property-media studios: version workflow defaults, protect active tasks, review affected jobs and roll out changes safely.",
  "answer": "Treat a workflow template change as a controlled operational release. Keep the current instructions and completion evidence on active jobs, apply new defaults to future jobs, and explicitly approve any exception before updating unfinished work.",
  "intro": "A studio revises its photo editing checklist on Monday after discovering that window-reflection checks are being missed. Twelve jobs already have photographers or editors assigned, and several deliverables have passed review. If the coordinator replaces every task with the new checklist at once, completed work may be reopened and deadlines may move without anyone noticing. The problem is not how to write a better checklist; it is how to introduce it without disrupting commitments already in flight.",
  "image": "https://phototrackly-assets.tranvantu4444.workers.dev/insights/change-property-media-workflow-templates-active-jobs-v1.webp",
  "imageAlt": "Studio coordinator comparing two paper workflow checklists beside printed property photos",
  "readingMinutes": 6,
  "sections": [
    {
      "heading": "Separate the new default from the active job",
      "paragraphs": [
        "Define the reason for the change and which services it affects. Give the old and revised workflow a named version, effective date and responsible owner. Keep service commitments, prices, agreed deadlines and client instructions on the job itself. A change to an internal editing step does not automatically authorize a change to the client's order.",
        "Map the new task to an observable outcome. For example, a window-reflection check should specify what the reviewer must inspect and where a correction is recorded, rather than adding a vague instruction to every job. Spiro's Task Builder documentation distinguishes tasks assigned once per job from tasks assigned per service; this is a useful reminder to define the scope before making changes."
      ],
      "bullets": [
        "Version 1 remains the reference for work already assigned.",
        "Version 2 is the default for eligible new orders after the agreed effective time.",
        "Exceptions for active jobs require an explicit decision by the production owner."
      ]
    },
    {
      "heading": "Inspect affected tasks before applying an update",
      "paragraphs": [
        "Export or list the affected job identifiers, current task owners, task states, committed delivery times and any completed review decisions. Distinguish not-started work from in-progress and completed work. Spiro's current help guidance states that Refresh Orders updates only tasks that have not started and that completed tasks cannot be reopened. Do not assume that every workflow tool handles changes the same way, or that a refresh will update work already underway. Ask the vendor what changes when a refresh is performed and whether a preview or undo is available.",
        "For a not-started task, the new instruction may be appropriate if the assigned person and deadline still make sense. For an in-progress task, the coordinator should discuss the delta with the assignee before changing it. For completed work, preserve the evidence and create a separate approved follow-up if a material defect must be corrected."
      ],
      "table": {
        "headers": [
          "Existing state",
          "Decision",
          "Owner"
        ],
        "rows": [
          [
            "Not started",
            "Review revised instructions and remaining capacity",
            "Coordinator"
          ],
          [
            "In progress",
            "Agree the change and confirm due time",
            "Task owner and coordinator"
          ],
          [
            "Completed",
            "Preserve result; record any authorized follow-up",
            "Review owner"
          ],
          [
            "Delivered",
            "Do not reopen automatically; assess client commitment",
            "Delivery owner"
          ]
        ]
      }
    },
    {
      "heading": "Worked example: introduce a new QC step across twelve orders",
      "paragraphs": [
        "Suppose twelve fictional property jobs use the old checklist: five editing tasks have not started, four are underway, two have passed QC, and one has already been delivered. The studio creates version 2 for new jobs, then checks the five unstarted tasks. Four can adopt the change without a deadline shift; one rush job needs a separate review.",
        "For the four in-progress tasks, the coordinator asks each editor to acknowledge the new requirement and records which jobs can accommodate it. The two QC-approved jobs keep their original approval records. The delivered job is not reopened solely because a template changed. If a real defect is identified, the studio uses its existing correction and client communication policy.",
        "Before: a single bulk refresh can leave several people unsure whether their previous work still counts. After: each affected job has an explicit decision, an accountable owner and an unchanged or deliberately revised deadline. The numbers illustrate the method, not a measured customer result."
      ]
    },
    {
      "heading": "Roll out in a small batch and define the stop condition",
      "paragraphs": [
        "Test the revised template with a fictional photo-and-floor-plan job before adding real orders. Confirm that each task has one responsible owner, correct service scope and due date; completing one service must not accidentally signal that another is finished. Compare the affected-job list with the decisions recorded after the update.",
        "If the change creates duplicate tasks, alters a promised deadline unexpectedly or removes prior approval evidence, stop the rollout. Keep the existing job records and resolve the discrepancy before applying the change to additional jobs. A rollback plan should restore the old default for future orders without erasing decisions made under either version.",
        "In a personalized PhotoTrackly demo call, bring a fictional active job and your proposed checklist change. Ask the team to show which job, task and ownership information can currently be demonstrated, and identify any versioning, impact preview or rollback capability that remains planned or unverified. Do not assume automated workflow migration is available."
      ]
    }
  ],
  "closing": "Book a personalized PhotoTrackly demo to discuss your workflow change and the evidence your coordinator needs before modifying active jobs. If you prefer a follow-up rather than scheduling a call, request a callback through the contact form.",
  "sources": [
    {
      "label": "Spiro — How to Create a Workflow Task in the Task Builder",
      "url": "https://support.spiro.media/en/articles/8380904-how-to-create-a-workflow-task-in-the-task-builder"
    },
    {
      "label": "Spiro — Steps to Refresh Tasks in Spiro",
      "url": "https://support.spiro.media/en/articles/9482109-steps-to-refresh-tasks-in-spiro"
    },
    {
      "label": "Spiro — Can I reopen a completed task?",
      "url": "https://support.spiro.media/en/articles/17120059-can-i-reopen-a-completed-task"
    },
    {
      "label": "HDPhotoHub — Using Workflow Tasks",
      "url": "https://support.hdphotohub.com/hc/en-us/articles/37685771899668-Using-Workflow-Tasks"
    }
  ],
  "related": [
    {
      "href": "/insights/manage-real-estate-photography-order-changes",
      "label": "Manage changes to a confirmed property-media order"
    },
    {
      "href": "/insights/property-media-job-statuses",
      "label": "Define clear job and production states"
    }
  ]
};
