import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: [
      'By accessing, browsing, or submitting an enquiry through this website (the "Site") operated by Deepfons ("we", "our", or "us"), you agree to be bound by these Terms & Conditions. If you do not agree with any provision of these terms, please discontinue use of the Site.',
    ],
  },
  {
    title: '2. Purpose of the Site & Concept Work Disclaimer',
    list: [
      'The Site presents information about Deepfons, our digital design, front-end development, brand identity, and interactive experience capabilities, as well as our working process.',
      'Projects displayed under Selected Work and labelled as Concept Project, Self-Initiated, Concept Design, or Internal Explorations are non-commercial demonstrations created internally to illustrate our craft and thinking. They are not paid client engagements unless explicitly stated.',
      'Submitting a contact form or participating in an initial discovery call does not create a legally binding client–agency relationship until a written Proposal, Statement of Work (SOW), or Service Agreement is mutually approved.',
    ],
  },
  {
    title: '3. Proposals, Scope & Project Kickoff',
    body: [
      'Every paid client engagement is governed by a dedicated written Proposal or Statement of Work, which takes precedence in the event of any conflict with these general website terms:',
    ],
    list: [
      'Defined Deliverables: Exact pages, features, design systems, CMS models, and technical deliverables are documented before work commences.',
      'Estimated Timelines: Project schedules are estimates based on timely feedback and asset delivery from both parties.',
      'Kickoff Requirement: Work is scheduled and initiated only after written approval of the proposal and receipt of the agreed initial deposit.',
    ],
  },
  {
    title: '4. Fees, Payment Milestones & Taxes',
    list: [
      'Fixed-Price Proposals: Following discovery, we generally provide fixed-price quotes tied to a clearly defined scope rather than open-ended billing.',
      'Milestone Billing: Standard engagements are billed in agreed milestones (typically an upfront booking deposit, an intermediate design/build milestone, and a final pre-launch or handover payment).',
      'Overdue Invoices: We reserve the right to pause active work or withhold final production files, repository transfers, or live deployment until overdue milestone payments are cleared.',
      'Taxes & Bank Charges: Any applicable statutory taxes, GST, currency conversion fees, or wire transfer charges are borne as specified in the project invoice.',
    ],
  },
  {
    title: '5. Revisions & Out-of-Scope Change Requests',
    list: [
      'Structured Revision Rounds: Each design or development stage includes the number of feedback and revision rounds specified in the proposal, focused on refining agreed deliverables rather than restarting from scratch.',
      'Change Requests: Requests for new pages, additional integrations, major directional pivots after sign-off, or features outside the agreed scope will be estimated and approved separately in writing before implementation.',
    ],
  },
  {
    title: '6. Client Responsibilities & Feedback Timelines',
    body: [
      'Smooth project delivery depends on active collaboration. The client agrees to:',
    ],
    list: [
      'Provide consolidated, timely feedback within the review windows agreed at kickoff.',
      'Supply accurate copy, product information, legal notices, brand assets, and third-party account access (domains, hosting, CMS, or APIs) unless copywriting or asset creation is explicitly included in our scope.',
      'Ensure that all text, photographs, fonts, and materials provided to Deepfons are properly licensed or owned by the client.',
    ],
    after: [
      'Extended delays in client feedback or asset delivery may require rescheduling our studio calendar and adjusting the final launch date.',
    ],
  },
  {
    title: '7. Browser Support, QA & Post-Launch Maintenance',
    list: [
      'Compatibility: Delivered websites are tested across current evergreen desktop and mobile browsers (Chrome, Safari, Firefox, Edge) and responsive viewports.',
      'Post-Launch Support: Unless an ongoing retainer or maintenance plan is agreed separately, Deepfons provides a reasonable post-launch bug-fix window for defects directly attributable to our delivered code within the original scope.',
      'Self-Managed Edits: We are not responsible for layout issues, downtime, or regressions introduced by third-party plugins, CMS edits, or code changes made outside our supervision after handover.',
    ],
  },
  {
    title: '8. Intellectual Property Rights',
    list: [
      'Website Content: All original copy, visual design, code, and branding on this Site belong to Deepfons and may not be reproduced, scraped, or resold without prior written consent.',
      'Transfer of Final Deliverables: Upon receipt of full and final payment, ownership of the custom visual designs and custom front-end code created specifically for the client transfers to the client as set out in the project agreement.',
      'Pre-Existing & Open-Source Tools: Deepfons retains ownership of all pre-existing frameworks, utility helpers, animation patterns, and internal tooling reused across projects, granting the client a perpetual, non-exclusive licence to use them as embedded in the delivered project. Third-party open-source packages and commercial fonts remain governed by their respective licences.',
    ],
  },
  {
    title: '9. Portfolio & Promotional Rights',
    body: [
      'Unless a separate written Non-Disclosure Agreement (NDA) or confidentiality clause explicitly restricts public showcase, Deepfons reserves the right to display completed work, screenshots, project descriptions, and live links in our portfolio, presentations, and studio communications.',
    ],
  },
  {
    title: '10. Confidentiality',
    body: [
      'Both Deepfons and the client agree to treat confidential business plans, unpublished product roadmaps, credentials, analytics, and proprietary documents shared during discovery or execution with strict care and not to disclose them to unauthorised third parties.',
    ],
  },
  {
    title: '11. Third-Party Services, Hosting & Integrations',
    body: [
      'Modern websites often integrate external platforms such as GitHub Pages, Vercel, Netlify, domain registrars, CMS providers, Google Sheets/Apps Script, analytics tools, or payment gateways. Deepfons configures these integrations carefully but does not control—and cannot be held liable for—downtime, quota changes, API deprecations, pricing changes, or policy updates enacted by third-party providers.',
    ],
  },
  {
    title: '12. Cancellation, Pausing & Termination',
    list: [
      'Either party may terminate an active engagement in writing if the other party materially breaches agreed terms and fails to remedy the breach within a reasonable notice period.',
      'If a client cancels or indefinitely pauses a project mid-way, fees already paid for completed milestones remain non-refundable, and Deepfons will invoice for all verified work completed up to the date of written cancellation.',
    ],
  },
  {
    title: '13. Warranties, Indemnification & Limitation of Liability',
    list: [
      'As-Is Site Access: This Site and its content are provided on an "as is" and "as available" basis without express or implied warranties of uninterrupted availability or fitness for a particular purpose.',
      'Client Materials Indemnity: The client agrees to indemnify Deepfons against claims arising from materials, trademarks, or content supplied by the client that infringe third-party rights.',
      'Liability Cap: To the maximum extent permitted by applicable law, Deepfons shall not be liable for any indirect, incidental, special, or consequential damages (including lost revenue, lost data, or business interruption). Our aggregate liability in connection with any engagement shall not exceed the total fees actually paid by the client to Deepfons under that specific engagement.',
    ],
  },
  {
    title: '14. Governing Law & Contact',
    body: [
      'These Terms & Conditions are governed by and construed in accordance with the laws of India, without regard to conflict-of-law principles. Any disputes arising out of or in connection with the Site or our services shall be subject to the exclusive jurisdiction of the competent courts in India.',
      'If you have any questions regarding these Terms & Conditions, please contact us at deepfons@gmail.com.',
    ],
  },
];

const TermsOfConditions = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main id="top" className="legal-page pt-[calc(var(--nav)+56px)] pb-24">
      <div className="wrap">
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[15px] text-[#525252] hover:text-[#000000] underline underline-offset-4 transition-colors"
          >
            ← Back to Deepfons
          </Link>
        </div>

        <article className="max-w-[780px]">
          <h1 className="mb-3">Terms &amp; Conditions</h1>
          <p className="!text-[15px] !text-[#525252] mb-10 pb-6 border-b border-black/15">
            Last Updated: December 2026 · Deepfons · Contact:{' '}
            <a href="mailto:deepfons@gmail.com" className="underline text-[#000000]">
              deepfons@gmail.com
            </a>
          </p>

          <div className="space-y-9">
            {SECTIONS.map((sec) => (
              <section key={sec.title} className="space-y-3">
                <h2>{sec.title}</h2>
                {sec.body?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
                {sec.list && (
                  <ul className="list-disc pl-6 space-y-2">
                    {sec.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {sec.after?.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
};

export default TermsOfConditions;
