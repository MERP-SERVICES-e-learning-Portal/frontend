import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  MessageSquare,
  Search,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useToast } from '@/components/ui';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { FAQ_ITEMS } from '@/data/catalog';
import { cn } from '@/lib/utils';

type DeskTab = 'finder' | 'answers' | 'contact';

const GOALS = [
  { id: 'Design', label: 'Design Digital Products', hint: 'UI/UX & Brand Systems' },
  { id: 'Engineering', label: 'Build Web & APIs', hint: 'Frontend & Backend' },
  { id: 'Growth', label: 'Grow Brands & Media', hint: 'Marketing & Video' },
  { id: 'Sprint', label: '4-Week Intensive', hint: 'MERP 500 Cohort' },
] as const;

export function InformationDeskWidget() {
  const toast = useToast();
  const { data: courses } = usePublishedCourses();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<DeskTab>('finder');
  const [goal, setGoal] = useState<string>('Design');
  const [faqQuery, setFaqQuery] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const recommended = useMemo(() => {
    if (goal === 'Sprint') return courses.slice(0, 2);
    if (goal === 'Growth') {
      return courses.filter((c) => c.category === 'Growth' || c.category === 'Media').slice(0, 2);
    }
    const matches = courses.filter((c) => c.category === goal);
    return (matches.length > 0 ? matches : courses).slice(0, 2);
  }, [courses, goal]);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    );
  }, [faqQuery]);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast('Please fill out your name, email, and question.', 'danger');
      return;
    }
    setSent(true);
    toast('Inquiry sent to MERP Admissions Desk.', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="MERP Admissions Information Desk"
          className="w-[calc(100vw-2.5rem)] sm:w-[400px] rounded-2xl border border-line bg-canvas shadow-overlay overflow-hidden animate-pop-in"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-[#24101F] text-white flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#4CC38A]" />
                <p className="font-display font-semibold text-title-md text-white">
                  MERP Information Desk
                </p>
              </div>
              <p className="text-caption text-white/70">
                Track guidance, admissions answers & support
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close information desk"
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-line bg-surface p-1 gap-1">
            {(
              [
                { id: 'finder', label: 'Track Finder', icon: Compass },
                { id: 'answers', label: 'Quick Answers', icon: HelpCircle },
                { id: 'contact', label: 'Ask Team', icon: MessageSquare },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    'flex items-center justify-center gap-1.5 py-2 rounded-lg text-caption font-medium transition-colors',
                    active ? 'bg-canvas text-fg shadow-sm' : 'text-fg-secondary hover:text-fg',
                  )}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Body */}
          <div className="p-4 max-h-[380px] overflow-y-auto space-y-4">
            {tab === 'finder' && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <p className="text-caption uppercase tracking-wider text-fg-tertiary">
                    1. Select your primary goal
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {GOALS.map((g) => (
                      <button
                        key={g.id}
                        type="button"
                        onClick={() => setGoal(g.id)}
                        className={cn(
                          'p-2.5 rounded-xl border text-left transition-all',
                          goal === g.id
                            ? 'bg-brand-subtle border-line-focus text-fg'
                            : 'bg-surface border-line text-fg-secondary hover:border-line-strong',
                        )}
                      >
                        <p className="text-label-sm font-semibold text-fg">{g.label}</p>
                        <p className="text-[11px] text-fg-tertiary mt-0.5">{g.hint}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-caption uppercase tracking-wider text-fg-tertiary">
                    2. Recommended for you
                  </p>
                  <div className="space-y-2">
                    {recommended.map((course) => (
                      <Link
                        key={course.id}
                        to={goal === 'Sprint' ? '/merp500' : `/courses/${course.id}`}
                        onClick={() => setOpen(false)}
                        className="flex items-center justify-between gap-3 p-3 rounded-xl border border-line bg-surface hover:border-line-strong transition-colors group"
                      >
                        <div className="min-w-0">
                          <p className="text-label-md font-semibold text-fg truncate group-hover:text-fg-brand">
                            {goal === 'Sprint' ? `MERP 500 · ${course.title}` : course.title}
                          </p>
                          <p className="text-caption text-fg-tertiary">
                            {course.durationLabel ?? '12 weeks'} · {course.level ?? 'All levels'}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-fg-tertiary group-hover:text-fg-brand shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {tab === 'answers' && (
              <div className="space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg border border-line bg-surface">
                  <Search className="w-3.5 h-3.5 text-fg-tertiary shrink-0" />
                  <input
                    type="search"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="Search tuition, certificates, cohorts..."
                    className="min-w-0 flex-1 bg-transparent text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none"
                  />
                </div>
                <div className="space-y-2.5">
                  {filteredFaqs.map((faq) => (
                    <div key={faq.question} className="p-3 rounded-xl border border-line bg-surface space-y-1">
                      <p className="text-label-sm font-semibold text-fg">{faq.question}</p>
                      <p className="text-caption text-fg-secondary leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === 'contact' && (
              sent ? (
                <div className="rounded-xl border border-line bg-tint-success p-4 space-y-2 text-fg-success">
                  <div className="flex items-center gap-2 font-semibold text-label-md">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Message received</span>
                  </div>
                  <p className="text-caption opacity-90">
                    An admissions advisor will reply to your email shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="text-caption font-semibold underline"
                  >
                    Send another question
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
                  />
                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about cohorts, scholarships, or team training..."
                    className="w-full p-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full h-10 rounded-lg bg-action-primary text-fg-onbrand text-label-md font-medium hover:bg-action-primary-hover transition-colors inline-flex items-center justify-center gap-2"
                  >
                    <span>Send to Admissions</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      )}

      {/* Floating Trigger */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Open MERP Information Desk"
        className="inline-flex items-center gap-2.5 h-11 px-4 rounded-full bg-action-primary text-fg-onbrand text-label-md font-medium shadow-overlay hover:bg-action-primary-hover hover:-translate-y-0.5 transition-all"
      >
        <Sparkles className="w-4 h-4 text-[#DCC921]" />
        <span>Information Desk</span>
      </button>
    </div>
  );
}
