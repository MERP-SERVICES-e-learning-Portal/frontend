import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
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
    <section className="bg-canvas py-24 sm:py-32 border-b border-line">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-24 sm:space-y-28">
        {/* Studio Story + Asymmetric Organic Photography */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-5 space-y-6">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              The Studio Approach
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
              Elevate your learning with{' '}
              <span className="font-serif italic font-normal text-fg-brand">hands-on</span>{' '}
              tech &amp; design cohorts.
            </h2>
            <p className="text-body-lg text-fg-secondary leading-[1.75]">
              Joining MERP Academy is built around doing real work. Pair structured weekly modules with direct feedback from practicing designers and engineers—so every graduate leaves with a portfolio that proves their craft.
            </p>
            <div className="pt-2">
              <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
                Start learning now
              </Button>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal delay={100}>
              <div className="grid grid-cols-12 gap-5 items-center">
                <div className="col-span-12 sm:col-span-6">
                  <Parallax speed={0.06}>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle shadow-md">
                      <img
                        src="/images/course-section1-uiux.png"
                        alt="Design critique in the MERP studio"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </Parallax>
                </div>

                <div className="col-span-12 sm:col-span-6 space-y-5">
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                    <img
                      src="/images/course-section1-frontend.jpeg"
                      alt="Collaborative software engineering session"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                    <img
                      src="/images/course-section1-graphics.png"
                      alt="Creative brand design workshop"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Popular Career Tracks */}
        <div className="space-y-8 pt-12 border-t border-line-subtle">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-caption uppercase tracking-widest text-fg-brand font-semibold">
                Curriculum
              </p>
              <h3 className="font-display font-bold text-h1 text-fg">
                Start learning with popular tracks
              </h3>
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

          <div key={category} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleCourses.map((course, idx) => (
              <div
                key={course.id}
                style={{ animationDelay: `${idx * 70}ms` }}
                className="merp-card-in"
              >
                <CourseCard course={course} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
