import { Link } from 'react-router-dom';
import {
  LegalPageLayout,
  type LegalChangelogEntry,
  type LegalSection,
} from '@/components/shared/LegalPageLayout';

const EFFECTIVE_DATE = 'December 1, 2026';

const TERMS_HIGHLIGHTS = [
  'You retain 100% ownership of the original portfolios, Figma files, and code repositories you build during cohorts.',
  'Accounts are single-learner licenses—credential sharing or submitting someone else’s work is prohibited.',
  'Selected tracks include 2 free preview modules; paid cohort seats are processed through our secure Payment Portal.',
  'Completed tracks award tamper-proof certificates verifiable by employers at /verify.',
];

const TERMS_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v2.2', date: 'Dec 1, 2026', summary: 'Added DMCA/IP notice procedure, Force Majeure, Export Controls, and B2B seat governance clauses.' },
  { version: 'v2.0', date: 'Sep 15, 2026', summary: 'Updated Payment Portal billing terms, 2-module free preview rules, and MERP 500 sprint terms.' },
];

const TERMS_SECTIONS: LegalSection[] = [
  {
    id: 'definitions',
    title: 'Definitions & Scope of Agreement',
    content: (
      <>
        <p>
          These Terms of Use (&ldquo;Terms&rdquo;) constitute a legally binding contract between you (&ldquo;Learner,&rdquo; &ldquo;User,&rdquo; or &ldquo;you&rdquo;) and <strong className="text-fg">MERP Design Academy Ltd.</strong> (&ldquo;MERP Academy,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). They govern your access to and use of our public website, learner portal (<code className="text-fg">/app</code>), career tracks, MERP 500 sprint cohorts, live mentor critiques, assessments, and credential verification registry (collectively, the &ldquo;Services&rdquo;).
        </p>
        <p>
          <strong className="text-fg">1.1 Incorporation by Reference:</strong> By creating an account, enrolling in a free module, submitting coursework, or completing payment through our Payment Portal or an authorized corporate invoice, you acknowledge that you have read, understood, and agreed to be bound by these Terms, our{' '}
          <Link to="/privacy" className="text-fg-brand hover:underline font-medium">Privacy Policy</Link>,{' '}
          <Link to="/refunds" className="text-fg-brand hover:underline font-medium">Refund &amp; Cancellation Policy</Link>,{' '}
          <Link to="/cookies" className="text-fg-brand hover:underline font-medium">Cookie Policy</Link>, and{' '}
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
          <strong className="text-fg">2.1 Age &amp; Legal Capacity:</strong> You must be at least 16 years old (or the age of digital consent in your jurisdiction) and possess the legal capacity to enter into this agreement. Learners under 18 may enroll only with verifiable parent or legal guardian consent.
        </p>
        <p>
          <strong className="text-fg">2.2 Accurate Identity:</strong> You agree to provide accurate, current registration information—including your full legal name as it should appear on official completion certificates—and to keep your email address and password confidential. You are responsible for all activity occurring under your account.
        </p>
        <p>
          <strong className="text-fg">2.3 Individual Seat License:</strong> Each account is licensed strictly to one natural person. Sharing credentials, rotating seats among multiple individuals, or allowing third parties to complete assessments on your behalf is strictly prohibited and constitutes grounds for immediate suspension without refund.
        </p>
      </>
    ),
  },
  {
    id: 'programs-billing',
    title: 'Free Preview Modules, Paid Cohorts & Payment Portal',
    content: (
      <>
        <p>
          <strong className="text-fg">3.1 Free Preview Access:</strong> Selected career tracks provide complimentary access to the first two foundational modules so prospective learners can evaluate curriculum depth and studio workflow prior to payment. Free previews do not include live mentor rubric grading or verified completion certificates.
        </p>
        <p>
          <strong className="text-fg">3.2 Tuition &amp; Supported Payment Rails:</strong> Full cohort enrollment, MERP 500 sprint seats, and mentor critique access require payment of the stated tuition in Nigerian Naira (NGN) or another supported currency displayed at checkout. Payments are processed through our secure <strong className="text-fg">MERP Payment Portal</strong> via authorized payment providers (such as Paystack, international card networks, instant bank transfers, or approved corporate invoices).
        </p>
        <p>
          <strong className="text-fg">3.3 Taxes, Fees &amp; Receipts:</strong> Applicable value-added taxes or payment-channel fees are disclosed prior to payment confirmation. Official payment receipts and transaction references are accessible inside your learner portal under <code className="text-fg">Orders</code>.
        </p>
        <p>
          <strong className="text-fg">3.4 Pricing Modifications:</strong> MERP Academy reserves the right to adjust cohort tuition, scholarship allocations, and promotional discounts prospectively; however, price changes never apply retroactively to already-confirmed paid enrollments.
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
          <strong className="text-fg">4.1 Academy Materials:</strong> All lesson videos, studio briefs, design tokens, Figma templates, starter repositories, grading rubrics, trademarks, and platform source code are owned by or licensed to MERP Design Academy Ltd. and protected by Nigerian and international copyright laws.
        </p>
        <p>
          <strong className="text-fg">4.2 License Grant:</strong> Subject to your compliance with these Terms, we grant you a limited, revocable, non-exclusive, non-transferable, non-sublicensable license to access and view curriculum materials solely for your personal, non-commercial educational advancement.
        </p>
        <p>
          <strong className="text-fg">4.3 Prohibited Reproduction:</strong> You may not screen-record, scrape, redistribute, resell, upload to public file-sharing repositories, or use MERP Academy curriculum materials to train competing educational products or commercial AI models without our express written consent.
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
          <strong className="text-fg">5.1 You Own Your Craft:</strong> You retain full ownership and copyright over original UI/UX case studies, brand identity systems, software repositories, and capstone projects you author during a cohort.
        </p>
        <p>
          <strong className="text-fg">5.2 Review &amp; Showcase License:</strong> By submitting assignments for critique, you grant MERP Academy a worldwide, royalty-free license to host, inspect, grade, and archive your submission for assessment verification. We will only feature your work publicly in alumni showcases or promotional materials with your attribution and permission.
        </p>
      </>
    ),
  },
  {
    id: 'dmca-takedown',
    title: 'Copyright Complaints & Takedown Procedure',
    content: (
      <p>
        If you believe content hosted on our Services infringes your copyright or trademark, submit a written notice via our{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact portal</Link> identifying: (a) the copyrighted work claimed to have been infringed, (b) the exact URL or material to be removed, (c) your contact details, and (d) a good-faith statement under penalty of perjury that the disputed use is unauthorized. We terminate accounts of repeat infringers where appropriate.
      </p>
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
          <Link to="/verify" className="text-fg-brand hover:underline font-medium">merpacademy.com/verify</Link>. MERP Academy is an industry skills academy and not an accredited degree-granting university; our credentials certify practical craft competency verified by practicing mentors. We reserve the right to suspend or revoke any credential earned through academic dishonesty.
        </p>
      </>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable Use, Security & Export Controls',
    content: (
      <ul className="list-disc pl-5 space-y-2">
        <li><strong className="text-fg">Professional Conduct:</strong> Treat mentors, staff, and fellow learners with respect during live critiques, cohort channels, and support interactions.</li>
        <li><strong className="text-fg">Platform Integrity:</strong> Do not upload malicious code, probe APIs without authorization, bypass access controls, or automate scraping of course content.</li>
        <li><strong className="text-fg">Export &amp; Sanctions Compliance:</strong> You represent that you are not located in, or a resident of, any jurisdiction subject to comprehensive trade sanctions prohibiting access to digital education or authorized payment networks.</li>
      </ul>
    ),
  },
  {
    id: 'disclaimers-liability',
    title: 'Disclaimers, Force Majeure & Limitation of Liability',
    content: (
      <>
        <p>
          <strong className="text-fg">10.1 As-Is Educational Services:</strong> THE SERVICES ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED. While our curriculum is engineered for commercial readiness, MERP Academy does not guarantee specific job placement, client acquisition, or compensation outcomes.
        </p>
        <p>
          <strong className="text-fg">10.2 Force Majeure:</strong> MERP Academy is not liable for delays or cohort rescheduling caused by events beyond our reasonable control, including telecommunications outages, cloud infrastructure disruptions, natural disasters, or regulatory actions.
        </p>
        <p>
          <strong className="text-fg">10.3 Liability Cap:</strong> TO THE FULLEST EXTENT PERMITTED BY LAW, MERP ACADEMY SHALL NOT BE LIABLE FOR INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, AND OUR TOTAL AGGREGATE LIABILITY FOR ANY CLAIM SHALL NOT EXCEED THE TUITION ACTUALLY PAID BY YOU IN THE TWELVE (12) MONTHS PRECEDING THE EVENT GIVING RISE TO LIABILITY.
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
    title: 'Governing Law, Dispute Resolution & General Provisions',
    content: (
      <>
        <p>
          <strong className="text-fg">12.1 Governing Law &amp; Venue:</strong> These Terms are governed by the laws of the Federal Republic of Nigeria, without regard to conflict-of-law rules. Before initiating formal proceedings, you agree to contact our Legal &amp; Admissions team via the{' '}
          <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact portal</Link> and allow thirty (30) days for good-faith resolution. Unresolved disputes shall be submitted to the competent courts of Lagos State, Nigeria, unless mandatory consumer laws in your jurisdiction require otherwise.
        </p>
        <p>
          <strong className="text-fg">12.2 Severability, Waiver &amp; Entire Agreement:</strong> If any provision of these Terms is held unenforceable, the remaining provisions remain in full force. Failure to enforce a right does not constitute a waiver. These Terms, together with the policies incorporated by reference, constitute the entire agreement between you and MERP Design Academy Ltd.
        </p>
      </>
    ),
  },
];

const PRIVACY_HIGHLIGHTS = [
  'We never sell or rent learner data to advertisers or third-party data brokers.',
  'Card numbers and CVVs are handled directly by PCI-DSS Level 1 payment processors and never stored on MERP servers.',
  'Employers only see your name, track, issue date, and hash validity when verifying a certificate.',
  'You can request access, export, correction, or deletion of your personal data at any time.',
];

const PRIVACY_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v2.2', date: 'Dec 1, 2026', summary: 'Added 72-hour breach notification protocol, automated decision-making disclosure, and cross-border transfer safeguards.' },
  { version: 'v2.0', date: 'Sep 15, 2026', summary: 'Aligned retention schedule and learner rights with the Nigeria Data Protection Act (NDPA) and GDPR.' },
];

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    id: 'controller-scope',
    title: 'Data Controller Identity & Scope',
    content: (
      <p>
        <strong className="text-fg">MERP Design Academy Ltd.</strong> (&ldquo;MERP Academy,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) is the data controller responsible for personal data processed across our website, learner portal, admissions forms, support chat, and certificate verification system. This Privacy Policy aligns with the <strong className="text-fg">Nigeria Data Protection Act (NDPA)</strong> and international privacy standards including the EU/UK GDPR where applicable.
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
          <strong className="text-fg">Financial &amp; Transaction Metadata:</strong> Payment gateway transaction references, payment status, tuition amount, currency, and invoice details. <strong className="text-fg">We never collect or store full debit/credit card numbers or CVVs</strong>; card entry occurs directly on our authorized payment processors&apos; PCI-DSS Level 1 infrastructure.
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
          <strong className="text-fg">Performance of Contract:</strong> Creating your account, delivering modules, conducting mentor critiques, processing tuition through our Payment Portal, and issuing earned certificates.
        </li>
        <li>
          <strong className="text-fg">Legitimate Interests:</strong> Preventing account sharing and payment fraud, maintaining platform uptime, improving curriculum UX, and allowing employers to validate credential authenticity.
        </li>
        <li>
          <strong className="text-fg">Legal Obligation:</strong> Retaining financial/tax transaction records and responding to lawful regulatory or judicial requests.
        </li>
        <li>
          <strong className="text-fg">Consent:</strong> Sending optional cohort announcements, scholarship alerts, and newsletter dispatches (you may withdraw consent at any time).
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
    title: 'Service Providers, Sub-Processors & Cross-Border Transfers',
    content: (
      <>
        <p>
          We never sell or rent learner personal data. We disclose data only to vetted sub-processors bound by written data-processing and confidentiality agreements:
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li><strong className="text-fg">Payment Processors:</strong> Authorized payment gateways (such as Paystack, card networks, and bank-transfer rails) for tuition checkout, verification, and refund execution.</li>
          <li><strong className="text-fg">Cloud &amp; Database Hosting:</strong> Encrypted application hosting, object storage for course media, and relational database persistence.</li>
          <li><strong className="text-fg">Transactional Email &amp; Live Support:</strong> Enrollment confirmations, password resets, and admissions support routing.</li>
        </ul>
        <p>
          Where infrastructure providers process data outside Nigeria or the EEA, we rely on Standard Contractual Clauses (SCCs), adequacy determinations, or equivalent statutory transfer safeguards under the NDPA.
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
              <td className="py-3 px-4 font-medium text-fg">Billing References &amp; Invoices</td>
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
    id: 'automated-decisions',
    title: 'Automated Decision-Making & Human Review',
    content: (
      <p>
        MERP Academy does not make solely automated decisions that produce legal or similarly significant effects on learners. While quizzes may be auto-scored for instant feedback, all capstone evaluations, studio rubric critiques, and Honor Code investigations are reviewed by human mentors or academic staff.
      </p>
    ),
  },
  {
    id: 'security-breach',
    title: 'Information Security & 72-Hour Breach Protocol',
    content: (
      <p>
        We enforce HTTPS/TLS encryption in transit, in-memory JWT access-token handling, salted password hashing, strict role-based access controls, and automated CI security checks. In the event of a confirmed personal data breach posing a risk to learner rights, we notify relevant data protection authorities within <strong className="text-fg">72 hours</strong> and inform affected learners promptly with remediation guidance.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your Statutory Privacy Rights & DPO Contact',
    content: (
      <>
        <p>Under the NDPA and comparable global laws, you have the right to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li><strong className="text-fg">Access &amp; Portability:</strong> Request a copy of the personal data we hold about you in a structured, machine-readable format.</li>
          <li><strong className="text-fg">Rectification:</strong> Correct inaccurate profile details or request a legal name update on your account.</li>
          <li><strong className="text-fg">Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> Request deletion of your account and personal records, subject to statutory financial retention obligations.</li>
          <li><strong className="text-fg">Restriction, Objection &amp; Complaint:</strong> Object to direct marketing, request restriction of processing, or lodge a complaint with your local data protection authority (such as the Nigeria Data Protection Commission).</li>
        </ul>
        <p>
          To exercise any right, submit a verified request to our Data Protection Lead via our{' '}
          <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact page</Link>. We respond within 30 days.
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

const REFUND_HIGHLIGHTS = [
  'Preview the first 2 modules of eligible tracks completely free before paying tuition.',
  'Full 100% refund within 7 calendar days of payment if you have not accessed Module 3 or submitted a capstone.',
  'MERP cancels or reschedules an intake? Choose a 100% refund or free transfer to the next cohort.',
  'Approved refunds are returned to your original payment method within 5–10 business days depending on your bank.',
];

const REFUND_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v1.5', date: 'Dec 1, 2026', summary: 'Added scholarship pro-rata rules, bank chargeback policy, and MERP-initiated cancellation protections.' },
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
              <th className="py-3 px-4">Eligibility Window</th>
              <th className="py-3 px-4">Resolution</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line-subtle">
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Standard Cohort Enrollment</td>
              <td className="py-3 px-4">Within 7 days of payment &amp; before Module 3</td>
              <td className="py-3 px-4">100% full refund to original payment method</td>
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
              <td className="py-3 px-4 font-medium text-fg">MERP Reschedules / Cancels Cohort</td>
              <td className="py-3 px-4">Upon notice</td>
              <td className="py-3 px-4">Learner choice of 100% refund or next-cohort transfer</td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-fg">Duplicate or Erroneous Charge</td>
              <td className="py-3 px-4">Anytime with transaction reference</td>
              <td className="py-3 px-4">Immediate full reversal of duplicate charge</td>
            </tr>
          </tbody>
        </table>
      </div>
    ),
  },
  {
    id: 'scholarships-promos',
    title: 'Scholarship & Promotional Discount Adjustments',
    content: (
      <p>
        Where an enrollment used a MERP 500 tuition scholarship or promotional code, any eligible refund is calculated strictly on the <strong className="text-fg">net amount actually paid</strong> after the discount—scholarship credits have no standalone cash value and cannot be withdrawn or transferred separately.
      </p>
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
    title: 'Cohort Deferrals, Track Transfers & Hardship Exceptions',
    content: (
      <p>
        If documented medical, bereavement, or emergency circumstances prevent you from finishing an active cohort after the 7-day refund window closes, you may request a <strong className="text-fg">one-time complimentary deferral</strong> to the next scheduled cohort intake or transfer remaining tuition credit toward another track of equal or lesser value.
      </p>
    ),
  },
  {
    id: 'chargebacks',
    title: 'Chargebacks & Payment Disputes',
    content: (
      <p>
        Please contact Admissions before initiating a bank or card chargeback so we can resolve billing errors quickly. Filing an unjustified chargeback for delivered cohort access results in immediate suspension of portal access and revocation of associated credentials pending resolution with the payment processor and issuing bank.
      </p>
    ),
  },
  {
    id: 'processing-timelines',
    title: 'Refund Processing Timelines & How to Request',
    content: (
      <p>
        Approved refunds are returned exclusively to the original payment method (card, bank transfer, or supported gateway) within 24 hours of approval, and issuing banks typically post funds within <strong className="text-fg">5–10 business days</strong>. Submit your registered email, track name, and transaction reference via our{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact &amp; Admissions</Link> page.
      </p>
    ),
  },
];

const COOKIE_HIGHLIGHTS = [
  'We use minimal storage strictly for login security, light/dark theme preference, and checkout continuity.',
  'We do not deploy third-party behavioral ad trackers or sell browsing histories.',
  'You can clear or block non-essential browser storage at any time in your browser settings.',
];

const COOKIE_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v1.3', date: 'Dec 1, 2026', summary: 'Added Global Privacy Control (GPC) / Do Not Track disclosure and browser opt-out guide.' },
];

const COOKIE_SECTIONS: LegalSection[] = [
  {
    id: 'scope',
    title: 'Purpose & Scope of Browser Storage',
    content: (
      <p>
        MERP Design Academy uses browser cookies, <code className="text-fg">localStorage</code>, and <code className="text-fg">sessionStorage</code> to authenticate learners, remember accessibility and theme choices, preserve promotional offer states, and monitor platform reliability. This policy explains what technologies we use and how you control them.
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
        Strictly necessary cookies are required for core security, login session rotation, CSRF protection, and Payment Portal checkout handoff. Because the learner portal cannot function safely without them, they cannot be disabled via preference toggles.
      </p>
    ),
  },
  {
    id: 'analytics-dnt',
    title: 'Performance Telemetry & Global Privacy Control (GPC)',
    content: (
      <p>
        We record lightweight, aggregate route-view metrics to identify broken links and improve page responsiveness. We do not deploy third-party cross-site advertising trackers, and we respect browser-level <strong className="text-fg">Global Privacy Control (GPC)</strong> and Do Not Track signals by refraining from non-essential cross-site tracking.
      </p>
    ),
  },
  {
    id: 'third-party-scripts',
    title: 'Third-Party Payment & Live Chat Scripts',
    content: (
      <p>
        When you initiate tuition checkout, our authorized payment providers load secure checkout scripts that may set fraud-prevention cookies under their respective privacy notices. When live support handoff (Crisp) is enabled, Crisp may store a session identifier to maintain real-time message continuity with our admissions team.
      </p>
    ),
  },
  {
    id: 'managing-cookies',
    title: 'Managing & Clearing Browser Storage',
    content: (
      <p>
        You can inspect, block, or delete cookies and site storage in Chrome, Safari, Firefox, or Edge via <strong className="text-fg">Settings &rarr; Privacy &amp; Security</strong>. Note that blocking strictly necessary cookies will prevent you from staying signed in to <code className="text-fg">/app</code> or completing checkout.
      </p>
    ),
  },
];

const HONOR_HIGHLIGHTS = [
  'Submit only your own original design files, codebases, and case studies.',
  'Disclose third-party UI kits, open-source packages, and AI-assisted snippets clearly.',
  'Every suspected violation includes due process and a 14-day formal appeal window.',
  'Confirmed dishonesty may result in certificate revocation from our public /verify registry.',
];

const HONOR_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v1.4', date: 'Dec 1, 2026', summary: 'Added 14-day formal appeals procedure and employer verification integrity rules.' },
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
    title: 'Mentor Review & Credential Verification Integrity',
    content: (
      <p>
        Learners must not attempt to pressure, bribe, or deceive mentors regarding grading outcomes or deadlines, nor alter, forge, or misrepresent a MERP Academy PDF certificate or verification URL. All rubric evaluations are logged inside the learner portal for auditability.
      </p>
    ),
  },
  {
    id: 'investigations',
    title: 'Investigations, Due Process & 14-Day Appeals',
    content: (
      <p>
        Suspected honor code breaches are reviewed by the Academic Standards Committee. Before imposing permanent sanctions, we notify the learner of the specific concern and invite a written explanation or live walkthrough of working files. Learners may appeal any Committee decision in writing within <strong className="text-fg">14 calendar days</strong> via our{' '}
        <Link to="/contact" className="text-fg-brand hover:underline font-medium">Contact portal</Link>.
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

const ACCESSIBILITY_HIGHLIGHTS = [
  'Engineered toward WCAG 2.1 Level AA conformance across public catalog and learner portal routes.',
  'Full keyboard operability, skip links, semantic landmarks, and High/Dark contrast tokens.',
  'Continuous automated accessibility checks plus manual keyboard and screen-reader testing.',
  'Engineering team acknowledges accessibility reports within 2 business days.',
];

const ACCESSIBILITY_CHANGELOG: LegalChangelogEntry[] = [
  { version: 'v1.2', date: 'Dec 1, 2026', summary: 'Added continuous CI testing methodology, WCAG 2.1 AA conformance table, and 2-business-day SLA.' },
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
    id: 'testing-methodology',
    title: 'Continuous Audit & Testing Methodology',
    content: (
      <p>
        Accessibility is validated continuously through our engineering workflow: automated lint and semantic checks during builds, manual keyboard-only tab-order walkthroughs on new UI components, 200% browser-zoom layout verification, and spot-testing with macOS VoiceOver and mobile TalkBack.
      </p>
    ),
  },
  {
    id: 'compatibility',
    title: 'Assistive Technology & Browser Compatibility',
    content: (
      <p>
        Our platform is engineered to work cleanly with modern evergreen browsers (Chrome, Safari, Firefox, Edge) on desktop, tablet, and mobile devices, alongside native screen readers including macOS/iOS VoiceOver, Windows NVDA, and Android TalkBack.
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
    id: 'limitations-accommodations',
    title: 'Third-Party Limitations & Learner Accommodations',
    content: (
      <p>
        Certain third-party embedded tools (such as external Figma prototypes or payment frames) may have accessibility limitations outside our direct codebase control. Learners who require extended assessment windows, captioning support during live studio critiques, or alternative submission formats can request accommodations prior to cohort kickoff through Admissions.
      </p>
    ),
  },
  {
    id: 'feedback-sla',
    title: 'Accessibility Feedback & Escalation SLA',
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
      description="Comprehensive commercial agreement governing learner accounts, tuition, intellectual property, B2B seats, and verifiable credentials."
      effectiveDate={EFFECTIVE_DATE}
      version="v2.2"
      readTime="8 min read"
      highlights={TERMS_HIGHLIGHTS}
      sections={TERMS_SECTIONS}
      changelog={TERMS_CHANGELOG}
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
      version="v2.2"
      readTime="7 min read"
      highlights={PRIVACY_HIGHLIGHTS}
      sections={PRIVACY_SECTIONS}
      changelog={PRIVACY_CHANGELOG}
    />
  );
}

export function RefundPolicyPage() {
  return (
    <LegalPageLayout
      title="Refund &"
      accent="Cancellation"
      description="Clear eligibility matrix for our 7-day cohort refund guarantee, free module previews, deferrals, and processing timelines."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.5"
      readTime="4 min read"
      highlights={REFUND_HIGHLIGHTS}
      sections={REFUND_SECTIONS}
      changelog={REFUND_CHANGELOG}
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
      version="v1.3"
      readTime="4 min read"
      highlights={COOKIE_HIGHLIGHTS}
      sections={COOKIE_SECTIONS}
      changelog={COOKIE_CHANGELOG}
    />
  );
}

export function HonorCodePage() {
  return (
    <LegalPageLayout
      title="Academic"
      accent="Honor Code"
      description="Institutional standards for original work, AI/asset attribution, mentor rubric integrity, due process, and credential governance."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.4"
      readTime="5 min read"
      highlights={HONOR_HIGHLIGHTS}
      sections={HONOR_CODE_SECTIONS}
      changelog={HONOR_CHANGELOG}
    />
  );
}

export function AccessibilityPage() {
  return (
    <LegalPageLayout
      title="Accessibility"
      accent="Statement"
      description="Our engineering commitment, WCAG 2.1 Level AA conformance matrix, continuous testing, assistive tech support, and accommodations."
      effectiveDate={EFFECTIVE_DATE}
      version="v1.2"
      readTime="4 min read"
      highlights={ACCESSIBILITY_HIGHLIGHTS}
      sections={ACCESSIBILITY_SECTIONS}
      changelog={ACCESSIBILITY_CHANGELOG}
    />
  );
}
