import { useState } from 'react';
import { cn } from '@/lib/utils';

const STAGES = [
  {
    index: '01',
    title: 'Real studio briefs, not passive playlists',
    body: 'Every week opens with a scoped product or engineering brief modeled on commercial team workflows.',
    artifactLabel: 'Weekly Brief',
    artifactTitle: 'Design System & Responsive Checkout Spec',
    artifactDetail: 'Deliverable: Figma token library + interactive prototype due Friday 18:00 WAT.',
  },
  {
    index: '02',
    title: 'Structured mentor critiques',
    body: 'Submit Figma files, pull requests, and case studies for line-by-line rubric feedback from practitioners.',
    artifactLabel: 'Mentor Review',
    artifactTitle: 'Rubric Score: 94/100 · Approved',
    artifactDetail: 'Inline annotations on spacing hierarchy, accessibility contrast, and state edge cases.',
  },
  {
    index: '03',
    title: 'Portfolio-grade capstones',
    body: 'Graduate with shipped work—live web applications, design systems, and documented product case studies.',
    artifactLabel: 'Capstone Ship',
    artifactTitle: 'Production Case Study & Live Demo',
    artifactDetail: 'Reviewed by faculty before graduation clearance and certificate issuance.',
  },
  {
    index: '04',
    title: 'Cryptographically verified credentials',
    body: 'Every graduate earns a tamper-proof certificate employers can verify instantaneously on /verify.',
    artifactLabel: 'Credential Hash',
    artifactTitle: 'Public Employer Verification',
    artifactDetail: 'Unique hash linked to graduate identity, track completed, and issue timestamp.',
  },
];

export function MethodologySection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = STAGES[activeIdx];

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start space-y-6">
        <div className="space-y-4">
          <p className="text-caption uppercase tracking-widest text-fg-brand">Methodology</p>
          <h2 className="font-display text-display-lg text-fg leading-[1.08]">
            How a cohort turns theory into{' '}
            <span className="font-serif italic font-normal text-fg-brand">shipped</span> work.
          </h2>
          <p className="text-body-lg text-fg-secondary leading-relaxed">
            Select a stage to inspect how our weekly execution loop works inside the learner portal.
          </p>
        </div>

        <div className="rounded-xl border border-line bg-surface p-5 space-y-2.5">
          <div className="flex items-center justify-between text-caption">
            <span className="font-mono text-fg-brand">STAGE {current.index}</span>
            <span className="uppercase tracking-wider text-fg-tertiary">{current.artifactLabel}</span>
          </div>
          <p className="font-display text-h3 text-fg">{current.artifactTitle}</p>
          <p className="text-body-md text-fg-secondary leading-relaxed">{current.artifactDetail}</p>
        </div>
      </div>

      <div className="lg:col-span-7 divide-y divide-line border-t border-b border-line">
        {STAGES.map((step, idx) => {
          const isSelected = idx === activeIdx;
          return (
            <button
              key={step.index}
              type="button"
              onClick={() => setActiveIdx(idx)}
              className={cn(
                'w-full text-left py-7 px-3 sm:px-4 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start transition-colors',
                isSelected ? 'bg-surface/70' : 'hover:bg-surface/40',
              )}
            >
              <span
                className={cn(
                  'sm:col-span-2 font-mono text-label-md transition-colors',
                  isSelected ? 'text-fg-brand font-semibold' : 'text-fg-tertiary',
                )}
              >
                {step.index}
              </span>
              <div className="sm:col-span-10 space-y-1.5">
                <h3 className="font-display text-h3 text-fg">{step.title}</h3>
                <p className="text-body-md text-fg-secondary leading-relaxed">{step.body}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
