import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '@/layouts/AuthLayout';
import { Button, TextInput, useToast } from '@/components/ui';
import { isPortalRole } from '@/lib/rbac';
import { useAuth } from '@/store/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const requestedFrom = (location.state as { from?: string } | null)?.from;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const signedIn = await login(email.trim(), password);
      const target = requestedFrom || (isPortalRole(signedIn.role) ? '/admin' : '/app');
      toast(
        isPortalRole(signedIn.role)
          ? 'Signed in to MERP Admin Portal.'
          : 'Signed in to your learner portal.',
        'success',
      );
      navigate(target, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Sign in" subtitle="Access your courses, assessments, and certificates.">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md border border-line bg-tint-danger px-3.5 py-2.5 text-body-md text-fg-danger">
            {error}
          </div>
        )}
        <TextInput
          label="Email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
        />
        <TextInput
          label="Password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />
        <Button type="submit" variant="primary" className="w-full" loading={submitting}>
          Sign in
        </Button>
      </form>
      <p className="text-body-md text-fg-secondary text-center">
        New to MERP Academy?{' '}
        <Link to="/register" className="text-fg-brand font-medium hover:underline">
          Create an account
        </Link>
      </p>
    </AuthLayout>
  );
}
