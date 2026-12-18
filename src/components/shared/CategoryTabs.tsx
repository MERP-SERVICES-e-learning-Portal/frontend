import { useMemo } from 'react';
import type { Course } from '@/lib/api';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { cn } from '@/lib/utils';

export function CategoryTabs({
  courses,
  selected,
  onSelect,
}: {
  courses: Course[];
  selected: string;
  onSelect: (category: string) => void;
}) {
  const { data: siteConfig } = useSiteConfig();

  const categories = useMemo(() => {
    const counts = new Map<string, number>();

    // Ensure every configured discipline category appears even before courses are uploaded
    (siteConfig?.categories ?? []).forEach((item) => {
      if (item.category && !counts.has(item.category)) {
        counts.set(item.category, 0);
      }
    });

    courses.forEach((c) => {
      if (c.category) counts.set(c.category, (counts.get(c.category) ?? 0) + 1);
    });

    return [
      { key: 'All', label: 'All Tracks', count: courses.length },
      ...Array.from(counts.entries()).map(([key, count]) => ({ key, label: key, count })),
    ];
  }, [courses, siteConfig?.categories]);

  return (
    <div className="border-b border-line flex items-center gap-6 overflow-x-auto no-scrollbar">
      {categories.map((cat) => {
        const active = selected === cat.key;
        return (
          <button
            key={cat.key}
            type="button"
            onClick={() => onSelect(cat.key)}
            className={cn(
              'pb-3 text-label-md whitespace-nowrap border-b-2 transition-colors inline-flex items-center gap-2',
              active
                ? 'border-brand text-fg font-semibold'
                : 'border-transparent text-fg-secondary hover:text-fg',
            )}
          >
            <span>{cat.label}</span>
            <span
              className={cn(
                'px-1.5 py-0.5 rounded-full text-[11px] font-mono',
                active ? 'bg-brand-subtle text-fg-brand' : 'bg-surface text-fg-tertiary',
              )}
            >
              {cat.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
