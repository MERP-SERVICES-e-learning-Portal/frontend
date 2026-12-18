import { ArrowRight, Calendar, CheckCircle2, Rocket, Users } from 'lucide-react';
import { Badge, Button, Card, SectionHeader } from '@/components/ui';

const PHASES = [
  { step: '01', title: 'Apply & Select Track', desc: 'Pick UI/UX Design, Frontend Engineering, or Brand Design and complete onboarding.' },
  { step: '02', title: '4-Week Intensive Sprint', desc: 'Ship weekly real-world deliverables with mentor critiques and peer accountability.' },
  { step: '03', title: 'Capstone & Verification', desc: 'Present your final project and earn a cryptographically verified MERP certificate.' },
];

export default function Merp500Page() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-14 space-y-16">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <Badge tone="highlight" icon={Rocket}>
            MERP 500 Initiative
          </Badge>
          <h1 className="text-display-lg sm:text-display-xl text-fg">
            Training <span className="text-fg-brand">500 future tech professionals</span> in 8 months.
          </h1>
          <p className="text-body-lg text-fg-secondary leading-relaxed">
            An intensive 4-week cohort model built to bridge the gap between foundational tutorials and commercial product execution.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button to="/courses" variant="primary" size="lg" trailingIcon={ArrowRight}>
              Choose Your Track
            </Button>
            <Button to="/register" variant="secondary" size="lg">
              Create Learner Account
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Card className="p-6 space-y-4 bg-surface">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-brand-subtle text-fg-brand flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-title-md text-fg">Next Cohort Intake</p>
                <p className="text-caption text-fg-tertiary">Rolling 4-week intensive sprints</p>
              </div>
            </div>
            <ul className="space-y-2.5 text-body-md text-fg-secondary pt-2 border-t border-line-subtle">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-fg-success" /> Structured weekly deliverables</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-fg-success" /> Dedicated mentor office hours</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-fg-success" /> Portfolio & career readiness review</li>
            </ul>
          </Card>
        </div>
      </section>

      <section className="space-y-8">
        <SectionHeader
          title="How the 4-Week Cohort Works"
          subtitle="A focused, repeatable execution loop designed for rapid skill acquisition."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHASES.map((phase) => (
            <Card key={phase.step} className="space-y-3">
              <span className="text-label-sm font-mono text-fg-brand">PHASE {phase.step}</span>
              <h3 className="text-h3 text-fg">{phase.title}</h3>
              <p className="text-body-md text-fg-secondary">{phase.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      <Card className="p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 bg-brand-subtle border-brand/20">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-fg-brand text-label-md">
            <Users className="w-4 h-4" />
            <span>Limited Cohort Seats</span>
          </div>
          <h2 className="text-h2 text-fg">Ready to join the next cohort?</h2>
          <p className="text-body-md text-fg-secondary">Browse available tracks and reserve your seat today.</p>
        </div>
        <Button to="/courses" variant="primary" trailingIcon={ArrowRight}>
          Browse Tracks
        </Button>
      </Card>
    </div>
  );
}
