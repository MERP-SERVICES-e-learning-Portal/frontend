import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type CursorMode = 'default' | 'pointer' | 'view' | 'text';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

const MAX_TRAIL_AGE = 14;

export function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100 });
  const haloPos = useRef({ x: -100, y: -100 });
  const trail = useRef<TrailPoint[]>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.documentElement.setAttribute('data-studio-cursor', 'true');
    let rafId = 0;

    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();

    const tick = () => {
      haloPos.current.x += (target.current.x - haloPos.current.x) * 0.2;
      haloPos.current.y += (target.current.y - haloPos.current.y) * 0.2;

      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`;
      }
      if (haloRef.current) {
        haloRef.current.style.transform = `translate3d(${haloPos.current.x.toFixed(1)}px, ${haloPos.current.y.toFixed(1)}px, 0)`;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        trail.current = trail.current
          .map((pt) => ({ ...pt, age: pt.age + 1 }))
          .filter((pt) => pt.age < MAX_TRAIL_AGE);

        const pts = trail.current;
        if (pts.length > 2) {
          ctx.save();
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let i = 1; i < pts.length; i++) {
            const p0 = pts[i - 1];
            const p1 = pts[i];
            const fade = 1 - p1.age / MAX_TRAIL_AGE;
            const ratio = i / pts.length;

            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.lineWidth = Math.max(0.75, ratio * 2 * fade);
            ctx.strokeStyle = `rgba(103, 19, 85, ${(fade * 0.28).toFixed(2)})`;
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const resolveMode = (el: EventTarget | null): CursorMode => {
      if (!(el instanceof Element)) return 'default';
      if (el.closest('[data-cursor="view"]')) return 'view';
      if (el.closest('input, textarea, select')) return 'text';
      if (el.closest('a, button, [role="button"]')) return 'pointer';
      return 'default';
    };

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      trail.current.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (trail.current.length > 16) {
        trail.current.shift();
      }
      setVisible(true);
      setMode(resolveMode(e.target));
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      setVisible(false);
      trail.current = [];
    };

    rafId = requestAnimationFrame(tick);
    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.documentElement.removeAttribute('data-studio-cursor');
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Subtle Hairline Velocity Ribbon */}
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />

      {/* Spring-Lerped Outer Halo */}
      <div
        ref={haloRef}
        className={cn(
          'fixed top-0 left-0 -ml-4 -mt-4 rounded-full border transition-[width,height,margin,opacity,background-color,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
          !visible && 'opacity-0',
          mode === 'default' && 'w-8 h-8 border-line-strong/70 bg-transparent',
          mode === 'pointer' && 'w-10 h-10 -ml-5 -mt-5 border-line-focus bg-brand-subtle/30',
          mode === 'view' && 'w-16 h-16 -ml-8 -mt-8 border-line-focus bg-action-primary shadow-float flex items-center justify-center text-fg-onbrand',
          mode === 'text' && 'w-5 h-5 -ml-2.5 -mt-2.5 border-line-strong opacity-50',
          pressed && 'scale-90',
        )}
      >
        {mode === 'view' && (
          <span className="text-[11px] font-semibold uppercase tracking-wider">View</span>
        )}
      </div>

      {/* Crisp Editorial Pointer */}
      <div
        ref={pointerRef}
        className={cn(
          'fixed top-0 left-0 transition-opacity duration-150',
          (!visible || mode === 'view') && 'opacity-0',
        )}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          className={cn(
            '-translate-x-[3px] -translate-y-[2px] drop-shadow-[0_1px_4px_rgba(33,27,41,0.28)] transition-transform duration-150',
            mode === 'pointer' && 'scale-105',
            mode === 'text' && 'scale-90 opacity-70',
            pressed && 'scale-90',
          )}
        >
          <path
            d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z"
            fill="#671355"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
