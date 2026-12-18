import type { ReactNode } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, FileText, Printer, ShieldCheck } from 'lucide-react';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { Button, Card } from '@/components/ui';
import { cn } from '@/lib/utils';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

interface LegalPageLayoutProps {
  title: string;
  accent: string;
  description: string;
  effectiveDate: string;
  version: string;
  sections: LegalSection[];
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
  sections,
}: LegalPageLayoutProps) {
  return (
    <div>
      <PageHeroBanner
        eyebrow="Legal & Trust Center"
        title={title}
        accent={accent}
        description={description}
        actions={
          <div className="inline-flex flex-wrap items-center gap-2.5 text-caption text-fg-tertiary">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <ShieldCheck className="w-3.5 h-3.5 text-fg-brand" />
              Effective {effectiveDate}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface">
              <FileText className="w-3.5 h-3.5 text-fg-tertiary" />
              Document {version}
            </span>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-line bg-surface text-fg-secondary hover:text-fg hover:border-line-strong transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              Print
            </button>
          </div>
        }
      />

      <section className="bg-canvas py-10 sm:py-16">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Legal Navigation + In-Page Sections */}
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
              <p className="text-caption uppercase tracking-widest text-fg-tertiary font-semibold px-2">
                On This Page ({sections.length})
              </p>
              <ul className="space-y-1.5 px-2 max-h-[50vh] overflow-y-auto">
                {sections.map((section, idx) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-body-sm text-fg-secondary hover:text-fg-brand transition-colors block py-0.5 leading-snug"
                    >
                      {idx + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </aside>

          {/* Main Legal Content */}
          <div className="lg:col-span-8 space-y-6">
            <Card className="p-6 sm:p-10 divide-y divide-line-subtle">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={cn('scroll-mt-28', idx === 0 ? 'pb-8' : 'py-8 last:pb-0')}
                >
                  <h2 className="font-display font-bold text-h3 sm:text-[22px] text-fg mb-3.5">
                    {idx + 1}. {section.title}
                  </h2>
                  <div className="space-y-3.5 text-body-md text-fg-secondary leading-[1.82]">
                    {section.content}
                  </div>
                </section>
              ))}
            </Card>

            {/* Legal & Compliance Escalation Callout */}
            <Card className="print:hidden p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-surface">
              <div className="space-y-1">
                <p className="text-label-lg font-semibold text-fg">
                  Questions about this policy or your rights?
                </p>
                <p className="text-body-sm text-fg-secondary">
                  Reach MERP Design Academy&apos;s Legal, Admissions, or Data Protection team for formal inquiries.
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
