import { useState, type FormEvent } from 'react';
import { Button, Card, EmptyState, PageHeader, TextArea, TextInput, useToast } from '@/components/ui';

export function AboutPage() {
  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeader
        eyebrow="About MERP Academy"
        title="Empowering the next generation of digital builders"
        description="MERP Design Academy is an online learning platform focused on practical design, software engineering, and digital skills."
      />
      <Card className="space-y-4 text-body-lg text-fg-secondary leading-relaxed">
        <p>
          We believe technical education should be measured by what learners can ship. Every MERP Academy track pairs structured weekly concepts with real-world studio briefs, mentor code & design reviews, and verifiable credentials.
        </p>
        <p>
          Whether you are starting from zero or leveling up for commercial product teams, our cohorts provide the accountability and feedback loop needed to build lasting mastery.
        </p>
      </Card>
    </div>
  );
}

export function ContactPage() {
  const { show } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      show({ tone: 'danger', title: 'Missing fields', description: 'Please complete all fields before sending.' });
      return;
    }
    show({
      tone: 'success',
      title: 'Message received',
      description: 'Our admissions and support team will respond shortly.',
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[720px] mx-auto px-4 sm:px-6 py-12 space-y-8">
      <PageHeader
        eyebrow="Contact & Admissions"
        title="Get in touch with MERP Academy"
        description="Have questions about cohorts, corporate training, or enrollment? Send us a note."
      />
      <Card>
        <form onSubmit={handleSubmit} className="space-y-4">
          <TextInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" />
          <TextInput label="Email Address" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ada@example.com" />
          <TextArea label="Message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can we help?" />
          <Button type="submit" variant="primary">Send Message</Button>
        </form>
      </Card>
    </div>
  );
}

export function PrivacyPage() {
  return (
    <div className="max-w-[880px] mx-auto px-4 sm:px-6 py-12 space-y-6">
      <PageHeader eyebrow="Legal" title="Privacy Policy" />
      <Card className="space-y-4 text-body-md text-fg-secondary leading-relaxed">
        <p>
          MERP Design Academy respects your privacy. We collect only the information required to manage your learner account, process course enrollments, issue verifiable certificates, and deliver cohort communications.
        </p>
        <p>
          Access tokens are kept in memory, and all API communications are transmitted over encrypted channels. For data inquiries, contact our support team via the Contact page.
        </p>
      </Card>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="max-w-[640px] mx-auto px-4 py-20">
      <EmptyState
        title="Page not found"
        description="The page you requested does not exist or may have been moved."
        action={<Button to="/" variant="primary">Return Home</Button>}
      />
    </div>
  );
}
