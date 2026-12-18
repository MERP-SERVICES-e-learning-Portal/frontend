import { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { cn } from '@/lib/utils';

const SPRINT_WEEKS = [
  {
    id: 'week-1',
    label: 'Week 01',
    title: 'Foundations & Architecture',
    detail: 'Core mental models, studio tooling setup, and your first scoped project brief.',
    deliverable: 'Project brief & initial system architecture',
  },
  {
    id: 'week-2',
    label: 'Week 02',
    title: 'Deep Studio Execution',
    detail: 'Hands-on sprints building real interfaces, backend APIs, or brand systems.',
    deliverable: 'Working prototype or live feature branch',
  },
  {
    id: 'week-3',
    label: 'Week 03',
    title: 'Mentor Critique & Polish',
    detail: 'Direct feedback from senior practitioners—refining UX, code quality, and edge cases.',
    deliverable: 'Reviewed & production-hardened build',
  },
  {
    id: 'week-4',
    label: 'Week 04',
    title: 'Capstone & Credential',
    detail: 'Final studio demo day and an employer-verifiable completion certificate.',
    deliverable: 'Published case study & verified credential',
  },
];

export function Merp500BandSection({ onCtaClick }: { onCtaClick?: () => void } = {}) {
  const { data: siteConfig } = useSiteConfig();
  const cms = siteConfig?.merp500;
  const sprintWeeks = cms?.sprintWeeks?.length ? cms.sprintWeeks : SPRINT_WEEKS;
  const [activeWeek, setActiveWeek] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveWeek((i) => (i + 1) % sprintWeeks.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [paused, activeWeek, sprintWeeks.length]);

  const roadmapCard = (
    <Reveal delay={100}>
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="rounded-2xl border border-white/15 bg-[#1B0C17]/95 backdrop-blur-sm overflow-hidden shadow-overlay"
      >
        <div className="px-5 sm:px-7 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 bg-white/[0.02]">
          <span className="text-caption uppercase tracking-widest text-white/60 font-medium">
            Sprint Roadmap
          </span>
          <div className="flex items-center gap-1.5">
            {sprintWeeks.map((w, idx) => (
              <button
                key={w.id}
                type="button"
                onClick={() => setActiveWeek(idx)}
                aria-label={`Select ${w.label}`}
                className={cn(
                  'h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                  idx === activeWeek ? 'w-6 bg-[#DCC921]' : 'w-2 bg-white/25 hover:bg-white/45',
                )}
              />
            ))}
          </div>
        </div>

        <div className="divide-y divide-white/10">
          {sprintWeeks.map((item, idx) => {
            const isActive = idx === activeWeek;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveWeek(idx)}
                className={cn(
                  'w-full text-left px-5 sm:px-7 py-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] flex items-start gap-4 sm:gap-6 relative',
                  isActive ? 'bg-white/[0.06]' : 'hover:bg-white/[0.03] opacity-80 hover:opacity-100',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute left-0 top-0 bottom-0 w-[3px] bg-[#DCC921] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] origin-top',
                    isActive ? 'scale-y-100' : 'scale-y-0',
                  )}
                />

                <span
                  className={cn(
                    'font-mono text-label-md pt-0.5 shrink-0 transition-colors duration-300',
                    isActive ? 'text-[#DCC921] font-semibold' : 'text-white/45',
                  )}
                >
                  {item.label}
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <h3 className="font-display font-semibold text-h3 text-white">
                    {item.title}
                  </h3>

                  <p className="text-body-md text-white/75 leading-relaxed">
                    {item.detail}
                  </p>

                  <div
                    className={cn(
                      'grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]',
                      isActive ? 'grid-rows-[1fr] opacity-100 pt-2' : 'grid-rows-[0fr] opacity-0 pt-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 text-caption text-[#FFCCF4] font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DCC921] shrink-0" />
                        <span>Outcome: {item.deliverable}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Reveal>
  );

  return (
    <section className="bg-[#24101F] text-white border-b border-white/10 py-12 sm:py-24 lg:py-32 relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Narrative (+ Mobile Sprint Roadmap before buttons) */}
        <Reveal className="lg:col-span-5 space-y-6">
          <p className="text-caption uppercase tracking-[0.22em] text-[#DCC921] font-semibold">
            {cms?.eyebrow ?? 'MERP 500 Initiative'}
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-white">
            {cms?.headlinePrefix ?? 'Training 500 builders through'}{' '}
            <span className="font-serif italic font-normal text-[#FFCCF4]">
              {cms?.headlineAccent ?? '4-week'}
            </span>{' '}
            {cms?.headlineSuffix ?? 'intensive sprints.'}
          </h2>
          <p className="text-body-lg text-white/75 leading-[1.75]">
            {cms?.description ??
              'An accelerated cohort built to take committed learners from fundamentals to portfolio-ready execution alongside practicing mentors.'}
          </p>

          <div className="lg:hidden">{roadmapCard}</div>

          <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            {onCtaClick ? (
              <Button
                type="button"
                onClick={onCtaClick}
                variant="highlight"
                size="large"
                iconRight={ArrowRight}
                className="w-full sm:w-auto"
              >
                {cms?.ctaLabel ?? 'Apply for MERP 500'}
              </Button>
            ) : (
              <Button to="/merp500" variant="highlight" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
                {cms?.ctaLabel ?? 'Join MERP 500'}
              </Button>
            )}
            <Button
              to="/courses"
              variant="ghost"
              size="large"
              className="w-full sm:w-auto !text-white !border-white/25 hover:!bg-white/10 hover:!border-white/40"
            >
              View Tracks
            </Button>
          </div>
        </Reveal>

        {/* Right: Desktop 4-Week Sprint Roadmap */}
        <div className="hidden lg:block lg:col-span-7">{roadmapCard}</div>
      </div>
    </section>
  );
}
