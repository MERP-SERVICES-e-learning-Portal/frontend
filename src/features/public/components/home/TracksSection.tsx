import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button, EmptyState } from '@/components/ui';
import { CategoryTabs } from '@/components/shared/CategoryTabs';
import { Parallax, Reveal } from '@/components/shared/Motion';
import type { Course } from '@/lib/api';
import { getLmsUrl } from '@/lib/lmsUrl';
import { CourseCard } from '@/features/public/components/CourseCard';
import {
  CourseWaitlistModal,
  type WaitlistTarget,
} from '@/features/public/components/CourseWaitlistModal';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';

export function TracksSection({
  courses,
  isLoading = false,
}: {
  courses: Course[];
  isLoading?: boolean;
}) {
  const [category, setCategory] = useState('All');
  const [waitlistTarget, setWaitlistTarget] = useState<WaitlistTarget | null>(null);
  const { data: siteConfig } = useSiteConfig();

  const allCatalogItems = useMemo<Course[]>(() => {
    const items: Course[] = [...courses];
    const existingKeys = new Set(
      courses.flatMap((c) => [c.slug.toLowerCase(), c.title.toLowerCase()]),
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
  }, [courses, siteConfig?.categories]);

  const visibleCourses = useMemo(() => {
    const filtered =
      category === 'All'
        ? allCatalogItems
        : allCatalogItems.filter((c) => c.category === category);
    const ranked = [...filtered].sort((a, b) => {
      if (a.status !== b.status) return a.status === 'PUBLISHED' ? -1 : 1;
      return (b._count?.enrollments ?? 0) - (a._count?.enrollments ?? 0);
    });
    return ranked.slice(0, 3);
  }, [allCatalogItems, category]);

  return (
    <>
      {/* Chapter 1: Studio Experience — Z-pattern (Photography Left, Editorial Copy Right) */}
      <section className="bg-surface border-b border-line py-12 sm:py-24 lg:py-32">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="hidden lg:block lg:col-span-7 order-2 lg:order-1">
            <Reveal>
              <div className="grid grid-cols-12 gap-5 items-center">
                <div className="col-span-6">
                  <Parallax speed={0.05}>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
                      <img
                        src="/images/course-section1-uiux.png"
                        alt="Design critique in the MERP studio"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </Parallax>
                </div>

                <div className="col-span-6 space-y-5">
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

          <Reveal delay={100} className="lg:col-span-5 order-1 lg:order-2 space-y-6">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              How We Teach
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
              Build real skills inside a{' '}
              <span className="font-serif italic font-normal text-fg-brand">creative</span>{' '}
              studio.
            </h2>
            <p className="text-body-lg text-fg-secondary leading-[1.75]">
              Learn step by step with hands-on projects, friendly feedback from working designers and engineers, and a portfolio you’ll be proud to share.
            </p>
            {/* Mobile: Feature image sits before the CTA buttons */}
            <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
              <img
                src="/images/course-section1-uiux.png"
                alt="Design critique in the MERP studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3">
              <Button href={getLmsUrl()} variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
                Start Learning
              </Button>
              <Button to="/courses" variant="ghost" size="large" className="w-full sm:w-auto">
                Explore Tracks
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 2: Popular Career Tracks */}
      <section className="bg-canvas border-b border-line py-12 sm:py-20 lg:py-28">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="space-y-1.5">
              <p className="text-caption uppercase tracking-widest text-fg-brand font-semibold">
                Curriculum · Free to Start
              </p>
              <h2 className="font-display font-bold text-h1 text-fg">
                Start learning with popular tracks
              </h2>
            </div>

            {courses.length > 0 && (
              <Button to="/courses" variant="secondary" size="small" iconRight={ArrowRight}>
                Browse all {courses.length} courses
              </Button>
            )}
          </div>

          <CategoryTabs courses={allCatalogItems} selected={category} onSelect={setCategory} />

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-line bg-surface overflow-hidden animate-pulse"
                >
                  <div className="aspect-[16/10] bg-subtle" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-24 rounded bg-subtle" />
                    <div className="h-5 w-3/4 rounded bg-subtle" />
                    <div className="h-4 w-full rounded bg-subtle" />
                  </div>
                </div>
              ))}
            </div>
          ) : visibleCourses.length === 0 ? (
            <EmptyState
              icon={BookOpen}
              title="No published tracks yet"
              description="New cohort tracks are being prepared. Check back soon or explore our full catalogue."
              action={
                category !== 'All' ? (
                  <Button variant="secondary" onClick={() => setCategory('All')}>
                    Show All Tracks
                  </Button>
                ) : (
                  <Button to="/contact" variant="primary">
                    Contact Admissions
                  </Button>
                )
              }
            />
          ) : (
            <div key={category} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleCourses.map((course, idx) => (
                <div
                  key={course.id}
                  style={{ animationDelay: `${idx * 70}ms` }}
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
    </>
  );
}
