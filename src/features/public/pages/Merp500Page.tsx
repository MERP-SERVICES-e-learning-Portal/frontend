import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui';

const PHASES = [
  {
    step: '01',
    title: 'Apply & Select Your Track',
    desc: 'Choose UI/UX Design, Frontend Engineering, or Brand Design and complete your learner onboarding.',
  },
  {
    step: '02',
    title: '4-Week Intensive Sprint',
    desc: 'Deliver weekly studio briefs with structured mentor critiques and peer accountability.',
  },
  {
    step: '03',
    title: 'Capstone & Verified Credential',
    desc: 'Ship your final portfolio project and earn a cryptographically verified MERP Academy certificate.',
  },
];

export default function Merp500Page() {
  return (
    <div className="pb-24">
      <section className="bg-[#24101F] text-white border-b border-white/10">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-20 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-caption uppercase tracking-widest text-[#DCC921]">
              MERP 500 Initiative
            </p>
            <h1 className="font-display text-display-lg sm:text-display-xl text-white leading-[1.06]">
              Training <span className="font-serif italic font-normal text-[#FFCCF4]">500</span>{' '}
              builders in 8 months.
            </h1>
            <p className="text-body-lg text-white/75 max-w-[540px] leading-relaxed">
              An intensive 4-week cohort model designed to bridge the gap between foundational tutorials and commercial product execution.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button to="/courses" variant="highlight" size="large" iconRight={ArrowRight}>
                Choose Your Track
              </Button>
              <Button to="/register" variant="secondary" size="large">
                Create Learner Account
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-7 space-y-5">
              <div className="space-y-1">
                <p className="text-caption uppercase tracking-widest text-[#DCC921]">Cohort Structure</p>
                <h2 className="font-display text-h2 text-white">Rolling 4-week sprints</h2>
              </div>
              <ul className="space-y-3 text-body-md text-white/80 pt-3 border-t border-white/10">
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#4CC38A] shrink-0" />
                  <span>Structured weekly studio deliverables</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#4CC38A] shrink-0" />
                  <span>Dedicated mentor critiques & office hours</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="w-4 h-4 text-[#4CC38A] shrink-0" />
                  <span>Portfolio & career readiness review</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-20 space-y-10">
        <div className="space-y-1.5 border-b border-line pb-6">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Process</p>
          <h2 className="font-display text-h1 text-fg">How the 4-week cohort works</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHASES.map((phase) => (
            <div key={phase.step} className="rounded-xl border border-line bg-canvas p-6 space-y-3">
              <span className="font-mono text-label-sm text-fg-brand">PHASE {phase.step}</span>
              <h3 className="font-display text-h3 text-fg">{phase.title}</h3>
              <p className="text-body-md text-fg-secondary leading-relaxed">{phase.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
