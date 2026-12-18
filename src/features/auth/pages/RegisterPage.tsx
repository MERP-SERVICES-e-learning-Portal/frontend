import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '@/layouts/AuthLayout';
import { Button, TextInput, useToast } from '@/components/ui';
import { useAuth } from '@/store/AuthContext';

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await register({ fullName: fullName.trim(), email: email.trim(), password });
      toast('Welcome to MERP Academy.', 'success');
      navigate('/app', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to create account.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout title="Create account" subtitle="Join a cohort and start building verified skills.">
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-md border border-line bg-tint-danger px-3.5 py-2.5 text-body-md text-fg-danger">
            {error}
          </div>
        )}
        <TextInput
          label="Full Name"
          required
          autoComplete="name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Ada Lovelace"
        />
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
          minLength={8}
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 8 characters"
        />
        <Button type="submit" variant="primary" className="w-full" loading={submitting}>
          Create learner account
        </Button>
        <p className="text-caption text-fg-tertiary text-center leading-relaxed">
          By creating an account, you agree to our{' '}
          <Link to="/terms" className="text-fg-secondary hover:text-fg-brand underline">
            Terms of Use
          </Link>
          ,{' '}
          <Link to="/privacy" className="text-fg-secondary hover:text-fg-brand underline">
            Privacy Policy
          </Link>
          , and{' '}
          <Link to="/honor-code" className="text-fg-secondary hover:text-fg-brand underline">
            Academic Honor Code
          </Link>
          .
        </p>
      </form>
      <p className="text-body-md text-fg-secondary text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-fg-brand font-medium hover:underline">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  );
}
