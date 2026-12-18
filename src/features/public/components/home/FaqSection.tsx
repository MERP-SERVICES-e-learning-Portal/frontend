import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '@/data/catalog';
import { cn } from '@/lib/utils';

export function FaqSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <section className="max-w-[840px] mx-auto px-4 sm:px-6 pt-24 space-y-8">
      <div className="space-y-1.5 text-center">
        <p className="text-caption uppercase tracking-widest text-fg-brand">FAQ</p>
        <h2 className="font-display text-h1 text-fg">Common questions</h2>
      </div>

      <div className="divide-y divide-line border-t border-b border-line">
        {FAQ_ITEMS.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={faq.question}>
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left"
              >
                <span className="text-title-lg text-fg">{faq.question}</span>
                <ChevronDown
                  className={cn(
                    'w-4 h-4 text-fg-tertiary shrink-0 transition-transform',
                    isOpen && 'rotate-180 text-fg',
                  )}
                />
              </button>
              {isOpen && (
                <p className="pb-5 text-body-md text-fg-secondary leading-relaxed">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
