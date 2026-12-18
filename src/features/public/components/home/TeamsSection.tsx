import { ArrowRight, Award, BarChart3, Users } from 'lucide-react';
import { Button } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';

const TEAM_CAPABILITIES = [
  {
    icon: Users,
    title: 'Dedicated Team Cohorts',
    description: 'Enroll designers and developers together into structured weekly learning sprints.',
  },
  {
    icon: BarChart3,
    title: 'Progress & Assessment Visibility',
    description: 'Track milestone completion and practical feedback across your entire organization.',
  },
  {
    icon: Award,
    title: 'Verified Completion Credentials',
    description: 'Every graduate earns an official certificate verifiable on our public portal.',
  },
];

export function TeamsSection() {
  return (
    <section className="bg-canvas border-b border-line py-12 sm:py-24 lg:py-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">
        <Reveal className="lg:col-span-5 space-y-6">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            For Organizations
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[42px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
            Upskill your{' '}
            <span className="font-serif italic font-normal text-fg-brand">design &amp; tech</span>{' '}
            teams together.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-[1.75]">
            Partner with MERP Academy to train product teams through hands-on cohorts, mentor critiques, and verified credentials.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
            <Button to="/contact" variant="primary" size="large" iconRight={ArrowRight} className="w-full sm:w-auto">
              Request Team Training
            </Button>
            <Button to="/verify" variant="ghost" size="large" className="w-full sm:w-auto">
              Verify Credentials
            </Button>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal delay={100}>
            <div className="rounded-2xl border border-line bg-surface divide-y divide-line overflow-hidden">
              {TEAM_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-4 sm:p-7 flex items-start gap-3.5 sm:gap-5">
                    <div className="w-10 h-10 rounded-xl bg-canvas border border-line text-fg-brand flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display font-semibold text-h3 text-fg">{item.title}</h3>
                      <p className="text-body-md text-fg-secondary leading-relaxed">
                        {item.description}
                      </p>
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
