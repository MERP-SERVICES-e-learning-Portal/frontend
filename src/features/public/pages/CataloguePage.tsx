import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { EmptyState, PageSkeleton, SearchField } from '@/components/ui';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { CategoryTabs } from '@/components/shared/CategoryTabs';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { CourseCard } from '@/features/public/components/CourseCard';

export default function CataloguePage() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const { data: courses = [], isLoading } = usePublishedCourses();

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
    <div>
      <PageHeroBanner
        eyebrow="Course Catalogue"
        title="Find the right track for your"
        accent="career"
        description="Start any track free. Learn through hands-on studio projects across UI/UX Design, Software Engineering, Growth, and Media."
        actions={
          <SearchField
            value={search}
            onChange={(val) => setSearch(val)}
            placeholder="Search courses..."
            className="w-full sm:w-72"
          />
        }
      />

      <section className="bg-canvas py-14 sm:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
          <CategoryTabs
            courses={courses}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />

          {isLoading ? (
            <PageSkeleton />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No matching courses"
              description="Try clearing your search filter or choosing another category."
            />
          ) : (
            <div
              key={`${selectedCategory}-${search}`}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filtered.map((course, idx) => (
                <div
                  key={course.id}
                  style={{ animationDelay: `${idx * 50}ms` }}
                  className="merp-card-in"
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
