import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Reveal } from '@/components/shared/Motion';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { cn } from '@/lib/utils';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { data: siteConfig } = useSiteConfig();
  const faqs = siteConfig?.faqs ?? [];

  if (siteConfig?.sections?.showFaqSection === false || faqs.length === 0) return null;

  return (
    <section className="bg-surface border-b border-line py-12 sm:py-24 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">
        <Reveal className="lg:col-span-4 space-y-3 lg:sticky lg:top-28">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            Common Questions
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[40px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
            Answers before you{' '}
            <span className="font-serif italic font-normal text-fg-brand">begin</span>.
          </h2>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal delay={80}>
            <div className="divide-y divide-line border-t border-b border-line">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-4 sm:py-6 flex items-center justify-between gap-4 sm:gap-6 text-left group"
                    >
                      <span className="font-display font-semibold text-title-lg sm:text-h3 text-fg group-hover:text-fg-brand transition-colors">
                        {faq.question}
                      </span>
                      <Plus
                        className={cn(
                          'w-5 h-5 text-fg-tertiary shrink-0 transition-transform duration-300',
                          isOpen && 'rotate-45 text-fg-brand',
                        )}
                      />
                    </button>

                    <div
                      className={cn(
                        'grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]',
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0',
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-7 pr-8 text-body-md sm:text-body-lg text-fg-secondary leading-[1.75]">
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
