import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageSkeleton, ProgressBar, useToast } from '@/components/ui';
import { commerceApi, coursesApi, studentApi, type CourseLesson } from '@/lib/api';
import { cn } from '@/lib/utils';

export default function CoursePlayerPage() {
  const { courseId = '' } = useParams();
  const queryClient = useQueryClient();
  const toast = useToast();
  const [selectedLesson, setSelectedLesson] = useState<CourseLesson | null>(null);

  const { data: course, isLoading: loadingCourse } = useQuery({
    queryKey: ['player-course', courseId],
    queryFn: () => coursesApi.getById(courseId),
    enabled: Boolean(courseId),
  });

  const { data: enrollments = [] } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => studentApi.myEnrollments(),
  });

  const enrollment = enrollments.find((e) => e.courseId === courseId);
  const modules = course?.modules ?? [];
  const activeLesson = selectedLesson ?? modules[0]?.lessons?.[0] ?? null;
  const activeModuleIdx = Math.max(
    0,
    modules.findIndex((m) => m.lessons.some((l) => l.id === activeLesson?.id)),
  );
  const isLockedModule = !enrollment && activeModuleIdx >= 2;

  const handleUpgrade = async () => {
    try {
      const checkout = await commerceApi.checkout({
        courseId,
        callbackUrl: `${window.location.origin}/app/checkout/callback`,
      });
      if (checkout.authorizationUrl) {
        window.location.href = checkout.authorizationUrl;
        return;
      }
      toast('Cohort subscription activated.', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to start checkout.', 'danger');
    }
  };

  const { data: playback } = useQuery({
    queryKey: ['lesson-playback', activeLesson?.id],
    queryFn: () => coursesApi.getLessonPlayback(activeLesson!.id),
    enabled: Boolean(activeLesson?.id),
    retry: false,
  });

  const completeMutation = useMutation({
    mutationFn: async (lessonId: string) => {
      if (!enrollment) throw new Error('Enrollment record not found.');
      return studentApi.sendLessonHeartbeat(enrollment.id, lessonId, {
        watchedSeconds: 60,
        completed: true,
      });
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['my-enrollments'] });
      void queryClient.invalidateQueries({ queryKey: ['student-dashboard'] });
      toast('Your course progress has been updated.', 'success');
    },
    onError: (err) => {
      toast(err instanceof Error ? err.message : 'Could not save progress.', 'danger');
    },
  });

  if (loadingCourse) return <PageSkeleton />;

  if (!course) {
    return (
      <EmptyState
        title="Course not found"
        action={<Button to="/app/courses" variant="primary">Back to My Courses</Button>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button to="/app/courses" variant="ghost" size="small" icon={ArrowLeft}>
            My Courses
          </Button>
          <h1 className="text-h2 text-fg">{course.title}</h1>
        </div>
        {enrollment && (
          <div className="w-56">
            <ProgressBar value={enrollment.progressPercent} size="sm" label="Course Progress" />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <Card className="space-y-4">
            {activeLesson ? (
              <>
                <div className="flex items-center justify-between gap-2">
                  <Badge tone="brand">{activeLesson.type ?? 'LESSON'}</Badge>
                  {activeLesson.durationSeconds > 0 && (
                    <span className="text-caption text-fg-tertiary">
                      {Math.max(1, Math.round(activeLesson.durationSeconds / 60))} min
                    </span>
                  )}
                </div>
                <h2 className="text-h2 text-fg">{activeLesson.title}</h2>
                {isLockedModule ? (
                  <div className="w-full rounded-xl border border-line bg-surface p-8 text-center space-y-4">
                    <div className="w-11 h-11 rounded-full bg-brand-subtle text-fg-brand flex items-center justify-center mx-auto">
                      <Lock className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5 max-w-[420px] mx-auto">
                      <h3 className="text-h3 text-fg">Subscribe to continue past Module 2</h3>
                      <p className="text-body-md text-fg-secondary">
                        You’ve reached the end of the free 2-module preview. Upgrade to unlock all remaining modules, mentor critiques, and your verified certificate.
                      </p>
                    </div>
                    <Button variant="primary" onClick={handleUpgrade}>
                      Subscribe to Continue
                    </Button>
                  </div>
                ) : playback?.url ? (
                  <video
                    key={playback.url}
                    controls
                    src={playback.url}
                    className="w-full rounded-lg border border-line bg-black aspect-video"
                  />
                ) : (
                  <div className="w-full aspect-video rounded-lg border border-line bg-surface flex flex-col items-center justify-center gap-2 text-fg-tertiary p-6 text-center">
                    <PlayCircle className="w-10 h-10 text-fg-brand" />
                    <p className="text-body-md text-fg-secondary">
                      {activeLesson.summary ?? 'Lesson material is ready for review.'}
                    </p>
                  </div>
                )}
                <div className="flex justify-end pt-2">
                  <Button
                    variant="primary"
                    icon={CheckCircle2}
                    loading={completeMutation.isPending}
                    disabled={!enrollment}
                    onClick={() => completeMutation.mutate(activeLesson.id)}
                  >
                    Mark Lesson Complete
                  </Button>
                </div>
              </>
            ) : (
              <EmptyState title="No lessons published yet" description="Check back soon for new module content." />
            )}
          </Card>
        </div>

        <aside className="lg:col-span-4 space-y-3">
          <Card className="space-y-4">
            <h3 className="text-title-lg text-fg">Course Modules</h3>
            {modules.length === 0 ? (
              <p className="text-body-md text-fg-secondary">No modules available.</p>
            ) : (
                <div className="space-y-4">
                {modules.map((mod, modIdx) => (
                  <div key={mod.id} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-label-sm uppercase tracking-wider text-fg-tertiary">{mod.title}</p>
                      {!enrollment && modIdx >= 2 && (
                        <Lock className="w-3.5 h-3.5 text-fg-tertiary shrink-0" />
                      )}
                    </div>
                    <ul className="space-y-1">
                      {mod.lessons.map((lesson) => {
                        const isActive = activeLesson?.id === lesson.id;
                        const isDone = enrollment?.completedLessonIds?.includes(lesson.id);
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => setSelectedLesson(lesson)}
                              className={cn(
                                'w-full px-3 py-2 rounded-md text-left text-body-md flex items-center justify-between gap-2 transition-colors',
                                isActive ? 'bg-brand-subtle text-fg-brand font-medium' : 'hover:bg-subtle text-fg-secondary',
                              )}
                            >
                              <span className="truncate">{lesson.title}</span>
                              {isDone && <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </aside>
      </div>
    </div>
  );
}
