import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu as MenuIcon, X, ArrowRight, ShieldCheck } from 'lucide-react';
import { Avatar, Button, Logo, SkipLink, ThemeToggle } from '@/components/ui';
import { useAuth } from '@/store/AuthContext';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/courses', label: 'Courses' },
  { to: '/merp500', label: 'MERP 500' },
  { to: '/verify', label: 'Verify Certificate' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-app text-fg">
      <SkipLink />

      <header className="sticky top-0 z-40 border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Logo to="/" />
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-1.5 rounded-md text-label-md transition-colors',
                      isActive
                        ? 'bg-brand-subtle text-fg-brand font-semibold'
                        : 'text-fg-secondary hover:text-fg hover:bg-subtle',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle variant="icon" />
            {user ? (
              <Button to="/app" variant="primary" size="small" iconRight={ArrowRight}>
                <Avatar name={user.fullName} size={20} accent="yellow" />
                <span>Learner Portal</span>
              </Button>
            ) : (
              <>
                <Button to="/login" variant="ghost" size="small">
                  Sign in
                </Button>
                <Button to="/register" variant="primary" size="small" iconRight={ArrowRight}>
                  Start learning
                </Button>
              </>
            )}
          </div>

          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle variant="icon" />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="p-2 rounded-md border border-line bg-canvas text-fg"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-line bg-canvas px-4 py-4 space-y-2 animate-slide-down">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-2 rounded-md text-label-lg',
                    isActive ? 'bg-brand-subtle text-fg-brand font-semibold' : 'text-fg-secondary hover:bg-subtle',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-line flex flex-col gap-2">
              {user ? (
                <Button to="/app" variant="primary" onClick={() => setMobileOpen(false)}>
                  Open Learner Portal
                </Button>
              ) : (
                <>
                  <Button to="/login" variant="secondary" onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Button>
                  <Button to="/register" variant="primary" onClick={() => setMobileOpen(false)}>
                    Start learning
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-line bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <Logo to="/" />
            <p className="text-body-md text-fg-secondary leading-relaxed">
              Structured, mentor-led design and technology education with verified completion credentials.
            </p>
            <div className="inline-flex items-center gap-1.5 text-caption text-fg-tertiary">
              <ShieldCheck className="w-4 h-4 text-fg-brand" />
              <span>Verified Cohort & Certificate Platform</span>
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-label-sm uppercase tracking-wider text-fg-tertiary">Academy</p>
            <ul className="space-y-2 text-body-md text-fg-secondary">
              <li><Link to="/courses" className="hover:text-fg-brand">Course Catalogue</Link></li>
              <li><Link to="/merp500" className="hover:text-fg-brand">MERP 500 Cohort</Link></li>
              <li><Link to="/verify" className="hover:text-fg-brand">Verify Certificate</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-label-sm uppercase tracking-wider text-fg-tertiary">Company</p>
            <ul className="space-y-2 text-body-md text-fg-secondary">
              <li><Link to="/about" className="hover:text-fg-brand">About MERP</Link></li>
              <li><Link to="/contact" className="hover:text-fg-brand">Contact & Support</Link></li>
              <li><Link to="/privacy" className="hover:text-fg-brand">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-label-sm uppercase tracking-wider text-fg-tertiary">Learner Access</p>
            <ul className="space-y-2 text-body-md text-fg-secondary">
              <li><Link to="/login" className="hover:text-fg-brand">Student Sign In</Link></li>
              <li><Link to="/register" className="hover:text-fg-brand">Create Account</Link></li>
              <li><Link to="/app" className="hover:text-fg-brand">Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line-subtle py-4 px-4 sm:px-6">
          <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-caption text-fg-tertiary">
            <span>© {new Date().getFullYear()} MERP Design Academy. All rights reserved.</span>
            <span>Built for modern design & engineering cohorts.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
