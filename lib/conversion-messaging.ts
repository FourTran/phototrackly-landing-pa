/** Owner-approved personalized demo; demo access is not production access. */
export const DEMO_BOOKING_URL = 'https://calendly.com/f4urtran/phototrackly-demo';
/** Callback copy is tailored to buyer tasks, never to unreleased capabilities. */
export type BuyerSignupCopy = { heading: string; introduction: string; contextPrompt: string };

export const buyerSignupCopy: Record<string, BuyerSignupCopy> = {
  'real-estate-photography-business-software': {
    heading: 'See a clearer way to coordinate your media studio.',
    introduction: 'If you manage several property jobs, photographers or editors, book a personalized demo or request a callback about the handoff that takes the most coordination.',
    contextPrompt: 'Optional: describe how your team currently tracks jobs, owners or deadlines.',
  },
  'real-estate-photography-workflow-software': {
    heading: 'Tell us where your shoot-to-delivery workflow gets stuck.',
    introduction: 'Coordinate briefs, photographers, editors and approvals? Book a demo or request a callback about the handoff your existing tools make hardest to follow.',
    contextPrompt: 'Optional: tell us which brief, editing, review or delivery step loses context.',
  },
  'real-estate-photography-scheduling-software': {
    heading: 'Explore scheduling for real estate media teams.',
    introduction: 'If you plan multi-service shoots or assign photographers manually, tell us what changes or instructions are most difficult to keep current.',
    contextPrompt: 'Optional: share how your studio handles access notes, reschedules or assignments.',
  },
  'real-estate-media-production-management': {
    heading: 'Share your hardest editing and approval handoff.',
    introduction: 'If you coordinate editors, revisions or human QC before client delivery, book a demo or request a callback about the decision that is hardest to track.',
    contextPrompt: 'Optional: describe a missing file, edit revision, approval or client-delivery blocker.',
  },
};
