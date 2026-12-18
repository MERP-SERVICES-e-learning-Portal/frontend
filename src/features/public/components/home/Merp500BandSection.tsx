import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Parallax, Reveal } from '@/components/shared/Motion';

const SPRINT_WEEKS = [
  { week: 'Week 01', title: 'Foundations & Architecture', detail: 'Core mental models, tooling setup, and initial studio brief.' },
  { week: 'Week 02', title: 'Deep Studio Execution', detail: 'Hands-on sprints building real interfaces, APIs, or brand systems.' },
  { week: 'Week 03', title: 'Mentor Critique & Polish', detail: 'Line-by-line rubric reviews, refactoring, and edge-case hardening.' },
  { week: 'Week 04', title: 'Capstone & Credential', detail: 'Final project demo and cryptographically verified certificate.' },
];

export function Merp500BandSection() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24">
      <Reveal>
        <div className="rounded-2xl bg-[#24101F] text-white p-8 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative overflow-hidden">
          <Parallax speed={-0.1} className="absolute -right-24 -top-24 pointer-events-none">
            <div className="w-96 h-96 rounded-full bg-[#671355]/55 blur-3xl" />
          </Parallax>

        <div className="lg:col-span-6 space-y-5 relative">
          <p className="text-caption uppercase tracking-widest text-[#DCC921]">
            MERP 500 Initiative
          </p>
          <h2 className="font-display text-display-lg text-white leading-[1.08]">
            Training 500 builders through{' '}
            <span className="font-serif italic font-normal text-[#FFCCF4]">4-week</span>{' '}
            intensive sprints.
          </h2>
          <p className="text-body-lg text-white/75 max-w-[520px] leading-relaxed">
            An accelerated cohort program designed to take committed learners from fundamentals to portfolio-ready commercial execution.
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <Button to="/merp500" variant="highlight" size="large" iconRight={ArrowRight}>
              Explore MERP 500
            </Button>
            <Button to="/courses" variant="secondary" size="large">
              View Tracks
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative">
          {SPRINT_WEEKS.map((item) => (
            <div key={item.week} className="rounded-xl border border-white/12 bg-white/[0.04] p-4 space-y-1.5">
              <span className="font-mono text-caption text-[#DCC921]">{item.week}</span>
              <p className="font-display text-title-lg text-white">{item.title}</p>
              <p className="text-caption text-white/70 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
        </div>
      </Reveal>
    </section>
  );
}
