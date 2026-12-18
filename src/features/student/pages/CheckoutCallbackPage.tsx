import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';
import { Button, Card } from '@/components/ui';
import { commerceApi } from '@/lib/api';

export default function CheckoutCallbackPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const orderId = params.get('orderId') ?? '';
  const [status, setStatus] = useState<'verifying' | 'paid' | 'pending' | 'error'>('verifying');
  const [courseId, setCourseId] = useState<string>('');
  const [message, setMessage] = useState('Confirming your payment with our payment gateway…');

  useEffect(() => {
    if (!orderId) {
      setStatus('error');
      setMessage('Missing order reference in callback URL.');
      return;
    }

    let cancelled = false;
    (async () => {
      try {
        const order = await commerceApi.verifyOrder(orderId);
        if (cancelled) return;
        setCourseId(order.courseId || '');
        if (order.status === 'PAID') {
          setStatus('paid');
          setMessage('Payment confirmed! Your full course access is now unlocked.');
        } else {
          setStatus('pending');
          setMessage('Your payment is still processing. Refresh in a few seconds or check Orders.');
        }
      } catch (err) {
        if (cancelled) return;
        setStatus('error');
        setMessage(err instanceof Error ? err.message : 'Unable to verify payment status.');
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [orderId]);

  return (
    <div className="max-w-lg mx-auto py-12">
      <Card className="p-8 text-center space-y-5">
        {status === 'verifying' && (
          <Loader2 className="w-10 h-10 text-fg-brand animate-spin mx-auto" aria-hidden />
        )}
        {status === 'paid' && (
          <CheckCircle2 className="w-12 h-12 text-fg-success mx-auto" aria-hidden />
        )}
        {(status === 'pending' || status === 'error') && (
          <XCircle className="w-12 h-12 text-fg-danger mx-auto" aria-hidden />
        )}

        <div className="space-y-2">
          <h1 className="text-h2 text-fg">
            {status === 'verifying'
              ? 'Verifying Payment'
              : status === 'paid'
                ? 'Enrollment Unlocked'
                : status === 'pending'
                  ? 'Payment Processing'
                  : 'Verification Issue'}
          </h1>
          <p className="text-body-md text-fg-secondary">{message}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 pt-2">
          {status === 'paid' && courseId ? (
            <Button variant="primary" onClick={() => navigate(`/app/courses/${courseId}`)}>
              Start Learning Now
            </Button>
          ) : (
            <Button variant="primary" to="/app/orders">
              View Orders
            </Button>
          )}
          <Button variant="secondary" to="/app/courses">
            My Courses
          </Button>
        </div>
      </Card>
    </div>
  );
}
