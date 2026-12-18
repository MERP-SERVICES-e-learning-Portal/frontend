import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageSkeleton, useToast } from '@/components/ui';
import {
  CourseWaitlistModal,
  type WaitlistTarget,
} from '@/features/public/components/CourseWaitlistModal';
import { commerceApi, coursesApi, studentApi } from '@/lib/api';
import { useAuth } from '@/store/AuthContext';

export default function CourseDetailPage() {
  const { courseId = '' } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const toast = useToast();
  const [enrolling, setEnrolling] = useState(false);
  const [openModuleId, setOpenModuleId] = useState<string | null>(null);
  const [waitlistTarget, setWaitlistTarget] = useState<WaitlistTarget | null>(null);

  const { data: course, isLoading } = useQuery({
    queryKey: ['course-detail', courseId],
    queryFn: () => coursesApi.getById(courseId),
    enabled: Boolean(courseId),
  });

  const handleStartFree = async () => {
    if (!course) return;
    if (!user) {
      toast('Create a free learner account to start your first 2 modules.', 'neutral');
      navigate('/register', { state: { from: `/courses/${course.id}` } });
      return;
    }

    setEnrolling(true);
    try {
      if (course.priceCents === 0) {
        await studentApi.enrollInCourse(course.id);
        toast(`Enrolled in ${course.title}.`, 'success');
      } else {
        toast(`Opening free 2-module preview for ${course.title}.`, 'neutral');
      }
      navigate(`/app/courses/${course.id}`);
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to start course preview.', 'danger');
    } finally {
      setEnrolling(false);
    }
  };

  const handleUpgradeFull = async () => {
    if (!course) return;
    if (!user) {
      toast('Sign in to upgrade to the full cohort.', 'neutral');
      navigate('/login', { state: { from: `/courses/${course.id}` } });
      return;
    }

    setEnrolling(true);
    try {
      if (course.priceCents > 0) {
        const checkout = await commerceApi.checkout({
          courseId: course.id,
          callbackUrl: `${window.location.origin}/app/checkout/callback`,
        });
        if (checkout.authorizationUrl) {
          window.location.href = checkout.authorizationUrl;
          return;
        }
      }
      await studentApi.enrollInCourse(course.id);
      toast(`Welcome to ${course.title}.`, 'success');
      navigate(`/app/courses/${course.id}`);
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Upgrade could not be completed.', 'danger');
    } finally {
      setEnrolling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12">
        <PageSkeleton />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="max-w-[720px] mx-auto px-4 py-16">
        <EmptyState
          title="Course not found"
          description="This course may have been archived or moved."
          action={<Button to="/courses" variant="primary">Back to Catalogue</Button>}
        />
      </div>
    );
  }

  const modules = course.modules ?? [];
  const activeModuleId = openModuleId ?? modules[0]?.id ?? null;

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div>
        <Button to="/courses" variant="ghost" size="small" icon={ArrowLeft}>
          All courses
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {course.category && <Badge tone="brand">{course.category}</Badge>}
              {course.level && <Badge tone="neutral">{course.level}</Badge>}
            </div>
            <h1 className="text-display-lg text-fg">{course.title}</h1>
            <p className="text-body-lg text-fg-secondary leading-relaxed">
              {course.subtitle ?? course.description}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-label-md text-fg-tertiary pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4" />
                {course.durationLabel ?? '12 weeks'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                {modules.length || 6} curriculum modules
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-fg-success" />
                Certificate of completion
              </span>
            </div>
          </div>

          {course.outcomes && course.outcomes.length > 0 && (
            <Card className="space-y-4">
              <h2 className="text-h2 text-fg">What you will master</h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.outcomes.map((outcome) => (
                  <li key={outcome} className="flex items-start gap-2.5 text-body-md text-fg-secondary">
                    <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          <div className="space-y-4">
            <h2 className="text-h2 text-fg">Curriculum Syllabus</h2>
            {modules.length === 0 ? (
              <Card>
                <p className="text-body-md text-fg-secondary">
                  Full weekly syllabus and project briefs unlock upon enrollment in the learner portal.
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {modules.map((mod) => {
                  const isOpen = activeModuleId === mod.id;
                  return (
                    <Card key={mod.id} padded={false} className="overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                        className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-surface transition-colors"
                      >
                        <div>
                          <p className="text-title-md text-fg">{mod.title}</p>
                          <p className="text-caption text-fg-tertiary">{mod.lessons.length} lessons</p>
                        </div>
                        <ChevronDown
                          className={`w-4 h-4 text-fg-tertiary transition-transform ${isOpen ? 'rotate-180' : ''}`}
                        />
                      </button>
                      {isOpen && (
                        <ul className="border-t border-line-subtle divide-y divide-line-subtle">
                          {mod.lessons.map((lesson) => (
                            <li key={lesson.id} className="px-5 py-3 flex items-center justify-between gap-3 text-body-md">
                              <span className="inline-flex items-center gap-2.5 text-fg">
                                <PlayCircle className="w-4 h-4 text-fg-brand shrink-0" />
                                {lesson.title}
                              </span>
                              <span className="text-caption text-fg-tertiary">
                                {lesson.durationSeconds > 0
                                  ? `${Math.max(1, Math.round(lesson.durationSeconds / 60))} min`
                                  : lesson.type ?? 'Lesson'}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Sticky Enrollment Card */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24">
          <Card className="p-6 space-y-5 shadow-md">
            {course.thumbnailUrl && (
              <img
                src={course.thumbnailUrl}
                alt={course.title}
                className="w-full aspect-[16/10] object-cover rounded-lg border border-line"
              />
            )}
            <div className="space-y-1">
              <p className="text-caption text-fg-brand font-semibold uppercase tracking-wider">
                Free Preview Available
              </p>
              <p className="text-h2 text-fg">Start Free · First 2 Modules</p>
              <p className="text-caption text-fg-secondary">
                No payment required to start. Subscribe when you’re ready to unlock mentor reviews &amp; certification.
              </p>
            </div>

            <div className="space-y-2.5">
              {course.status === 'COMING_SOON' ? (
                <Button
                  variant="primary"
                  size="large"
                  className="w-full"
                  onClick={() =>
                    setWaitlistTarget({
                      courseId: course.id,
                      courseTitle: course.title,
                      category: course.category,
                    })
                  }
                >
                  Notify Me When Available
                </Button>
              ) : (
                <>
                  <Button
                    variant="primary"
                    size="large"
                    className="w-full"
                    loading={enrolling}
                    onClick={handleStartFree}
                  >
                    {user ? 'Start Free Preview' : 'Register Free to Start'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="medium"
                    className="w-full"
                    disabled={enrolling}
                    onClick={handleUpgradeFull}
                  >
                    Upgrade to Full Cohort
                  </Button>
                </>
              )}
            </div>

            <ul className="space-y-2.5 pt-3 border-t border-line-subtle text-body-md text-fg-secondary">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>Full access to modules & studio briefs</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>Mentor feedback on submitted tasks</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                <span>Verifiable completion certificate</span>
              </li>
            </ul>
          </Card>
        </aside>
      </div>
      <CourseWaitlistModal target={waitlistTarget} onClose={() => setWaitlistTarget(null)} />
    </div>
  );
}
