import { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Course } from '@/lib/api';
import { CourseCard } from '@/features/public/components/CourseCard';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { cn } from '@/lib/utils';

export function TracksSection({ courses }: { courses: Course[] }) {
  const [category, setCategory] = useState('All');

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    courses.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return Array.from(set);
  }, [courses]);

  const visibleCourses = useMemo(() => {
    const list = category === 'All' ? courses : courses.filter((c) => c.category === category);
    return list.slice(0, 3);
  }, [courses, category]);

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-20 sm:pt-24 space-y-16 sm:space-y-20">
      {/* Editorial Story + 3-Photo Bento Collage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        <Reveal className="lg:col-span-5 space-y-6">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            Inside the Academy
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
            Elevate your craft with{' '}
            <span className="font-serif italic font-normal text-fg-brand">studio-grade</span>{' '}
            tech &amp; design tracks.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-[1.7]">
            Joining MERP Academy means learning inside a structured studio environment. Pair weekly mentor critiques with real product briefs so you graduate with shipped work—not just watched videos.
          </p>

          <ul className="space-y-2.5 pt-1 text-body-md text-fg-secondary">
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
              <span>Hands-on studio projects reviewed by practicing leads</span>
            </li>
            <li className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
              <span>Self-paced modules paired with live cohort accountability</span>
            </li>
          </ul>

          <div className="pt-2">
            <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
              Start learning now
            </Button>
          </div>
        </Reveal>

        {/* Asymmetric 3-Photo Bento Collage with MERP Gold Accents */}
        <div className="lg:col-span-7">
          <Reveal delay={100}>
            <div className="grid grid-cols-12 gap-4 sm:gap-5 items-center">
              {/* Left Tall Feature Frame */}
              <div className="col-span-12 sm:col-span-6 relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-2.5 -left-2.5 w-20 h-20 rounded-tl-2xl border-t-4 border-l-4 border-[#DCC921] pointer-events-none"
                />
                <Parallax speed={0.05}>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-line bg-subtle shadow-float group">
                    <img
                      src="/images/course-section1-uiux.png"
                      alt="Product design critique and wireframing"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-[11px] uppercase tracking-widest text-[#DCC921] font-semibold">
                        01 · Studio Craft
                      </p>
                      <p className="font-display font-semibold text-title-lg mt-0.5">
                        Hands-on product &amp; UI systems
                      </p>
                    </div>
                  </div>
                </Parallax>
              </div>

              {/* Right Stacked Two Frames */}
              <div className="col-span-12 sm:col-span-6 space-y-4 sm:space-y-5">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -top-2.5 -right-2.5 w-16 h-16 rounded-tr-2xl border-t-4 border-r-4 border-[#DCC921] pointer-events-none"
                  />
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-line bg-subtle shadow-md group">
                    <img
                      src="/images/course-section1-frontend.jpeg"
                      alt="Software engineering mentorship session"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="text-[11px] uppercase tracking-widest text-[#DCC921] font-semibold">
                        02 · Mentorship
                      </p>
                      <p className="font-display font-semibold text-title-md mt-0.5">
                        Weekly code &amp; design reviews
                      </p>
                    </div>
                  </div>
                </div>

                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -bottom-2.5 -right-2.5 w-16 h-16 rounded-br-2xl border-b-4 border-r-4 border-[#DCC921] pointer-events-none"
                  />
                  <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-line bg-subtle shadow-md group">
                    <img
                      src="/images/course-section1-graphics.png"
                      alt="Brand design and creative collaboration"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <p className="text-[11px] uppercase tracking-widest text-[#DCC921] font-semibold">
                        03 · Outcomes
                      </p>
                      <p className="font-display font-semibold text-title-md mt-0.5">
                        Verified portfolio credentials
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Popular Career Tracks Filter & 3-Card Row */}
      <div className="space-y-8 pt-6 border-t border-line-subtle">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-caption uppercase tracking-widest text-fg-brand">Featured Programs</p>
            <h3 className="font-display text-h1 text-fg">Start learning with popular tracks</h3>
          </div>

          <Button to="/courses" variant="secondary" size="small" iconRight={ArrowRight}>
            Browse all {courses.length} courses
          </Button>
        </div>

        <div className="border-b border-line flex items-center gap-6 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'pb-3 text-label-md whitespace-nowrap border-b-2 transition-colors',
                  active
                    ? 'border-brand text-fg font-semibold'
                    : 'border-transparent text-fg-secondary hover:text-fg',
                )}
              >
                {cat === 'All' ? 'Popular' : cat}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCourses.map((course, idx) => (
            <Reveal key={course.id} delay={idx * 70}>
              <CourseCard course={course} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
