import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import type { Course } from '@/lib/api';
import { cn } from '@/lib/utils';

const DISCIPLINES = [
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

export function HeroSection({ courses }: { courses: Course[] }) {
  const navigate = useNavigate();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState('');
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const featured = courses.slice(0, 3);
  const currentCourse = featured[activeIdx] ?? courses[0];
  const currentDiscipline = DISCIPLINES[activeIdx] ?? DISCIPLINES[0];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((i) => (i + 1) % DISCIPLINES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, activeIdx]);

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
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  const stepTrack = (dir: -1 | 1) => {
    setActiveIdx((i) => (i + dir + DISCIPLINES.length) % DISCIPLINES.length);
  };

  return (
    <section className="relative border-b border-line bg-canvas overflow-hidden lg:min-h-[90vh] flex items-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-brand-subtle opacity-60 blur-3xl"
      />

      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-32 pb-14 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 xl:gap-20 items-center">
        {/* Left: Synced Editorial Copy + Course Search */}
        <Reveal className="lg:col-span-6 space-y-5 sm:space-y-7">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            MERP Design & Engineering Academy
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

          <div className="pt-1 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <Link
              to="/courses"
              className="group inline-flex items-center justify-center gap-2.5 h-11 sm:h-12 px-5 sm:px-6 rounded-xl bg-action-primary text-fg-onbrand font-medium text-label-md sm:text-label-lg shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_8px_20px_rgba(103,19,85,0.24)] hover:bg-action-primary-hover hover:-translate-y-0.5 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_12px_28px_rgba(103,19,85,0.32)] active:translate-y-0 transition-all duration-200"
            >
              <span>Explore Career Tracks</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/verify"
              className="group inline-flex items-center justify-center gap-2 h-11 sm:h-12 px-5 rounded-xl border border-line bg-canvas text-fg font-medium text-label-md sm:text-label-lg shadow-sm hover:border-line-strong hover:bg-surface hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
            >
              <ShieldCheck className="w-4 h-4 text-fg-brand" />
              <span>Verify a Credential</span>
            </Link>
          </div>
        </Reveal>

        {/* Right: 3D Layered Interactive Stage */}
        <Parallax speed={-0.08} className="lg:col-span-6">
          <Reveal delay={120}>
            {currentCourse && (
              <div className="space-y-4">
                <div
                  onMouseMove={handleMouseMove}
                  onMouseLeave={resetTilt}
                  className="relative"
                  style={{ perspective: '1200px' }}
                >
                  {/* Back Depth Layer */}
                  <div
                    aria-hidden="true"
                    style={{
                      transform: `rotateX(${(tilt.rx * 0.45).toFixed(2)}deg) rotateY(${(tilt.ry * 0.45).toFixed(2)}deg) translate3d(10px, 12px, -30px)`,
                    }}
                    className="hidden sm:block absolute inset-0 rounded-2xl bg-brand-subtle border border-line transition-transform duration-300"
                  />

                  {/* Main 3D Stage */}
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
                    {/* Crossfading Ken Burns layers */}
                    {featured.map((course, idx) => (
                      <div
                        key={course.id}
                        className={cn(
                          'absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]',
                          idx === activeIdx ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0',
                        )}
                      >
                        {course.thumbnailUrl && (
                          <img
                            src={course.thumbnailUrl}
                            alt={course.title}
                            className="w-full h-full object-cover merp-ken-burns"
                          />
                        )}
                      </div>
                    ))}

                    {/* Specular 3D Light Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 opacity-45 mix-blend-soft-light"
                      style={{
                        background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.7), transparent 55%)`,
                      }}
                    />

                    <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/85 via-black/30 to-black/25" />

                    {/* Top Interactive Controls Bar */}
                    <div className="absolute top-3.5 inset-x-3.5 sm:top-4 sm:inset-x-4 z-30 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white text-caption">
                        <BookOpen className="w-3.5 h-3.5 text-[#DCC921]" />
                        <span>{currentDiscipline.badge}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => stepTrack(-1)}
                          aria-label="Previous track"
                          className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaused((p) => !p)}
                          aria-label={paused ? 'Resume track preview' : 'Pause track preview'}
                          className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                        >
                          {paused ? <Play className="w-3.5 h-3.5 fill-current" /> : <Pause className="w-3.5 h-3.5" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => stepTrack(1)}
                          aria-label="Next track"
                          className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-white flex items-center justify-center hover:bg-black/75 transition-colors"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Floating 3D Outcome Chip */}
                    <div
                      key={`outcome-${activeIdx}`}
                      className="hidden sm:flex absolute right-4 top-16 z-30 items-center gap-2 px-3.5 py-2 rounded-xl bg-canvas-blur backdrop-blur-md border border-line shadow-float text-caption text-fg merp-float-slow"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-fg-brand shrink-0" />
                      <span className="font-medium">{currentDiscipline.outcome}</span>
                    </div>

                    {/* Bottom Synced Overlay */}
                    <div className="absolute bottom-0 inset-x-0 z-30 p-4 sm:p-6 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-3 sm:gap-4">
                      <div key={`card-${activeIdx}`} className="space-y-1 merp-word-in">
                        <p className="text-[11px] sm:text-caption uppercase tracking-widest text-white/75">
                          {currentCourse.category ?? 'Career Track'} · {currentCourse.durationLabel ?? '12 weeks'}
                        </p>
                        <h2 className="font-display font-bold text-h3 sm:text-h2 text-white">
                          {currentCourse.title}
                        </h2>
                      </div>
                      <Link
                        to={`/courses/${currentCourse.id}`}
                        className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-white text-[#1A1623] text-label-sm font-semibold hover:bg-white/90 transition-colors shrink-0 shadow-md self-start sm:self-auto"
                      >
                        <span>View Syllabus</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Synced Track Selector Pills with Live Progress Bar */}
                <div className="flex items-center justify-center sm:justify-start gap-2 overflow-x-auto no-scrollbar">
                  {featured.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveIdx(idx)}
                        className={cn(
                          'relative overflow-hidden px-3.5 py-1.5 rounded-full text-label-sm whitespace-nowrap border transition-all',
                          isActive
                            ? 'bg-brand text-fg-onbrand border-brand font-medium shadow-sm'
                            : 'bg-canvas text-fg-secondary border-line hover:border-line-strong hover:text-fg',
                        )}
                      >
                        <span className="relative z-10">{item.title}</span>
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
