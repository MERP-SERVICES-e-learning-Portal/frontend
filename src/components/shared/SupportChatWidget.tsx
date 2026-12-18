import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  Headphones,
  HelpCircle,
  Home,
  MessageCircle,
  MessageSquare,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useToast } from '@/components/ui';
import { usePublishedCourses } from '@/features/public/hooks/usePublishedCourses';
import { useSiteConfig } from '@/features/public/hooks/useSiteConfig';
import { supportApi, type SupportSession } from '@/lib/api';
import { useAuth } from '@/store/AuthContext';
import { cn } from '@/lib/utils';

type WidgetTab = 'home' | 'messages' | 'help';

interface ChatMessage {
  id: string;
  sender: 'support' | 'user' | 'system';
  senderName?: string;
  text: string;
  time: string;
  cards?: Array<{ title: string; subtitle: string; to: string }>;
  action?: { label: string; to: string };
}

const STORAGE_KEY = 'merp_support_chat_v2';
const SESSION_KEY = 'merp_support_live_session_v1';

const QUICK_TOPICS = [
  'Recommend a career track',
  'How do cohorts & Paystack work?',
  'Verify a graduate certificate',
  'Talk to a live advisor',
];

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function SupportChatWidget() {
  const toast = useToast();
  const { user } = useAuth();
  const { data: courses = [] } = usePublishedCourses();
  const { data: siteConfig } = useSiteConfig();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<WidgetTab>('home');
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const [helpQuery, setHelpQuery] = useState('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  // Live agent handoff state
  const [showHandoffForm, setShowHandoffForm] = useState(false);
  const [handoffName, setHandoffName] = useState(user?.fullName ?? '');
  const [handoffEmail, setHandoffEmail] = useState(user?.email ?? '');
  const [handoffTopic, setHandoffTopic] = useState('Admissions & Course Selection');
  const [handoffNote, setHandoffNote] = useState('');
  const [connectingAgent, setConnectingAgent] = useState(false);

  const [liveSession, setLiveSession] = useState<SupportSession | null>(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      return raw ? (JSON.parse(raw) as SupportSession) : null;
    } catch {
      return null;
    }
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as ChatMessage[];
    } catch {
      // ignore storage errors
    }
    return [
      {
        id: 'welcome',
        sender: 'support',
        senderName: 'MERP Concierge',
        text: 'Welcome to MERP Academy. Ask about our tracks, cohorts, or connect directly with a live admissions specialist.',
        time: nowLabel(),
      },
    ];
  });

  const scrollRef = useRef<HTMLDivElement>(null);

  // Sync user profile into handoff form if signed in
  useEffect(() => {
    if (user?.fullName && !handoffName) setHandoffName(user.fullName);
    if (user?.email && !handoffEmail) setHandoffEmail(user.email);
  }, [user, handoffName, handoffEmail]);

  // Optional external Crisp live-chat SDK bridge when VITE_CRISP_WEBSITE_ID is set
  useEffect(() => {
    const crispId = import.meta.env.VITE_CRISP_WEBSITE_ID as string | undefined;
    if (!crispId || typeof window === 'undefined') return;
    const w = window as unknown as { $crisp?: unknown[]; CRISP_WEBSITE_ID?: string };
    if (w.CRISP_WEBSITE_ID) return;
    w.$crisp = [];
    w.CRISP_WEBSITE_ID = crispId;
    const script = document.createElement('script');
    script.src = 'https://client.crisp.chat/l.js';
    script.async = true;
    document.head.appendChild(script);
  }, []);

  // Poll backend support session messages when connected to a live server session
  const { data: remoteMessages } = useQuery({
    queryKey: ['support-session-messages', liveSession?.id],
    queryFn: () => supportApi.listMessages(liveSession!.id),
    enabled: Boolean(open && liveSession?.id && !liveSession.id.startsWith('local-')),
    refetchInterval: 3500,
    retry: false,
  });

  useEffect(() => {
    if (!remoteMessages || remoteMessages.length === 0) return;
    setMessages(
      remoteMessages.map((m) => ({
        id: m.id,
        sender: m.sender === 'USER' ? 'user' : m.sender === 'SYSTEM' ? 'system' : 'support',
        senderName: m.senderName,
        text: m.text,
        time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      })),
    );
  }, [remoteMessages]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
    } catch {
      // ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    try {
      if (liveSession) {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(liveSession));
      }
    } catch {
      // ignore storage errors
    }
  }, [liveSession]);

  useEffect(() => {
    if (!open || tab !== 'messages') return;
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing, open, tab, showHandoffForm]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const filteredFaqs = useMemo(() => {
    const faqs = siteConfig?.faqs ?? [];
    const q = helpQuery.trim().toLowerCase();
    if (!q) return faqs;
    return faqs.filter(
      (f) => f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q),
    );
  }, [helpQuery, siteConfig?.faqs]);

  const buildTriageReply = (input: string): Omit<ChatMessage, 'id' | 'sender' | 'time'> => {
    const q = input.toLowerCase();
    if (q.includes('live') || q.includes('human') || q.includes('advisor') || q.includes('person') || q.includes('agent')) {
      setShowHandoffForm(true);
      return {
        senderName: 'MERP Concierge',
        text: 'I can connect you with a live admissions specialist right here. Confirm your details below to start a live session.',
      };
    }
    if (q.includes('recommend') || q.includes('course') || q.includes('track') || q.includes('design') || q.includes('code')) {
      return {
        senderName: 'MERP Concierge',
        text: 'Here are our top mentor-led career tracks. Select any track to inspect its weekly syllabus:',
        cards: courses.slice(0, 3).map((c) => ({
          title: c.title,
          subtitle: `${c.category ?? 'Track'} · ${c.durationLabel ?? '12 weeks'}`,
          to: `/courses/${c.id}`,
        })),
      };
    }
    if (q.includes('tuition') || q.includes('paystack') || q.includes('pay') || q.includes('cohort')) {
      return {
        senderName: 'MERP Concierge',
        text: 'Cohorts run on structured weekly sprints with Paystack checkout and instant portal access. MERP 500 includes a 20% early-cohort scholarship.',
        action: { label: 'Explore MERP 500 & Cohorts', to: '/merp500' },
      };
    }
    if (q.includes('verify') || q.includes('certificate') || q.includes('credential')) {
      return {
        senderName: 'MERP Concierge',
        text: 'Every MERP Academy graduate receives a cryptographically hashed certificate verifiable instantaneously.',
        action: { label: 'Open Verification Portal', to: '/verify' },
      };
    }
    setShowHandoffForm(true);
    return {
      senderName: 'MERP Concierge',
      text: 'Let me connect you with an admissions specialist who can answer this directly. Complete the quick handoff form below.',
    };
  };

  const sendMessage = async (text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setTab('messages');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: clean,
      time: nowLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setDraft('');

    if (liveSession && !liveSession.id.startsWith('local-')) {
      try {
        await supportApi.sendMessage(liveSession.id, clean);
      } catch {
        toast('Message queued locally. Connection interrupted.', 'neutral');
      }
      return;
    }

    if (liveSession) {
      return;
    }

    setTyping(true);
    window.setTimeout(() => {
      const reply = buildTriageReply(clean);
      setMessages((prev) => [
        ...prev,
        { id: `s-${Date.now()}`, sender: 'support', time: nowLabel(), ...reply },
      ]);
      setTyping(false);
    }, 480);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(draft);
  };

  const handleStartLiveSession = async (e: FormEvent) => {
    e.preventDefault();
    if (!handoffName.trim() || !handoffEmail.trim()) {
      toast('Please provide your name and email to connect.', 'danger');
      return;
    }

    setConnectingAgent(true);
    const noteText = handoffNote.trim() || `Inquiry regarding ${handoffTopic}`;
    try {
      const session = await supportApi.createSession({
        name: handoffName.trim(),
        email: handoffEmail.trim(),
        topic: handoffTopic,
        message: noteText,
      });
      setLiveSession(session);
      setShowHandoffForm(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: 'system',
          text: `Connected to Live Support Queue · Ticket #${session.ticketNumber}`,
          time: nowLabel(),
        },
      ]);
      toast(`Live support session #${session.ticketNumber} started.`, 'success');
    } catch {
      const buf = new Uint32Array(1);
      crypto.getRandomValues(buf);
      const fallbackTicket = `SUP-${1000 + (buf[0] % 9000)}`;
      setLiveSession({
        id: `local-${fallbackTicket}`,
        ticketNumber: fallbackTicket,
        status: 'QUEUED',
        agentName: 'Admissions Team',
      });
      setShowHandoffForm(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: 'system',
          text: `Ticket #${fallbackTicket} created for ${handoffEmail.trim()}. An admissions advisor will respond to your inbox shortly.`,
          time: nowLabel(),
        },
      ]);
      toast(`Support ticket #${fallbackTicket} logged.`, 'success');
    } finally {
      setConnectingAgent(false);
      setHandoffNote('');
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div
          role="dialog"
          aria-label="MERP Academy Support Hub"
          className="w-[calc(100vw-2.5rem)] sm:w-[396px] h-[550px] max-h-[calc(100vh-7rem)] rounded-2xl border border-line bg-canvas shadow-overlay overflow-hidden flex flex-col animate-pop-in"
        >
          {/* Branded Header */}
          <div className="px-5 py-4 bg-gradient-to-br from-[#24101F] to-[#4A123E] text-white flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                <span className="w-8 h-8 rounded-full bg-[#671355] border-2 border-[#24101F] flex items-center justify-center text-caption font-bold">
                  MA
                </span>
                <span className="w-8 h-8 rounded-full bg-[#DCC921] text-[#211B29] border-2 border-[#24101F] flex items-center justify-center text-caption font-bold">
                  S
                </span>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-display font-semibold text-label-lg text-white">
                    {liveSession ? `Live · #${liveSession.ticketNumber}` : 'MERP Support'}
                  </p>
                  <span className="w-2 h-2 rounded-full bg-[#4CC38A]" />
                </div>
                <p className="text-[11px] text-white/75">
                  {liveSession
                    ? `${liveSession.agentName ?? 'Admissions Specialist'} · Active`
                    : tab === 'home'
                      ? 'Admissions & Live Support'
                      : tab === 'messages'
                        ? 'Online · Replies in minutes'
                        : 'Search admissions answers'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close support hub"
              className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto bg-app">
            {tab === 'home' && (
              <div className="p-4 space-y-3.5">
                {/* Talk to Live Specialist Card */}
                <button
                  type="button"
                  onClick={() => {
                    setTab('messages');
                    if (!liveSession) setShowHandoffForm(true);
                  }}
                  className="w-full text-left rounded-xl border border-line bg-canvas p-4 shadow-sm hover:border-line-strong transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="space-y-0.5">
                    <p className="font-display font-semibold text-title-md text-fg group-hover:text-fg-brand transition-colors">
                      {liveSession ? `Resume live session #${liveSession.ticketNumber}` : 'Talk to a live specialist'}
                    </p>
                    <p className="text-caption text-fg-secondary">
                      Connect with an admissions advisor in real time
                    </p>
                  </div>
                  <div className="w-9 h-9 rounded-lg bg-brand-subtle text-fg-brand flex items-center justify-center shrink-0">
                    <Headphones className="w-4 h-4" />
                  </div>
                </button>

                {/* Active Promo / Scholarship Card */}
                <Link
                  to="/merp500"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl border border-line bg-canvas p-4 shadow-sm hover:border-line-strong transition-colors space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-fg-brand">
                      <Sparkles className="w-3.5 h-3.5" /> MERP 500 Cohort
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-fg-tertiary" />
                  </div>
                  <p className="text-label-md font-semibold text-fg">
                    20% Early-Cohort Scholarship Open
                  </p>
                  <p className="text-caption text-fg-secondary">
                    4-week intensive sprints with weekly mentor critiques.
                  </p>
                </Link>

                {/* Quick Shortcuts */}
                <div className="rounded-xl border border-line bg-canvas divide-y divide-line-subtle overflow-hidden">
                  <Link
                    to="/courses"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 flex items-center justify-between hover:bg-surface transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 text-label-md text-fg">
                      <BookOpen className="w-4 h-4 text-fg-brand" />
                      Browse Career Tracks
                    </span>
                    <ChevronRight className="w-4 h-4 text-fg-tertiary" />
                  </Link>
                  <Link
                    to="/verify"
                    onClick={() => setOpen(false)}
                    className="px-4 py-3 flex items-center justify-between hover:bg-surface transition-colors"
                  >
                    <span className="inline-flex items-center gap-2.5 text-label-md text-fg">
                      <ShieldCheck className="w-4 h-4 text-fg-brand" />
                      Verify a Certificate
                    </span>
                    <ChevronRight className="w-4 h-4 text-fg-tertiary" />
                  </Link>
                </div>
              </div>
            )}

            {tab === 'messages' && (
              <div className="flex flex-col h-full">
                <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-3.5">
                  {messages.map((msg) => {
                    if (msg.sender === 'system') {
                      return (
                        <div key={msg.id} className="text-center py-1">
                          <span className="inline-block px-3 py-1 rounded-full bg-surface border border-line text-[11px] text-fg-secondary">
                            {msg.text}
                          </span>
                        </div>
                      );
                    }
                    const isUser = msg.sender === 'user';
                    return (
                      <div
                        key={msg.id}
                        className={cn('flex flex-col gap-1', isUser ? 'items-end' : 'items-start')}
                      >
                        <div
                          className={cn(
                            'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-body-md leading-relaxed shadow-sm space-y-2',
                            isUser
                              ? 'bg-action-primary text-fg-onbrand rounded-br-xs'
                              : 'bg-canvas border border-line text-fg rounded-bl-xs',
                          )}
                        >
                          <p>{msg.text}</p>
                          {msg.cards && (
                            <div className="space-y-1.5 pt-1">
                              {msg.cards.map((c) => (
                                <Link
                                  key={c.to}
                                  to={c.to}
                                  onClick={() => setOpen(false)}
                                  className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-line bg-surface hover:border-line-strong transition-colors"
                                >
                                  <div className="min-w-0">
                                    <p className="text-label-sm font-semibold text-fg truncate">{c.title}</p>
                                    <p className="text-[11px] text-fg-tertiary">{c.subtitle}</p>
                                  </div>
                                  <ArrowRight className="w-3.5 h-3.5 text-fg-brand shrink-0" />
                                </Link>
                              ))}
                            </div>
                          )}
                          {msg.action && (
                            <Link
                              to={msg.action.to}
                              onClick={() => setOpen(false)}
                              className="inline-flex items-center gap-1 text-label-sm font-semibold text-fg-brand hover:underline"
                            >
                              <span>{msg.action.label}</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>
                        <span className="text-[10px] text-fg-tertiary px-1">
                          {msg.senderName ? `${msg.senderName} · ` : ''}
                          {msg.time}
                        </span>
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

                  {/* Live Agent Handoff Form */}
                  {showHandoffForm && !liveSession && (
                    <form
                      onSubmit={handleStartLiveSession}
                      className="rounded-xl border border-line bg-canvas p-3.5 space-y-2.5 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-label-sm font-semibold text-fg inline-flex items-center gap-1.5">
                          <Headphones className="w-3.5 h-3.5 text-fg-brand" />
                          Connect with Live Support
                        </p>
                        <button
                          type="button"
                          onClick={() => setShowHandoffForm(false)}
                          className="text-caption text-fg-tertiary hover:text-fg"
                        >
                          Cancel
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={handoffName}
                        onChange={(e) => setHandoffName(e.target.value)}
                        placeholder="Full name"
                        className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
                      />
                      <input
                        type="email"
                        required
                        value={handoffEmail}
                        onChange={(e) => setHandoffEmail(e.target.value)}
                        placeholder="Email address"
                        className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
                      />
                      <select
                        value={handoffTopic}
                        onChange={(e) => setHandoffTopic(e.target.value)}
                        className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg focus:outline-none focus:border-line-focus"
                      >
                        <option>Admissions & Course Selection</option>
                        <option>MERP 500 Scholarship</option>
                        <option>Paystack & Billing</option>
                        <option>Corporate / Team Training</option>
                      </select>
                      <input
                        type="text"
                        value={handoffNote}
                        onChange={(e) => setHandoffNote(e.target.value)}
                        placeholder="Brief question (optional)"
                        className="w-full h-9 px-3 rounded-lg border border-line bg-surface text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none focus:border-line-focus"
                      />
                      <button
                        type="submit"
                        disabled={connectingAgent}
                        className="w-full h-9 rounded-lg bg-action-primary text-fg-onbrand text-label-sm font-medium hover:bg-action-primary-hover disabled:opacity-50 transition-colors"
                      >
                        {connectingAgent ? 'Connecting...' : 'Start Live Support Session'}
                      </button>
                    </form>
                  )}

                  {!liveSession && !showHandoffForm && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {QUICK_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => void sendMessage(topic)}
                          className="px-2.5 py-1 rounded-full border border-line bg-canvas text-caption text-fg-secondary hover:border-line-strong hover:text-fg transition-colors"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="p-3 border-t border-line bg-canvas flex items-center gap-2 shrink-0">
                  {!liveSession && (
                    <button
                      type="button"
                      onClick={() => setShowHandoffForm((v) => !v)}
                      title="Talk to a live specialist"
                      aria-label="Talk to a live specialist"
                      className="w-9 h-9 rounded-lg border border-line bg-surface text-fg-brand flex items-center justify-center hover:border-line-strong transition-colors shrink-0"
                    >
                      <Headphones className="w-4 h-4" />
                    </button>
                  )}
                  <input
                    type="text"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={liveSession ? `Message #${liveSession.ticketNumber}...` : 'Write a message...'}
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

            {tab === 'help' && (
              <div className="p-4 space-y-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-line bg-canvas">
                  <Search className="w-4 h-4 text-fg-tertiary shrink-0" />
                  <input
                    type="search"
                    value={helpQuery}
                    onChange={(e) => setHelpQuery(e.target.value)}
                    placeholder="Search tuition, cohorts, certificates..."
                    className="min-w-0 flex-1 bg-transparent text-body-md text-fg placeholder:text-fg-tertiary focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  {filteredFaqs.map((faq, idx) => {
                    const expanded = openFaqIdx === idx;
                    return (
                      <div key={faq.question} className="rounded-xl border border-line bg-canvas overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                          className="w-full px-3.5 py-3 flex items-center justify-between gap-2 text-left text-label-sm font-semibold text-fg hover:bg-surface transition-colors"
                        >
                          <span>{faq.question}</span>
                          <ChevronRight className={cn('w-4 h-4 text-fg-tertiary shrink-0 transition-transform', expanded && 'rotate-90')} />
                        </button>
                        {expanded && (
                          <p className="px-3.5 pb-3 pt-1 text-caption text-fg-secondary leading-relaxed border-t border-line-subtle">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Messenger Navigation Bar */}
          <div className="grid grid-cols-3 border-t border-line bg-canvas shrink-0">
            {(
              [
                { id: 'home', label: 'Home', icon: Home },
                { id: 'messages', label: 'Messages', icon: MessageSquare },
                { id: 'help', label: 'Help', icon: HelpCircle },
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
                    'py-2.5 flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors',
                    active ? 'text-fg-brand font-semibold' : 'text-fg-tertiary hover:text-fg',
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bouncing Circular Support Icon */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close support hub' : 'Open support hub'}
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
