import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { Button, EmptyState, PageSkeleton, SearchField } from '@/components/ui';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { CategoryTabs } from '@/components/shared/CategoryTabs';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { CourseCard } from '@/features/public/components/CourseCard';
import {
  CourseWaitlistModal,
  type WaitlistTarget,
} from '@/features/public/components/CourseWaitlistModal';
import type { Course } from '@/lib/api';

export default function CataloguePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(() => searchParams.get('q') ?? '');
  const [selectedCategory, setSelectedCategory] = useState(
    () => searchParams.get('category') || 'All',
  );
  const [waitlistTarget, setWaitlistTarget] = useState<WaitlistTarget | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramQ = searchParams.get('q');
    if (paramCat) setSelectedCategory(paramCat);
    if (paramQ !== null) setSearch(paramQ);
  }, [searchParams]);

  const { data: uploadedCourses = [], isLoading } = usePublishedCourses();
  const { data: siteConfig } = useSiteConfig();

  // Combine live/upcoming backend courses with any configured tracks not yet uploaded
  const allCatalogItems = useMemo<Course[]>(() => {
    const items: Course[] = [...uploadedCourses];
    const existingKeys = new Set(
      uploadedCourses.flatMap((c) => [c.slug.toLowerCase(), c.title.toLowerCase()]),
    );

    (siteConfig?.categories ?? []).forEach((track) => {
      if (
        !existingKeys.has(track.slug.toLowerCase()) &&
        !existingKeys.has(track.name.toLowerCase())
      ) {
        items.push({
          id: `upcoming-${track.slug}`,
          slug: track.slug,
          title: track.name,
          subtitle: track.description,
          category: track.category,
          priceCents: 0,
          currency: 'NGN',
          status: 'COMING_SOON',
        });
      }
    });

    return items;
  }, [uploadedCourses, siteConfig?.categories]);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allCatalogItems.filter((c) => {
      const catOk = selectedCategory === 'All' || c.category === selectedCategory;
      const textOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        (c.subtitle ?? '').toLowerCase().includes(q) ||
        (c.category ?? '').toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [allCatalogItems, search, selectedCategory]);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Course Catalogue"
        title="Explore tracks across every"
        accent="discipline"
        description="Browse live cohorts you can start free today, or register your interest on upcoming courses to be notified first at launch."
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
            courses={allCatalogItems}
            selected={selectedCategory}
            onSelect={handleCategorySelect}
          />

          {isLoading ? (
            <PageSkeleton />
          ) : filtered.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No courses in this filter yet"
              description="Register your interest to be the first notified when new courses launch in this category."
              action={
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="primary"
                    onClick={() =>
                      setWaitlistTarget({
                        courseTitle:
                          selectedCategory !== 'All'
                            ? `${selectedCategory} Track`
                            : search || 'Upcoming MERP Track',
                        category: selectedCategory !== 'All' ? selectedCategory : undefined,
                      })
                    }
                  >
                    Register Interest
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      setSearch('');
                      handleCategorySelect('All');
                    }}
                  >
                    View All Tracks
                  </Button>
                </div>
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((course, idx) => (
                <div
                  key={course.id}
                  style={{ animationDelay: `${idx * 55}ms` }}
                  className="merp-card-in"
                >
                  <CourseCard
                    course={course}
                    onNotify={(c) =>
                      setWaitlistTarget({
                        courseId: c.id.startsWith('upcoming-') ? undefined : c.id,
                        courseTitle: c.title,
                        category: c.category,
                      })
                    }
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <CourseWaitlistModal target={waitlistTarget} onClose={() => setWaitlistTarget(null)} />
    </div>
  );
}
