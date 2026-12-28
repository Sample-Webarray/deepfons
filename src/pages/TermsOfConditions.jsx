import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Acceptance of Terms',
    body: [
      'By accessing or using this website (the "Site") operated by Deepfons, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please discontinue use of the Site.',
    ],
  },
  {
    title: '2. Website Purpose & Concept Work',
    list: [
      "This Site presents our agency's capabilities, process, and studio information.",
      'Projects labelled as Concept Work, Self-Initiated, or Internal Explorations are internal demonstrations created to showcase design and engineering craft. They do not represent paid client endorsements unless explicitly stated.',
      'Submitting a contact form or enquiry does not create a binding client–agency contract until a written Proposal or Statement of Work (SOW) is approved by both parties.',
    ],
  },
  {
    title: '3. Project Scope, Proposals & Payments',
    body: [
      'For paid client engagements, specific commercial terms are governed by a separate written Proposal or Agreement, which typically includes:',
    ],
    list: [
      'Defined Scope: Deliverables, milestones, revision rounds, and timelines are agreed in writing before work begins.',
      'Change Requests: Work outside the agreed scope is quoted and approved separately before execution.',
      'Payment Schedule: Projects generally begin upon receipt of an agreed upfront deposit, with remaining milestones tied to delivery stages.',
      'Delays: Timelines depend on timely client feedback, content, and asset delivery; delays in feedback may shift delivery dates.',
    ],
  },
  {
    title: '4. Intellectual Property',
    list: [
      'Site Content: All original copy, branding, layouts, code, and custom visuals on this Site belong to Deepfons and may not be copied, scraped, or redistributed without written permission.',
      'Client Deliverables: Upon receipt of full and final payment, ownership of the final agreed custom deliverables transfers to the client as specified in the project agreement, excluding our pre-existing reusable code libraries, tools, fonts, or third-party open-source packages (which remain subject to their respective licenses).',
      'Portfolio Rights: Unless a written Non-Disclosure Agreement (NDA) states otherwise, we reserve the right to display completed work and non-confidential case study details in our portfolio.',
    ],
  },
  {
    title: '5. Confidentiality',
    body: [
      'Both parties agree to treat non-public business information, credentials, strategy documents, and unpublished project materials shared during discovery or execution as confidential.',
    ],
  },
  {
    title: '6. Third-Party Services & Dependencies',
    body: [
      'Websites and digital products often rely on third-party platforms (such as hosting providers, domain registrars, CMS platforms, payment gateways, or APIs like Google Workspace). While we configure integrations carefully, we are not liable for outages, pricing changes, or policy updates caused by third-party providers.',
    ],
  },
  {
    title: '7. Warranties & Limitation of Liability',
    list: [
      'This Site and its content are provided on an "as is" and "as available" basis without warranties of any kind.',
      'To the maximum extent permitted by applicable law, Deepfons shall not be liable for any indirect, incidental, consequential, or loss-of-profit damages arising from your use of the Site or third-party services.',
    ],
  },
  {
    title: '8. Governing Law',
    body: [
      'These Terms & Conditions are governed by and construed in accordance with the laws of India, without regard to conflict-of-law principles. Any disputes shall be subject to the exclusive jurisdiction of the competent courts in India.',
    ],
  },
  {
    title: '9. Contact',
    body: [
      'For any questions regarding these Terms & Conditions or our Privacy Policy, please contact us at deepfons@gmail.com.',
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

        <article className="max-w-[760px]">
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
              </section>
            ))}
          </div>
        </article>
      </div>
    </main>
  );
};

export default TermsOfConditions;
