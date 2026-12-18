import type { ReactNode } from 'react';
import { Reveal } from '@/components/shared/Motion';

export function PageHeroBanner({
  eyebrow,
  title,
  accent,
  description,
  actions,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <section className="bg-surface border-b border-line py-14 sm:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <Reveal className="max-w-[680px] space-y-3.5">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            {eyebrow}
          </p>
          <h1 className="font-display font-bold text-display-lg sm:text-[46px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
            {title}
            {accent && (
              <>
                {' '}
                <span className="font-serif italic font-normal text-fg-brand">{accent}</span>
              </>
            )}
          </h1>
          {description && (
            <p className="text-body-lg text-fg-secondary leading-[1.7] max-w-[580px]">
              {description}
            </p>
          )}
        </Reveal>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
    </section>
  );
}
