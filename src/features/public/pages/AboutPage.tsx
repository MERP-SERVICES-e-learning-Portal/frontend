import { ArrowRight, Compass } from 'lucide-react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { Button } from '@/components/ui';

export default function AboutPage() {
  return (
    <div>
      {/* Hero — Matches Landing HeroSection architecture */}
      <section className="relative border-b border-line bg-canvas overflow-hidden lg:min-h-[90vh] flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[340px] sm:w-[560px] h-[340px] sm:h-[560px] rounded-full bg-brand-subtle opacity-60 blur-3xl"
        />

        <div className="relative w-full max-w-[1240px] mx-auto px-4 sm:px-6 pt-28 pb-10 sm:pt-36 sm:pb-20 lg:pt-44 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 space-y-5 sm:space-y-7">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              MERP Design &amp; Engineering Academy
            </p>
            <h1 className="font-display font-bold text-[32px] leading-[1.1] sm:text-[46px] md:text-[52px] xl:text-[58px] tracking-[-0.03em] text-fg">
              About{' '}
              <span className="font-serif italic font-normal text-fg-brand">MERP Academy</span>.
            </h1>
            <p className="text-body-md sm:text-body-lg text-fg-secondary max-w-[540px] leading-[1.65] sm:leading-[1.75]">
              We are a leading online platform dedicated to empowering individuals with the skills and knowledge needed to succeed and are passionate about making a positive impact through your learnings. Through our online platform, we aim to create a vibrant and inclusive learning community where individuals from all walks of life can access high-quality educational resources, connect with experts, and engage with a network of like-minded learners.
            </p>

            {/* Mobile inline visual before CTA buttons */}
            <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden border border-line bg-subtle shadow-overlay">
              <img
                src="/images/studio-curriculum.jpg"
                alt="MERP Academy learners collaborating in the studio"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="pt-1 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <Button to="/register" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
                Start for Free
              </Button>
              <Button to="/courses" variant="secondary" size="large" icon={Compass} className="w-full sm:w-auto">
                Explore Courses
              </Button>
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
                  <img
                    src="/images/studio-curriculum.jpg"
                    alt="MERP Academy learners collaborating in the studio"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-6 text-white space-y-1">
                    <p className="text-caption uppercase tracking-widest text-white/75">
                      Community &amp; Craft
                    </p>
                    <p className="font-display font-bold text-h2 text-white">
                      Vibrant, inclusive learning built for real outcomes.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </Parallax>
        </div>
      </section>

      {/* Who We Are For — Matches TracksSection / TeamsSection Z-pattern */}
      <section className="bg-surface border-b border-line py-12 sm:py-24 lg:py-32">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="hidden lg:block lg:col-span-7">
            <Reveal>
              <div className="grid grid-cols-12 gap-5 items-center">
                <div className="col-span-6">
                  <Parallax speed={0.05}>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle shadow-float">
                      <img
                        src="/images/studio-mentorship.jpg"
                        alt="Mentor guiding a learner in the MERP studio"
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  </Parallax>
                </div>

                <div className="col-span-6 space-y-5">
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                    <img
                      src="/images/course-section1-uiux.png"
                      alt="Design studio critique session"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle shadow-md">
                    <img
                      src="/images/studio-outcome.jpg"
                      alt="Graduate presenting a portfolio in the studio"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100} className="lg:col-span-5 space-y-6">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              Who We Are For
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
              Choose{' '}
              <span className="font-serif italic font-normal text-fg-brand">MERP Academy</span>.
            </h2>
            <p className="text-body-lg text-fg-secondary leading-[1.75]">
              MERP Academy is tailored for individuals with a drive for excellence and an unwavering commitment to success. Whether you are an aspiring designer seeking to refine your craft or a career transitioner aiming to immerse yourself in the realm of design, MERP Academy stands as your dedicated ally on this journey.
            </p>

            {/* Mobile inline visual before CTA buttons */}
            <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden bg-subtle shadow-float">
              <img
                src="/images/studio-mentorship.jpg"
                alt="Mentor guiding a learner in the MERP studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
                Explore Tracks
              </Button>
              <Button to="/contact" variant="ghost" size="large" className="w-full sm:w-auto">
                Contact Us
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Mission — Matches Merp500BandSection dark contrast band */}
      <section className="bg-[#24101F] text-white border-b border-white/10 py-12 sm:py-24 lg:py-32 relative overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="relative max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <p className="text-caption uppercase tracking-[0.22em] text-[#DCC921] font-semibold">
              Our Mission
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-white">
              Establish the largest hub of{' '}
              <span className="font-serif italic font-normal text-[#FFCCF4]">technical expertise</span>{' '}
              in Africa.
            </h2>
            <p className="text-body-lg text-white/80 leading-[1.75]">
              We are on a mission to establish the largest hub of technical expertise in Africa. Our goal is to empower and guide young minds in acquiring the essential skills needed to thrive in the ever-evolving landscape of the tech industry and to pave their way towards promising careers.
            </p>
            <div className="pt-2 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <Button to="/merp500" variant="highlight" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
                Join MERP 500
              </Button>
              <Button
                to="/courses"
                variant="ghost"
                size="large"
                className="w-full sm:w-auto !text-white !border-white/25 hover:!bg-white/10 hover:!border-white/40"
              >
                View Tracks
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="rounded-2xl border border-white/15 bg-[#1B0C17]/95 backdrop-blur-sm p-6 sm:p-8 space-y-5 shadow-overlay">
              <p className="text-caption uppercase tracking-widest text-white/60 font-medium">
                Ready To Take That First Step?
              </p>
              <h3 className="font-display font-bold text-h2 text-white">
                Start learning now.
              </h3>
              <p className="text-body-md text-white/75 leading-relaxed">
                Joining MERP Academy is the perfect way to learn any skill, anywhere. With our state-of-the-art learning tools and resources, you can master any skill at your own pace.
              </p>
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-caption text-white/65">
                <a href="mailto:Merpdesignacademy@gmail.com" className="hover:text-white transition-colors">
                  Merpdesignacademy@gmail.com
                </a>
                <span>+234 906 187 2075 · +234 904 780 5030</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
