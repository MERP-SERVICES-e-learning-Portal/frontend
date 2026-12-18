import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Award, CheckCircle2, Code2, Layers, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui';
import { Parallax, Reveal } from '@/components/shared/Motion';
import type { Course } from '@/lib/api';
import { formatNGN } from '@/lib/format';
import { cn } from '@/lib/utils';

type PreviewTab = 'tracks' | 'critique' | 'credential';

export function HeroSection({ courses }: { courses: Course[] }) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('tracks');
  const [selectedIdx, setSelectedIdx] = useState(0);

  const featured = courses.slice(0, 3);
  const currentCourse = featured[selectedIdx] ?? courses[0];

  return (
    <section className="relative border-b border-line bg-canvas overflow-hidden">
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 pt-14 pb-20 sm:pt-20 sm:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Editorial Copy */}
        <Reveal className="lg:col-span-6 space-y-7">
          <Link
            to="/merp500"
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-line bg-surface text-label-sm text-fg-secondary hover:border-line-strong transition-colors"
          >
            <span className="w-2 h-2 rounded-full bg-fg-success animate-pulse" />
            <span>MERP 500 Cohort · Now Enrolling</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-fg-tertiary" />
          </Link>

          <h1 className="font-display text-[40px] leading-[1.05] sm:text-[56px] tracking-[-0.03em] text-fg">
            Build craft that{' '}
            <span className="font-serif italic font-normal text-fg-brand">ships</span>
            —from design systems to production code.
          </h1>

          <p className="text-body-lg text-fg-secondary max-w-[520px] leading-relaxed">
            Mentor-led cohorts in UI/UX design, software engineering, and brand systems—built around weekly studio critiques and cryptographically verified credentials.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
              Explore Career Tracks
            </Button>
            <Button to="/verify" variant="secondary" size="large">
              Verify a Credential
            </Button>
          </div>

          <div className="pt-5 border-t border-line-subtle grid grid-cols-3 gap-4 max-w-[460px]">
            <div>
              <p className="font-display text-h3 text-fg">12–16 wks</p>
              <p className="text-caption text-fg-tertiary">Cohort duration</p>
            </div>
            <div>
              <p className="font-display text-h3 text-fg">Weekly</p>
              <p className="text-caption text-fg-tertiary">Mentor critiques</p>
            </div>
            <div>
              <p className="font-display text-h3 text-fg">Verified</p>
              <p className="text-caption text-fg-tertiary">Hash credentials</p>
            </div>
          </div>
        </Reveal>

        {/* Right: Interactive Academy Workspace Preview with subtle parallax */}
        <Parallax speed={-0.08} className="lg:col-span-6">
          <Reveal delay={120}>
          <div className="rounded-2xl border border-line bg-surface shadow-float overflow-hidden">
            {/* Window Header & Mode Switcher */}
            <div className="px-4 py-3 border-b border-line bg-canvas flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
                <span className="w-2.5 h-2.5 rounded-full bg-line-strong" />
              </div>

              <div className="flex items-center gap-1 rounded-lg bg-subtle p-1">
                {(
                  [
                    { id: 'tracks', label: 'Tracks', icon: Layers },
                    { id: 'critique', label: 'Critique', icon: Code2 },
                    { id: 'credential', label: 'Credential', icon: Award },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-caption font-medium transition-all',
                        activeTab === tab.id
                          ? 'bg-canvas text-fg shadow-sm'
                          : 'text-fg-secondary hover:text-fg',
                      )}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preview Body */}
            <div className="p-4 sm:p-5 space-y-4">
              {activeTab === 'tracks' && currentCourse && (
                <>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {featured.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-label-sm whitespace-nowrap border transition-colors',
                          idx === selectedIdx
                            ? 'bg-canvas border-line-strong text-fg font-semibold shadow-sm'
                            : 'border-transparent text-fg-secondary hover:text-fg',
                        )}
                      >
                        {item.title}
                      </button>
                    ))}
                  </div>

                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-subtle border border-line-subtle">
                    {currentCourse.thumbnailUrl && (
                      <img
                        src={currentCourse.thumbnailUrl}
                        alt={currentCourse.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="space-y-1">
                        <p className="text-caption uppercase tracking-widest text-white/75">
                          {currentCourse.category ?? 'Track'} · {currentCourse.durationLabel ?? '12 weeks'}
                        </p>
                        <p className="font-display text-h2 text-white">{currentCourse.title}</p>
                      </div>
                      <Link
                        to={`/courses/${currentCourse.id}`}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-neutral-950 text-label-sm font-semibold hover:bg-white/90 transition-colors shrink-0"
                      >
                        <span>
                          {currentCourse.priceNaira > 0 ? formatNGN(currentCourse.priceNaira) : 'Free'} · Syllabus
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'critique' && (
                <div className="rounded-xl border border-line bg-canvas p-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-label-sm text-fg-brand font-medium">
                      <Sparkles className="w-4 h-4" />
                      Weekly Studio Rubric
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-tint-success text-fg-success text-caption font-medium">
                      Approved · 94/100
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="font-display text-h3 text-fg">Unit 04: Design Tokens & Component API</p>
                    <p className="text-body-md text-fg-secondary">
                      Submitted Figma library + React implementation for responsive checkout flow.
                    </p>
                  </div>
                  <div className="rounded-lg bg-surface border border-line-subtle p-3.5 space-y-2 text-body-md text-fg-secondary">
                    <p className="text-caption font-semibold uppercase tracking-wider text-fg-tertiary">
                      Mentor Feedback
                    </p>
                    <p>
                      “Strong contrast ratios across dark and light tokens. Next step: extract the sticky summary card into a reusable layout slot.”
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'credential' && (
                <div className="rounded-xl border border-line bg-[#24101F] text-white p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <span className="text-caption uppercase tracking-widest text-[#DCC921]">
                      MERP Verified Credential
                    </span>
                    <span className="inline-flex items-center gap-1 text-caption text-[#4CC38A]">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Authentic
                    </span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-caption text-white/60">Awarded to</p>
                    <p className="font-display text-h2 text-white">Collins Nweke</p>
                    <p className="text-body-md text-white/80">UI/UX Product Design Cohort</p>
                  </div>
                  <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
                    <code className="text-caption text-white/70 font-mono">hash: merp_9f8a2b4c...</code>
                    <Link
                      to="/verify"
                      className="text-label-sm text-[#FFCCF4] hover:underline inline-flex items-center gap-1"
                    >
                      Verify portal <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
