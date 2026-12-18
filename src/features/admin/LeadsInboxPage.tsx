import { useState, type FormEvent } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { CheckCircle2, Download, Inbox, Mail, Send } from 'lucide-react';
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  PageSkeleton,
  SearchField,
  Tabs,
  TextInput,
  useToast,
} from '@/components/ui';
import type { PaginatedResponse, SupportMessage } from '@/lib/api';
import { exportCsv } from '@/lib/csv';
import { formatDateTime } from '@/lib/format';
import { apiRequest } from '@/lib/http';
import { cn } from '@/lib/utils';

interface AdminSupportTicket {
  id: string;
  ticketNumber: string;
  name: string;
  email: string;
  topic: string;
  source: string;
  status: 'QUEUED' | 'ACTIVE' | 'RESOLVED';
  createdAt: string;
  updatedAt: string;
  messages?: SupportMessage[];
  _count?: { messages: number };
}

interface SubscriberItem {
  id: string;
  email: string;
  interest: string;
  source: string;
  status: string;
  createdAt: string;
}

interface WaitlistItem {
  id: string;
  courseTitle: string;
  category?: string | null;
  name: string;
  email: string;
  status: string;
  createdAt: string;
}

export default function LeadsInboxPage() {
  const toast = useToast();
  const qc = useQueryClient();
  const [tab, setTab] = useState<'tickets' | 'subscribers' | 'waitlist'>('tickets');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [sending, setSending] = useState(false);
  const [subSearch, setSubSearch] = useState('');
  const [waitlistSearch, setWaitlistSearch] = useState('');

  const { data: ticketsRes, isLoading: loadingTickets } = useQuery({
    queryKey: ['admin-support-tickets'],
    queryFn: () => apiRequest<PaginatedResponse<AdminSupportTicket>>('/admin/support/sessions?limit=50'),
    refetchInterval: 10_000,
  });

  const tickets = ticketsRes?.items ?? [];
  const activeTicket = tickets.find((t) => t.id === selectedId) ?? tickets[0] ?? null;

  const { data: threadMessages = [] } = useQuery({
    queryKey: ['admin-support-thread', activeTicket?.id],
    queryFn: () =>
      apiRequest<SupportMessage[]>(
        `/admin/support/sessions/${encodeURIComponent(activeTicket!.id)}/messages`,
      ),
    enabled: Boolean(activeTicket?.id),
    refetchInterval: 5_000,
  });

  const { data: subscribersRes, isLoading: loadingSubs } = useQuery({
    queryKey: ['admin-newsletter-subscribers', subSearch],
    queryFn: () =>
      apiRequest<PaginatedResponse<SubscriberItem>>(
        `/admin/leads/subscribers?limit=100${subSearch ? `&q=${encodeURIComponent(subSearch)}` : ''}`,
      ),
  });

  const subscribers = subscribersRes?.items ?? [];

  const { data: waitlistRes, isLoading: loadingWaitlist } = useQuery({
    queryKey: ['admin-course-waitlist', waitlistSearch],
    queryFn: () =>
      apiRequest<PaginatedResponse<WaitlistItem>>(
        `/admin/leads/waitlist?limit=100${waitlistSearch ? `&q=${encodeURIComponent(waitlistSearch)}` : ''}`,
      ),
  });

  const waitlistItems = waitlistRes?.items ?? [];

  const handleReply = async (e: FormEvent) => {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;
    setSending(true);
    try {
      await apiRequest(`/admin/support/sessions/${encodeURIComponent(activeTicket.id)}/reply`, {
        method: 'POST',
        body: JSON.stringify({ text: replyText.trim() }),
      });
      setReplyText('');
      await Promise.all([
        qc.invalidateQueries({ queryKey: ['admin-support-thread', activeTicket.id] }),
        qc.invalidateQueries({ queryKey: ['admin-support-tickets'] }),
      ]);
      toast('Reply sent to learner.', 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to send reply.', 'danger');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (status: 'QUEUED' | 'ACTIVE' | 'RESOLVED') => {
    if (!activeTicket) return;
    try {
      await apiRequest(`/admin/support/sessions/${encodeURIComponent(activeTicket.id)}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
      await qc.invalidateQueries({ queryKey: ['admin-support-tickets'] });
      toast(`Ticket marked ${status}.`, 'success');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to update status.', 'danger');
    }
  };

  const exportSubscribers = () => {
    exportCsv(
      'merp-newsletter-subscribers.csv',
      [
        { header: 'Email', value: (s) => s.email },
        { header: 'Interest', value: (s) => s.interest },
        { header: 'Source', value: (s) => s.source },
        { header: 'Status', value: (s) => s.status },
        { header: 'Subscribed At', value: (s) => s.createdAt },
      ],
      subscribers,
    );
  };

  const exportWaitlist = () => {
    exportCsv(
      'merp-course-waitlist.csv',
      [
        { header: 'Course', value: (w) => w.courseTitle },
        { header: 'Category', value: (w) => w.category ?? '' },
        { header: 'Name', value: (w) => w.name },
        { header: 'Email', value: (w) => w.email },
        { header: 'Status', value: (w) => w.status },
        { header: 'Registered At', value: (w) => w.createdAt },
      ],
      waitlistItems,
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Frontend Data Pipeline"
        title="Leads, Admissions & Support Inbox"
        description="Manage live chat inquiries, Contact/B2B admissions requests, course waitlist demand, and captured newsletter subscribers."
      />

      <Tabs
        value={tab}
        onChange={(v) => setTab(v as 'tickets' | 'subscribers' | 'waitlist')}
        options={[
          { value: 'tickets', label: `Support & Admissions (${tickets.length})` },
          { value: 'waitlist', label: `Course Waitlist (${waitlistRes?.total ?? waitlistItems.length})` },
          { value: 'subscribers', label: `Newsletter Subscribers (${subscribersRes?.total ?? subscribers.length})` },
        ]}
      />

      {tab === 'tickets' && (
        loadingTickets ? (
          <PageSkeleton />
        ) : tickets.length === 0 ? (
          <EmptyState
            icon={Inbox}
            title="No support or admissions inquiries yet"
            description="Messages submitted from the Contact page or live Support Chat widget will appear here automatically."
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Card padded={false} className="lg:col-span-5 divide-y divide-line-subtle overflow-hidden">
              {tickets.map((t) => {
                const isSelected = activeTicket?.id === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setSelectedId(t.id)}
                    className={cn(
                      'w-full p-4 text-left transition-colors space-y-1.5',
                      isSelected ? 'bg-brand-subtle/60' : 'hover:bg-surface',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-label-md font-semibold text-fg truncate">{t.name}</span>
                      <Badge
                        tone={
                          t.status === 'RESOLVED' ? 'success' : t.status === 'ACTIVE' ? 'brand' : 'warning'
                        }
                      >
                        {t.status}
                      </Badge>
                    </div>
                    <p className="text-caption text-fg-secondary truncate">
                      {t.ticketNumber} · {t.topic} · {t.source}
                    </p>
                    <p className="text-caption text-fg-tertiary">{formatDateTime(t.updatedAt)}</p>
                  </button>
                );
              })}
            </Card>

            {activeTicket && (
              <Card className="lg:col-span-7 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-line-subtle">
                  <div>
                    <p className="text-title-md font-semibold text-fg">
                      {activeTicket.name} ({activeTicket.email})
                    </p>
                    <p className="text-caption text-fg-tertiary">
                      {activeTicket.ticketNumber} · {activeTicket.topic}
                    </p>
                  </div>
                  {activeTicket.status !== 'RESOLVED' && (
                    <Button
                      variant="secondary"
                      size="small"
                      icon={CheckCircle2}
                      onClick={() => void handleStatusChange('RESOLVED')}
                    >
                      Mark Resolved
                    </Button>
                  )}
                </div>

                <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                  {threadMessages.map((msg) => (
                    <div
                      key={msg.id}
                      className={cn(
                        'p-3.5 rounded-xl text-body-sm max-w-[85%]',
                        msg.sender === 'AGENT'
                          ? 'ml-auto bg-brand text-fg-onbrand'
                          : 'bg-surface border border-line text-fg',
                      )}
                    >
                      <p className="text-[11px] opacity-75 mb-1">
                        {msg.senderName ?? msg.sender} · {formatDateTime(msg.createdAt)}
                      </p>
                      <p className="whitespace-pre-wrap">{msg.text}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleReply} className="flex items-end gap-2 pt-2 border-t border-line-subtle">
                  <div className="flex-1">
                    <TextInput
                      label=""
                      placeholder="Write a reply to the learner..."
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                    />
                  </div>
                  <Button type="submit" variant="primary" icon={Send} loading={sending}>
                    Reply
                  </Button>
                </form>
              </Card>
            )}
          </div>
        )
      )}

      {tab === 'waitlist' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <SearchField
              value={waitlistSearch}
              onChange={setWaitlistSearch}
              placeholder="Search waitlist by course, name, or email..."
              className="w-full sm:w-80"
            />
            <Button variant="secondary" size="small" icon={Download} onClick={exportWaitlist}>
              Export CSV
            </Button>
          </div>

          {loadingWaitlist ? (
            <PageSkeleton />
          ) : waitlistItems.length === 0 ? (
            <EmptyState
              icon={Inbox}
              title="No course waitlist registrations yet"
              description="Learners who click Notify Me on upcoming courses will appear here."
            />
          ) : (
            <Card padded={false} className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-body-sm">
                <thead>
                  <tr className="bg-surface border-b border-line text-fg-secondary">
                    <th className="py-3 px-4 font-medium">Course</th>
                    <th className="py-3 px-4 font-medium">Category</th>
                    <th className="py-3 px-4 font-medium">Learner</th>
                    <th className="py-3 px-4 font-medium">Email</th>
                    <th className="py-3 px-4 font-medium">Registered</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle">
                  {waitlistItems.map((item) => (
                    <tr key={item.id} className="hover:bg-surface/60">
                      <td className="py-3 px-4 font-medium text-fg">{item.courseTitle}</td>
                      <td className="py-3 px-4 text-fg-secondary">{item.category ?? '—'}</td>
                      <td className="py-3 px-4 text-fg">{item.name}</td>
                      <td className="py-3 px-4 text-fg-secondary">{item.email}</td>
                      <td className="py-3 px-4 text-fg-tertiary">{formatDateTime(item.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </div>
      )}

      {tab === 'subscribers' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <SearchField
              value={subSearch}
              onChange={setSubSearch}
              placeholder="Search subscribers by email or interest..."
              className="w-full sm:w-80"
            />
            <Button variant="secondary" size="small" icon={Download} onClick={exportSubscribers}>
              Export CSV
            </Button>
          </div>

          {loadingSubs ? (
            <PageSkeleton />
          ) : subscribers.length === 0 ? (
            <EmptyState
              icon={Mail}
              title="No newsletter subscribers yet"
              description="Subscribers from the public footer newsletter form will appear here."
            />
          ) : (
            <Card padded={false} className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-body-sm">
                <thead>
                  <tr className="bg-surface border-b border-line text-fg-secondary">
                    <th className="py-3 px-4 font-medium">Email</th>
                    <th className="py-3 px-4 font-medium">Interest</th>
                    <th className="py-3 px-4 font-medium">Source</th>
                    <th className="py-3 px-4 font-medium">Status</th>
                    <th className="py-3 px-4 font-medium">Subscribed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line-subtle">
                  {subscribers.map((sub) => (
                    <tr key={sub.id} className="hover:bg-surface/60">
                      <td className="py-3 px-4 font-medium text-fg">{sub.email}</td>
                      <td className="py-3 px-4 text-fg-secondary">{sub.interest}</td>
                      <td className="py-3 px-4 text-fg-tertiary">{sub.source}</td>
                      <td className="py-3 px-4">
                        <Badge tone="success">{sub.status}</Badge>
                      </td>
                      <td className="py-3 px-4 text-fg-tertiary">{formatDateTime(sub.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
