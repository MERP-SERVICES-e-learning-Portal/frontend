import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Clock,
  Compass,
  Mail,
  MessageSquare,
  Send,
} from 'lucide-react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { Button, TextArea, TextInput, useToast } from '@/components/ui';
import { supportApi } from '@/lib/api';
import { cn } from '@/lib/utils';

const INQUIRY_TOPICS = [
  {
    id: 'Admissions & Track Advice',
    label: 'Admissions & Tracks',
    placeholder: 'Tell us your current experience level and which design or engineering track you are considering...',
  },
  {
    id: 'MERP 500 Cohort',
    label: 'MERP 500 Cohort',
    placeholder: 'Ask about upcoming 4-week cohort dates, scholarship eligibility, or curriculum prerequisites...',
  },
  {
    id: 'Team & Enterprise Training',
    label: 'Team Training',
    placeholder: 'Share your team size, target skills (UI/UX, Frontend, Brand), and preferred training timeline...',
  },
  {
    id: 'Partnerships & Media',
    label: 'Partnerships',
    placeholder: 'Tell us about your organization and how you would like to collaborate with MERP Academy...',
  },
  {
    id: 'Billing & Technical Support',
    label: 'Billing & Support',
    placeholder: 'Include your account email or enrollment reference so our support desk can assist quickly...',
  },
] as const;

const DIRECT_CHANNELS = [
  {
    icon: Mail,
    eyebrow: 'Admissions Desk',
    title: 'admissions@merpacademy.com',
    href: 'mailto:admissions@merpacademy.com',
    description: 'Course recommendations, cohort intake schedules, and tuition guidance.',
  },
  {
    icon: Building2,
    eyebrow: 'Teams & Organizations',
    title: 'teams@merpacademy.com',
    href: 'mailto:teams@merpacademy.com',
    description: 'Custom cohort upskilling for product, design, and engineering teams.',
  },
  {
    icon: Clock,
    eyebrow: 'Studio Hours & SLA',
    title: 'Mon – Sat · 9:00 – 18:00 WAT',
    href: undefined,
    description: 'Every inquiry receives a tracked ticket with replies typically under 4 business hours.',
  },
];

type SubmittedTicket = {
  ticketNumber: string;
  topic: string;
  email: string;
  name: string;
};

