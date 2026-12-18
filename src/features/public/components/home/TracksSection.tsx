import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import type { Course } from '@/lib/api';
import { CourseCard } from '@/features/public/components/CourseCard';
import { Reveal } from '@/components/shared/Motion';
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
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-20 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Featured Programs</p>
          <h2 className="font-display text-h1 text-fg">Start learning with popular tracks</h2>
        </div>

        <Button to="/courses" variant="secondary" size="small" iconRight={ArrowRight}>
          Browse all {courses.length} courses
        </Button>
      </div>

      {/* Coursera / Microsoft Learn style underline tabs */}
      <div className="border-b border-line flex items-center gap-6 overflow-x-auto">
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
    </section>
  );
}
