import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Logo, SkipLink, ThemeToggle } from '@/components/ui';

export default function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-app text-fg">
      <SkipLink />
      <header className="px-4 sm:px-8 h-16 flex items-center justify-between border-b border-line bg-canvas">
        <Logo to="/" />
        <div className="flex items-center gap-3">
          <Link to="/courses" className="text-label-md text-fg-secondary hover:text-fg">
            Browse courses
          </Link>
          <ThemeToggle variant="icon" />
        </div>
      </header>

      <main id="main-content" className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-[440px] rounded-2xl border border-line bg-canvas shadow-float p-7 sm:p-9 space-y-6">
          <div className="space-y-1.5">
            <h1 className="font-display font-bold text-h1 text-fg">{title}</h1>
            {subtitle && <p className="text-body-md text-fg-secondary">{subtitle}</p>}
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
