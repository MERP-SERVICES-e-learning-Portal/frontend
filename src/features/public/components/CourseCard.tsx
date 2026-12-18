import { Link } from 'react-router-dom';
import { ArrowUpRight, BellRing, Clock } from 'lucide-react';
import type { Course } from '@/lib/api';
import { trackEvent } from '@/lib/analytics';

const CATEGORY_COVERS: Record<string, string> = {
  Design: '/images/course-section1-uiux.png',
  Engineering: '/images/course-section1-frontend.jpeg',
  Growth: '/images/course-section1-digital.png',
  Media: '/images/course-section1-graphics.png',
  Operations: '/images/studio-curriculum.jpg',
};

export function CourseCard({
  course,
  onNotify,
}: {
  course: Course;
  onNotify?: (course: Course) => void;
}) {
  const isComingSoon = course.status === 'COMING_SOON';
  const href = `/courses/${encodeURIComponent(course.slug || course.id)}`;
  const instructor = course.instructor?.fullName ?? course.instructorName ?? 'MERP Academy Faculty';
  const moduleCount = course.modules?.length ?? course._count?.modules ?? 0;
  const metaParts = [
    course.durationLabel || course.level || 'Cohort Track',
    moduleCount > 0 ? `${moduleCount} ${moduleCount === 1 ? 'module' : 'modules'}` : null,
  ].filter(Boolean);

  const coverSrc =
    course.thumbnailUrl ||
    (course.category ? CATEGORY_COVERS[course.category] : undefined) ||
    '/images/course-section1-uiux.png';

  const cardBody = (
    <>
      <div className="relative aspect-[16/10] bg-subtle overflow-hidden">
        <img
          src={coverSrc}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          {course.category && (
            <span className="px-2.5 py-1 rounded-md bg-canvas-blur backdrop-blur-sm border border-line text-caption font-medium text-fg">
              {course.category}
            </span>
          )}
          {isComingSoon && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#24101F]/90 text-[#DCC921] text-[11px] font-semibold uppercase tracking-wider">
              <Clock className="w-3 h-3" />
              Coming Soon
            </span>
          )}
        </div>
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
            {!isComingSoon && (
              <ArrowUpRight className="w-4 h-4 text-fg-tertiary shrink-0 mt-1 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg-brand" />
            )}
          </div>
          <p className="text-body-md text-fg-secondary line-clamp-2 leading-relaxed">
            {isComingSoon
              ? 'Not available yet — register interest to be notified first when this track opens.'
              : (course.subtitle ?? course.description ?? 'Hands-on cohort training with mentor feedback.')}
          </p>
        </div>

        <div className="flex items-center justify-between pt-3.5 border-t border-line-subtle text-label-sm">
          <span className="text-fg-tertiary">
            {isComingSoon ? 'Waitlist open' : metaParts.join(' · ')}
          </span>
          {isComingSoon ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-fg-brand">
              <BellRing className="w-3.5 h-3.5" />
              Notify Me
            </span>
          ) : (
            <span className="font-semibold text-fg-brand">Start free</span>
          )}
        </div>
      </div>
    </>
  );

  if (isComingSoon) {
    return (
      <button
        type="button"
        onClick={() => onNotify?.(course)}
        className="group text-left w-full flex flex-col rounded-xl border border-line bg-canvas overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-float"
      >
        {cardBody}
      </button>
    );
  }

  return (
    <Link
      to={href}
      data-cursor="view"
      onClick={() => trackEvent('course_card_click', { courseId: course.id, title: course.title })}
      className="group flex flex-col rounded-xl border border-line bg-canvas overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-line-strong hover:shadow-float"
    >
      {cardBody}
    </Link>
  );
}
