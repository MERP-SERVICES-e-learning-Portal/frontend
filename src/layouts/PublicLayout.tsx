import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { Avatar, Button, Logo, SkipLink, ThemeToggle, useToast } from '@/components/ui';
import { PromoBanner } from '@/components/shared/PromoBanner';
import { InformationDeskWidget } from '@/components/shared/InformationDeskWidget';
import { ACTIVE_PROMO } from '@/data/promotions';
import { useAuth } from '@/store/AuthContext';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { apiRequest } from '@/lib/http';
import { formatNGN } from '@/lib/format';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { to: '/merp500', label: 'MERP 500' },
  { to: '/verify', label: 'Verify' },
  { to: '/about', label: 'About' },
];

const MOBILE_LINKS = [
  { to: '/courses', label: 'All Programs' },
  { to: '/merp500', label: 'MERP 500' },
  { to: '/verify', label: 'Verify Certificate' },
  { to: '/about', label: 'About MERP' },
  { to: '/contact', label: 'Contact & Admissions' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const toast = useToast();
  const { pathname } = useLocation();
  const { data: courses } = usePublishedCourses();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSubmitting, setFooterSubmitting] = useState(false);
  const [promoVisible, setPromoVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem(`promo_dismissed_${ACTIVE_PROMO.id}`) !== '1';
    } catch {
      return true;
    }
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dismissPromo = () => {
    setPromoVisible(false);
    try {
      window.sessionStorage.setItem(`promo_dismissed_${ACTIVE_PROMO.id}`, '1');
    } catch {
      // ignore storage errors
    }
  };

  const handleFooterSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = footerEmail.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast('Please enter a valid email address.', 'danger');
      return;
    }
    setFooterSubmitting(true);
    try {
      await apiRequest('/marketing/subscribe', {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ email: trimmed, interest: 'General' }),
      }).catch(() => undefined);
      setFooterEmail('');
      toast('Subscribed to MERP Academy dispatches.', 'success');
    } finally {
      setFooterSubmitting(false);
    }
  };

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setCoursesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!coursesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCoursesOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [coursesOpen]);

  const programsDropdown = (
    <div ref={dropdownRef} className="relative">
      <button
        type="button"
        aria-expanded={coursesOpen}
        onClick={() => setCoursesOpen((v) => !v)}
        className={cn(
          'inline-flex items-center gap-1 text-label-md whitespace-nowrap transition-colors py-1',
          pathname.startsWith('/courses') || coursesOpen
            ? 'text-fg font-semibold'
            : 'text-fg-secondary hover:text-fg',
        )}
      >
        <span>Programs</span>
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 transition-transform duration-200',
            coursesOpen && 'rotate-180',
          )}
        />
      </button>

      {coursesOpen && (
        <div className="absolute left-0 top-full mt-3 w-[420px] max-w-[90vw] rounded-xl border border-line bg-canvas shadow-overlay p-4 space-y-3 animate-pop-in">
          <div className="flex items-center justify-between px-2 pb-2 border-b border-line-subtle">
            <span className="text-caption uppercase tracking-widest text-fg-tertiary">
              Career Tracks
            </span>
            <Link
              to="/courses"
              className="text-label-sm text-fg-brand hover:underline inline-flex items-center gap-1"
            >
              View catalogue <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-1">
            {courses.slice(0, 4).map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="flex items-center justify-between gap-3 px-2.5 py-2 rounded-lg hover:bg-subtle transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-label-md text-fg truncate">{course.title}</p>
                  <p className="text-caption text-fg-tertiary">
                    {course.category ?? 'Track'} · {course.durationLabel ?? '12 weeks'}
                  </p>
                </div>
                <span className="text-label-sm text-fg-secondary shrink-0">
                  {course.priceNaira > 0 ? formatNGN(course.priceNaira) : 'Free'}
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const navItems = (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
      {programsDropdown}
      {NAV_LINKS.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            cn(
              'text-label-md whitespace-nowrap transition-colors py-1',
              isActive ? 'text-fg font-semibold' : 'text-fg-secondary hover:text-fg',
            )
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );

  const rightActions = (
    <div className="hidden lg:flex items-center justify-end gap-3 shrink-0">
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          cn(
            'text-label-md whitespace-nowrap px-2 py-1 transition-colors',
            isActive ? 'text-fg font-semibold' : 'text-fg-secondary hover:text-fg',
          )
        }
      >
        Contact
      </NavLink>
      <span className="h-4 w-px bg-line" aria-hidden="true" />
      <ThemeToggle variant="icon" />
      {user ? (
        <Button to="/app" variant="primary" size="small" iconRight={ArrowUpRight}>
          <Avatar name={user.fullName} size={18} accent="yellow" />
          <span>Learner Portal</span>
        </Button>
      ) : (
        <div className="flex items-center gap-2">
          <Button to="/login" variant="ghost" size="small">
            Sign in
          </Button>
          <Button to="/register" variant="primary" size="small" iconRight={ArrowUpRight}>
            Enroll now
          </Button>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-app text-fg overflow-x-clip">
      <SkipLink />

      <div className="fixed top-0 inset-x-0 z-50">
        <PromoBanner visible={promoVisible} onDismiss={dismissPromo} />
        <header
          className={cn(
            'transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled || coursesOpen || mobileOpen
              ? 'bg-canvas-blur backdrop-blur-xl border-b border-line shadow-sm'
              : 'bg-transparent border-b border-transparent',
          )}
        >
        <div
          className={cn(
            'relative max-w-[1240px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
            scrolled ? 'h-16' : 'h-20',
          )}
        >
          {/* Persistent Logo — smoothly glides from left to center on scroll */}
          <div
            className={cn(
              'absolute top-1/2 -translate-y-1/2 z-10 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[left,transform]',
              scrolled
                ? 'left-4 sm:left-6 translate-x-0 lg:left-1/2 lg:-translate-x-1/2'
                : 'left-4 sm:left-6 translate-x-0',
            )}
          >
            <Logo to="/" />
          </div>

          {/* Left Nav — smoothly shifts left as Logo glides to center */}
          <div
            className={cn(
              'hidden lg:flex items-center transition-[padding] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
              scrolled ? 'lg:pl-0' : 'lg:pl-36',
            )}
          >
            {navItems}
          </div>

          {rightActions}

          {/* Mobile & Tablet Controls (< lg) */}
          <div className="flex lg:hidden items-center justify-end gap-2 ml-auto">
            <ThemeToggle variant="icon" />
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="p-2 rounded-lg border border-line bg-canvas text-fg"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-line bg-canvas px-4 sm:px-6 py-5 space-y-2 animate-slide-down max-h-[calc(100vh-4rem)] overflow-y-auto">
            {MOBILE_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-2.5 rounded-lg text-label-lg',
                    isActive
                      ? 'bg-brand-subtle text-fg-brand font-semibold'
                      : 'text-fg-secondary hover:bg-subtle',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-line grid grid-cols-1 sm:grid-cols-2 gap-2">
              {user ? (
                <Button to="/app" variant="primary" className="sm:col-span-2" onClick={() => setMobileOpen(false)}>
                  Open Learner Portal
                </Button>
              ) : (
                <>
                  <Button to="/login" variant="secondary" onClick={() => setMobileOpen(false)}>
                    Sign in
                  </Button>
                  <Button to="/register" variant="primary" onClick={() => setMobileOpen(false)}>
                    Enroll now
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
        </header>
      </div>

      <main id="main-content" className={cn('flex-1', !isHome && (promoVisible ? 'pt-28 sm:pt-32' : 'pt-16 sm:pt-20'))}>
        <Outlet />
      </main>

      <footer className="border-t border-line bg-canvas">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Logo to="/" />
            <p className="text-body-md text-fg-secondary max-w-[320px] leading-relaxed">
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
            <p className="text-caption uppercase tracking-widest text-fg-tertiary">Organization</p>
            <ul className="space-y-2.5 text-body-md text-fg-secondary">
              <li><Link to="/about" className="hover:text-fg transition-colors">About MERP</Link></li>
              <li><Link to="/contact" className="hover:text-fg transition-colors">Admissions</Link></li>
              <li><Link to="/app" className="hover:text-fg transition-colors">Learner Portal</Link></li>
              <li><Link to="/privacy" className="hover:text-fg transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-3">
            <p className="text-caption uppercase tracking-widest text-fg-tertiary">Newsletter</p>
            <p className="text-body-md text-fg-secondary">
              Get cohort intake dates, scholarship drops, and curriculum updates.
            </p>
            <form onSubmit={handleFooterSubscribe} className="flex items-center gap-2 pt-1">
              <input
                type="email"
                required
                value={footerEmail}
                onChange={(e) => setFooterEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Footer newsletter email"
                className="min-w-0 flex-1 h-10 px-3.5 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
              />
              <button
                type="submit"
                disabled={footerSubmitting}
                className="h-10 px-4 rounded-lg bg-action-primary text-fg-onbrand text-label-sm font-medium hover:bg-action-primary-hover disabled:opacity-50 transition-colors shrink-0"
              >
                {footerSubmitting ? '...' : 'Join'}
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-line-subtle py-5 px-4 sm:px-6">
          <div className="max-w-[1240px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-caption text-fg-tertiary">
            <span>© {new Date().getFullYear()} MERP Design Academy. All rights reserved.</span>
            <span>Design · Engineering · Growth · Media</span>
          </div>
        </div>
      </footer>
      <InformationDeskWidget />
    </div>
  );
}
