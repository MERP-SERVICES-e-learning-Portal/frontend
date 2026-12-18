import { useQuery } from '@tanstack/react-query';
import { BookOpen } from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageHeader, PageSkeleton, ProgressBar } from '@/components/ui';
import { studentApi } from '@/lib/api';

export default function MyCoursesPage() {
  const { data: enrollments = [], isLoading } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => studentApi.myEnrollments(),
  });

  if (isLoading) return <PageSkeleton />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Learning"
        title="My Courses"
        description="All tracks you are currently enrolled in or have completed."
        actions={<Button to="/courses" variant="secondary" size="small">Browse Catalogue</Button>}
      />

      {enrollments.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="You have not enrolled in any courses"
          description="Choose a career track from the catalogue to start learning."
          action={<Button to="/courses" variant="primary">Explore Courses</Button>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {enrollments.map((item) => (
            <Card key={item.id} className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-h3 text-fg">{item.course.title}</h2>
                  <p className="text-body-md text-fg-secondary line-clamp-2 mt-1">
                    {item.course.subtitle ?? item.course.description}
                  </p>
                </div>
                <Badge tone={item.status === 'COMPLETED' ? 'success' : 'brand'}>{item.status}</Badge>
              </div>
              <ProgressBar value={item.progressPercent} label="Completion" />
              <div className="flex justify-end">
                <Button to={`/app/courses/${item.courseId}`} variant="primary" size="small">
                  Continue
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
