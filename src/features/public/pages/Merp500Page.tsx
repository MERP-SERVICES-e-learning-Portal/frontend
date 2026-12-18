import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Compass,
  Layers,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { Reveal } from '@/components/shared/Motion';
import { SplitHero } from '@/components/shared/SplitHero';
import { Button, Select, TextArea, TextInput, useModal, useToast } from '@/components/ui';
import { FaqSection } from '@/features/public/components/home/FaqSection';
import { Merp500BandSection } from '@/features/public/components/home/Merp500BandSection';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { supportApi } from '@/lib/api';
import { getLmsUrl } from '@/lib/lmsUrl';

const PROGRAM_METRICS = [
  { icon: Users, value: '500', label: 'Builders Target', detail: 'Rolling cohorts across design & engineering' },
  { icon: Layers, value: '4 Weeks', label: 'Sprint Cadence', detail: 'Weekly deliverables & studio milestones' },
  { icon: Sparkles, value: 'Live', label: 'Mentor Critiques', detail: 'Direct line-by-line review each week' },
  { icon: Award, value: 'Verified', label: 'Career Credential', detail: 'Tamper-proof employer-checkable certificate' },
];

const ADMISSION_PHASES = [
  {
    step: '01',
    title: 'Apply & Select Your Track',
    desc: 'Choose Product Design, Frontend Engineering, Brand Systems, or Backend Engineering and reserve your cohort seat.',
  },
  {
    step: '02',
    title: '4-Week Intensive Sprint',
    desc: 'Execute weekly studio briefs alongside peers with structured feedback from practicing designers and engineers.',
  },
  {
    step: '03',
    title: 'Demo Day & Verified Credential',
    desc: 'Present your capstone project, refine your portfolio case study, and graduate with a verifiable MERP Academy certificate.',
  },
];

const ELIGIBLE_TRACKS = [
  {
    category: 'Design',
    title: 'UI/UX Product Design',
    detail: 'User research, scalable Figma design systems, and interactive prototyping.',
    href: '/courses?category=Design',
  },
  {
    category: 'Engineering',
    title: 'Frontend Web Engineering',
    detail: 'Accessible React, TypeScript, state architecture, and production deployment.',
    href: '/courses?category=Engineering',
  },
  {
    category: 'Design',
    title: 'Brand & Visual Systems',
    detail: 'Commercial brand identities, editorial typography, and campaign systems.',
    href: '/courses?category=Design',
  },
  {
    category: 'Engineering',
    title: 'Backend Web Development',
    detail: 'Resilient APIs, relational databases, authentication, and cloud workflows.',
    href: '/courses?category=Engineering',
  },
];

const EXPERIENCE_LEVELS = [
  { value: 'Beginner (0–6 months)', label: 'Beginner (0–6 months)' },
  { value: 'Intermediate (6–24 months)', label: 'Intermediate (6–24 months)' },
  { value: 'Career Switcher', label: 'Career Switcher' },
  { value: 'Working Builder Upskilling', label: 'Working Builder Upskilling' },
];

