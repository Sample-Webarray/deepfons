import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Overview & Scope',
    body: [
      'Deepfons ("we", "our", or "us") is an independent digital design and development studio based in India and working with clients worldwide. We respect your privacy and are committed to handling any personal or business information you share with us transparently and responsibly.',
      'This Privacy Policy describes how we collect, use, store, protect, and delete information when you browse our website, submit a project enquiry, or communicate with our team directly via email.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'We follow a strict data-minimisation approach and only collect information that is voluntarily submitted by you or technically necessary to deliver the website:',
    ],
    list: [
      'Contact & Project Enquiry Information: When you complete our enquiry form, we collect your Full Name, Work Email Address, Company or Organisation Name (optional), Selected Service, Estimated Budget Range, and Project Details.',
      'Direct Email & Discovery Correspondence: If you write to us at deepfons@gmail.com or share briefs, documents, brand assets, or meeting notes during discovery discussions, we retain those communications to evaluate and deliver your project.',
      'Client Onboarding & Operational Details: For active engagements, we may collect billing details, point-of-contact information, and temporary staging/CMS access credentials strictly required to perform agreed work.',
      'Automated Technical & Server Logs: Our static site hosting infrastructure may automatically record basic, non-identifying request metadata such as browser type, operating system, referring page, date/time of access, and IP address for security, DDoS protection, and uptime reliability.',
    ],
    after: [
      'We never sell, rent, lease, or trade your personal information to data brokers, marketers, or third parties.',
    ],
  },
  {
    title: '3. How & Why We Use Your Information',
    body: ['We process the information you provide solely for legitimate studio and business purposes:'],
    list: [
      'To review your project requirements and respond to your enquiry within one business day.',
      'To prepare tailored project proposals, scope definitions, timelines, and fixed-price estimates.',
      'To manage active design, front-end development, CMS, and brand identity engagements.',
      'To maintain accurate internal records, invoicing history, and legal or tax compliance.',
      'To protect our contact form and infrastructure against automated spam, abuse, or security threats.',
    ],
  },
  {
    title: '4. Lawful Basis for Processing',
    body: [
      'Where applicable under international data protection frameworks (including the GDPR, UK GDPR, and India’s Digital Personal Data Protection Act), we rely on the following lawful bases:',
    ],
    list: [
      'Consent: When you voluntarily submit our enquiry form or email us requesting a response.',
      'Contractual Necessity: When processing is required to prepare a proposal at your request or fulfil an active service agreement.',
      'Legitimate Interests: For maintaining reliable site security, preventing spam, and managing routine studio operations without overriding your privacy rights.',
      'Legal Obligations: Where retention of invoices or business records is required by applicable tax or commercial law.',
    ],
  },
  {
    title: '5. Data Storage & Third-Party Infrastructure',
    body: [
      'We use trusted, widely adopted productivity and hosting tools to operate smoothly without running bloated tracking servers:',
    ],
    list: [
      'Enquiry Routing & Storage: Form submissions are transmitted securely and logged into private Google Sheets and Gmail accounts controlled by Deepfons for enquiry tracking and timely replies.',
      'Static Hosting: The website is delivered through static web hosting infrastructure that serves pre-built files without maintaining a user-tracking database.',
      'Access Controls: Only core team members directly involved in evaluating or delivering your project have access to enquiry records and shared project files.',
    ],
  },
  {
    title: '6. Cookies, Local Storage & Analytics',
    list: [
      'Our website does not deploy intrusive advertising cookies, retargeting pixels, or cross-site behavioural trackers.',
      'Your browser may temporarily use standard functional storage solely for navigation state or scroll positioning during your visit.',
      'If privacy-friendly, cookieless aggregate analytics are ever introduced, they will measure only non-identifying page views and performance without profiling individual visitors.',
    ],
  },
  {
    title: '7. Information Sharing & Disclosure',
    body: [
      'We treat your enquiries and project briefs as private. We only disclose information in strictly limited circumstances:',
    ],
    list: [
      'With trusted infrastructure providers (such as email, cloud storage, or hosting services) acting on our behalf under their respective security and privacy safeguards.',
      'With vetted specialist collaborators (such as copywriters or illustrators) only when required for an active project and subject to confidentiality.',
      'When required to comply with a valid legal obligation, court order, or governmental request.',
    ],
  },
  {
    title: '8. International Data Transfers',
    body: [
      'Deepfons operates from India and works with clients across the United Kingdom, United States, Canada, Europe, and other regions. By submitting an enquiry or engaging our services, you acknowledge that your contact details and project correspondence may be processed in India and on global cloud infrastructure operated by our service providers.',
    ],
  },
  {
    title: '9. Data Security',
    body: [
      'We apply reasonable administrative and technical safeguards—including encrypted HTTPS transport, two-factor authentication on studio accounts, and restricted access to project sheets and repositories—to protect your information against unauthorised access, alteration, or loss. While no internet transmission can be guaranteed 100% secure, we promptly address any suspected security issue.',
    ],
  },
  {
    title: '10. Data Retention',
    list: [
      'Enquiry Records: Retained only as long as needed to respond to your request, follow up on potential collaboration, or maintain a concise enquiry log.',
      'Client Project Records: Retained for the duration of the engagement and for a reasonable archival period thereafter to support maintenance, handover questions, or statutory accounting requirements.',
      'Deletion on Request: You may ask us to erase your enquiry details at any time unless retention is strictly required by law.',
    ],
  },
  {
    title: '11. Your Privacy Rights',
    body: ['Depending on your jurisdiction, and as a general standard for all our visitors, you have the right to:'],
    list: [
      'Access: Request confirmation and a copy of the personal data we hold about you.',
      'Correction: Ask us to update or correct inaccurate or incomplete contact details.',
      'Erasure: Request permanent deletion of your enquiry row and email correspondence from our records.',
      'Restriction & Objection: Ask us to stop contacting you or limit how your details are used.',
      'Withdrawal of Consent: Withdraw consent for future communications at any time.',
    ],
    after: [
      'To exercise any of these rights, please write to deepfons@gmail.com and we will verify and action your request promptly.',
    ],
  },
  {
    title: "12. Children's Privacy, External Links & Updates",
    list: [
      'Children: Our services are intended for businesses and adult professionals; we do not knowingly collect personal data from individuals under 18.',
      'External Links: Our site links to external live concept previews and social platforms. Their privacy practices are governed by their own policies, not ours.',
      'Policy Updates: We may revise this Privacy Policy periodically as our practices evolve. The updated date at the top of this page reflects the latest revision.',
    ],
  },
];

const PrivacyPolicy = () => {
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
          <h1 className="mb-3">Privacy Policy</h1>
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

export default PrivacyPolicy;
