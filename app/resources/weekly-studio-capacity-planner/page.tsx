import type { Metadata } from 'next';
import Link from 'next/link';
import Navigation from '@/components/prelaunch/navigation';
import AnalyticsConsent, { CookieSettingsButton } from '@/components/prelaunch/analytics-consent';
import { Wordmark } from '@/components/prelaunch/primitives';
import StudioCapacityPlanner from '@/components/marketing/studio-capacity-planner';
import { calculatorDemoHref } from '@/lib/calculator-pathways';
import { CalculatorCallbackLink } from '@/components/marketing/calculator-cta';
import { CAPACITY_PLANNER_PATH, CAPACITY_PLANNER_TITLE, CAPACITY_PLANNER_DESCRIPTION } from '@/lib/studio-capacity';
import { studioCalculators } from '@/lib/studio-calculators';
import '@/components/marketing/seo-page.css';
export const metadata: Metadata = { title: CAPACITY_PLANNER_TITLE, description: CAPACITY_PLANNER_DESCRIPTION, alternates: { canonical: CAPACITY_PLANNER_PATH }, openGraph: { title: CAPACITY_PLANNER_TITLE, description: CAPACITY_PLANNER_DESCRIPTION, url: CAPACITY_PLANNER_PATH } };
export default function CapacityPlannerPage() {
  return <div className="pl reference-site"><Navigation /><main id="main" className="seo-main">
    <div className="seo-wrap seo-breadcrumb"><Link href="/">PhotoTrackly</Link><span aria-hidden="true">/</span><Link href="/resources">Resources</Link><span aria-hidden="true">/</span><span>Capacity planner</span></div>
    <article className="seo-wrap resource-article"><header><p className="rf-eyebrow">FREE STUDIO OPERATIONS TOOL</p><h1>Weekly Studio Capacity Planner</h1><p className="seo-intro">Estimate how many real estate photography jobs your team can accept without overloading photography, editing or quality review.</p><p>No account required. Use with your existing workflow in the US, Australia or elsewhere.</p></header>
      <StudioCapacityPlanner />
      <section><h2>How the estimate works</h2><p>For each production stage, subtract already committed hours from available productive hours. Divide the remaining hours by average time per new job, rounding down to whole jobs. The smallest stage capacity limits the total.</p><p>Use a weighted average for your expected service mix. Include travel and setup in capture time or subtract them from available hours, but not both. Include revisions and review buffers consistently. Existing commitments must include all carryover work expected in the selected week.</p><p>This is an aggregate estimate, not a dispatch schedule or delivery guarantee. Skill constraints, daily deadlines, weather, shared people and equipment can reduce feasible capacity. Avoid counting the same person&apos;s time in more than one stage. For jobs that skip a stage, use a positive weighted average across the work you actually plan, or use a separate manual calculation for that mix.</p></section>
      <section><h2>Worked example</h2><p>A fictional studio has 48 capture hours, 24 editing hours and 12 review hours. Existing work consumes 6, 4 and 2 hours respectively. At 75, 60 and 15 minutes per new job, capture supports 33 new jobs, editing supports 20, and review supports 40. Editing limits the weekly commitment to 20; ten of 30 requested jobs need extra capacity or a revised commitment.</p><p>Read the <Link href="/insights/balance-photographer-editor-weekly-capacity">weekly capacity planning guide</Link> or use the <Link href="/resources/shoot-to-delivery-checklist">shoot-to-delivery checklist</Link> to identify the next action for each accepted job.</p></section>
      <section><h2>Estimate the cost of your planned workload</h2>{studioCalculators.map(tool => <p key={tool.kind}><Link href={tool.path}>{tool.title}</Link> — {tool.description}</p>)}</section>
      <aside className="resource-takeaway"><h2>Discuss your production bottleneck</h2><p>Bring an anonymized weekly plan to a personalized PhotoTrackly demo. The product is in development; the free calculator is available independently and a demo is not production access.</p><p><a className="rf-button" href={calculatorDemoHref('capacity')} data-track="demo_cta_click" data-location="capacity_planner_demo">Book a demo <span aria-hidden="true">↗</span></a></p><p><CalculatorCallbackLink id="capacity" /> if you prefer to speak later.</p></aside>
    </article>
  </main><footer><div className="seo-wrap rf-foot-inner"><Wordmark /><p>Property media work, connected.</p><div className="rf-footer-links"><Link href="/resources">Resources</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link><CookieSettingsButton /><Link href="/">Home</Link></div></div></footer><AnalyticsConsent /></div>;
}
