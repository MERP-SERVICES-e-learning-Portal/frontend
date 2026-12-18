import { Outlet, useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  LayoutDashboard,
  LogOut,
  Receipt,
  UserCheck,
} from 'lucide-react';
import {
  AppShell,
  Avatar,
  Menu,
  MobileTabBar,
  NavItem,
  NavSection,
  Sidebar,
  ThemeToggle,
  TopBar,
  useToast,
} from '@/components/ui';
import { useAuth } from '@/store/AuthContext';

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { show } = useToast();

  const handleLogout = async () => {
    await logout();
    show({ tone: 'info', title: 'Signed out', description: 'You have been signed out safely.' });
    navigate('/login');
  };

  const sidebar = (
    <Sidebar
      logoTo="/app"
      footer={
        <div className="flex items-center justify-between gap-2">
          <ThemeToggle variant="segmented" />
        </div>
      }
    >
      <NavSection label="Learning">
        <NavItem to="/app" end icon={LayoutDashboard} label="Dashboard" />
        <NavItem to="/app/courses" icon={BookOpen} label="My Courses" />
        <NavItem to="/app/assessments" icon={ClipboardCheck} label="Assessments" />
        <NavItem to="/verify" icon={Award} label="Verify Certificate" />
      </NavSection>

      <NavSection label="Account">
        <NavItem to="/app/orders" icon={Receipt} label="Orders & Billing" />
        <NavItem to="/app/profile" icon={UserCheck} label="Profile & Verification" />
        <NavItem to="/courses" icon={Compass} label="Explore Catalogue" />
      </NavSection>
    </Sidebar>
  );

  const mobileTabs = [
    { to: '/app', end: true, icon: LayoutDashboard, label: 'Home' },
    { to: '/app/courses', icon: BookOpen, label: 'Courses' },
    { to: '/app/assessments', icon: ClipboardCheck, label: 'Tasks' },
    { to: '/app/profile', icon: UserCheck, label: 'Profile' },
  ];

  return (
    <AppShell
      sidebar={sidebar}
      bottomBar={<MobileTabBar items={mobileTabs} />}
    >
      <TopBar
        title="Learner Portal"
        subtitle={user?.organization?.name ?? 'MERP Academy'}
        actions={
          <div className="flex items-center gap-2">
            <Menu
              trigger={({ toggle }) => (
                <button
                  type="button"
                  onClick={toggle}
                  className="flex items-center gap-2 rounded-full pl-1 pr-2.5 py-1 border border-line bg-canvas hover:bg-subtle transition-colors"
                >
                  <Avatar name={user?.fullName ?? 'Student'} size={28} accent="brand" />
                  <span className="hidden sm:inline text-label-md text-fg">{user?.fullName ?? 'Student'}</span>
                </button>
              )}
              items={[
                { label: 'Profile & Verification', icon: UserCheck, onSelect: () => navigate('/app/profile') },
                { label: 'Orders & Billing', icon: Receipt, onSelect: () => navigate('/app/orders') },
                { label: 'Sign out', icon: LogOut, tone: 'danger', onSelect: handleLogout },
              ]}
            />
          </div>
        }
      />

      <div className="p-4 sm:p-6 max-w-[1200px] mx-auto w-full pb-24 md:pb-8">
        <Outlet />
      </div>
    </AppShell>
  );
}
