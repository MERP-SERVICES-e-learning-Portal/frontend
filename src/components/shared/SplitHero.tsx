import type { ReactNode } from 'react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { cn } from '@/lib/utils';

interface SplitHeroProps {
  eyebrow: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  captionEyebrow?: string;
  captionTitle?: string;
  actions: ReactNode;
  minHeightClass?: string;
}

/**
 * Reusable full-bleed split hero matching the landing HeroSection architecture.
 * Automatically reserves header clearance, renders the mobile visual above CTAs,
 * and applies desktop parallax framing.
 */
export function SplitHero({
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix,
  description,
  imageSrc,
  imageAlt,
  captionEyebrow,
  captionTitle,
  actions,
  minHeightClass = 'lg:min-h-[85vh]',
}: SplitHeroProps) {
  return (
    <section
      className={cn(
        'relative border-b border-line bg-canvas overflow-hidden flex items-center',
        minHeightClass,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-brand-subtle opacity-60 blur-3xl"
      />

      <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-28 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6 space-y-5 sm:space-y-7">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            {eyebrow}
          </p>
          <h1 className="font-display font-bold text-[32px] leading-[1.1] sm:text-[46px] md:text-[52px] xl:text-[58px] tracking-[-0.03em] text-fg">
            {titlePrefix}{' '}
            <span className="font-serif italic font-normal text-fg-brand">{titleAccent}</span>
            {titleSuffix ? ` ${titleSuffix}` : '.'}
          </h1>
          <p className="text-body-md sm:text-body-lg text-fg-secondary max-w-[540px] leading-[1.65] sm:leading-[1.75]">
            {description}
          </p>

          {/* Mobile inline visual before CTA buttons */}
          <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay">
            <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
          </div>

          <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            {actions}
          </div>
        </Reveal>

        <Parallax speed={-0.08} className="hidden lg:block lg:col-span-6">
          <Reveal delay={120}>
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-3 rounded-2xl bg-brand-subtle border border-line"
              />
              <div className="relative aspect-[16/11] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay">
                <img src={imageSrc} alt={imageAlt} className="w-full h-full object-cover" />
                {(captionEyebrow || captionTitle) && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-1">
                      {captionEyebrow && (
                        <p className="text-caption uppercase tracking-widest text-white/75">
                          {captionEyebrow}
                        </p>
                      )}
                      {captionTitle && (
                        <p className="font-display font-bold text-h2 text-white">
                          {captionTitle}
                        </p>
                      )}
                    </div>
                  </>
                )}
              </div>
            </div>
          </Reveal>
        </Parallax>
      </div>
    </section>
  );
}
