import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ClipboardCheck } from 'lucide-react';
import { Badge, Button, Card, EmptyState, PageHeader, PageSkeleton, TextArea, TextInput, useToast } from '@/components/ui';
import { assessmentsApi, studentApi, type Assessment } from '@/lib/api';

export default function AssessmentsPage() {
  const { show } = useToast();
  const [activeAssessment, setActiveAssessment] = useState<{ assessment: Assessment; enrollmentId: string } | null>(null);
  const [submissionUrl, setSubmissionUrl] = useState('');
  const [contentText, setContentText] = useState('');

  const { data: enrollments = [], isLoading } = useQuery({
    queryKey: ['my-enrollments'],
    queryFn: () => studentApi.myEnrollments(),
  });

  const firstCourseId = enrollments[0]?.courseId ?? '';
  const { data: assessments = [], isLoading: loadingAssessments } = useQuery({
    queryKey: ['course-assessments', firstCourseId],
    queryFn: () => assessmentsApi.listByCourse(firstCourseId),
    enabled: Boolean(firstCourseId),
  });

  const submitMutation = useMutation({
    mutationFn: () => {
      if (!activeAssessment) throw new Error('Select an assessment first.');
      return assessmentsApi.submit(activeAssessment.assessment.id, activeAssessment.enrollmentId, {
        submissionUrl: submissionUrl.trim() || undefined,
        contentText: contentText.trim() || undefined,
      });
    },
    onSuccess: () => {
      show({ tone: 'success', title: 'Assessment submitted', description: 'Your submission is queued for review.' });
      setActiveAssessment(null);
      setSubmissionUrl('');
      setContentText('');
    },
    onError: (err) => {
      show({ tone: 'danger', title: 'Submission failed', description: err instanceof Error ? err.message : 'Try again.' });
    },
  });

  if (isLoading || loadingAssessments) return <PageSkeleton />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Evaluations"
        title="Assessments & Submissions"
        description="Submit project links and practical assignments for mentor grading."
      />

      {assessments.length === 0 ? (
        <EmptyState
          icon={ClipboardCheck}
          title="No assessments due"
          description="Assessments from your enrolled courses will appear here."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assessments.map((item) => (
            <Card key={item.id} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <Badge tone="brand">{item.type}</Badge>
                <span className="text-caption text-fg-tertiary">Max {item.maxScore} pts</span>
              </div>
              <h2 className="text-h3 text-fg">{item.title}</h2>
              {item.description && <p className="text-body-md text-fg-secondary">{item.description}</p>}
              <div className="pt-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setActiveAssessment({
                      assessment: item,
                      enrollmentId: enrollments[0]?.id ?? '',
                    })
                  }
                >
                  Submit Work
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {activeAssessment && (
        <Card className="space-y-4 border-brand/30">
          <h3 className="text-h3 text-fg">Submit: {activeAssessment.assessment.title}</h3>
          <TextInput
            label="Project / Repository / Figma URL"
            placeholder="https://..."
            value={submissionUrl}
            onChange={(e) => setSubmissionUrl(e.target.value)}
          />
          <TextArea
            label="Notes for Reviewer"
            rows={3}
            placeholder="Summarize your approach or key decisions..."
            value={contentText}
            onChange={(e) => setContentText(e.target.value)}
          />
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              loading={submitMutation.isPending}
              onClick={() => submitMutation.mutate()}
            >
              Submit Assessment
            </Button>
            <Button variant="ghost" onClick={() => setActiveAssessment(null)}>
              Cancel
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
