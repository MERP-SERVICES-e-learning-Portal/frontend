import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ArrowUpRight, Menu as MenuIcon, X } from 'lucide-react';
import { Avatar, Button, Logo, SkipLink, ThemeToggle } from '@/components/ui';
import { useAuth } from '@/store/AuthContext';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/courses', label: 'Courses' },
  { to: '/merp500', label: 'MERP 500' },
  { to: '/verify', label: 'Verify' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-app text-fg">
      <SkipLink />

      <header
        className={cn(
          'sticky top-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-canvas/85 backdrop-blur-xl border-b border-line shadow-sm'
            : 'bg-canvas/95 border-b border-line-subtle',
        )}
      >
        <div
          className={cn(
            'max-w-[1240px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300',
            scrolled ? 'h-16' : 'h-[74px]',
          )}
        >
          <Logo to="/" />

          {/* Centered Pill Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-full border border-line bg-surface/90 p-1 shadow-sm"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'px-3.5 py-1.5 rounded-full text-label-sm transition-all duration-200',
                    isActive
                      ? 'bg-canvas text-fg font-semibold shadow-sm'
                      : 'text-fg-secondary hover:text-fg',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <ThemeToggle variant="icon" />
            {user ? (
              <Button to="/app" variant="primary" size="small" iconRight={ArrowUpRight}>
                <Avatar name={user.fullName} size={18} accent="yellow" />
                <span>Portal</span>
              </Button>
            ) : (
              <>
                <Button to="/login" variant="ghost" size="small">
                  Sign in
                </Button>
                <Button to="/register" variant="primary" size="small" iconRight={ArrowUpRight}>
                  Apply now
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
              className="p-2 rounded-lg border border-line bg-canvas text-fg"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-line bg-canvas px-4 py-5 space-y-2 animate-slide-down">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-2.5 rounded-lg text-label-lg',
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
                    Apply now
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
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-4">
            <Logo to="/" />
            <p className="text-body-md text-fg-secondary max-w-[340px] leading-relaxed">
              Studio-grade design and software engineering education—built around weekly critiques, real deliverables, and verified credentials.
            </p>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-caption uppercase tracking-widest text-fg-tertiary">Programs</p>
            <ul className="space-y-2.5 text-body-md text-fg-secondary">
              <li><Link to="/courses" className="hover:text-fg transition-colors">All Tracks</Link></li>
              <li><Link to="/merp500" className="hover:text-fg transition-colors">MERP 500</Link></li>
              <li><Link to="/verify" className="hover:text-fg transition-colors">Verify Credential</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <p className="text-caption uppercase tracking-widest text-fg-tertiary">Studio</p>
            <ul className="space-y-2.5 text-body-md text-fg-secondary">
              <li><Link to="/about" className="hover:text-fg transition-colors">About MERP</Link></li>
              <li><Link to="/contact" className="hover:text-fg transition-colors">Admissions</Link></li>
              <li><Link to="/privacy" className="hover:text-fg transition-colors">Privacy</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <p className="text-caption uppercase tracking-widest text-fg-tertiary">Learner Portal</p>
            <ul className="space-y-2.5 text-body-md text-fg-secondary">
              <li><Link to="/login" className="hover:text-fg transition-colors">Student Sign In</Link></li>
              <li><Link to="/register" className="hover:text-fg transition-colors">Create Account</Link></li>
              <li><Link to="/app" className="hover:text-fg transition-colors">My Dashboard</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line-subtle py-5 px-4 sm:px-6">
          <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-caption text-fg-tertiary">
            <span>© {new Date().getFullYear()} MERP Design Academy. All rights reserved.</span>
            <span>Design · Engineering · Growth · Media</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
