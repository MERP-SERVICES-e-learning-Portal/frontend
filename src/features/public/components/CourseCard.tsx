import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Course } from '@/lib/api';
import { trackEvent } from '@/lib/analytics';

export function CourseCard({ course }: { course: Course }) {
  const href = `/courses/${encodeURIComponent(course.slug || course.id)}`;
  const instructor = course.instructor?.fullName ?? course.instructorName ?? 'MERP Academy Faculty';
  const moduleCount = course.modules?.length ?? course._count?.modules ?? 0;
  const metaParts = [
    course.durationLabel || course.level || 'Cohort Track',
    moduleCount > 0 ? `${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'}` : null,
  ].filter(Boolean);

  return (
    <Link
      to={href}
      data-cursor="view"
      onClick={() => trackEvent('course_card_click', { courseId: course.id, title: course.title })}
      className="group flex flex-col rounded-xl border border-line bg-canvas overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-float"
    >
      <div className="relative aspect-[16/10] bg-subtle overflow-hidden">
        {course.thumbnailUrl ? (
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-brand text-fg-onbrand font-display text-h2">
            {course.title.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {course.category && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-canvas-blur backdrop-blur-sm border border-line text-caption font-medium text-fg">
            {course.category}
          </span>
        )}
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-1.5">
          <p className="text-[11px] uppercase tracking-wider text-fg-tertiary font-medium">
            {instructor}
          </p>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-h3 text-fg group-hover:text-fg-brand transition-colors">
              {course.title}
            </h3>
            <ArrowUpRight className="w-4 h-4 text-fg-tertiary shrink-0 mt-1 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-brand" />
          </div>
          <p className="text-body-md text-fg-secondary line-clamp-2 leading-relaxed">
            {course.subtitle ?? course.description ?? 'Hands-on cohort training with mentor feedback.'}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3.5 border-t border-line-subtle text-label-sm">
          <span className="text-fg-tertiary">{metaParts.join(' · ')}</span>
          <span className="font-semibold text-fg-brand">Start free</span>
        </div>
      </div>
    </Link>
  );
}