export default function Merp500Page() {
  const toast = useToast();
  const modal = useModal();
  const { data: siteConfig } = useSiteConfig();
  const cms = siteConfig?.merp500;

  const trackOptions = (
    siteConfig?.categories?.length
      ? siteConfig.categories.map((c) => ({ value: c.name, label: `${c.name} (${c.category})` }))
      : ELIGIBLE_TRACKS.map((t) => ({ value: t.title, label: `${t.title} (${t.category})` }))
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [track, setTrack] = useState(trackOptions[0]?.value ?? 'UI/UX Product Design');
  const [level, setLevel] = useState(EXPERIENCE_LEVELS[0].value);
  const [goal, setGoal] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [ticketNumber, setTicketNumber] = useState<string | null>(null);

  const scrollToApply = () => {
    document.getElementById('merp500-apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleApply = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || !trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      toast('Please enter your full name and a valid email address.', 'danger');
      return;
    }

    setSubmitting(true);
    const messageBody = [
      `Track: ${track}`,
      `Experience Level: ${level}`,
      goal.trim() ? `Goal / Portfolio: ${goal.trim()}` : 'Goal / Portfolio: Cohort seat reservation',
    ].join('\n');

    try {
      const created = await supportApi.createSession({
        name: trimmedName,
        email: trimmedEmail,
        phone: phone.trim() || undefined,
        organization: `${track} · ${level}`,
        topic: `MERP 500 Cohort (${track})`,
        message: messageBody,
        source: 'MERP500_PAGE',
      });
      setTicketNumber(created.ticketNumber);
      toast(`Application received (${created.ticketNumber}).`, 'success');
      void modal.communicate({
        eyebrow: 'MERP 500 Cohort',
        title: 'Application Logged',
        badge: 'In Queue',
        tone: 'success',
        message: `Thank you, ${trimmedName}. Your MERP 500 cohort seat reservation has been recorded.`,
        details: [
          { label: 'Application Ref', value: created.ticketNumber, mono: true },
          { label: 'Selected Track', value: track },
          { label: 'Experience Level', value: level },
          { label: 'Email', value: trimmedEmail },
        ],
        note: 'Our admissions desk reviews cohort applications on a rolling basis and sends onboarding dates directly to your inbox.',
        secondaryLabel: 'Done',
      });
      setName('');
      setEmail('');
      setPhone('');
      setGoal('');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to submit application right now.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-x-hidden">
      {/* 1. Reusable Full-Bleed Hero */}
      <SplitHero
        eyebrow={cms?.eyebrow ?? 'MERP 500 Initiative'}
        titlePrefix={cms?.headlinePrefix ?? 'Training 500 builders through'}
        titleAccent={cms?.headlineAccent ?? '4-week'}
        titleSuffix={cms?.headlineSuffix ?? 'intensive sprints.'}
        description={
          cms?.description ??
          'An accelerated cohort built to take committed learners from fundamentals to portfolio-ready execution alongside practicing mentors.'
        }
        imageSrc="/images/studio-curriculum.jpg"
        imageAlt="MERP 500 builders collaborating in the design and engineering studio"
        captionEyebrow="Rolling 4-Week Cohorts"
        captionTitle="Hands-on studio execution with mentor critiques."
        actions={
          <>
            <Button
              type="button"
              onClick={scrollToApply}
              variant="primary"
              size="large"
              iconRight={ArrowRight}
              className="w-full sm:w-auto"
            >
              {cms?.ctaLabel ?? 'Apply for MERP 500'}
            </Button>
            <Button
              to="/courses"
              variant="secondary"
              size="large"
              icon={Compass}
              className="w-full sm:w-auto"
            >
              Explore Tracks
            </Button>
          </>
        }
      />

      {/* 2. Program Highlights Strip */}
      <section className="bg-surface border-b border-line py-10 sm:py-14">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PROGRAM_METRICS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.label} delay={idx * 60}>
                <div className="h-full rounded-2xl border border-line bg-canvas p-5 space-y-2.5">
                  <div className="w-9 h-9 rounded-xl bg-brand-subtle text-fg-brand flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-display font-bold text-h1 text-fg">{item.value}</p>
                    <p className="text-label-md font-semibold text-fg">{item.label}</p>
                  </div>
                  <p className="text-caption text-fg-secondary leading-relaxed">{item.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Reusable Interactive 4-Week Sprint Roadmap */}
      <Merp500BandSection onCtaClick={scrollToApply} />

      {/* 4. How Admission Works & Eligible Tracks */}
      <section className="bg-canvas border-b border-line py-14 sm:py-24">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 min-w-0 space-y-6">
            <div className="space-y-3">
              <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
                Cohort Journey
              </p>
              <h2 className="font-display font-bold text-display-lg sm:text-[40px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
                From application to{' '}
                <span className="font-serif italic font-normal text-fg-brand">shipped work</span>.
              </h2>
              <p className="text-body-md text-fg-secondary leading-[1.7]">
                Every cohort follows a clear three-stage structure designed to move you from fundamentals to verified commercial execution.
              </p>
            </div>

            <div className="space-y-3.5">
              {ADMISSION_PHASES.map((phase) => (
                <div
                  key={phase.step}
                  className="rounded-2xl border border-line bg-surface p-5 flex items-start gap-4"
                >
                  <span className="font-mono text-label-md font-semibold text-fg-brand pt-0.5 shrink-0">
                    {phase.step}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display font-semibold text-title-md text-fg">
                      {phase.title}
                    </h3>
                    <p className="text-body-sm text-fg-secondary leading-relaxed">{phase.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 min-w-0 space-y-6">
            <div className="flex items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
                  Eligible Tracks
                </p>
                <h3 className="font-display font-bold text-h1 text-fg">
                  Choose your sprint discipline
                </h3>
              </div>
              <Link
                to="/courses"
                className="text-label-sm text-fg-brand hover:underline inline-flex items-center gap-1 shrink-0"
              >
                Full catalogue <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ELIGIBLE_TRACKS.map((item) => (
                <Link
                  key={item.title}
                  to={item.href}
                  className="group rounded-2xl border border-line bg-surface p-5 flex flex-col justify-between gap-4 transition-all hover:border-line-strong hover:shadow-md"
                >
                  <div className="space-y-2">
                    <span className="inline-block text-caption uppercase tracking-wider text-fg-brand font-semibold">
                      {item.category}
                    </span>
                    <h4 className="font-display font-semibold text-h3 text-fg group-hover:text-fg-brand transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-body-sm text-fg-secondary leading-relaxed">{item.detail}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-label-sm font-semibold text-fg">
                    View syllabus <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Cohort Application & Seat Reservation */}
      <section id="merp500-apply" className="bg-surface border-b border-line py-14 sm:py-24 scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <Reveal className="lg:col-span-5 min-w-0 space-y-5">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              Cohort Admissions
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[40px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
              Reserve your seat in the{' '}
              <span className="font-serif italic font-normal text-fg-brand">next cohort</span>.
            </h2>
            <p className="text-body-md text-fg-secondary leading-[1.7]">
              Submit your track preference below. Our admissions desk reviews applications on a rolling basis and sends onboarding steps with scholarship details directly to your inbox.
            </p>
            <ul className="space-y-2.5 pt-2 text-body-sm text-fg-secondary">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>20% early-cohort tuition scholarship eligibility</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>Direct mentor pairing &amp; weekly live studio critiques</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>Employer-verifiable completion certificate</span>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl border border-line bg-canvas p-5 sm:p-8 lg:p-10 shadow-sm">
              {ticketNumber ? (
                <div className="py-6 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-subtle text-fg-brand flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
                      Application Received
                    </p>
                    <h3 className="font-display font-bold text-h2 text-fg">
                      You’re in the queue for MERP 500.
                    </h3>
                    <p className="text-body-md text-fg-secondary leading-relaxed">
                      Our admissions team has logged your application and will send cohort intake dates and scholarship onboarding details shortly.
                    </p>
                  </div>
                  <div className="rounded-xl border border-line bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-caption uppercase tracking-wider text-fg-tertiary">
                        Application Reference
                      </p>
                      <p className="font-mono text-body-md font-semibold text-fg">{ticketNumber}</p>
                    </div>
                    <Button variant="secondary" size="medium" onClick={() => setTicketNumber(null)}>
                      Submit another application
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-5">
                  <div className="space-y-1 pb-3 border-b border-line-subtle">
                    <h3 className="font-display font-bold text-h2 text-fg">
                      MERP 500 Cohort Application
                    </h3>
                    <p className="text-body-sm text-fg-secondary">
                      Takes under 60 seconds. No payment required to apply.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextInput
                      label="Full Name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ada Lovelace"
                      required
                    />
                    <TextInput
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="ada@example.com"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextInput
                      label="Phone / WhatsApp"
                      type="tel"
                      optional
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+234 800 000 0000"
                    />
                    <Select
                      label="Experience Level"
                      value={level}
                      onChange={(e) => setLevel(e.target.value)}
                      options={EXPERIENCE_LEVELS}
                    />
                  </div>

                  <Select
                    label="Preferred Track"
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    options={trackOptions}
                  />

                  <TextArea
                    label="What do you want to build during the 4-week sprint?"
                    optional
                    rows={3}
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="Share your learning goal or link to any existing work (Figma, GitHub, Behance)..."
                  />

                  <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-caption text-fg-tertiary">
                      Already enrolled in a cohort?{' '}
                      <a href={getLmsUrl()} className="text-fg-secondary underline hover:text-fg">
                        Open Learner Portal
                      </a>
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="large"
                      iconRight={Send}
                      loading={submitting}
                      className="w-full sm:w-auto"
                    >
                      Submit Application
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Reusable FAQ Section */}
      <FaqSection />
    </div>
  );
}
