import { CheckCircle2, Quote } from 'lucide-react';
import { Avatar } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { sanitizeImageUrl } from '@/lib/security';

export function AlumniSection() {
  const { data: siteConfig, isLoading } = useSiteConfig();
  const testimonials = siteConfig?.testimonials ?? [];

  if (siteConfig?.sections?.showAlumniSection === false) return null;
  if (!isLoading && testimonials.length === 0) return null;

  return (
    <section className="bg-canvas border-b border-line py-12 sm:py-24 lg:py-32">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8 sm:space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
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
          <p className="text-body-md text-fg-secondary max-w-[340px]">
            Verified alumni outcomes across product design, engineering, and brand systems.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
            {[0, 1, 2].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-line bg-surface p-6 sm:p-7 space-y-6 animate-pulse"
              >
                <div className="h-5 w-8 rounded bg-subtle" />
                <div className="space-y-2">
                  <div className="h-4 w-full rounded bg-subtle" />
                  <div className="h-4 w-5/6 rounded bg-subtle" />
                  <div className="h-4 w-2/3 rounded bg-subtle" />
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-line-subtle">
                  <div className="w-10 h-10 rounded-full bg-subtle" />
                  <div className="space-y-1.5 flex-1">
                    <div className="h-3.5 w-28 rounded bg-subtle" />
                    <div className="h-3 w-36 rounded bg-subtle" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-7">
            {testimonials.map((item, idx) => {
              const safeAvatar = sanitizeImageUrl(item.avatarUrl);
              return (
                <Reveal key={item.name} delay={idx * 80}>
                  <figure className="h-full rounded-2xl border border-line bg-surface p-5 sm:p-7 flex flex-col justify-between gap-6 transition-all duration-300 hover:border-line-strong hover:shadow-md">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <Quote className="w-5 h-5 text-fg-brand/40 shrink-0" aria-hidden="true" />
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-canvas border border-line text-[11px] font-medium text-fg-secondary">
                          <CheckCircle2 className="w-3 h-3 text-fg-success shrink-0" />
                          Verified Graduate
                        </span>
                      </div>
                      <blockquote className="text-body-md sm:text-body-lg text-fg leading-[1.72]">
                        “{item.quote}”
                      </blockquote>
                    </div>

                    <figcaption className="flex items-center gap-3.5 pt-4 border-t border-line-subtle">
                      {safeAvatar ? (
                        <img
                          src={safeAvatar}
                          alt={item.name}
                          className="w-[42px] h-[42px] rounded-full object-cover border border-line shrink-0"
                          loading="lazy"
                        />
                      ) : (
                        <Avatar name={item.name} size={42} accent="brand" />
                      )}
                      <div className="min-w-0">
                        <p className="text-title-md font-semibold text-fg truncate">{item.name}</p>
                        <p className="text-caption text-fg-secondary truncate">
                          {item.role} · {item.track}{item.cohort ? ` · ${item.cohort}` : ''}
                        </p>
                      </div>
                    </figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
