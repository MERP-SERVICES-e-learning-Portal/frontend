import { useState, type FormEvent } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { ShieldCheck } from 'lucide-react';
import { Badge, Button, Card, PageHeader, TextInput, useToast } from '@/components/ui';
import { authApi, verificationApi } from '@/lib/api';
import { useAuth } from '@/store/AuthContext';

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { show } = useToast();

  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  const { data: verification } = useQuery({
    queryKey: ['verification-status'],
    queryFn: () => verificationApi.status(),
    retry: false,
  });

  const profileMutation = useMutation({
    mutationFn: () => authApi.updateProfile({ fullName: fullName.trim() }),
    onSuccess: async () => {
      await refreshUser();
      show({ tone: 'success', title: 'Profile updated', description: 'Your account details were saved.' });
    },
    onError: (err) => {
      show({ tone: 'danger', title: 'Update failed', description: err instanceof Error ? err.message : 'Try again.' });
    },
  });

  const passwordMutation = useMutation({
    mutationFn: () => authApi.changePassword({ currentPassword, newPassword }),
    onSuccess: () => {
      setCurrentPassword('');
      setNewPassword('');
      show({ tone: 'success', title: 'Password updated', description: 'Your password has been changed.' });
    },
    onError: (err) => {
      show({ tone: 'danger', title: 'Password update failed', description: err instanceof Error ? err.message : 'Try again.' });
    },
  });

  const handleProfileSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    profileMutation.mutate();
  };

  const handlePasswordSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword || newPassword.length < 8) return;
    passwordMutation.mutate();
  };

  return (
    <div className="space-y-6 max-w-[760px]">
      <PageHeader
        eyebrow="Account"
        title="Profile & Verification"
        description="Manage your learner identity, password, and email verification status."
      />

      <Card className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-5 h-5 text-fg-brand" />
          <div>
            <p className="text-title-md text-fg">Verification Status</p>
            <p className="text-caption text-fg-tertiary">{user?.email}</p>
          </div>
        </div>
        <Badge tone={verification?.emailVerified ? 'success' : 'neutral'}>
          {verification?.status ?? user?.verificationStatus ?? 'UNVERIFIED'}
        </Badge>
      </Card>

      <Card>
        <form onSubmit={handleProfileSubmit} className="space-y-4">
          <h2 className="text-h3 text-fg">Personal Information</h2>
          <TextInput
            label="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <TextInput label="Email Address" value={user?.email ?? ''} disabled />
          <Button type="submit" variant="primary" loading={profileMutation.isPending}>
            Save Profile
          </Button>
        </form>
      </Card>

      <Card>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <h2 className="text-h3 text-fg">Change Password</h2>
          <TextInput
            label="Current Password"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
          <TextInput
            label="New Password"
            type="password"
            minLength={8}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <Button type="submit" variant="secondary" loading={passwordMutation.isPending}>
            Update Password
          </Button>
        </form>
      </Card>
    </div>
  );
}
