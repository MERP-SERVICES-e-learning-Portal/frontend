import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type CursorMode = 'default' | 'pointer' | 'view' | 'text';

interface TrailPoint {
  x: number;
  y: number;
  age: number;
}

interface EmberParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  color: string;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  alpha: number;
}

const MAX_TRAIL_AGE = 30;
const EMBER_COLORS = ['#DCC921', '#F97316', '#FFCCF4', '#B83B9C'];

export function StudioCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -100, y: -100, prevX: -100, prevY: -100 });
  const trail = useRef<TrailPoint[]>([]);
  const embers = useRef<EmberParticle[]>([]);
  const waves = useRef<Shockwave[]>([]);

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

    const spawnEmbers = (x: number, y: number, count: number, boost = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.4 + Math.random() * 1.8) * boost;
        embers.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.65 * boost,
          size: 1.4 + Math.random() * 2.4,
          life: 0,
          maxLife: 18 + Math.random() * 16,
          color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
        });
      }
      if (embers.current.length > 90) {
        embers.current.splice(0, embers.current.length - 90);
      }
    };

    const tick = () => {
      if (pointerRef.current) {
        pointerRef.current.style.transform = `translate3d(${target.current.x}px, ${target.current.y}px, 0)`;
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // 1. Blazing Trailblazer Ribbon
        trail.current = trail.current
          .map((pt) => ({ ...pt, age: pt.age + 1 }))
          .filter((pt) => pt.age < MAX_TRAIL_AGE);

        const pts = trail.current;
        if (pts.length > 1) {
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
            ctx.lineWidth = Math.max(1.2, ratio * 7.5 * fade);
            ctx.shadowBlur = 14 * fade;
            ctx.shadowColor = ratio > 0.55 ? '#F97316' : '#B83B9C';
            ctx.strokeStyle =
              ratio > 0.72
                ? `rgba(220, 201, 33, ${(fade * 0.85).toFixed(2)})`
                : ratio > 0.4
                  ? `rgba(249, 115, 22, ${(fade * 0.7).toFixed(2)})`
                  : `rgba(184, 59, 156, ${(fade * 0.55).toFixed(2)})`;
            ctx.stroke();
          }
          ctx.restore();
        }

        // 2. Fire Ember Sparks
        const nextEmbers: EmberParticle[] = [];
        for (const e of embers.current) {
          e.x += e.vx;
          e.y += e.vy;
          e.vy -= 0.03; // gentle heat rise
          e.life += 1;
          if (e.life < e.maxLife) {
            const alpha = 1 - e.life / e.maxLife;
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = e.color;
            ctx.shadowBlur = 8;
            ctx.shadowColor = e.color;
            ctx.beginPath();
            ctx.arc(e.x, e.y, e.size * alpha, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
            nextEmbers.push(e);
          }
        }
        embers.current = nextEmbers;

        // 3. Click Shockwave Ripples
        const nextWaves: Shockwave[] = [];
        for (const w of waves.current) {
          w.radius += 2.6;
          w.alpha *= 0.88;
          if (w.alpha > 0.04) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(220, 201, 33, ${w.alpha.toFixed(2)})`;
            ctx.lineWidth = 1.6;
            ctx.stroke();
            ctx.restore();
            nextWaves.push(w);
          }
        }
        waves.current = nextWaves;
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
      const dx = e.clientX - target.current.prevX;
      const dy = e.clientY - target.current.prevY;
      const speed = Math.hypot(dx, dy);

      target.current.prevX = e.clientX;
      target.current.prevY = e.clientY;
      target.current.x = e.clientX;
      target.current.y = e.clientY;

      trail.current.push({ x: e.clientX, y: e.clientY, age: 0 });
      if (trail.current.length > 36) {
        trail.current.shift();
      }

      if (speed > 3) {
        spawnEmbers(e.clientX, e.clientY, speed > 18 ? 3 : 1, 1);
      }

      setVisible(true);
      setMode(resolveMode(e.target));
    };

    const onDown = (e: MouseEvent) => {
      setPressed(true);
      waves.current.push({ x: e.clientX, y: e.clientY, radius: 4, alpha: 0.9 });
      spawnEmbers(e.clientX, e.clientY, 10, 1.8);
    };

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
      <canvas ref={canvasRef} className="fixed inset-0 w-full h-full" />

      <div
        ref={pointerRef}
        className={cn(
          'fixed top-0 left-0 transition-opacity duration-150',
          !visible && 'opacity-0',
        )}
      >
        {mode === 'view' ? (
          <div
            className={cn(
              '-translate-x-1/2 -translate-y-1/2 px-3.5 py-1.5 rounded-full bg-action-primary text-fg-onbrand text-[11px] font-semibold uppercase tracking-wider shadow-float border border-white/25 transition-transform duration-150',
              pressed && 'scale-90',
            )}
          >
            View
          </div>
        ) : (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            className={cn(
              '-translate-x-[3px] -translate-y-[2px] drop-shadow-[0_2px_10px_rgba(249,115,22,0.45)] transition-transform duration-150',
              mode === 'pointer' && 'scale-110',
              mode === 'text' && 'scale-90 opacity-80',
              pressed && 'scale-90',
            )}
          >
            <path
              d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z"
              fill={mode === 'pointer' ? '#DCC921' : '#671355'}
              stroke="#FFFFFF"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  );
}
