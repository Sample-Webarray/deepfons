import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const SECTIONS = [
  {
    title: '1. Overview',
    body: [
      'Deepfons ("we", "our", or "us") respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains what information we collect when you visit our website or submit a project enquiry, how we use it, and how you can request access or deletion of your data.',
    ],
  },
  {
    title: '2. Information We Collect',
    body: [
      'We only collect information that you voluntarily provide to us or that is technically required to serve the website:',
    ],
    list: [
      'Contact & Enquiry Details: When you submit our contact or project enquiry form, we collect your Name, Work Email, Company Name (optional), Service Interest, Estimated Budget Range, and Project Details.',
      'Direct Communications: If you email us directly or communicate during discovery calls, we retain the correspondence necessary to respond to your request.',
      'Basic Technical Logs: Our hosting provider may automatically log standard, non-identifying technical data such as browser type, device type, referring URL, and IP address for security and uptime reliability.',
    ],
    after: [
      'We do not sell, rent, or trade your personal data, and we do not run third-party advertising trackers.',
    ],
  },
  {
    title: '3. How We Use Your Information',
    body: ['We use the information you provide strictly to:'],
    list: [
      'Review your project enquiry and reply within one business day.',
      'Prepare project scopes, proposals, estimates, and timelines.',
      'Communicate regarding ongoing design, development, or consulting work.',
      'Maintain internal enquiry records and prevent spam or abuse.',
    ],
  },
  {
    title: '4. How Your Data Is Stored & Processed',
    list: [
      'Form submissions may be securely routed and stored in private productivity tools used by our team (such as Google Sheets via Google Apps Script and Gmail) strictly for enquiry management and client communication.',
      'Access to enquiry records is restricted to authorised members of our core team.',
      'We do not share your data with third parties except where required by trusted infrastructure providers (hosting and email delivery) or by applicable law.',
    ],
  },
  {
    title: '5. Cookies & Analytics',
    list: [
      'Our website is built to respect your privacy and does not use intrusive advertising cookies or cross-site tracking pixels.',
      'If privacy-friendly, cookieless analytics are ever enabled, they are used solely to understand aggregate traffic patterns without identifying individual visitors.',
    ],
  },
  {
    title: '6. Data Retention',
    body: [
      'We retain enquiry details only as long as necessary to evaluate a potential project, fulfill an active engagement, or comply with legal and accounting obligations.',
    ],
  },
  {
    title: '7. Your Rights',
    body: ['Regardless of where you are located, you have the right to:'],
    list: [
      'Request a copy of the personal data we hold about you.',
      'Request correction of inaccurate information.',
      'Request deletion of your enquiry data from our records at any time.',
    ],
    after: [
      'To exercise any of these rights, email us at deepfons@gmail.com and we will respond promptly.',
    ],
  },
  {
    title: '8. Third-Party Links',
    body: [
      'Our website may include links to external sites (such as live concept previews, GitHub, or social profiles). We are not responsible for the privacy practices or content of those external websites.',
    ],
  },
  {
    title: '9. Updates to This Policy',
    body: [
      'We may update this Privacy Policy from time to time as our studio evolves. Any changes will be posted on this page with an updated revision date.',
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

        <article className="max-w-[760px]">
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
