import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, Send } from 'lucide-react';
import { useToast } from '@/components/ui';
import { Reveal } from '@/components/shared/Motion';
import { apiRequest } from '@/lib/http';
import { cn } from '@/lib/utils';

const INTERESTS = ['All Tracks', 'Product Design', 'Software Engineering', 'MERP 500'];

export function NewsletterSection() {
  const toast = useToast();
  const [email, setEmail] = useState('');
  const [interest, setInterest] = useState('All Tracks');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      toast('Please enter a valid email address.', 'danger');
      return;
    }

    setSubmitting(true);
    try {
      await apiRequest('/marketing/subscribe', {
        method: 'POST',
        skipAuth: true,
        body: JSON.stringify({ email: trimmed, interest }),
      }).catch(() => undefined);

      setSubscribed(true);
      setEmail('');
      toast(`Subscribed! We'll send ${interest} cohort updates to ${trimmed}.`, 'success');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-24">
      <Reveal>
        <div className="rounded-2xl border border-line bg-canvas p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-sm">
          <div className="lg:col-span-6 space-y-3">
            <div className="inline-flex items-center gap-2 text-caption uppercase tracking-widest text-fg-brand font-semibold">
              <Mail className="w-3.5 h-3.5" />
              <span>Cohort & Scholarship Dispatch</span>
            </div>
            <h2 className="font-display font-bold text-h1 text-fg">
              Get early cohort access & curriculum drops.
            </h2>
            <p className="text-body-md text-fg-secondary max-w-[460px] leading-relaxed">
              Receive scholarship announcements, new studio briefs, and upcoming MERP 500 intake dates—never spam.
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {INTERESTS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setInterest(item)}
                  className={cn(
                    'px-3 py-1 rounded-full text-caption font-medium border transition-colors',
                    interest === item
                      ? 'bg-brand text-fg-onbrand border-brand'
                      : 'bg-surface text-fg-secondary border-line hover:border-line-strong hover:text-fg',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>

            {subscribed ? (
              <div className="rounded-xl border border-line bg-tint-success p-4 flex items-center gap-3 text-fg-success">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <div className="text-body-md">
                  <p className="font-semibold">You’re on the dispatch list.</p>
                  <p className="text-caption opacity-90">
                    Watch your inbox for upcoming {interest} cohort announcements.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="min-w-0 flex-1 h-11 px-4 rounded-xl border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus focus:shadow-focus"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-action-primary text-fg-onbrand text-label-md font-medium hover:bg-action-primary-hover disabled:opacity-50 transition-colors shrink-0"
                >
                  <span>{submitting ? 'Subscribing...' : 'Subscribe'}</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
