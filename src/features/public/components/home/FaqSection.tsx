import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui';
import { FAQ_ITEMS } from '@/data/catalog';
import { Parallax, Reveal } from '@/components/shared/Motion';
import { cn } from '@/lib/utils';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="bg-surface border-b border-line py-24 sm:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Inverted Editorial Intro + Parallax Studio Frame */}
        <div className="lg:col-span-5 space-y-8 lg:sticky lg:top-28">
          <Reveal className="space-y-4">
            <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
              Common Questions
            </p>
            <h2 className="font-display font-bold text-display-lg sm:text-[42px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
              Everything you need to{' '}
              <span className="font-serif italic font-normal text-fg-brand">get started</span>.
            </h2>
            <p className="text-body-lg text-fg-secondary leading-[1.7]">
              Still have a question about our tracks, cohorts, or certificates? Our team is happy to help.
            </p>
            <div className="pt-1">
              <Button to="/contact" variant="secondary" size="medium" iconRight={ArrowRight}>
                Ask Admissions
              </Button>
            </div>
          </Reveal>

          <Parallax speed={0.05} className="hidden lg:block">
            <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-subtle shadow-float">
              <img
                src="/images/studio-mentorship.jpg"
                alt="Mentor answering student questions in the studio"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
          </Parallax>
        </div>

        {/* Right: Smooth Editorial FAQ Accordion */}
        <div className="lg:col-span-7">
          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-canvas divide-y divide-line overflow-hidden shadow-sm">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={cn(
                      'transition-colors duration-300',
                      isOpen ? 'bg-canvas' : 'hover:bg-surface',
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-display font-semibold text-h3 text-fg">
                        {faq.question}
                      </span>
                      <span
                        className={cn(
                          'w-8 h-8 rounded-full border border-line flex items-center justify-center shrink-0 transition-all duration-300',
                          isOpen
                            ? 'bg-brand text-fg-onbrand border-brand rotate-45'
                            : 'bg-surface text-fg-secondary',
                        )}
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    <div
                      className={cn(
                        'grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="px-6 sm:px-8 pb-6 text-body-md sm:text-body-lg text-fg-secondary leading-[1.7]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
