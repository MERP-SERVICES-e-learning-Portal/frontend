import { Button, EmptyState } from '@/components/ui';

export function NotFoundPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 py-24">
      <EmptyState
        title="Page not found"
        description="The page you requested does not exist or may have been moved."
        action={<Button to="/" variant="primary">Return Home</Button>}
      />
    </div>
  );
}
