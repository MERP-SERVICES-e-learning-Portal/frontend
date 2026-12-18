import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock } from 'lucide-react';
import { Badge, Card } from '@/components/ui';
import type { Course } from '@/lib/api';
import { formatNGN } from '@/lib/format';

export function CourseCard({ course }: { course: Course }) {
  const href = `/courses/${course.id}`;
  return (
    <Card padded={false} className="overflow-hidden flex flex-col group hover:border-line-strong transition-colors">
      <Link to={href} className="block relative aspect-[16/10] bg-brand-subtle overflow-hidden">
        {course.thumbnailUrl ? (
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand to-brand-subtle text-fg-onbrand font-semibold text-h3">
            {course.title.slice(0, 2).toUpperCase()}
          </div>
        )}
        {course.category && (
          <div className="absolute top-3 left-3">
            <Badge tone="brand">{course.category}</Badge>
          </div>
        )}
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-2">
          <Link to={href} className="block">
            <h3 className="text-h3 text-fg group-hover:text-fg-brand transition-colors line-clamp-1">
              {course.title}
            </h3>
          </Link>
          <p className="text-body-md text-fg-secondary line-clamp-2">
            {course.subtitle ?? course.description ?? 'Hands-on cohort training with mentor feedback.'}
          </p>
        </div>

        <div className="space-y-3 pt-2 border-t border-line-subtle">
          <div className="flex items-center justify-between text-caption text-fg-tertiary">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {course.durationLabel ?? '12 weeks'}
            </span>
            <span className="inline-flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {course.level ?? 'All levels'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-title-lg font-semibold text-fg">
              {course.priceNaira > 0 ? formatNGN(course.priceNaira) : 'Free'}
            </span>
            <Link
              to={href}
              className="inline-flex items-center gap-1 text-label-md text-fg-brand hover:underline"
            >
              View track <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
