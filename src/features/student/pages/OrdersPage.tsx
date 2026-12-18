import { useQuery } from '@tanstack/react-query';
import { Receipt } from 'lucide-react';
import { Badge, Card, EmptyState, PageHeader, PageSkeleton } from '@/components/ui';
import { commerceApi } from '@/lib/api';
import { formatDate, formatMoneyCents } from '@/lib/format';

export default function OrdersPage() {
  const { data: orders = [], isLoading } = useQuery({
    queryKey: ['commerce-orders'],
    queryFn: () => commerceApi.orders(),
  });

  if (isLoading) return <PageSkeleton />;

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Billing"
        title="Orders & Receipts"
        description="Review your course purchases and payment references."
      />

      {orders.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="No orders yet"
          description="Your course checkout transactions will appear here."
        />
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Card key={order.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-title-md text-fg">{order.course?.title ?? 'Course Enrollment'}</p>
                <p className="text-caption text-fg-tertiary font-mono">
                  Ref: {order.providerRef ?? order.reference ?? order.id} · {formatDate(order.createdAt)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-title-md text-fg">
                  {formatMoneyCents(order.amountCents, order.currency)}
                </span>
                <Badge tone={order.status === 'PAID' ? 'success' : order.status === 'FAILED' ? 'danger' : 'neutral'}>
                  {order.status}
                </Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
