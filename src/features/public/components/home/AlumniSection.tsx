import { Avatar } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';

export function AlumniSection() {
  const { data: siteConfig } = useSiteConfig();
  const testimonials = siteConfig?.testimonials ?? [];
  if (siteConfig?.sections?.showAlumniSection === false || testimonials.length === 0) return null;

  return (
    <section className="bg-canvas border-b border-line py-12 sm:py-24 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-14">
        <div className="max-w-[560px] space-y-3">
          <p className="text-caption uppercase tracking-[0.2em] text-fg-brand font-semibold">
            Student Stories
          </p>
          <h2 className="font-display font-bold text-display-lg sm:text-[42px] sm:leading-[1.1] tracking-[-0.025em] text-fg">
            Hear from graduates who{' '}
            <span className="font-serif italic font-normal text-fg-brand">started</span>{' '}
            right here.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-8 lg:gap-10">
          {testimonials.map((item, idx) => (
            <Reveal key={item.name} delay={idx * 80}>
              <figure className="h-full rounded-2xl bg-surface p-5 sm:p-8 flex flex-col justify-between gap-6 sm:gap-8">
                <blockquote className="text-body-lg text-fg leading-[1.7]">
                  “{item.quote}”
                </blockquote>

                <figcaption className="flex items-center gap-3.5 pt-5 border-t border-line-subtle">
                  <Avatar name={item.name} size={42} accent="brand" />
                  <div className="min-w-0">
                    <p className="text-title-md font-semibold text-fg truncate">{item.name}</p>
                    <p className="text-caption text-fg-secondary truncate">
                      {item.role} · {item.track}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
