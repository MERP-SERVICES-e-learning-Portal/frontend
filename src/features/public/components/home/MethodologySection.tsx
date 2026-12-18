import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, BookOpenCheck, Users } from 'lucide-react';
import { Reveal } from '@/components/shared/Motion';

const LEARNING_PILLARS = [
  {
    icon: BookOpenCheck,
    eyebrow: 'Guided Practice',
    title: 'Project-based curriculum',
    description:
      'Learn by shipping real interfaces, APIs, and brand systems through structured weekly modules instead of passive video playlists.',
    linkLabel: 'Explore curriculum',
    to: '/courses',
  },
  {
    icon: Users,
    eyebrow: 'Live Feedback',
    title: 'Direct mentor critiques',
    description:
      'Every practical submission is reviewed against clear studio rubrics so you know exactly how to level up your craft.',
    linkLabel: 'See MERP 500 cohorts',
    to: '/merp500',
  },
  {
    icon: Award,
    eyebrow: 'Career Proof',
    title: 'Employer-verifiable credentials',
    description:
      'Graduate with a tamper-proof certificate hash that hiring managers and clients can verify in seconds.',
    linkLabel: 'Verify a certificate',
    to: '/verify',
  },
];

export function MethodologySection() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 space-y-10">
      <div className="max-w-[640px] space-y-2">
        <p className="text-caption uppercase tracking-widest text-fg-brand">Why MERP Academy</p>
        <h2 className="font-display text-h1 text-fg">
          Structured for measurable skill growth
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {LEARNING_PILLARS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <Reveal key={item.title} delay={idx * 80}>
              <div className="h-full rounded-xl border border-line bg-canvas p-6 sm:p-7 flex flex-col justify-between gap-6 hover:border-line-strong transition-colors">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-lg bg-brand-subtle text-fg-brand flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-caption uppercase tracking-wider text-fg-tertiary">
                      {item.eyebrow}
                    </span>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-display text-h3 text-fg">{item.title}</h3>
                    <p className="text-body-md text-fg-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <Link
                  to={item.to}
                  className="inline-flex items-center gap-1.5 text-label-md text-fg-brand hover:underline pt-3 border-t border-line-subtle"
                >
                  <span>{item.linkLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
