import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui';
import { FAQ_ITEMS, TESTIMONIALS } from '@/data/catalog';
import { CourseCard } from '@/features/public/components/CourseCard';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { formatNGN } from '@/lib/format';
import { cn } from '@/lib/utils';

const METHODOLOGY = [
  {
    index: '01',
    title: 'Real studio briefs, not passive playlists',
    body: 'Every week opens with a scoped product or engineering brief modeled on commercial team workflows.',
  },
  {
    index: '02',
    title: 'Structured mentor critiques',
    body: 'Submit Figma files, pull requests, and case studies for line-by-line rubric feedback from practitioners.',
  },
  {
    index: '03',
    title: 'Portfolio-grade capstones',
    body: 'Graduate with shipped work—live web applications, design systems, and documented product case studies.',
  },
  {
    index: '04',
    title: 'Cryptographically verified credentials',
    body: 'Every graduate earns a tamper-proof certificate employers can verify instantaneously on /verify.',
  },
];

export default function HomePage() {
  const { data: courses } = usePublishedCourses();
  const [heroIdx, setHeroIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const heroTracks = courses.slice(0, 3);
  const activeHero = heroTracks[heroIdx] ?? courses[0];
  const flagship = courses[0];
  const gridCourses = courses.slice(1, 7);

  return (
    <div className="pb-24">
      {/* Editorial Hero */}
      <section className="border-b border-line bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-7">
            <Link
              to="/merp500"
              className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-line bg-surface text-label-sm text-fg-secondary hover:border-line-strong transition-colors"
            >
              <span className="w-2 h-2 rounded-full bg-fg-success" />
              <span>MERP 500 Cohort · Applications open</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-fg-tertiary" />
            </Link>

            <h1 className="font-display text-[40px] leading-[1.06] sm:text-[56px] tracking-[-0.03em] text-fg">
              Build craft that{' '}
              <span className="font-serif italic font-normal text-fg-brand">ships</span>
              —from design systems to production code.
            </h1>

            <p className="text-body-lg text-fg-secondary max-w-[520px] leading-relaxed">
              Mentor-led cohorts in UI/UX, software engineering, and brand design—engineered around weekly critiques and verifiable outcomes.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
                Explore Career Tracks
              </Button>
              <Button to="/verify" variant="secondary" size="large">
                Verify a Credential
              </Button>
            </div>

            <div className="pt-4 border-t border-line-subtle flex flex-wrap items-center gap-x-8 gap-y-2 text-caption text-fg-tertiary">
              <span>12–16 week structured cohorts</span>
              <span>·</span>
              <span>Paystack instant enrollment</span>
              <span>·</span>
              <span>500+ MERP 500 target fellows</span>
            </div>
          </div>

          {/* Interactive Track Canvas */}
          <div className="lg:col-span-6">
            {activeHero && (
              <div className="rounded-2xl border border-line bg-surface p-3 sm:p-4 shadow-float space-y-3">
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {heroTracks.map((track, i) => (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => setHeroIdx(i)}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-label-sm whitespace-nowrap transition-colors',
                        i === heroIdx
                          ? 'bg-canvas text-fg font-semibold shadow-sm border border-line'
                          : 'text-fg-secondary hover:text-fg',
                      )}
                    >
                      {track.title}
                    </button>
                  ))}
                </div>

                <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-subtle border border-line-subtle">
                  {activeHero.thumbnailUrl && (
                    <img
                      src={activeHero.thumbnailUrl}
                      alt={activeHero.title}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-caption uppercase tracking-widest text-white/75">
                        {activeHero.category ?? 'Career Track'} · {activeHero.durationLabel ?? '12 weeks'}
                      </p>
                      <p className="font-display text-h2 text-white">{activeHero.title}</p>
                    </div>
                    <Link
                      to={`/courses/${activeHero.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-neutral-950 text-label-sm font-semibold hover:bg-white/90 transition-colors shrink-0"
                    >
                      <span>{activeHero.priceNaira > 0 ? formatNGN(activeHero.priceNaira) : 'Free'} · Syllabus</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Studio Methodology — Sticky Split */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-4">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Methodology</p>
          <h2 className="font-display text-display-lg text-fg leading-[1.1]">
            How a cohort turns theory into{' '}
            <span className="font-serif italic font-normal text-fg-brand">shipped</span> work.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-relaxed">
            No endless passive videos. Every track follows a disciplined weekly cadence built around studio deliverables.
          </p>
        </div>

        <div className="lg:col-span-7 divide-y divide-line border-t border-b border-line">
          {METHODOLOGY.map((step) => (
            <div key={step.index} className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start">
              <span className="sm:col-span-2 font-mono text-label-md text-fg-brand">{step.index}</span>
              <div className="sm:col-span-10 space-y-1.5">
                <h3 className="font-display text-h3 text-fg">{step.title}</h3>
                <p className="text-body-md text-fg-secondary leading-relaxed">{step.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Flagship + Career Tracks */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-line pb-6">
          <div className="space-y-1.5">
            <p className="text-caption uppercase tracking-widest text-fg-brand">Curriculum</p>
            <h2 className="font-display text-h1 text-fg">Career Tracks</h2>
          </div>
          <Button to="/courses" variant="secondary" size="small" iconRight={ArrowUpRight}>
            View full catalogue
          </Button>
        </div>

        {flagship && (
          <div className="rounded-2xl border border-line bg-canvas overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-subtle">
              {flagship.thumbnailUrl && (
                <img
                  src={flagship.thumbnailUrl}
                  alt={flagship.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-caption uppercase tracking-widest text-fg-brand">
                  <span>Flagship Track</span>
                  <span>·</span>
                  <span>{flagship.durationLabel ?? '12 weeks'}</span>
                </div>
                <h3 className="font-display text-h1 text-fg">{flagship.title}</h3>
                <p className="text-body-lg text-fg-secondary leading-relaxed">
                  {flagship.subtitle ?? flagship.description}
                </p>
                {flagship.outcomes && flagship.outcomes.length > 0 && (
                  <ul className="space-y-2 pt-2">
                    {flagship.outcomes.slice(0, 3).map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-body-md text-fg-secondary">
                        <Check className="w-4 h-4 text-fg-success shrink-0 mt-0.5" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-line-subtle">
                <div>
                  <p className="text-caption text-fg-tertiary">Tuition</p>
                  <p className="font-display text-h2 text-fg">
                    {flagship.priceNaira > 0 ? formatNGN(flagship.priceNaira) : 'Free'}
                  </p>
                </div>
                <Button to={`/courses/${flagship.id}`} variant="primary" iconRight={ArrowRight}>
                  Inspect Syllabus
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* MERP 500 Dark Plum Editorial Band */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24">
        <div className="rounded-2xl bg-[#24101F] text-white p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full bg-[#671355]/50 blur-3xl pointer-events-none" />
          <div className="lg:col-span-7 space-y-5 relative">
            <p className="text-caption uppercase tracking-widest text-[#DCC921]">
              MERP 500 Initiative
            </p>
            <h2 className="font-display text-display-lg text-white leading-[1.1]">
              Training 500 builders through{' '}
              <span className="font-serif italic font-normal text-[#FFCCF4]">4-week</span>{' '}
              intensive sprints.
            </h2>
            <p className="text-body-lg text-white/75 max-w-[540px] leading-relaxed">
              An accelerated cohort program designed to take committed learners from fundamentals to portfolio-ready commercial execution.
            </p>
            <div className="pt-2">
              <Button to="/merp500" variant="highlight" size="large" iconRight={ArrowRight}>
                Explore MERP 500
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3 relative">
            {[
              { label: 'Sprint Cadence', value: '4 Weeks' },
              { label: 'Target Fellows', value: '500+' },
              { label: 'Weekly Reviews', value: 'Live Critiques' },
              { label: 'Graduation', value: 'Verified Hash' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-xl border border-white/10 bg-white/5 p-4">
                <p className="text-caption text-white/60">{stat.label}</p>
                <p className="font-display text-h3 text-white mt-1">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Alumni Voices */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 space-y-8">
        <div className="space-y-1.5 border-b border-line pb-6">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Alumni</p>
          <h2 className="font-display text-h1 text-fg">Outcomes from past cohorts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-line bg-canvas p-6 flex flex-col justify-between gap-6"
            >
              <p className="text-body-md text-fg-secondary leading-relaxed">“{item.quote}”</p>
              <div className="pt-4 border-t border-line-subtle">
                <p className="text-title-md text-fg">{item.name}</p>
                <p className="text-caption text-fg-tertiary">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[840px] mx-auto px-4 sm:px-6 pt-24 space-y-8">
        <div className="space-y-1.5 text-center">
          <p className="text-caption uppercase tracking-widest text-fg-brand">FAQ</p>
          <h2 className="font-display text-h1 text-fg">Common questions</h2>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {FAQ_ITEMS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                >
                  <span className="text-title-lg text-fg">{faq.question}</span>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-fg-tertiary shrink-0 transition-transform',
                      isOpen && 'rotate-180 text-fg',
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-body-md text-fg-secondary leading-relaxed">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
