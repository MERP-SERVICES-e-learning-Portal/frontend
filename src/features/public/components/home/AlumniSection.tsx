import { TESTIMONIALS } from '@/data/catalog';
import { Reveal } from '@/components/shared/Motion';

export function AlumniSection() {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24 space-y-8">
      <div className="space-y-1.5 border-b border-line pb-6">
        <p className="text-caption uppercase tracking-widest text-fg-brand">Alumni</p>
        <h2 className="font-display text-h1 text-fg">Outcomes from past cohorts</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {TESTIMONIALS.map((item, idx) => (
          <Reveal key={item.name} delay={idx * 80}>
            <figure
              className="h-full rounded-xl border border-line bg-canvas p-6 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-body-md text-fg-secondary leading-relaxed">
                “{item.quote}”
              </blockquote>
              <figcaption className="pt-4 border-t border-line-subtle">
                <p className="text-title-md text-fg">{item.name}</p>
                <p className="text-caption text-fg-tertiary">{item.role}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
