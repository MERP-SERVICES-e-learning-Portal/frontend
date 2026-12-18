import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

const STAGES = [
  'Initializing Studio',
  'Loading Curriculum',
  'Preparing Experience',
] as const;

/**
 * Choreographed studio preloader shown on initial page load.
 * Runs a smooth 0–100% progress sequence (~1.6s) followed by a vertical curtain reveal.
 */
export function BrandLoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase !== 'visible') return;

    const duration = 1600;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve so progress accelerates smoothly and settles at 100%
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase('exiting');
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'exiting') return;
    const exitTimer = window.setTimeout(() => {
      setPhase('done');
    }, 600);
    return () => window.clearTimeout(exitTimer);
  }, [phase]);

  if (phase === 'done') return null;

  const stageLabel =
    progress < 38 ? STAGES[0] : progress < 78 ? STAGES[1] : STAGES[2];

  return (
    <div
      role="status"
      aria-label="Loading MERP Academy"
      className={cn(
        'fixed inset-0 z-[120] flex flex-col justify-between bg-[#160A13] text-white px-6 py-8 sm:px-10 sm:py-10 transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
        phase === 'exiting'
          ? 'opacity-0 -translate-y-6 pointer-events-none'
          : 'opacity-100 translate-y-0',
      )}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-caption uppercase tracking-[0.22em] text-white/50">
        <span>MERP Academy</span>
        <span className="font-mono text-[#DCC921]">{String(progress).padStart(2, '0')}%</span>
      </div>

      {/* Center Stage: Framed Brand Mark & Kinetic Tagline */}
      <div className="mx-auto w-full max-w-[360px] flex flex-col items-center text-center space-y-7">
        <div className="relative p-5">
          {/* Corner Frame Brackets */}
          <span aria-hidden="true" className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#DCC921]/70 rounded-tl-sm" />
          <span aria-hidden="true" className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#DCC921]/70 rounded-tr-sm" />
          <span aria-hidden="true" className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#DCC921]/70 rounded-bl-sm" />
          <span aria-hidden="true" className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#DCC921]/70 rounded-br-sm" />

          <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
            <img
              src="/brand/merp-logo.svg"
              alt="MERP Academy"
              width={148}
              height={52}
              className="h-9 sm:h-10 w-auto block select-none"
            />
          </div>
        </div>

        <div className="space-y-2">
          <p className="font-display font-bold text-h2 sm:text-h1 tracking-[-0.02em] text-white">
            Design. Engineering.{' '}
            <span className="font-serif italic font-normal text-[#FFCCF4]">Craft.</span>
          </p>
          <p className="text-caption uppercase tracking-[0.22em] text-white/60">
            {stageLabel}
          </p>
        </div>

        {/* Smooth Progress Track */}
        <div className="w-full space-y-2">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FFCCF4] via-[#DCC921] to-white transition-[width] duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom Caption */}
      <div className="flex items-center justify-center text-caption tracking-[0.18em] uppercase text-white/40">
        <span>Studio-Grade Learning Platform</span>
      </div>
    </div>
  );
}

/**
 * Clean inline loading view used for Suspense route transitions and portal redirects.
 */
export function RouteLoadingScreen({ label = 'Loading experience…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-16"
    >
      <div className="w-full max-w-[240px] flex flex-col items-center text-center space-y-4">
        <div className="rounded-lg border border-line bg-white px-3 py-1.5">
          <img
            src="/brand/merp-logo.svg"
            alt="MERP Academy"
            width={108}
            height={38}
            className="h-6 w-auto block select-none"
          />
        </div>
        <div className="h-[2.5px] w-full overflow-hidden rounded-full bg-subtle">
          <div
            className="h-full w-1/2 rounded-full bg-gradient-to-r from-[#671355] to-[#DCC921]"
            style={{ animation: 'merp-btn-loader 1.05s cubic-bezier(0.22,1,0.36,1) infinite' }}
          />
        </div>
        <p className="text-caption text-fg-secondary">{label}</p>
      </div>
    </div>
  );
}
