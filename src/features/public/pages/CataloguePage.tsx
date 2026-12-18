import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { EmptyState, PageHeader, SearchField } from '@/components/ui';
import { coursesApi } from '@/lib/api';
import { FALLBACK_COURSES } from '@/data/catalog';
import { CourseCard } from '@/features/public/components/CourseCard';
import { cn } from '@/lib/utils';

export default function CataloguePage() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data: courses = FALLBACK_COURSES } = useQuery({
    queryKey: ['courses-catalog'],
    queryFn: async () => {
      try {
        const res = await coursesApi.list({ status: 'PUBLISHED' });
        return res.length > 0 ? res : FALLBACK_COURSES;
      } catch {
        return FALLBACK_COURSES;
      }
    },
    initialData: FALLBACK_COURSES,
  });

  const categories = useMemo(() => {
    const set = new Set<string>(['All']);
    courses.forEach((c) => {
      if (c.category) set.add(c.category);
    });
    return Array.from(set);
  }, [courses]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return courses.filter((c) => {
      const catOk = selectedCategory === 'All' || c.category === selectedCategory;
      const textOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.subtitle ?? '').toLowerCase().includes(q) ||
        (c.category ?? '').toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [courses, search, selectedCategory]);

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeader
        eyebrow="Course Catalogue"
        title="Find the right track for your career"
        description="Structured, mentor-supported courses across UI/UX Design, Software Engineering, Growth, and Media."
      />

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                'px-3.5 py-1.5 rounded-full text-label-md border transition-colors',
                selectedCategory === cat
                  ? 'bg-brand text-fg-onbrand border-brand'
                  : 'bg-canvas text-fg-secondary border-line hover:bg-subtle',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <SearchField
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search courses..."
          className="w-full md:w-72"
        />
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="No matching courses"
          description="Try clearing your search filter or choosing another category."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