export default function ContactPage() {
  const toast = useToast();
  const [topic, setTopic] = useState<string>(INQUIRY_TOPICS[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedTicket | null>(null);

  const activeTopic = INQUIRY_TOPICS.find((item) => item.id === topic) ?? INQUIRY_TOPICS[0];

  const scrollToForm = () => {
    const el = document.getElementById('contact-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) nextErrors.name = 'Please enter your full name.';
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (trimmedMessage.length < 10) {
      nextErrors.message = 'Please provide a brief note (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      toast('Please review the highlighted fields.', 'danger');
      return;
    }

    setErrors({});
    setSubmitting(true);

    const metaParts = [
      phone.trim() ? `Phone/WhatsApp: ${phone.trim()}` : null,
      organization.trim() ? `Organization/Role: ${organization.trim()}` : null,
    ].filter(Boolean);

    const fullMessage =
      metaParts.length > 0 ? `${trimmedMessage}\n\n---\n${metaParts.join(' | ')}` : trimmedMessage;

    try {
      const created = await supportApi.createSession({
        name: trimmedName,
        email: trimmedEmail,
        topic,
        message: fullMessage,
        source: 'CONTACT_FORM',
      });
      setSubmitted({
        ticketNumber: created.ticketNumber,
        topic,
        email: trimmedEmail,
        name: trimmedName,
      });
      toast(`Inquiry received (${created.ticketNumber}).`, 'success');
      setName('');
      setEmail('');
      setPhone('');
      setOrganization('');
      setMessage('');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to send inquiry right now.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Hero — Matches Landing & About Us full-bleed hero architecture */}
      <section className="relative border-b border-line bg-canvas overflow-hidden lg:min-h-[85vh] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-brand-subtle opacity-60 blur-3xl"
        />

        <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-28 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 space-y-5 sm:space-y-7">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              Contact &amp; Admissions
            </p>
            <h1 className="font-display font-bold text-[32px] leading-[1.1] sm:text-[46px] md:text-[52px] xl:text-[58px] tracking-[-0.03em] text-fg">
              Let’s talk about your{' '}
              <span className="font-serif italic font-normal text-fg-brand">next chapter</span>.
            </h1>
            <p className="text-body-md sm:text-body-lg text-fg-secondary max-w-[540px] leading-[1.65] sm:leading-[1.75]">
              Whether you are choosing the right learning track, applying for a MERP 500 cohort, or training a product team, our admissions advisors respond with clear, practical guidance.
            </p>

            {/* Mobile inline visual before CTA buttons */}
            <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay">
              <img
                src="/images/studio-mentorship.jpg"
                alt="MERP Academy admissions advisor and learner in the studio"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <Button
                type="button"
                onClick={scrollToForm}
                variant="primary"
                size="large"
                iconRight={ArrowRight}
                className="w-full sm:w-auto"
              >
                Send an Inquiry
              </Button>
              <Button
                to="/courses"
                variant="secondary"
                size="large"
                icon={Compass}
                className="w-full sm:w-auto"
              >
                Explore Courses
              </Button>
            </div>
          </Reveal>

          <Parallax speed={-0.08} className="hidden lg:block lg:col-span-6">
            <Reveal delay={120}>
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-2.5 translate-y-3 rounded-2xl bg-brand-subtle border border-line"
                />
                <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay">
                  <img
                    src="/images/studio-mentorship.jpg"
                    alt="MERP Academy admissions advisor and learner in the studio"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-1">
                    <p className="text-caption uppercase tracking-widest text-white/75">
                      Direct Advisory · Mon–Sat
                    </p>
                    <p className="font-display font-bold text-h2 text-white">
                      Personal guidance from practicing studio leads.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </Parallax>
        </div>
      </section>

      {/* Main Contact Desk — Direct Channels + Interactive Inquiry Form */}
      <section id="contact-form" className="bg-surface border-b border-line py-14 sm:py-24 lg:py-28 scroll-mt-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
                Direct Channels
              </p>
              <h2 className="font-display font-bold text-display-lg sm:text-[40px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
                Reach the right desk,{' '}
                <span className="font-serif italic font-normal text-fg-brand">faster</span>.
              </h2>
              <p className="text-body-md text-fg-secondary leading-[1.7]">
                Every message submitted here creates a tracked support ticket routed straight to our admissions and studio team.
              </p>
            </div>

            <div className="space-y-3.5">
              {DIRECT_CHANNELS.map((channel) => {
                const Icon = channel.icon;
                return (
                  <div
                    key={channel.eyebrow}
                    className="rounded-2xl border border-line bg-canvas p-5 transition-colors hover:border-line-strong"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-brand-subtle text-fg-brand flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0 space-y-1">
                        <p className="text-caption uppercase tracking-wider text-fg-tertiary font-semibold">
                          {channel.eyebrow}
                        </p>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="inline-flex items-center gap-1.5 text-body-md font-semibold text-fg hover:text-fg-brand transition-colors break-all"
                          >
                            <span>{channel.title}</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" />
                          </a>
                        ) : (
                          <p className="text-body-md font-semibold text-fg">{channel.title}</p>
                        )}
                        <p className="text-body-sm text-fg-secondary leading-relaxed">
                          {channel.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick self-service links */}
            <div className="rounded-2xl border border-line bg-canvas p-5 space-y-3">
              <div className="flex items-center gap-2 text-label-md font-semibold text-fg">
                <MessageSquare className="w-4 h-4 text-fg-brand" />
                <span>Quick Self-Service</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-label-sm text-fg-secondary hover:text-fg hover:border-line-strong transition-colors"
                >
                  Browse All Courses <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/merp500"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-label-sm text-fg-secondary hover:text-fg hover:border-line-strong transition-colors"
                >
                  MERP 500 Cohort <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/verify"
                  className="inline-flex items-center gap-1 rounded-full border border-line bg-surface px-3.5 py-1.5 text-label-sm text-fg-secondary hover:text-fg hover:border-line-strong transition-colors"
                >
                  Verify Certificate <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Inquiry Composer */}
          <Reveal delay={100} className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-8 lg:p-10 shadow-overlay">
              {submitted ? (
                <div className="py-6 sm:py-10 space-y-6">
                  <div className="w-12 h-12 rounded-2xl bg-brand-subtle text-fg-brand flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
                      Inquiry Confirmed
                    </p>
                    <h3 className="font-display font-bold text-h2 sm:text-h1 text-fg">
                      Thank you, {submitted.name}.
                    </h3>
                    <p className="text-body-md text-fg-secondary leading-relaxed">
                      Your message regarding <span className="font-semibold text-fg">{submitted.topic}</span> has been logged. An advisor will reply to <span className="font-semibold text-fg">{submitted.email}</span> within 4 business hours.
                    </p>
                  </div>

                  <div className="rounded-xl border border-line bg-surface p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-caption uppercase tracking-wider text-fg-tertiary">
                        Ticket Reference
                      </p>
                      <p className="font-mono text-body-md font-semibold text-fg">
                        {submitted.ticketNumber}
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      size="medium"
                      onClick={() => setSubmitted(null)}
                    >
                      Send another inquiry
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="space-y-1.5 pb-4 border-b border-line-subtle">
                    <h3 className="font-display font-bold text-h2 text-fg">
                      Send us a message
                    </h3>
                    <p className="text-body-sm text-fg-secondary">
                      Select a topic below so we can route your request to the right specialist.
                    </p>
                  </div>

                  {/* Topic Selector Pills */}
                  <div className="space-y-2">
                    <span className="block text-label-md text-fg">How can we help?</span>
                    <div className="flex flex-wrap gap-2">
                      {INQUIRY_TOPICS.map((item) => {
                        const selected = item.id === topic;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTopic(item.id)}
                            className={cn(
                              'rounded-full px-3.5 py-2 text-label-sm font-medium border transition-all duration-200',
                              selected
                                ? 'bg-brand text-white border-brand shadow-sm'
                                : 'bg-surface text-fg-secondary border-line hover:text-fg hover:border-line-strong',
                            )}
                          >
                            {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <TextInput
                      label="Full Name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      error={errors.name}
                      placeholder="Ada Lovelace"
                      required
                    />
                    <TextInput
                      label="Email Address"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      error={errors.email}
                      placeholder="ada@company.com"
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
                    <TextInput
                      label="Organization / Role"
                      optional
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="Product Designer, Acme Ltd"
                    />
                  </div>

                  <TextArea
                    label="Message"
                    rows={5}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    error={errors.message}
                    placeholder={activeTopic.placeholder}
                    required
                  />

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-caption text-fg-tertiary">
                      By submitting, you agree to our{' '}
                      <Link to="/privacy" className="text-fg-secondary underline hover:text-fg">
                        Privacy Policy
                      </Link>
                      .
                    </p>
                    <Button
                      type="submit"
                      variant="primary"
                      size="large"
                      iconRight={Send}
                      loading={submitting}
                      className="w-full sm:w-auto"
                    >
                      Send Inquiry
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
