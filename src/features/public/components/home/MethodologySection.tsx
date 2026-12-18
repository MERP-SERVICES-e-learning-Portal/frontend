import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Parallax, Reveal } from '@/components/shared/Motion';

export function MethodologySection() {
  return (
    <section className="bg-surface border-b border-line py-12 sm:py-24 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left: Editorial Copy (Inverse of How We Teach) */}
        <Reveal className="lg:col-span-5 space-y-6">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            Why MERP Academy
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
            Structured for{' '}
            <span className="font-serif italic font-normal text-fg-brand">measurable</span>{' '}
            skill growth.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-[1.75]">
            Ship real interfaces, APIs, and brand systems through weekly studio modules, direct mentor critiques, and employer-verifiable credentials that prove your craft.
          </p>
          {/* Mobile: Feature image sits before the CTA buttons */}
          <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
            <img
              src="/images/studio-outcome.jpg"
              alt="Graduate presenting a completed digital portfolio in the studio"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
              Explore Tracks
            </Button>
            <Button to="/verify" variant="ghost" size="large" className="w-full sm:w-auto">
              Verify Certificate
            </Button>
          </div>
        </Reveal>

        {/* Right: Asymmetric 3-Photo Studio Composition */}
        <div className="hidden lg:block lg:col-span-7">
          <Reveal delay={100}>
            <div className="grid grid-cols-12 gap-5 items-center">
              <div className="col-span-6 space-y-5">
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                  <img
                    src="/images/studio-curriculum.jpg"
                    alt="Engineer and designer building real web interfaces in the studio"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                  <img
                    src="/images/studio-mentorship.jpg"
                    alt="Senior mentor reviewing work side-by-side with a student"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>

              <div className="col-span-6">
                <Parallax speed={0.05}>
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
                    <img
                      src="/images/studio-outcome.jpg"
                      alt="Graduate presenting a completed digital portfolio in the studio"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Parallax>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
