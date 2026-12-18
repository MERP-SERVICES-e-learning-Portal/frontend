import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';

export function FinalCtaSection() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24">
      <Reveal>
        <div className="rounded-2xl border border-line bg-surface p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div className="space-y-2.5 max-w-[600px]">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Next Cohort</p>
          <h2 className="font-display text-display-lg text-fg leading-[1.1]">
            Ready to ship work you’re{' '}
            <span className="font-serif italic font-normal text-fg-brand">proud</span> of?
          </h2>
          <p className="text-body-lg text-fg-secondary">
            Pick your career track, enroll with Paystack, and join this week’s studio sprint.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Button to="/courses" variant="primary" size="large" iconRight={ArrowRight}>
            Browse Tracks
          </Button>
          <Button to="/register" variant="secondary" size="large">
            Create Account
          </Button>
        </div>
        </div>
      </Reveal>
    </section>
  );
}
