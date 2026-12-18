import { ArrowRight, Compass } from 'lucide-react';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { SplitHero } from '@/components/shared/SplitHero';
import { Button } from '@/components/ui';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { getLmsUrl } from '@/lib/lmsUrl';

export default function AboutPage() {
  const { data: siteConfig } = useSiteConfig();
  const about = siteConfig?.about;

  return (
    <div className="overflow-x-hidden">
      {/* Hero — Reusable SplitHero matching Landing HeroSection architecture */}
      <SplitHero
        eyebrow={about?.eyebrow ?? 'MERP Design & Engineering Academy'}
        titlePrefix={about?.headlinePrefix ?? 'About'}
        titleAccent={about?.headlineAccent ?? 'MERP Academy'}
        description={
          about?.description ??
          'We are a leading online platform dedicated to empowering individuals with the skills and knowledge needed to succeed and are passionate about making a positive impact through your learnings. Through our online platform, we aim to create a vibrant and inclusive learning community where individuals from all walks of life can access high-quality educational resources, connect with experts, and engage with a network of like-minded learners.'
        }
        imageSrc="/images/studio-curriculum.jpg"
        imageAlt="MERP Academy learners collaborating in the studio"
        captionEyebrow="Community & Craft"
        captionTitle="Vibrant, inclusive learning built for real outcomes."
        minHeightClass="lg:min-h-[90vh]"
        actions={
          <>
            <Button href={getLmsUrl()} variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
              Start Learning
            </Button>
            <Button to="/courses" variant="secondary" size="large" icon={Compass} className="w-full sm:w-auto">
              Explore Courses
            </Button>
          </>
        }
      />

      {/* Who We Are For — Matches TracksSection / TeamsSection Z-pattern */}
      <section className="bg-surface border-b border-line py-12 sm:py-24 lg:py-32">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
          <div className="hidden lg:block lg:col-span-7">
            <Reveal>
              <div className="grid grid-cols-12 gap-5 items-center">
                <div className="col-span-6">
                  <Parallax speed={0.05}>
                    <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
                      <img
                        src="/images/studio-outcome.jpg"
                        alt="Graduate presenting a portfolio in the studio"
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  </Parallax>
                </div>

                <div className="col-span-6 space-y-5">
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle border border-line">
                    <img
                      src="/images/course-section1-uiux.png"
                      alt="Design studio critique session"
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="aspect-[16/11] rounded-2xl overflow-hidden bg-subtle border border-line">
                    <img
                      src="/images/studio-mentorship.jpg"
                      alt="Mentor guiding a learner in the MERP studio"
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
              {about?.audienceEyebrow ?? 'Who We Are For'}
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[44px] sm:leading-[1.08] tracking-[-0.025em] text-fg">
              {about?.audienceTitle ?? 'Choose'}{' '}
              <span className="font-serif italic font-normal text-fg-brand">
                {about?.audienceAccent ?? 'MERP Academy'}
              </span>.
            </h2>
            <p className="text-body-lg text-fg-secondary leading-[1.75]">
              {about?.audienceDescription ??
                'MERP Academy is tailored for individuals with a drive for excellence and an unwavering commitment to success. Whether you are an aspiring designer seeking to refine your craft or a career transitioner aiming to immerse yourself in the realm of design, MERP Academy stands as your dedicated ally on this journey.'}
            </p>

            {/* Mobile inline visual before CTA buttons */}
            <div className="lg:hidden aspect-[16/10] rounded-2xl overflow-hidden bg-subtle border border-line shadow-sm">
              <img
                src="/images/studio-mentorship.jpg"
                alt="Mentor guiding a learner in the MERP studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3">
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
            <div className="pt-2 grid grid-cols-1 sm:flex sm:flex-wrap items-stretch sm:items-center gap-3">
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
            <div className="rounded-2xl border border-white/15 bg-[#1B0C17]/95 p-6 sm:p-8 space-y-5">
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
