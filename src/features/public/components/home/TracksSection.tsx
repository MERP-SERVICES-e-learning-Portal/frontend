import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Button } from '@/components/ui';
import { Parallax, Reveal } from '@/components/shared/Motion';
import type { Course } from '@/lib/api';
import { formatNGN } from '@/lib/format';
import { CourseCard } from '@/features/public/components/CourseCard';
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

  const filtered = useMemo(() => {
    if (category === 'All') return courses;
    return courses.filter((c) => c.category === category);
  }, [courses, category]);

  const flagship = category === 'All' ? filtered[0] : null;
  const gridItems = flagship ? filtered.slice(1, 7) : filtered.slice(0, 6);

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-line pb-6">
        <div className="space-y-2">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Curriculum</p>
          <h2 className="font-display text-h1 text-fg">Career Tracks</h2>
          <p className="text-body-md text-fg-secondary max-w-[520px]">
            Filter by discipline to inspect syllabi, tuition, and cohort timelines.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-label-sm border transition-colors',
                category === cat
                  ? 'bg-brand text-fg-onbrand border-brand'
                  : 'bg-canvas text-fg-secondary border-line hover:bg-subtle',
              )}
            >
              {cat}
            </button>
          ))}
          <Button to="/courses" variant="ghost" size="small" iconRight={ArrowUpRight}>
            All courses
          </Button>
        </div>
      </div>

      {flagship && (
        <Reveal>
          <div className="rounded-2xl border border-line bg-canvas overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-sm">
            <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto bg-subtle overflow-hidden">
              {flagship.thumbnailUrl && (
                <Parallax speed={0.08} className="w-full h-full">
                  <img
                    src={flagship.thumbnailUrl}
                    alt={flagship.title}
                    className="w-full h-full object-cover scale-105"
                  />
                </Parallax>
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
        </Reveal>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {gridItems.map((course, idx) => (
          <Reveal key={course.id} delay={idx * 60}>
            <CourseCard course={course} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
