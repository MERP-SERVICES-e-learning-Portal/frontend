import { useEffect, useMemo, useState, type FormEvent, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { Button } from '@/components/ui';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import type { Course, SiteConfigData } from '@/lib/api';
import { cn } from '@/lib/utils';

const STUDIO_COVERS = [
  '/images/course-section1-uiux.png',
  '/images/course-section1-frontend.jpeg',
  '/images/course-section1-graphics.png',
];

const DEFAULT_DISCIPLINES: SiteConfigData['hero']['disciplines'] = [
  {
    label: 'Product Design',
    badge: '6 Modules · Figma Systems',
    outcome: 'Ship 3 end-to-end product case studies',
    description:
      'Go from user research and scalable Figma design systems to interactive prototypes—reviewed weekly by senior product designers.',
  },
  {
    label: 'Software Engineering',
    badge: '8 Modules · React & TypeScript',
    outcome: 'Deploy production full-stack web apps',
    description:
      'Architect type-safe React, TypeScript, and Node.js applications from first principles to production—backed by weekly code reviews.',
  },
  {
    label: 'Brand Systems',
    badge: '6 Modules · Visual Identity',
    outcome: 'Deliver commercial brand guidelines',
    description:
      'Craft memorable visual identities, editorial typography, and commercial campaign systems that help modern brands stand out.',
  },
];

export function HeroSection({
  courses,
  isLoading = false,
}: {
  courses: Course[];
  isLoading?: boolean;
}) {
  const navigate = useNavigate();
  const { data: siteConfig } = useSiteConfig();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const disciplines =
    siteConfig?.hero?.disciplines && siteConfig.hero.disciplines.length > 0
      ? siteConfig.hero.disciplines
      : DEFAULT_DISCIPLINES;
  const eyebrow = siteConfig?.hero?.eyebrow ?? 'MERP Design & Engineering Academy';

  // Resolve each discipline slide's pinned/unique course without ever duplicating the same course across slides
  const slideItems = useMemo(() => {
    const usedIds = new Set<string>();
    const byPinned = disciplines.map((d) => {
      if (!d.courseId) return undefined;
      const match = courses.find((c) => c.id === d.courseId || c.slug === d.courseId);
      if (match && !usedIds.has(match.id)) {
        usedIds.add(match.id);
        return match;
      }
      return undefined;
    });

    const remaining = courses.filter((c) => !usedIds.has(c.id));
    let remIdx = 0;

    return disciplines.map((disc, idx) => {
      const course = byPinned[idx] ?? remaining[remIdx++];
      return {
        key: `${disc.label}-${idx}`,
        discipline: disc,
        course,
        image: course?.thumbnailUrl || STUDIO_COVERS[idx % STUDIO_COVERS.length],
        eyebrow: course
          ? `${course.category ?? 'Career Track'} · ${course.durationLabel ?? course.level ?? 'Cohort'}`
          : disc.badge,
        title: course?.title ?? disc.label,
        href: course
          ? `/courses/${encodeURIComponent(course.slug || course.id)}`
          : `/courses?q=${encodeURIComponent(disc.label)}`,
        ctaLabel: course ? 'View Syllabus' : 'Explore Track',
        pillLabel: course?.title ?? disc.label,
      };
    });
  }, [courses, disciplines]);

  const currentSlide = slideItems[activeIdx] ?? slideItems[0];
  const currentDiscipline = currentSlide.discipline;

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % disciplines.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, activeIdx, disciplines.length]);

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/courses?q=${encodeURIComponent(q)}` : '/courses');
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 9,
      ry: (px - 0.5) * 11,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const resetTilt = () => {
    setPaused(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <section className="relative border-b border-line bg-canvas overflow-hidden lg:min-h-[90vh] flex items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-brand-subtle opacity-60 blur-3xl"
      />

      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-28 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 xl:gap-20 items-center">
        {/* Left: Synced Editorial Copy + Course Search */}
        <Reveal className="lg:col-span-6 space-y-5 sm:space-y-7">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            {eyebrow}
          </p>

          <h1 className="font-display font-bold text-[32px] leading-[1.1] sm:text-[46px] md:text-[52px] xl:text-[58px] tracking-[-0.03em] text-fg">
            Master{' '}
            <span
              key={`title-${activeIdx}`}
              className="inline-block font-serif italic font-normal text-fg-brand merp-word-in"
            >
              {currentDiscipline.label}
            </span>
            <br />
            with mentor-led cohorts.
          </h1>

          <p
            key={`desc-${activeIdx}`}
            className="text-body-md sm:text-body-lg text-fg-secondary max-w-[520px] leading-[1.65] sm:leading-[1.7] merp-word-in"
          >
            {currentDiscipline.description}
          </p>

          <form onSubmit={handleSearch} className="max-w-[520px]">
            <div className="flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-xl border border-line bg-surface shadow-sm focus-within:border-line-focus focus-within:shadow-focus transition-all">
              <Search className="w-4 h-4 text-fg-tertiary ml-2.5 sm:ml-3 shrink-0" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses (UI/UX, React)..."
                aria-label="Search courses"
                className="min-w-0 flex-1 bg-transparent text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none py-2 px-1"
              />
              <button
                type="submit"
                className="h-9 sm:h-10 px-3.5 sm:px-4 rounded-lg bg-action-primary text-fg-onbrand text-label-sm sm:text-label-md font-medium hover:bg-action-primary-hover transition-colors shrink-0"
              >
                Search
              </button>
            </div>
          </form>

          <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
              Explore Tracks
            </Button>
            <Button to="/verify" variant="secondary" size="large" icon={ShieldCheck} className="w-full sm:w-auto">
              Verify Credential
            </Button>
          </div>
        </Reveal>

        {/* Right: 3D Layered Interactive Stage */}
        <Parallax speed={-0.08} className="lg:col-span-6">
          <Reveal delay={120}>
            {isLoading && courses.length === 0 ? (
              <div className="aspect-[4/3] sm:aspect-[16/11] rounded-2xl border border-line bg-subtle animate-pulse" />
            ) : (
              <div className="space-y-4">
                <div
                  onMouseEnter={() => setPaused(true)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={resetTilt}
                  className="relative"
                  style={{ perspective: '1200px' }}
                >
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `rotateX(${(tilt.rx * 0.45).toFixed(2)}deg) rotateY(${(tilt.ry * 0.45).toFixed(2)}deg) translate3d(10px, 12px, -30px)`,
                    }}
                    className="hidden sm:block absolute inset-0 rounded-2xl bg-brand-subtle border border-line transition-transform duration-300"
                  />

                  <div
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
                      transition:
                        tilt.rx === 0 && tilt.ry === 0
                          ? 'transform 650ms cubic-bezier(0.22,1,0.36,1)'
                          : 'transform 120ms ease-out',
                    }}
                    className="relative aspect-[4/3] sm:aspect-[16/11] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay will-change-transform"
                  >
                    {slideItems.map((slide, idx) => (
                      <div
                        key={slide.key}
                        className={cn(
                          'absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          idx === activeIdx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0',
                        )}
                      >
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover merp-ken-burns"
                        />
                      </div>
                    ))}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 opacity-45 mix-blend-soft-light"
                      style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.7), transparent 55%)`,
                      }}
                    />

                    <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />

                    <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 z-30">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-caption">
                        <BookOpen className="w-3.5 h-3.5 text-[#DCC921]" />
                        <span>{currentDiscipline.badge}</span>
                      </div>
                    </div>

                    <div
                      key={`outcome-${activeIdx}`}
                      className="hidden sm:flex absolute right-4 top-16 z-30 items-center gap-2 px-3.5 py-2 rounded-xl bg-canvas-blur backdrop-blur-md border border-line shadow-float text-caption text-fg merp-float-slow"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-fg-brand shrink-0" />
                      <span className="font-medium">{currentDiscipline.outcome}</span>
                    </div>

                    <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                      <div key={`card-${activeIdx}`} className="space-y-1 merp-word-in">
                        <p className="text-[11px] sm:text-caption uppercase tracking-widest text-white/75">
                          {currentSlide.eyebrow}
                        </p>
                        <h2 className="font-display font-bold text-h3 sm:text-h2 text-white">
                          {currentSlide.title}
                        </h2>
                      </div>
                      <Link
                        to={currentSlide.href}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white text-[#1A1623] text-label-sm font-semibold hover:bg-white/90 transition-colors shrink-0 shadow-md self-start sm:self-auto"
                      >
                        <span>{currentSlide.ctaLabel}</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  {slideItems.map((slide, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={slide.key}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          'relative overflow-hidden px-3 py-1.5 rounded-full text-caption sm:text-label-sm whitespace-nowrap border transition-all',
                          isActive
                            ? 'bg-brand text-fg-onbrand border-brand font-medium shadow-sm'
                            : 'bg-canvas text-fg-secondary border-line hover:border-line-strong hover:text-fg',
                        )}
                      >
                        <span className="relative z-10">{slide.pillLabel}</span>
                        {isActive && !paused && (
                          <span
                            key={`prog-${activeIdx}`}
                            className="absolute inset-0 bg-white/15 merp-progress-bar"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
