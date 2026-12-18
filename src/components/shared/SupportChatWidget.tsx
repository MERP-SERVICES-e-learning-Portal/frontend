import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Send, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatMessage {
  id: string;
  sender: 'support' | 'user';
  text: string;
  time: string;
  action?: { label: string; to: string };
}

const QUICK_PROMPTS = [
  'Which course fits me?',
  'Tuition & Paystack',
  'MERP 500 cohort',
  'Verify a certificate',
];

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function buildSupportReply(input: string): Omit<ChatMessage, 'id' | 'sender' | 'time'> {
  const q = input.toLowerCase();
  if (q.includes('course') || q.includes('fit') || q.includes('design') || q.includes('code')) {
    return {
      text: 'We offer structured tracks in UI/UX Product Design, Frontend Engineering, Backend APIs, Brand Design, and Growth. Browse the catalogue to compare syllabi.',
      action: { label: 'Explore Courses', to: '/courses' },
    };
  }
  if (q.includes('tuition') || q.includes('price') || q.includes('paystack') || q.includes('pay')) {
    return {
      text: 'All cohorts use secure Paystack checkout with instant learner portal access. Tuition ranges from ₦55,000 to ₦150,000 depending on the track.',
      action: { label: 'View Tracks & Tuition', to: '/courses' },
    };
  }
  if (q.includes('merp 500') || q.includes('cohort') || q.includes('scholarship')) {
    return {
      text: 'MERP 500 runs intensive 4-week cohorts with mentor critiques and a 20% early-cohort scholarship.',
      action: { label: 'Explore MERP 500', to: '/merp500' },
    };
  }
  if (q.includes('verify') || q.includes('certificate')) {
    return {
      text: 'Every graduate receives a tamper-proof verification hash. You can verify any credential instantaneously on our verification portal.',
      action: { label: 'Open Verification Portal', to: '/verify' },
    };
  }
  return {
    text: 'Thanks for reaching out! Our admissions team is available to help with enrollment, team training, or technical support.',
    action: { label: 'Contact Admissions', to: '/contact' },
  };
}

export function SupportChatWidget() {
  const [open, setOpen] = useState(false);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'support',
      text: 'Hi there! Welcome to MERP Academy. How can our support team help you today?',
      time: nowLabel(),
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: clean,
      time: nowLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setTyping(true);

    window.setTimeout(() => {
      const reply = buildSupportReply(clean);
      setMessages((prev) => [
        ...prev,
        {
          id: `s-${Date.now()}`,
          sender: 'support',
          time: nowLabel(),
          ...reply,
        },
      ]);
      setTyping(false);
    }, 550);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="Customer support chat"
          className="w-[calc(100vw-2.5rem)] sm:w-[380px] rounded-2xl border border-line bg-canvas shadow-overlay overflow-hidden flex flex-col animate-pop-in"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#24101F] text-white flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#671355] border border-white/20 flex items-center justify-center font-display font-bold text-label-md text-white relative">
                M
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#4CC38A] ring-2 ring-[#24101F]" />
              </div>
              <div>
                <p className="font-display font-semibold text-label-lg text-white leading-tight">
                  MERP Support
                </p>
                <p className="text-[11px] text-white/70">Online · Typically replies in minutes</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close support chat"
              className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="p-4 h-[320px] overflow-y-auto space-y-3.5 bg-app">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={cn('flex flex-col gap-1', isUser ? 'items-end' : 'items-start')}
                >
                  <div
                    className={cn(
                      'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-body-md leading-relaxed shadow-sm',
                      isUser
                        ? 'bg-action-primary text-fg-onbrand rounded-br-xs'
                        : 'bg-canvas border border-line text-fg rounded-bl-xs',
                    )}
                  >
                    <p>{msg.text}</p>
                    {msg.action && (
                      <Link
                        to={msg.action.to}
                        onClick={() => setOpen(false)}
                        className="mt-2 inline-flex items-center gap-1 text-label-sm font-semibold text-fg-brand hover:underline"
                      >
                        <span>{msg.action.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                  <span className="text-[10px] text-fg-tertiary px-1">{msg.time}</span>
                </div>
              );
            })}

            {typing && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-xs border border-line bg-canvas px-3.5 py-2.5 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-fg-tertiary animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-fg-tertiary animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-fg-tertiary animate-bounce [animation-delay:240ms]" />
                </div>
              </div>
            )}

            {/* Quick Reply Chips */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1 rounded-full border border-line bg-canvas text-caption text-fg-secondary hover:border-line-strong hover:text-fg transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Composer */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-line bg-canvas flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Write a message..."
              aria-label="Write a support message"
              className="min-w-0 flex-1 h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send message"
              className="w-9 h-9 rounded-lg bg-action-primary text-fg-onbrand flex items-center justify-center hover:bg-action-primary-hover disabled:opacity-40 transition-colors shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Bouncing Circular Support Icon */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close support chat' : 'Open support chat'}
        className={cn(
          'relative w-14 h-14 rounded-full bg-action-primary text-fg-onbrand shadow-overlay flex items-center justify-center hover:bg-action-primary-hover hover:scale-105 active:scale-95 transition-all',
          !open && 'merp-support-bounce',
        )}
      >
        {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        {!open && (
          <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#4CC38A] ring-2 ring-canvas" />
        )}
      </button>
    </div>
  );
}
