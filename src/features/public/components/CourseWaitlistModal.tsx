import { useEffect, useState, type FormEvent } from 'react';
import { BellRing } from 'lucide-react';
import { Button, Dialog, TextInput, useToast } from '@/components/ui';
import { siteCmsApi } from '@/lib/api';
import { useAuth } from '@/store/AuthContext';

export interface WaitlistTarget {
  courseId?: string;
  courseTitle: string;
  category?: string;
}

export function CourseWaitlistModal({
  target,
  onClose,
}: {
  target: WaitlistTarget | null;
  onClose: () => void;
}) {
  const { user } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user?.fullName ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (user?.fullName && !name) setName(user.fullName);
    if (user?.email && !email) setEmail(user.email);
  }, [user, name, email]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!target) return;
    if (!name.trim() || !email.trim()) {
      toast('Please enter your name and email address.', 'danger');
      return;
    }
    setSubmitting(true);
    try {
      await siteCmsApi.registerWaitlist({
        courseId: target.courseId,
        courseTitle: target.courseTitle,
        category: target.category,
        name: name.trim(),
        email: email.trim(),
      });
      toast(`Registered! You will be notified first when ${target.courseTitle} launches.`, 'success');
      onClose();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to register interest right now.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={Boolean(target)}
      onClose={onClose}
      title={target ? `Notify me: ${target.courseTitle}` : 'Register Interest'}
      size="sm"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-start gap-3 rounded-xl border border-line bg-surface p-3.5 text-body-sm text-fg-secondary">
          <BellRing className="w-4 h-4 text-fg-brand shrink-0 mt-0.5" />
          <p>
            This course is not available yet. Register your interest to get priority enrollment access and be the first notified when it opens.
          </p>
        </div>
        <TextInput
          label="Full Name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ada Lovelace"
        />
        <TextInput
          label="Email Address"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" loading={submitting}>
            Notify Me
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
