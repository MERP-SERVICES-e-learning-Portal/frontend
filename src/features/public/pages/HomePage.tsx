import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  Code2,
  Layers,
  Sparkles,
  Users,
} from 'lucide-react';
import { Badge, Button, Card, SectionHeader } from '@/components/ui';
import { coursesApi } from '@/lib/api';
import { FAQ_ITEMS, FALLBACK_COURSES, TESTIMONIALS } from '@/data/catalog';
import { CourseCard } from '@/features/public/components/CourseCard';

const PILLARS = [
  {
    icon: Layers,
    title: 'Studio-Grade Curriculum',
    description: 'Progressive weekly units engineered around real product briefs rather than passive video playlists.',
  },
  {
    icon: Code2,
    title: 'Hands-On Assessments',
    description: 'Every module culminates in practical deliverables reviewed with structured rubric feedback.',
  },
  {
    icon: Users,
    title: 'Live Cohort Mentorship',
    description: 'Learn alongside ambitious peers with direct guidance from practicing designers and engineers.',
  },
  {
    icon: Award,
    title: 'Verifiable Credentials',
    description: 'Graduate with a cryptographically hashed certificate employers can verify in one click.',
  },
];

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { data: courses } = useQuery({
    queryKey: ['public-courses'],
    queryFn: async () => {
      try {
        const res = await coursesApi.list({ status: 'PUBLISHED' });
        return res.length > 0 ? res : FALLBACK_COURSES;
      } catch {
        return FALLBACK_COURSES;
      }
    },
    initialData: FALLBACK_COURSES,
  });

  const featuredCourses = courses.slice(0, 6);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero */}
      <section className="border-b border-line bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <Badge tone="brand" icon={Sparkles}>
              MERP 500 Cohort Open for Enrollment
            </Badge>
            <h1 className="text-display-lg sm:text-display-xl text-fg tracking-tight">
              Build career-defining skills in{' '}
              <span className="text-fg-brand">design & software engineering</span>.
            </h1>
            <p className="text-body-lg text-fg-secondary max-w-[600px] leading-relaxed">
              MERP Academy combines structured cohorts, real-world assessments, and verifiable credentials to take you from fundamentals to job-ready execution.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
                Explore Courses
              </Button>
              <Button to="/merp500" variant="secondary" size="large">
                Join MERP 500 Cohort
              </Button>
            </div>
            <div className="pt-4 flex flex-wrap items-center gap-6 text-label-md text-fg-secondary">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success" />
                Mentor-reviewed projects
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success" />
                Verified certificates
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-fg-success" />
                Paystack instant access
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Card className="p-6 sm:p-8 space-y-6 bg-surface">
              <div className="space-y-2">
                <p className="text-label-sm uppercase tracking-wider text-fg-brand">Platform Snapshot</p>
                <h2 className="text-h2 text-fg">Engineered for measurable outcomes</h2>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg border border-line bg-canvas p-4">
                  <p className="text-kpi text-fg">500+</p>
                  <p className="text-caption text-fg-secondary mt-1">MERP 500 target fellows</p>
                </div>
                <div className="rounded-lg border border-line bg-canvas p-4">
                  <p className="text-kpi text-fg">6+</p>
                  <p className="text-caption text-fg-secondary mt-1">Specialized career tracks</p>
                </div>
                <div className="rounded-lg border border-line bg-canvas p-4">
                  <p className="text-kpi text-fg">4 wks</p>
                  <p className="text-caption text-fg-secondary mt-1">Intensive sprint cohorts</p>
                </div>
                <div className="rounded-lg border border-line bg-canvas p-4">
                  <p className="text-kpi text-fg">100%</p>
                  <p className="text-caption text-fg-secondary mt-1">Verifiable certificates</p>
                </div>
              </div>
              <Button to="/verify" variant="secondary" className="w-full" iconRight={ArrowRight}>
                Verify a Graduate Certificate
              </Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Value Pillars */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        <SectionHeader
          title="Why learners choose MERP Academy"
          subtitle="A disciplined learning environment built around execution, feedback, and proof of skill."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Card key={pillar.title} className="space-y-3">
                <div className="w-10 h-10 rounded-lg bg-brand-subtle text-fg-brand flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-title-lg text-fg">{pillar.title}</h3>
                <p className="text-body-md text-fg-secondary leading-relaxed">{pillar.description}</p>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Featured Courses */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        <SectionHeader
          title="Featured Career Tracks"
          subtitle="Choose a structured track and start building portfolio-grade work."
          action={
            <Button to="/courses" variant="secondary" size="small" iconRight={ArrowRight}>
              View all courses
            </Button>
          }
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* MERP 500 Banner */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <Card className="bg-brand text-fg-onbrand border-none p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-3 max-w-[660px]">
            <Badge tone="highlight">Accelerated Initiative</Badge>
            <h2 className="text-h1 text-fg-onbrand">MERP 500: Training 500 Future Tech Professionals</h2>
            <p className="text-body-lg text-white/85">
              Intensive 4-week structured cohorts with hands-on mentorship, capstone projects, and career readiness.
            </p>
          </div>
          <Button to="/merp500" variant="highlight" size="large" iconRight={ArrowRight}>
            Explore MERP 500
          </Button>
        </Card>
      </section>

      {/* Testimonials */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
        <SectionHeader
          title="Trusted by ambitious graduates"
          subtitle="Hear from alumni who built real skills and launched client & product careers."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <Card key={item.name} className="flex flex-col justify-between gap-4">
              <p className="text-body-md text-fg-secondary leading-relaxed">“{item.quote}”</p>
              <div className="pt-3 border-t border-line-subtle">
                <p className="text-title-md text-fg">{item.name}</p>
                <p className="text-caption text-fg-tertiary">{item.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[880px] mx-auto px-4 sm:px-6 space-y-6">
        <SectionHeader
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about enrollment, cohorts, and certificates."
        />
        <div className="space-y-3">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Card key={faq.question} padded={false} className="overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-surface transition-colors"
                >
                  <span className="text-title-md text-fg">{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-fg-tertiary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 text-body-md text-fg-secondary border-t border-line-subtle pt-3">
                    {faq.answer}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
