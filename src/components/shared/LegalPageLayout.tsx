import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  FileText,
  Globe,
  Info,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { Button, Card } from '@/components/ui';
import { cn } from '@/lib/utils';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

export interface LegalChangelogEntry {
  version: string;
  date: string;
  summary: string;
}

interface LegalPageLayoutProps {
  title: string;
  accent: string;
  description: string;
  effectiveDate: string;
  version: string;
  readTime: string;
  jurisdiction?: string;
  highlights: string[];
  sections: LegalSection[];
  changelog?: LegalChangelogEntry[];
}

const LEGAL_NAV = [
  { to: '/terms', label: 'Terms of Use' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/refunds', label: 'Refund & Cancellation' },
  { to: '/cookies', label: 'Cookie Policy' },
  { to: '/honor-code', label: 'Academic Honor Code' },
  { to: '/accessibility', label: 'Accessibility Statement' },
];

export function LegalPageLayout({
  title,
  accent,
  description,
  effectiveDate,
  version,
  readTime,
  jurisdiction = 'Nigeria & International',
  highlights,
  sections,
  changelog,
}: LegalPageLayoutProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? '');

  useEffect(() => {
    setActiveId(sections[0]?.id ?? '');
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <div>
      <PageHeroBanner
        eyebrow="Legal & Trust Center"
        title={title}
        accent={accent}
        description={description}
        actions={
          <div className="inline-flex flex-wrap items-center gap-2 text-caption text-fg-tertiary">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <ShieldCheck className="w-3.5 h-3.5 text-fg-brand" />
              Effective {effectiveDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <FileText className="w-3.5 h-3.5 text-fg-tertiary" />
              {version}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <Clock className="w-3.5 h-3.5 text-fg-tertiary" />
              {readTime}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <Globe className="w-3.5 h-3.5 text-fg-tertiary" />
              {jurisdiction}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface text-fg-secondary hover:text-fg hover:border-line-strong transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          </div>
        }
      />

      <section className="bg-canvas py-10 sm:py-16">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Legal Navigation + Scroll-Spy Section Index */}
          <aside className="print:hidden lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <Card className="p-4 sm:p-5 space-y-3">
              <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold px-2">
                Governance Documents
              </p>
              <nav aria-label="Legal documents" className="grid grid-cols-2 lg:grid-cols-1 gap-1">
                {LEGAL_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'block px-3 py-2 rounded-lg text-label-sm sm:text-label-md transition-colors',
                        isActive
                          ? 'bg-brand-subtle text-fg-brand font-semibold'
                          : 'text-fg-secondary hover:text-fg hover:bg-subtle',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </Card>

            <Card className="p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between px-2">
                <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold">
                  On This Page ({sections.length})
                </p>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-1 text-caption text-fg-tertiary hover:text-fg-brand transition-colors"
                >
                  Top <ArrowUp className="w-3 h-3" />
                </button>
              </div>
              <ul className="space-y-1 px-1 max-h-[52vh] overflow-y-auto">
                {sections.map((section, idx) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveId(section.id)}
                        className={cn(
                          'block px-2.5 py-1.5 rounded-md text-body-sm transition-colors leading-snug',
                          isActive
                            ? 'bg-subtle text-fg-brand font-semibold'
                            : 'text-fg-secondary hover:text-fg hover:bg-subtle/60',
                        )}
                      >
                        {idx + 1}. {section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </Card>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Plain-Language Executive Summary */}
            <Card className="p-5 sm:p-7 bg-surface border-line-strong/60 space-y-3">
              <div className="flex items-center gap-2 text-label-md font-semibold text-fg">
                <Info className="w-4 h-4 text-fg-brand shrink-0" />
                <span>Key Takeaways (Plain-Language Summary)</span>
              </div>
              <ul className="space-y-1.5 text-body-sm text-fg-secondary list-disc pl-5">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-caption text-fg-tertiary pt-1">
                This summary is provided for convenience only; the binding numbered clauses below govern in the event of any conflict.
              </p>
            </Card>

            {/* Full Numbered Legal Clauses */}
            <Card className="p-6 sm:p-10 divide-y divide-line-subtle">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={cn('scroll-mt-28', idx === 0 ? 'pb-8' : 'py-8 last:pb-0')}
                >
                  <div className="flex items-baseline justify-between gap-4 mb-3.5">
                    <h2 className="font-display font-bold text-h3 sm:text-[22px] text-fg">
                      {idx + 1}. {section.title}
                    </h2>
                    <a
                      href={`#${section.id}`}
                      aria-label={`Link to section ${idx + 1}: ${section.title}`}
                      className="print:hidden text-caption text-fg-tertiary hover:text-fg-brand transition-colors shrink-0"
                    >
                      §{idx + 1}
                    </a>
                  </div>
                  <div className="space-y-3.5 text-body-md text-fg-secondary leading-[1.82]">
                    {section.content}
                  </div>
                </section>
              ))}
            </Card>

            {/* Revision History */}
            {changelog && changelog.length > 0 && (
              <Card className="p-5 sm:p-7 space-y-3 bg-surface">
                <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold">
                  Document Revision History
                </p>
                <div className="divide-y divide-line-subtle text-body-sm">
                  {changelog.map((entry) => (
                    <div
                      key={entry.version}
                      className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                    >
                      <span className="font-semibold text-fg shrink-0 w-28">
                        {entry.version} · {entry.date}
                      </span>
                      <span className="text-fg-secondary">{entry.summary}</span>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Legal & Compliance Escalation Callout */}
            <Card className="print:hidden p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface">
              <div className="space-y-1">
                <p className="text-label-lg font-semibold text-fg">
                  Legal, Data Protection &amp; Compliance Inquiries
                </p>
                <p className="text-body-sm text-fg-secondary">
                  Contact MERP Design Academy Ltd. for formal notices, privacy requests, B2B agreements, or accessibility support.
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <Button to="/contact" variant="secondary" size="small" iconRight={ArrowUpRight}>
                  Contact Legal &amp; Support
                </Button>
                <Link
                  to="/verify"
                  className="text-label-sm text-fg-brand hover:underline whitespace-nowrap"
                >
                  Verify Credential
                </Link>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
