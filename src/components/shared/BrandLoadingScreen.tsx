import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface BrandLoadingScreenProps {
  /** Pass the active pathname so the cinematic loader plays on initial load and every screen transition. */
  routeKey?: string;
}

/**
 * Intentional, studio-grade cinematic preloader across initial load & route screens:
 * 1. Masked logo rise-in
 * 2. Unhurried choreographed progress curve with brief poise & settle at 100%
 * 3. Smooth architectural upward curtain wipe revealing the screen beneath
 */
export function BrandLoadingScreen({ routeKey = '/' }: BrandLoadingScreenProps) {
  const isFirstMount = useRef(true);
  const [progress, setProgress] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<'visible' | 'settling' | 'exiting' | 'done'>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'done';
    }
    return 'visible';
  });

  // Reset & replay the cinematic transition whenever the route screen changes
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setPhase('done');
      return;
    }

    setProgress(0);
    setMounted(false);
    setPhase('visible');

    const initial = isFirstMount.current;
    isFirstMount.current = false;

    const duration = initial ? 3000 : 1800;
    const settleDuration = initial ? 380 : 240;
    const exitDuration = initial ? 1050 : 850;

    const frame = window.requestAnimationFrame(() => setMounted(true));
    const start = performance.now();
    let rafId = 0;
    let settleTimer = 0;
    let exitTimer = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      // Intentional 3-beat studio curve: steady launch -> brief poise -> confident finish
      let eased: number;
      if (t < 0.55) {
        eased = (t / 0.55) * 0.68;
      } else if (t < 0.75) {
        eased = 0.68 + ((t - 0.55) / 0.2) * 0.08;
      } else {
        const tail = (t - 0.75) / 0.25;
        eased = 0.76 + (1 - Math.pow(1 - tail, 2)) * 0.24;
      }

      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setPhase('settling');
        settleTimer = window.setTimeout(() => {
          setPhase('exiting');
          exitTimer = window.setTimeout(() => {
            setPhase('done');
          }, exitDuration);
        }, settleDuration);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      window.clearTimeout(exitTimer);
    };
  }, [routeKey]);

  if (phase === 'done') return null;

  return (
    <div
      role="status"
      aria-label="Loading MERP Academy"
      className={cn(
        'fixed inset-0 z-[120] flex flex-col items-center justify-center bg-canvas px-6 transition-transform duration-[1000ms] ease-[cubic-bezier(0.83,0,0.17,1)] will-change-transform',
        phase === 'exiting' ? '-translate-y-full pointer-events-none' : 'translate-y-0',
      )}
    >
      <div
        className={cn(
          'w-full max-w-[340px] flex flex-col items-center gap-8 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
          phase === 'exiting' ? 'opacity-0 scale-[0.97]' : 'opacity-100 scale-100',
        )}
      >
        {/* Masked cinematic logo rise */}
        <div className="overflow-hidden py-1">
          <div
            className={cn(
              'rounded-lg bg-white px-4 py-2 transition-all duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]',
              mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0',
            )}
          >
            <img
              src="/brand/merp-logo.svg"
              alt="MERP Academy"
              width={140}
              height={49}
              className="h-8 sm:h-9 w-auto block select-none"
            />
          </div>
        </div>

        {/* Sleek 2px hairline progress track + tabular counter */}
        <div
          className={cn(
            'w-full flex items-center gap-4 transition-opacity duration-700 delay-150',
            mounted ? 'opacity-100' : 'opacity-0',
          )}
        >
          <div className="relative flex-1 h-[2px] overflow-hidden rounded-full bg-line">
            <div
              className="h-full bg-brand relative transition-[width] duration-100 ease-out"
              style={{ width: `${progress}%` }}
            >
              <span
                aria-hidden="true"
                className="absolute right-0 top-1/2 -translate-y-1/2 h-2 w-8 rounded-full bg-brand/50 blur-[2px]"
              />
            </div>
          </div>
          <span className="font-mono text-[11px] tracking-[0.14em] text-fg-secondary tabular-nums w-9 text-right">
            {String(progress).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Crisp bottom curtain edge */}
      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 h-px bg-line-strong" />
    </div>
  );
}

/**
 * Clean inline loading view used for Suspense route transitions and portal redirects.
 */
export function RouteLoadingScreen({ label = 'Loading…' }: { label?: string }) {
  return (
    <div
      role="status"
      aria-label={label}
      className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-16"
    >
      <div className="w-full max-w-[220px] flex flex-col items-center gap-5">
        <div className="rounded-lg bg-white px-3 py-1.5">
          <img
            src="/brand/merp-logo.svg"
            alt="MERP Academy"
            width={108}
            height={38}
            className="h-6 w-auto block select-none"
          />
        </div>
        <div className="w-full h-[2px] overflow-hidden rounded-full bg-line">
          <div
            className="h-full w-1/2 bg-brand"
            style={{ animation: 'merp-btn-loader 1.25s cubic-bezier(0.22,1,0.36,1) infinite' }}
          />
        </div>
      </div>
    </div>
  );
}
