import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Parallax, Reveal } from '@/components/shared/Motion';

export function TeamsSection() {
  return (
    <section className="bg-canvas border-b border-line py-12 sm:py-24 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        {/* Left: Desktop Asymmetric 3-Photo Studio Composition (Inverse of Why MERP Academy) */}
        <div className="hidden lg:block lg:col-span-7">
          <Reveal>
            <div className="grid grid-cols-12 gap-5 items-center">
              <div className="col-span-6">
                <Parallax speed={0.05}>
                  <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
                    <img
                      src="/images/studio-outcome.jpg"
                      alt="Product team presenting a completed digital portfolio"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </Parallax>
              </div>

              <div className="col-span-6 space-y-5">
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                  <img
                    src="/images/studio-curriculum.jpg"
                    alt="Designers and engineers collaborating in a MERP team cohort"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                  <img
                    src="/images/studio-mentorship.jpg"
                    alt="Senior mentor reviewing team deliverables side-by-side"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: Editorial Copy + Mobile Inline Photo Above Buttons */}
        <Reveal delay={100} className="lg:col-span-5 space-y-6">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            For Organizations
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
            Upskill your{' '}
            <span className="font-serif italic font-normal text-fg-brand">design &amp; tech</span>{' '}
            teams together.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-[1.75]">
            Partner with MERP Academy to train product teams through hands-on cohorts, mentor critiques, and verified credentials that prove real capability.
          </p>

          {/* Mobile: Feature image sits inside the copy flow above the CTA buttons */}
          <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
            <img
              src="/images/studio-outcome.jpg"
              alt="Product team presenting a completed digital portfolio"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
            <Button to="/contact" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
              Team Training
            </Button>
            <Button to="/verify" variant="ghost" size="large" className="w-full sm:w-auto">
              Verify Credentials
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
