import { Link } from 'react-router-dom';
import { LegalPageLayout, type LegalSection } from '@/components/shared/LegalPageLayout';

const EFFECTIVE_DATE = 'December 1, 2026';

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'definitions',
    title: 'Definitions & Scope of Agreement',
    content: (
      <>
        <p>
          These Terms of Use (&ldquo;Terms&rdquo;) constitute a legally binding contract between you (&ldquo;Learner,&rdquo; &ldquo;User,&rdquo; or &ldquo;you&rdquo;) and <strong className="text-fg">MERP Design Academy Ltd.</strong> (&ldquo;MERP Academy,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). They govern your access to and use of our public website, learner portal (<code className="text-fg">/app</code>), career tracks, MERP 500 sprint cohorts, mentor critiques, assessments, and credential verification registry (collectively, the &ldquo;Services&rdquo;).
        </p>
        <p>
          By creating an account, enrolling in a free module, submitting coursework, or completing payment via Paystack or enterprise invoice, you acknowledge that you have read, understood, and agreed to be bound by these Terms, our{' '}
          <Link to="/privacy" className="text-fg-brand hover:underline font-medium">Privacy Policy</Link>,{' '}
          <Link to="/refunds" className="text-fg-brand hover:underline font-medium">Refund &amp; Cancellation Policy</Link>, and{' '}
          <Link to="/honor-code" className="text-fg-brand hover:underline font-medium">Academic Honor Code</Link>.
        </p>
      </>
    ),
  },
  {
    id: 'eligibility-accounts',
    title: 'Eligibility, Account Registration & Security',
    content: (
      <>
        <p>
          <strong className="text-fg">(a) Age &amp; Capacity:</strong> You must be at least 16 years old (or the age of digital consent in your jurisdiction) and possess the legal capacity to enter into this agreement. Learners under 18 may enroll only with verifiable parent or legal guardian consent.
        </p>
        <p>
          <strong className="text-fg">(b) Accurate Identity:</strong> You agree to provide accurate, current registration information—including your full legal name as it should appear on official completion certificates—and to keep your email address and password confidential.
        </p>
        <p>
          <strong className="text-fg">(c) Individual Seat Rule:</strong> Each account is licensed strictly to one natural person. Sharing credentials, rotating seats among team members, or allowing third parties to complete assessments on your behalf is strictly prohibited and constitutes grounds for immediate termination without refund.
        </p>
      </>
    ),
  },
  {
    id: 'programs-billing',
    title: 'Free Preview Modules, Paid Cohorts & Paystack Billing',
    content: (
      <>
        <p>
          <strong className="text-fg">(a) Free Preview Access:</strong> Selected career tracks provide complimentary access to the first two foundational modules so prospective learners can evaluate curriculum quality and studio workflow prior to payment. Free previews do not include live mentor rubric grading or verified completion certificates.
        </p>
        <p>
          <strong className="text-fg">(b) Tuition &amp; Payment Processing:</strong> Full cohort enrollment, MERP 500 sprint seats, and mentor critique access require payment of the stated tuition in Nigerian Naira (NGN) or another supported currency displayed at checkout. Payments are processed securely through <strong className="text-fg">Paystack</strong> or an authorized corporate invoice.
        </p>
        <p>
          <strong className="text-fg">(c) Taxes &amp; Receipts:</strong> Applicable value-added taxes or bank transaction fees are disclosed prior to payment confirmation. Official payment receipts are accessible inside your learner portal under <code className="text-fg">Orders</code>.
        </p>
        <p>
          <strong className="text-fg">(d) Pricing Changes:</strong> MERP Academy reserves the right to adjust cohort tuition, scholarship allocations, and promotional discounts at any time; however, changes will never apply retroactively to already-confirmed paid enrollments.
        </p>
      </>
    ),
  },
  {
    id: 'ip-license',
    title: 'Intellectual Property & Limited Educational License',
    content: (
      <>
        <p>
          <strong className="text-fg">(a) Academy Materials:</strong> All lesson videos, studio briefs, design tokens, Figma templates, starter repositories, grading rubrics, trademarks, and platform source code are owned by or licensed to MERP Design Academy Ltd. and protected by copyright and intellectual property laws.
        </p>
        <p>
          <strong className="text-fg">(b) License Scope:</strong> Subject to your compliance with these Terms, we grant you a limited, revocable, non-exclusive, non-transferable, non-sublicensable license to access and view curriculum materials solely for your personal, non-commercial educational advancement.
        </p>
        <p>
          <strong className="text-fg">(c) Prohibited Reproduction:</strong> You may not record, scrape, redistribute, resell, upload to public file-sharing repositories, or use MERP Academy curriculum materials to train competing educational products or commercial AI models without our express written consent.
        </p>
      </>
    ),
  },
  {
    id: 'learner-work',
    title: 'Learner Submissions, Portfolio Ownership & Feedback',
    content: (
      <>
        <p>
          <strong className="text-fg">(a) You Own Your Craft:</strong> You retain full ownership and copyright over original UI/UX case studies, brand identity systems, software repositories, and capstone projects you author during a cohort.
        </p>
        <p>
          <strong className="text-fg">(b) Review &amp; Showcase License:</strong> By submitting assignments for critique, you grant MERP Academy a worldwide, royalty-free license to host, inspect, grade, and archive your submission for assessment verification. We will only feature your work publicly in alumni showcases or promotional materials with your attribution and permission.
        </p>
      </>
    ),
  },
  {
    id: 'enterprise-b2b',
    title: 'Enterprise & Organization Training Seats',
    content: (
      <p>
        Where an employer, university, or institutional partner sponsors your seat through our{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">For Organizations</Link> program, your sponsor may receive aggregate attendance, milestone progress, and completion status reports. Enterprise seat transfers and custom invoicing are governed by the applicable Master Training Agreement or Order Form alongside these Terms.
      </p>
    ),
  },
  {
    id: 'credentials',
    title: 'Verifiable Credentials & Certificate Governance',
    content: (
      <>
        <p>
          MERP Academy issues digital completion certificates upon verified completion of all mandatory modules, practical studio deliverables, and capstone evaluations meeting passing rubric thresholds.
        </p>
        <p>
          Each certificate carries a unique cryptographic verification hash publicly checkable at{' '}
          <Link to="/verify" className="text-fg-brand hover:underline font-medium">merpacademy.com/verify</Link>. MERP Academy is not an accredited degree-granting university; our credentials certify practical craft competency verified by practicing industry mentors. We reserve the right to suspend or revoke any credential found to have been earned through academic dishonesty.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable Use & Studio Community Conduct',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Treat mentors, staff, and fellow learners with professional respect during live critiques, cohort channels, and support interactions.</li>
        <li>Do not upload malicious code, attempt unauthorized API probing, bypass access controls, or interfere with platform availability.</li>
        <li>Do not use cohort directories or community spaces for unsolicited commercial spam, harassment, or discriminatory conduct.</li>
      </ul>
    ),
  },
  {
    id: 'third-party',
    title: 'Third-Party Tools & External Links',
    content: (
      <p>
        Tracks may integrate or link to third-party industry tools such as Figma, GitHub, Paystack, Adobe Creative Cloud, and cloud hosting platforms. Your use of third-party services is governed by their respective terms and privacy policies, and MERP Academy is not responsible for third-party outages or policy changes.
      </p>
    ),
  },
  {
    id: 'disclaimers-liability',
    title: 'Disclaimers & Limitation of Liability',
    content: (
      <>
        <p>
          THE SERVICES ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
        </p>
        <p>
          While our curriculum is engineered for commercial readiness, MERP Academy does not guarantee specific job placement, client acquisition, or salary outcomes. TO THE FULLEST EXTENT PERMITTED BY APPLICABLE LAW, MERP ACADEMY SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, AND OUR TOTAL AGGREGATE LIABILITY FOR ANY CLAIM ARISING OUT OF THESE TERMS SHALL NOT EXCEED THE TUITION ACTUALLY PAID BY YOU IN THE TWELVE (12) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.
        </p>
      </>
    ),
  },
  {
    id: 'indemnification-termination',
    title: 'Indemnification & Account Termination',
    content: (
      <>
        <p>
          You agree to indemnify and hold harmless MERP Design Academy Ltd., its officers, mentors, and partners from any claims, damages, or legal fees arising from your violation of these Terms, infringement of third-party intellectual property, or unlawful conduct on the platform.
        </p>
        <p>
          You may close your account at any time by contacting support. We may suspend or terminate access immediately if you materially breach these Terms or the Academic Honor Code. Clauses concerning intellectual property, liability limitations, indemnification, and dispute resolution survive termination.
        </p>
      </>
    ),
  },
  {
    id: 'governing-law',
    title: 'Governing Law, Dispute Resolution & Amendments',
    content: (
      <>
        <p>
          <strong className="text-fg">(a) Governing Law:</strong> These Terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria, without regard to conflict-of-law rules.
        </p>
        <p>
          <strong className="text-fg">(b) Good-Faith Resolution:</strong> Before initiating formal proceedings, you agree to contact our Legal &amp; Admissions team via the{' '}
          <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact portal</Link> and allow thirty (30) days for good-faith resolution. Unresolved disputes shall be submitted to the competent courts of Lagos State, Nigeria, unless mandatory consumer protection laws in your jurisdiction require otherwise.
        </p>
        <p>
          <strong className="text-fg">(c) Updates:</strong> We may revise these Terms periodically. Material changes will be notified via email or an in-portal banner prior to taking effect. Continued use after the effective date constitutes acceptance.
        </p>
      </>
    ),
  },
];

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'controller-scope',
    title: 'Data Controller Identity & Scope',
    content: (
      <p>
        <strong className="text-fg">MERP Design Academy Ltd.</strong> (&ldquo;MERP Academy,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is the data controller responsible for personal data processed across our website, learner portal, admissions forms, support chat, and certificate verification system. This Privacy Policy aligns with the Nigeria Data Protection Act (NDPA) and international privacy standards including the EU/UK GDPR where applicable.
      </p>
    ),
  },
  {
    id: 'categories-collected',
    title: 'Categories of Personal Data We Collect',
    content: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-fg">Identity &amp; Account Data:</strong> Full name, email address, securely hashed password, cohort assignment, and optional profile biography or portfolio URLs.
        </li>
        <li>
          <strong className="text-fg">Learning &amp; Assessment Telemetry:</strong> Enrolled tracks, module completion timestamps, quiz/rubric scores, project submission links, mentor critique notes, and issued certificate hashes.
        </li>
        <li>
          <strong className="text-fg">Financial &amp; Transaction Metadata:</strong> Paystack transaction references, payment status, tuition amount, currency, and invoice details. <strong className="text-fg">We never collect or store full debit/credit card numbers or CVVs</strong>; card entry occurs directly on Paystack&apos;s PCI-DSS Level 1 infrastructure.
        </li>
        <li>
          <strong className="text-fg">Support &amp; Communications:</strong> Messages submitted via our Admissions form, live concierge chat, or email dispatches.
        </li>
        <li>
          <strong className="text-fg">Technical &amp; Diagnostic Data:</strong> IP address, browser user-agent, viewport dimensions, theme preference, and aggregate page navigation events used to keep the portal secure and responsive.
        </li>
      </ul>
    ),
  },
  {
    id: 'lawful-bases',
    title: 'Lawful Bases & Purposes of Processing',
    content: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-fg">Performance of Contract:</strong> Creating your account, delivering modules, conducting mentor critiques, processing tuition via Paystack, and issuing earned certificates.
        </li>
        <li>
          <strong className="text-fg">Legitimate Interests:</strong> Preventing account sharing and payment fraud, maintaining platform uptime, improving curriculum UX, and allowing employers to validate credential authenticity.
        </li>
        <li>
          <strong className="text-fg">Legal Obligation:</strong> Retaining financial/tax transaction records and responding to lawful regulatory or judicial requests.
        </li>
        <li>
          <strong className="text-fg">Consent:</strong> Sending optional cohort announcements, scholarship alerts, and newsletter dispatches (you may unsubscribe at any time).
        </li>
      </ul>
    ),
  },
  {
    id: 'public-registry',
    title: 'Public Certificate Verification Registry',
    content: (
      <p>
        When you earn a completion certificate, your credential hash, graduate name, track title, and issue date become verifiable through our public{' '}
        <Link to="/verify" className="text-fg-brand hover:underline font-medium">Verification Portal</Link>. Anyone possessing your exact certificate hash or verification link can confirm its validity. We never expose your email address, phone number, or payment history on the public verification page.
      </p>
    ),
  },
  {
    id: 'subprocessors',
    title: 'Service Providers, Sub-Processors & Transfers',
    content: (
      <>
        <p>
          We never sell or rent learner personal data to advertisers or data brokers. We disclose data only to vetted sub-processors bound by written data-processing and confidentiality agreements:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="text-fg">Paystack:</strong> Tuition checkout, payment verification, and refund execution.</li>
          <li><strong className="text-fg">Cloud &amp; Database Hosting:</strong> Encrypted application hosting, object storage for course media, and relational database persistence.</li>
          <li><strong className="text-fg">Transactional Email &amp; Live Support:</strong> Enrollment confirmations, password resets, and admissions support routing.</li>
        </ul>
        <p>
          Where infrastructure providers process data across borders, we ensure appropriate safeguards such as standard contractual clauses or equivalent statutory protections.
        </p>
      </>
    ),
  },
  {
    id: 'retention-schedule',
    title: 'Data Retention Schedule',
    content: (
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="bg-subtle border-b border-line text-fg font-semibold">
              <th className="py-3 px-4">Record Category</th>
              <th className="py-3 px-4">Retention Period</th>
              <th className="py-3 px-4">Rationale</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Active Learner Account</td>
              <td className="py-3 px-4">Duration of account + 24 months inactivity</td>
              <td className="py-3 px-4">Portal access &amp; alumni portfolio continuity</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Paystack Billing &amp; Invoices</td>
              <td className="py-3 px-4">7 years from transaction</td>
              <td className="py-3 px-4">Statutory accounting &amp; tax compliance</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Certificate Verification Hash</td>
              <td className="py-3 px-4">Indefinite (unless revoked or erased)</td>
              <td className="py-3 px-4">Lifetime employer credential verification</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Support &amp; Admissions Logs</td>
              <td className="py-3 px-4">36 months</td>
              <td className="py-3 px-4">Quality assurance &amp; dispute resolution</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'security',
    title: 'Information Security Architecture',
    content: (
      <p>
        We implement technical and organizational safeguards including HTTPS/TLS encryption in transit, in-memory JWT access-token handling, salted password hashing, strict role-based access controls for administrative staff, and automated CI security checks. While no internet system is 100% immune to risk, we continuously audit our stack and notify affected learners promptly in the event of a confirmed security incident as required by law.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Statutory Privacy Rights',
    content: (
      <>
        <p>Depending on your jurisdiction, you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong className="text-fg">Access &amp; Portability:</strong> Request a copy of the personal data we hold about you in a structured, machine-readable format.</li>
          <li><strong className="text-fg">Rectification:</strong> Correct inaccurate profile details or request a legal name update on your account.</li>
          <li><strong className="text-fg">Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> Request deletion of your account and personal records, subject to statutory financial retention obligations.</li>
          <li><strong className="text-fg">Restriction &amp; Objection:</strong> Object to direct marketing or request temporary restriction of processing while a dispute is reviewed.</li>
        </ul>
        <p>
          To exercise any right, submit a verified request via our{' '}
          <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact page</Link>. We respond to verified privacy requests within 30 days.
        </p>
      </>
    ),
  },
  {
    id: 'children',
    title: 'Youth & Children’s Privacy',
    content: (
      <p>
        MERP Academy does not knowingly collect personal data from children under 16 without verifiable parental or guardian authorization. If you believe a minor under 16 has registered without consent, please notify us immediately so we can terminate the account and purge associated records.
      </p>
    ),
  },
];

const REFUND_SECTIONS: LegalSection[] = [
  {
    id: 'free-preview',
    title: 'Two-Module Free Preview Guarantee',
    content: (
      <p>
        MERP Academy is structured around transparency: prospective learners can preview the first two modules of eligible tracks free of charge before paying tuition. This allows you to inspect lesson depth, studio expectations, and platform usability risk-free.
      </p>
    ),
  },
  {
    id: 'eligibility-matrix',
    title: 'Refund & Deferral Eligibility Matrix',
    content: (
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="bg-subtle border-b border-line text-fg font-semibold">
              <th className="py-3 px-4">Scenario</th>
              <th className="py-3 px-4">Window</th>
              <th className="py-3 px-4">Resolution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Standard Cohort Enrollment</td>
              <td className="py-3 px-4">Within 7 days of payment &amp; before Module 3</td>
              <td className="py-3 px-4">100% full refund to original Paystack method</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">MERP 500 Intensive Sprint</td>
              <td className="py-3 px-4">At least 48 hours before cohort kickoff</td>
              <td className="py-3 px-4">100% refund or free seat deferral</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Past 7 Days / Module 3+ Accessed</td>
              <td className="py-3 px-4">Active cohort</td>
              <td className="py-3 px-4">Not eligible for cash refund; 1x cohort deferral available</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Duplicate or Erroneous Charge</td>
              <td className="py-3 px-4">Anytime with Paystack reference</td>
              <td className="py-3 px-4">Immediate full reversal of duplicate charge</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'non-refundable',
    title: 'Non-Refundable Circumstances & Abuse Prevention',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Enrollments where the learner has accessed Module 3 or higher, downloaded bulk studio kits, or received live mentor rubric feedback.</li>
        <li>Accounts terminated for violating our <Link to="/honor-code" className="text-fg-brand hover:underline font-medium">Academic Honor Code</Link> or <Link to="/terms" className="text-fg-brand hover:underline font-medium">Terms of Use</Link>.</li>
        <li>Repeated enrollment-and-refund cycles indicating abuse of our 7-day guarantee.</li>
      </ul>
    ),
  },
  {
    id: 'deferrals-transfers',
    title: 'Cohort Deferrals & Track Transfers',
    content: (
      <p>
        Life happens. If medical, family, or work emergencies prevent you from finishing an active cohort after the 7-day refund window closes, you may request a <strong className="text-fg">one-time complimentary deferral</strong> to the next scheduled cohort intake or transfer remaining tuition credit toward another track of equal or lesser value.
      </p>
    ),
  },
  {
    id: 'enterprise-refunds',
    title: 'Enterprise & Sponsored Seats',
    content: (
      <p>
        Corporate bulk seat purchases and custom team cohorts are governed by the cancellation notice terms specified in the organization&apos;s signed Order Form or invoice agreement. Unused seats may generally be reassigned to another employee prior to cohort Week 2.
      </p>
    ),
  },
  {
    id: 'processing-timelines',
    title: 'Paystack Refund Processing & Timelines',
    content: (
      <p>
        All approved refunds are issued back to the original card, bank transfer, or payment channel via Paystack—we do not issue cash refunds or send funds to unrelated third-party accounts. Once approved by Admissions, Paystack initiates the reversal within 24 hours; Nigerian and international issuing banks typically reflect funds within <strong className="text-fg">5–10 business days</strong>.
      </p>
    ),
  },
  {
    id: 'how-to-request',
    title: 'How to Submit a Refund or Deferral Request',
    content: (
      <p>
        Include your registered email address, track name, and Paystack transaction reference (found in your <code className="text-fg">Orders</code> history) via our{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact &amp; Admissions</Link> page. Our team reviews every request within 2 business days.
      </p>
    ),
  },
];

const COOKIE_SECTIONS: LegalSection[] = [
  {
    id: 'scope',
    title: 'Purpose & Scope of Browser Storage',
    content: (
      <p>
        Like leading online learning platforms, MERP Design Academy uses browser cookies, <code className="text-fg">localStorage</code>, and <code className="text-fg">sessionStorage</code> to authenticate learners, remember accessibility and theme choices, preserve promotional offer states, and monitor platform reliability. This policy explains what technologies we use and how you control them.
      </p>
    ),
  },
  {
    id: 'inventory',
    title: 'Storage & Cookie Inventory',
    content: (
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="bg-subtle border-b border-line text-fg font-semibold">
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4">Key / Mechanism</th>
              <th className="py-3 px-4">Purpose</th>
              <th className="py-3 px-4">Duration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Strictly Necessary</td>
              <td className="py-3 px-4"><code className="text-fg">refresh_token</code> (HTTP-only)</td>
              <td className="py-3 px-4">Maintains authenticated learner session securely</td>
              <td className="py-3 px-4">Session / 7 days</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Preferences</td>
              <td className="py-3 px-4"><code className="text-fg">merp-theme</code></td>
              <td className="py-3 px-4">Remembers Light or Dark mode selection</td>
              <td className="py-3 px-4">Persistent</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">UI Continuity</td>
              <td className="py-3 px-4"><code className="text-fg">promo_dismissed_*</code></td>
              <td className="py-3 px-4">Prevents dismissed cohort banners from reappearing</td>
              <td className="py-3 px-4">Browser session</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Support Concierge</td>
              <td className="py-3 px-4"><code className="text-fg">merp_support_chat_*</code></td>
              <td className="py-3 px-4">Preserves your active admissions chat thread</td>
              <td className="py-3 px-4">Browser session</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'strictly-necessary',
    title: 'Strictly Necessary Cookies',
    content: (
      <p>
        Strictly necessary cookies are required for core security, login session rotation, CSRF protection, and Paystack checkout handoff. Because the learner portal cannot function safely without them, they cannot be disabled via preference toggles.
      </p>
    ),
  },
  {
    id: 'analytics-telemetry',
    title: 'Performance & Diagnostic Telemetry',
    content: (
      <p>
        We record lightweight, aggregate route-view and interaction metrics to identify broken links, measure page load speeds, and improve curriculum navigation. We do not deploy third-party cross-site advertising trackers or sell browsing profiles.
      </p>
    ),
  },
  {
    id: 'third-party-scripts',
    title: 'Third-Party Payment & Live Chat Scripts',
    content: (
      <p>
        When you initiate tuition checkout, Paystack loads secure payment scripts that may set fraud-prevention cookies under Paystack&apos;s own cookie notice. When live support handoff (Crisp) is enabled, Crisp may store a session identifier to maintain real-time message continuity with our admissions team.
      </p>
    ),
  },
  {
    id: 'managing-cookies',
    title: 'Managing & Clearing Browser Storage',
    content: (
      <p>
        Most web browsers allow you to inspect, block, or delete cookies and site storage via <strong className="text-fg">Settings &rarr; Privacy &amp; Security</strong>. Blocking essential cookies will prevent you from staying signed in to <code className="text-fg">/app</code> or completing Paystack checkout.
      </p>
    ),
  },
];

const HONOR_CODE_SECTIONS: LegalSection[] = [
  {
    id: 'purpose',
    title: 'Purpose & Institutional Trust',
    content: (
      <p>
        MERP Academy certificates carry weight with hiring managers and design/engineering leads because every graduate has proven their ability through real deliverables evaluated against studio rubrics. This Academic Honor Code establishes the integrity standards expected of every learner across all tracks and MERP 500 cohorts.
      </p>
    ),
  },
  {
    id: 'originality',
    title: 'Originality & Independent Execution',
    content: (
      <p>
        Every design file, Figma prototype, codebase, marketing campaign brief, and written reflection submitted for grading must represent your own individual effort. You must be able to explain your architectural decisions, design rationale, and implementation steps during live mentor critiques.
      </p>
    ),
  },
  {
    id: 'collaboration',
    title: 'Permitted Collaboration vs. Unauthorized Copying',
    content: (
      <>
        <p>
          We encourage peer discussion, pair debugging, and constructive critique inside studio sessions. However, discussing concepts is distinct from copying deliverables:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="text-fg">Permitted:</strong> Sharing debugging strategies, reviewing each other&apos;s live prototypes, and referencing official documentation.</li>
          <li><strong className="text-fg">Prohibited:</strong> Duplicating another learner&apos;s Figma file or Git repository, sharing completed assessment answers, or outsourcing assignments to freelancers.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'ai-and-assets',
    title: 'Responsible Use of AI & Third-Party Kits',
    content: (
      <p>
        Modern designers and engineers use AI assistants and open-source libraries. When using UI kits, icon sets, open-source packages, or AI-assisted code/copy tools, you must clearly disclose third-party assets, verify every line of code or design token you submit, and deliver substantial original problem-solving. Submitting raw, unreviewed AI output as your own studio work violates this Honor Code.
      </p>
    ),
  },
  {
    id: 'mentor-rubrics',
    title: 'Mentor Review & Rubric Integrity',
    content: (
      <p>
        Learners must not attempt to pressure, bribe, or deceive mentors regarding grading outcomes, attendance records, or deadline extensions. All rubric evaluations are documented inside the learner portal for transparency and auditability.
      </p>
    ),
  },
  {
    id: 'investigations',
    title: 'Reporting Violations & Due Process',
    content: (
      <p>
        Suspected honor code breaches are reviewed by the Academic Standards Committee. Before imposing permanent sanctions, we notify the learner of the specific concern and provide an opportunity to submit a written explanation or walk through their original working files.
      </p>
    ),
  },
  {
    id: 'sanctions',
    title: 'Sanctions & Certificate Revocation',
    content: (
      <p>
        Confirmed violations may result in a failing grade on the deliverable, mandatory resubmission, removal from the cohort without refund, permanent account ban, and immediate revocation of any issued certificate hash from our{' '}
        <Link to="/verify" className="text-fg-brand hover:underline font-medium">Verification Portal</Link>.
      </p>
    ),
  },
];

const ACCESSIBILITY_SECTIONS: LegalSection[] = [
  {
    id: 'commitment',
    title: 'Institutional Commitment & Standards',
    content: (
      <p>
        MERP Design Academy believes world-class design and software engineering education must be accessible to learners of all abilities. We actively design, engineer, and test our public website and learner portal against the <strong className="text-fg">Web Content Accessibility Guidelines (WCAG) 2.1 Level AA</strong>.
      </p>
    ),
  },
  {
    id: 'conformance-matrix',
    title: 'WCAG 2.1 AA Technical Conformance Summary',
    content: (
      <div className="overflow-x-auto rounded-xl border border-line">
        <table className="w-full text-left border-collapse text-body-sm">
          <thead>
            <tr className="bg-subtle border-b border-line text-fg font-semibold">
              <th className="py-3 px-4">Principle</th>
              <th className="py-3 px-4">Implemented Engineering Controls</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Perceivable</td>
              <td className="py-3 px-4">Semantic headings, descriptive image <code className="text-fg">alt</code> text, and high-contrast Light &amp; Dark mode design tokens.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Operable</td>
              <td className="py-3 px-4">Skip-to-main-content link, full keyboard navigation across menus/tabs/accordions, and visible focus rings.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Understandable</td>
              <td className="py-3 px-4">Explicit form labels, descriptive inline validation errors, and consistent layout landmarks across all routes.</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Robust</td>
              <td className="py-3 px-4">ARIA attributes (<code className="text-fg">aria-expanded</code>, <code className="text-fg">aria-label</code>) and respect for OS <code className="text-fg">prefers-reduced-motion</code> preferences.</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'compatibility',
    title: 'Assistive Technology & Browser Compatibility',
    content: (
      <p>
        Our platform is engineered to work cleanly with modern evergreen browsers (Chrome, Safari, Firefox, Edge) on desktop, tablet, and mobile devices, alongside native screen readers including macOS/iOS VoiceOver, Windows NVDA, and Android TalkBack, as well as browser zoom up to 200% without horizontal content loss.
      </p>
    ),
  },
  {
    id: 'curriculum-media',
    title: 'Curriculum & Media Accessibility',
    content: (
      <p>
        We work continuously with faculty to ensure lesson videos include clear audio, downloadable transcripts or structured module summaries, and readable code snippets. Complex Figma or architectural diagrams are paired with written specifications in every weekly brief.
      </p>
    ),
  },
  {
    id: 'limitations',
    title: 'Known Limitations & Remediation Roadmap',
    content: (
      <p>
        Certain third-party embedded tools (such as external Figma prototypes or payment frames) may have accessibility limitations outside our direct codebase control. Where an external tool presents a barrier, our engineering and mentor teams provide alternative assessment formats upon request.
      </p>
    ),
  },
  {
    id: 'accommodations',
    title: 'Reasonable Accommodations for Cohorts',
    content: (
      <p>
        Learners who require extended assessment windows, captioning support during live studio critiques, or alternative submission formats can request accommodations prior to cohort kickoff through Admissions.
      </p>
    ),
  },
  {
    id: 'feedback-sla',
    title: 'Accessibility Feedback & Response SLA',
    content: (
      <p>
        If you encounter an accessibility barrier on any page, please contact us via the{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact portal</Link> with the page URL and description of the issue. Our engineering team acknowledges accessibility reports within <strong className="text-fg">2 business days</strong> and prioritizes fixes in our active sprint cycle.
      </p>
    ),
  },
];

export function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of"
      accent="Use"
      description="Comprehensive legal agreement governing learner accounts, tuition, intellectual property, B2B seats, and verifiable credentials."
      effectiveDate={EFFECTIVE_DATE}
      version="v2.1"
      sections={TERMS_SECTIONS}
    />
  );
}

export function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy"
      accent="Policy"
      description="Detailed disclosure of how MERP Design Academy collects, secures, retains, and protects learner, payment, and verification data."
      effectiveDate={EFFECTIVE_DATE}
      version="v2.1"
      sections={PRIVACY_SECTIONS}
    />
  );
}

export function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund &"
      accent="Cancellation"
      description="Clear eligibility matrix for our 7-day cohort refund guarantee, free module previews, deferrals, and Paystack processing timelines."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.4"
      sections={REFUND_SECTIONS}
    />
  );
}

export function CookiePolicyPage() {
  return (
    <LegalPageLayout
      title="Cookie"
      accent="Policy"
      description="Full inventory of cookies and browser storage used for authentication, preferences, support continuity, and diagnostics."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.2"
      sections={COOKIE_SECTIONS}
    />
  );
}

export function HonorCodePage() {
  return (
    <LegalPageLayout
      title="Academic"
      accent="Honor Code"
      description="Institutional standards for original work, AI/asset attribution, mentor rubric integrity, and credential governance."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.3"
      sections={HONOR_CODE_SECTIONS}
    />
  );
}

export function AccessibilityPage() {
  return (
    <LegalPageLayout
      title="Accessibility"
      accent="Statement"
      description="Our engineering commitment, WCAG 2.1 Level AA conformance matrix, assistive tech support, and learner accommodations."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.1"
      sections={ACCESSIBILITY_SECTIONS}
    />
  );
}
