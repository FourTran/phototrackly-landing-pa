import type { Metadata } from 'next';
import Link from 'next/link';
import InformationPage from '@/components/marketing/information-page';
export const metadata: Metadata = { title: 'Contact PhotoTrackly and share workflow feedback', description: 'Book a PhotoTrackly demo or request a callback about your real estate photography and property-media workflow.', alternates: { canonical: '/contact' } };
export default function ContactPage() {
  return <InformationPage title="Tell us where your workflow gets stuck." intro="We welcome feedback from real estate photography and property media teams, especially in the United States and Australia.">
    <section className="in-section"><h2>Demo and workflow feedback</h2><p>Use the contact form below with your work email and company. The optional “What slows your team down today?” field can include a workflow question or a correction to one of our articles. For a correction, include the article title and the section you want us to review.</p><p>Please do not include passwords, private client details or confidential property information. We will use your details to contact you about PhotoTrackly and your request; see our <Link href="/privacy">privacy notice</Link>.</p></section>
    <section className="in-section"><h2>Find a practical answer before submitting</h2>
      <p>Looking for a checklist rather than a demo? <Link href="/resources">Browse the free shoot, editing and handoff templates</Link>. For a process question, <Link href="/insights">read our property media operations guides</Link>. For product scope, review <Link href="/real-estate-photography-business-software">what the planned PhotoTrackly studio workspace covers</Link> and what it does not promise.</p>
      <p>The form records a contact request and optional workflow feedback. It is not a live help desk or guaranteed direct support channel. We do not publish an unverified support email address.</p>
    </section>
    <section className="in-section"><h2>What happens next</h2><p>A successful form submission confirms your request has been saved and we will follow up. It does not create an account or book an appointment. Use the Book a demo link to schedule a personalized walkthrough. PhotoTrackly remains in development.</p></section>
  </InformationPage>;
}
