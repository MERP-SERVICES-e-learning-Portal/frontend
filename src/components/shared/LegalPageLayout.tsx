import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Clock,
  FileText,
  Globe,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { Button } from '@/components/ui';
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
          <div className="inline-flex flex-wrap items-center gap-x-4 gap-y-2 text-caption text-fg-tertiary">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-fg-brand" />
              Effective {effectiveDate}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-fg-tertiary" />
              {version}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-fg-tertiary" />
              {readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-fg-tertiary" />
              {jurisdiction}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1.5 text-fg-secondary hover:text-fg-brand transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print / Save PDF
            </button>
          </div>
        }
      />

      <section className="bg-canvas py-10 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Clean Editorial Sidebar (No Boxed Containers) */}
          <aside className="print:hidden lg:col-span-3 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-3">
              <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold">
                Governance Documents
              </p>
              <nav aria-label="Legal documents" className="grid grid-cols-2 lg:grid-cols-1 gap-1 border-l border-line">
                {LEGAL_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      cn(
                        'block pl-3.5 py-1.5 -ml-px border-l-2 text-label-sm sm:text-label-md transition-colors',
                        isActive
                          ? 'border-fg-brand text-fg-brand font-semibold'
                          : 'border-transparent text-fg-secondary hover:text-fg hover:border-line-strong',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </nav>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold">
                  On This Page
                </p>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="inline-flex items-center gap-1 text-caption text-fg-tertiary hover:text-fg-brand transition-colors"
                >
                  Top <ArrowUp className="w-3 h-3" />
                </button>
              </div>
              <ul className="space-y-1 border-l border-line max-h-[52vh] overflow-y-auto">
                {sections.map((section, idx) => {
                  const isActive = activeId === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        onClick={() => setActiveId(section.id)}
                        className={cn(
                          'block pl-3.5 py-1 -ml-px border-l-2 text-body-sm transition-colors leading-snug',
                          isActive
                            ? 'border-fg-brand text-fg-brand font-semibold'
                            : 'border-transparent text-fg-secondary hover:text-fg',
                        )}
                      >
                        {idx + 1}. {section.title}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* Main Editorial Document Flow (Single Clean Surface) */}
          <div className="lg:col-span-9 space-y-10">
            {/* Plain-Language Executive Summary */}
            <div className="border-l-2 border-fg-brand pl-5 py-1 space-y-2.5">
              <p className="text-label-md font-semibold text-fg">
                Key Takeaways (Plain-Language Summary)
              </p>
              <ul className="space-y-1.5 text-body-sm text-fg-secondary list-disc pl-5">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="text-caption text-fg-tertiary">
                Provided for convenience only; the numbered clauses below govern in the event of any conflict.
              </p>
            </div>

            {/* Numbered Legal Clauses */}
            <div className="divide-y divide-line-subtle border-t border-b border-line-subtle">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28 py-7 sm:py-8"
                >
                  <h2 className="font-display font-bold text-h3 sm:text-[22px] text-fg mb-3.5">
                    {idx + 1}. {section.title}
                  </h2>
                  <div className="space-y-3.5 text-body-md text-fg-secondary leading-[1.82]">
                    {section.content}
                  </div>
                </section>
              ))}
            </div>

            {/* Inline Revision History */}
            {changelog && changelog.length > 0 && (
              <div className="space-y-2.5">
                <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold">
                  Document Revision History
                </p>
                <div className="divide-y divide-line-subtle text-body-sm">
                  {changelog.map((entry) => (
                    <div
                      key={entry.version}
                      className="py-2 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                    >
                      <span className="font-semibold text-fg shrink-0 w-28">
                        {entry.version} · {entry.date}
                      </span>
                      <span className="text-fg-secondary">{entry.summary}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Clean Footer Inquiry Row */}
            <div className="print:hidden pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-label-lg font-semibold text-fg">
                  Legal, Data Protection &amp; Compliance Inquiries
                </p>
                <p className="text-body-sm text-fg-secondary">
                  Contact MERP Design Academy Ltd. for formal notices, privacy requests, B2B agreements, or accessibility support.
                </p>
              </div>
              <div className="flex items-center gap-4 shrink-0">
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
