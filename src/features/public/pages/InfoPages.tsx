import { useState, type FormEvent } from 'react';
import { Button, Card, EmptyState, TextArea, TextInput, useToast } from '@/components/ui';
import { PageHeroBanner } from '@/components/shared/PageHeroBanner';
import { supportApi } from '@/lib/api';

export function ContactPage() {
  const toast = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast('Please complete all fields before sending.', 'danger');
      return;
    }
    setSubmitting(true);
    try {
      const created = await supportApi.createSession({
        name: name.trim(),
        email: email.trim(),
        topic: 'Admissions & Team Training',
        message: message.trim(),
        source: 'CONTACT_FORM',
      });
      toast(`Inquiry received (${created.ticketNumber}). Our admissions team will respond shortly.`, 'success');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Unable to send inquiry right now.', 'danger');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHeroBanner
        eyebrow="Contact & Admissions"
        title="Get in touch with"
        accent="our team"
        description="Have questions about cohorts, team training, or enrollment? Send us a note and an advisor will reply."
      />
      <section className="bg-canvas py-14 sm:py-20">
        <div className="max-w-[720px] mx-auto px-4 sm:px-6">
          <Card className="p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <TextInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" />
              <TextInput label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ada@example.com" />
              <TextArea label="Message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" />
              <Button type="submit" variant="primary" size="large" loading={submitting} className="w-full sm:w-auto">
                Send Message
              </Button>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 py-24">
      <EmptyState
        title="Page not found"
        description="The page you requested does not exist or may have been moved."
        action={<Button to="/" variant="primary">Return Home</Button>}
      />
    </div>
  );
}
