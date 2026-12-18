import { useQuery } from '@tanstack/react-query';
import { Award, BookOpen, CheckCircle2, Compass, TrendingUp } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  PageSkeleton,
  ProgressBar,
  SectionHeader,
  StatCard,
} from '@/components/ui';
import { studentApi } from '@/lib/api';
import { useAuth } from '@/store/AuthContext';

export default function StudentDashboardPage() {
  const { user } = useAuth();

  const { data, isLoading } = useQuery({
    queryKey: ['student-dashboard'],
    queryFn: () => studentApi.dashboard(),
  });

  if (isLoading) return <PageSkeleton />;

  const enrollments = data?.enrollments ?? [];
  const averageProgress =
    enrollments.length > 0
      ? enrollments.reduce((sum, e) => sum + (e.progressPercent ?? 0), 0) / enrollments.length
      : 0;
  const certificatesEarned = enrollments.filter((e) => Boolean(e.certificate)).length;

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Overview"
        title={`Welcome back, ${user?.fullName?.split(' ')[0] ?? 'Learner'}`}
        description="Track your active courses, completion progress, and verified credentials."
        actions={
          <Button to="/courses" variant="primary" size="small" icon={Compass}>
            Browse Courses
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={BookOpen}
          accent="brand"
          label="Active Courses"
          value={String(data?.activeEnrollmentsCount ?? enrollments.length)}
        />
        <StatCard
          icon={TrendingUp}
          accent="blue"
          label="Average Progress"
          value={`${Math.round(averageProgress)}%`}
        />
        <StatCard
          icon={CheckCircle2}
          accent="green"
          label="Completed"
          value={String(data?.completedCount ?? 0)}
        />
        <StatCard
          icon={Award}
          accent="yellow"
          label="Certificates"
          value={String(certificatesEarned)}
        />
      </div>

      <section className="space-y-4">
        <SectionHeader
          title="Continue Learning"
          subtitle="Pick up where you left off in your enrolled tracks."
          action={
            enrollments.length > 0 ? (
              <Button to="/app/courses" variant="ghost" size="small">
                View all
              </Button>
            ) : undefined
          }
        />

        {enrollments.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No active enrollments yet"
            description="Explore the catalogue to enroll in your first MERP Academy track."
            action={<Button to="/courses" variant="primary">Explore Catalogue</Button>}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {enrollments.map((enrollment) => (
              <Card key={enrollment.id} className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-h3 text-fg">{enrollment.course.title}</h3>
                    <p className="text-caption text-fg-tertiary mt-0.5">
                      {enrollment.course.durationLabel ?? 'Cohort Track'}
                    </p>
                  </div>
                  <Badge tone={enrollment.status === 'COMPLETED' ? 'success' : 'brand'}>
                    {enrollment.status}
                  </Badge>
                </div>
                <ProgressBar value={enrollment.progressPercent} label="Progress" />
                <div className="flex justify-end">
                  <Button to={`/app/courses/${enrollment.courseId}`} variant="secondary" size="small">
                    Open Course
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
