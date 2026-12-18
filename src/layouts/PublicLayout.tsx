import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu as MenuIcon, X } from 'lucide-react';
import { Avatar, Button, Logo, SkipLink, ThemeToggle, useToast } from '@/components/ui';
import { PromoBanner } from '@/components/shared/PromoBanner';
import { SupportChatWidget } from '@/components/shared/SupportChatWidget';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { useAuth } from '@/store/AuthContext';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { isPortalRole } from '@/lib/rbac';
import { siteCmsApi } from '@/lib/api';
import { cn } from '@/lib/utils';

const MOBILE_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/contact', label: 'Contact Us' },
];

export default function PublicLayout() {
  const { user } = useAuth();
  const toast = useToast();
  const { pathname } = useLocation();
  const { data: courses = [] } = usePublishedCourses();
  const { data: siteConfig } = useSiteConfig();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [footerEmail, setFooterEmail] = useState('');
  const [footerSubmitting, setFooterSubmitting] = useState(false);
  const [promoVisible, setPromoVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem('promo_dismissed_active') !== '1';
    } catch {
      return true;
    }
  });
  const dropdownRef = useRef<HTMLDivElement>(null);

  const dismissPromo = () => {
    setPromoVisible(false);
    try {
      window.sessionStorage.setItem('promo_dismissed_active', '1');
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
      await siteCmsApi.subscribeNewsletter({
        email: trimmed,
        interest: 'General',
        source: 'FOOTER',
      });
      setFooterEmail('');
      toast('Subscribed to MERP Academy dispatches.', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to subscribe right now.', 'danger');
    } finally {
      setFooterSubmitting(false);
    }
  };

  const showPromoBar =
    promoVisible &&
    (siteConfig?.sections?.showPromoBanner ?? true) &&
    (siteConfig?.promo?.enabled ?? false);

  const hasFullBleedHero =
    pathname === '/' || pathname === '/about' || pathname === '/contact' || pathname === '/merp500';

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

  const coursesDropdown = (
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
        <span>Courses</span>
        <ChevronDown
          className={cn(
            'w-3.5 h-3.5 transition-transform duration-200',
            coursesOpen && 'rotate-180',
          )}
        />
      </button>

      {coursesOpen && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[720px] max-w-[92vw] rounded-2xl border border-line bg-canvas shadow-overlay p-5 space-y-4 animate-pop-in">
          <div className="flex items-center justify-between px-1 pb-3 border-b border-line-subtle">
            <div>
              <p className="text-caption uppercase tracking-widest text-fg-brand font-semibold">
                MERP Curriculum
              </p>
              <p className="text-body-sm text-fg-secondary">
                Choose a discipline or specialty track to explore live cohorts and upcoming launches.
              </p>
            </div>
            <Link
              to="/courses"
              className="text-label-sm text-fg-brand hover:underline inline-flex items-center gap-1 shrink-0"
            >
              All courses <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
            {(siteConfig?.categories ?? []).map((item) => {
              const liveMatch = courses.find(
                (c) =>
                  c.status === 'PUBLISHED' &&
                  (c.slug === item.slug || c.title.toLowerCase() === item.name.toLowerCase()),
              );
              const to = liveMatch
                ? `/courses/${encodeURIComponent(liveMatch.slug || liveMatch.id)}`
                : `/courses?category=${encodeURIComponent(item.category)}&q=${encodeURIComponent(item.name)}`;
              return (
                <Link
                  key={item.slug}
                  to={to}
                  className="group flex items-center justify-between gap-2 px-3 py-2.5 rounded-lg hover:bg-subtle transition-colors"
                >
                  <span className="text-label-md text-fg group-hover:text-fg-brand transition-colors truncate">
                    {item.name}
                  </span>
                  {liveMatch ? (
                    <span className="w-1.5 h-1.5 rounded-full bg-fg-success shrink-0" title="Available now" />
                  ) : (
                    <span className="text-[10px] uppercase tracking-wider text-fg-tertiary shrink-0">
                      Soon
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-line-subtle flex flex-wrap items-center justify-between gap-3 px-1 text-caption text-fg-tertiary">
            <span>Start any published track free for 2 modules.</span>
            <div className="flex items-center gap-4">
              <Link to="/merp500" className="text-fg-secondary hover:text-fg-brand transition-colors">
                MERP 500 Sprints
              </Link>
              <Link to="/contact" className="text-fg-secondary hover:text-fg-brand transition-colors">
                Team Training
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'text-label-md whitespace-nowrap transition-colors py-1',
      isActive ? 'text-fg font-semibold' : 'text-fg-secondary hover:text-fg',
    );

  const navItems = (
    <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
      <NavLink to="/" end className={navLinkClass}>
        Home
      </NavLink>
      <NavLink to="/about" className={navLinkClass}>
        About
      </NavLink>
      {coursesDropdown}
      <NavLink to="/contact" className={navLinkClass}>
        Contact Us
      </NavLink>
    </nav>
  );

  const portalPath = user && isPortalRole(user.role) ? '/admin' : '/app';
  const portalLabel = user && isPortalRole(user.role) ? 'Admin Portal' : 'Learner Portal';

  const rightActions = (
    <div className="hidden lg:flex items-center justify-end gap-3 shrink-0">
      <ThemeToggle variant="icon" />
      {user ? (
        <Button to={portalPath} variant="primary" size="small" iconRight={ArrowUpRight}>
          <Avatar name={user.fullName} size={18} accent="yellow" />
          <span>{portalLabel}</span>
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

      <main id="main-content" className={cn('flex-1', !hasFullBleedHero && (showPromoBar ? 'pt-28 sm:pt-32' : 'pt-16 sm:pt-20'))}>
        <Outlet />
      </main>

      <footer className="bg-[#120910] text-white border-t border-white/10 overflow-hidden">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-12 sm:pt-20 pb-8 sm:pb-10 space-y-10 sm:space-y-16">
          {/* Top Editorial Statement & Primary Action */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-12 border-b border-white/10">
            <div className="space-y-2 max-w-[540px]">
              <p className="text-caption uppercase tracking-[0.2em] text-[#DCC921] font-semibold">
                MERP Design &amp; Engineering Academy
              </p>
              <h2 className="font-display font-bold text-h1 sm:text-[34px] sm:leading-[1.12] tracking-[-0.02em] text-white">
                Learn by doing, with{' '}
                <span className="font-serif italic font-normal text-[#FFCCF4]">mentors</span>{' '}
                who build.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
              <Button to="/register" variant="highlight" size="medium" iconRight={ArrowUpRight} className="w-full sm:w-auto">
                Start for Free
              </Button>
              <Button
                to="/courses"
                variant="ghost"
                size="medium"
                className="w-full sm:w-auto !text-white !border-white/20 hover:!bg-white/10 hover:!border-white/35"
              >
                Explore Tracks
              </Button>
            </div>
          </div>

          {/* Main Directory + Minimal Inline Newsletter */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-12 gap-10">
            <div className="col-span-2 sm:col-span-4 lg:col-span-4 space-y-5">
              <Logo to="/" />
              <p className="text-body-md text-white/65 max-w-[300px] leading-relaxed">
                Cohort updates, new tracks, and scholarship dates—straight to your inbox.
              </p>
              <form onSubmit={handleFooterSubscribe} className="flex items-center gap-2 max-w-[340px]">
                <input
                  type="email"
                  required
                  value={footerEmail}
                  onChange={(e) => setFooterEmail(e.target.value)}
                  placeholder="you@example.com"
                  aria-label="Footer newsletter email"
                  className="min-w-0 flex-1 h-10 px-3.5 rounded-lg border border-white/15 bg-white/[0.05] text-body-md text-white placeholder:text-white/40 focus:outline-none focus:border-[#DCC921]"
                />
                <button
                  type="submit"
                  disabled={footerSubmitting}
                  className="h-10 px-4 rounded-lg bg-white text-[#120910] text-label-sm font-semibold hover:bg-white/90 disabled:opacity-50 transition-colors shrink-0"
                >
                  {footerSubmitting ? '...' : 'Join'}
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 lg:col-start-6 space-y-3.5">
              <p className="text-caption uppercase tracking-widest text-white/45 font-medium">Programs</p>
              <ul className="space-y-2.5 text-body-md text-white/75">
                <li><Link to="/courses" className="hover:text-white transition-colors">All Courses</Link></li>
                <li><Link to="/merp500" className="hover:text-white transition-colors">MERP 500</Link></li>
                <li><Link to="/verify" className="hover:text-white transition-colors">Verify Certificate</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2 space-y-3.5">
              <p className="text-caption uppercase tracking-widest text-white/45 font-medium">Academy</p>
              <ul className="space-y-2.5 text-body-md text-white/75">
                <li><Link to="/about" className="hover:text-white transition-colors">About MERP</Link></li>
                <li><Link to="/contact" className="hover:text-white transition-colors">Admissions</Link></li>
                <li><Link to="/app" className="hover:text-white transition-colors">Student Portal</Link></li>
                <li><Link to="/honor-code" className="hover:text-white transition-colors">Honor Code</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-3 space-y-3.5">
              <p className="text-caption uppercase tracking-widest text-white/45 font-medium">Legal &amp; Trust</p>
              <ul className="space-y-2.5 text-body-md text-white/75">
                <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
                <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link to="/refunds" className="hover:text-white transition-colors">Refund Policy</Link></li>
                <li><Link to="/accessibility" className="hover:text-white transition-colors">Accessibility</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized Architectural Wordmark */}
        <div aria-hidden="true" className="max-w-[1240px] mx-auto px-4 sm:px-6 select-none pointer-events-none">
          <p className="font-display font-bold text-[15vw] sm:text-[13vw] lg:text-[148px] leading-[0.82] tracking-[-0.04em] text-white/[0.04] whitespace-nowrap -mb-2 sm:-mb-4">
            MERP ACADEMY
          </p>
        </div>

        <div className="border-t border-white/10 py-6 px-4 sm:px-6 bg-[#0D060C]">
          <div className="max-w-[1240px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-4 text-caption text-white/50">
            <span className="text-center lg:text-left">
              © {new Date().getFullYear()} MERP Design Academy Ltd. All rights reserved.
            </span>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
              <Link to="/terms" className="hover:text-white transition-colors">Terms</Link>
              <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
              <Link to="/refunds" className="hover:text-white transition-colors">Refunds</Link>
              <Link to="/cookies" className="hover:text-white transition-colors">Cookies</Link>
              <Link to="/honor-code" className="hover:text-white transition-colors">Honor Code</Link>
              <Link to="/accessibility" className="hover:text-white transition-colors">Accessibility</Link>
            </div>

            <div className="flex items-center gap-2.5" aria-label="Social media links">
              <a
                href="https://x.com/Merpdesignacad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MERP Academy on X"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 hover:border-white/35 text-white/75 hover:text-white inline-flex items-center justify-center transition-all"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/merp-design-academy-i-b3a1702b9/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MERP Academy on LinkedIn"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 hover:border-white/35 text-white/75 hover:text-white inline-flex items-center justify-center transition-all"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/merpdesignacademy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MERP Academy on Instagram"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 hover:border-white/35 text-white/75 hover:text-white inline-flex items-center justify-center transition-all"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@merpdesignacademy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="MERP Academy on YouTube"
                className="w-8 h-8 rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/15 hover:border-white/35 text-white/75 hover:text-white inline-flex items-center justify-center transition-all"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
      <SupportChatWidget />
    </div>
  );
}
