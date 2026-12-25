import React, { useState } from 'react';
import { PhoneCall, Mail, Send, ShieldCheck, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { api } from '../api/client';
import { BioButton } from '../components/ui/BioButton';
import { TiltCard } from '../components/ui/TiltCard';

export const Contact: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }
    setSubmitting(true);
    try {
      await api.post('/api/contact', {
        name: name.trim(),
        email: email.trim(),
        subject: subject.trim() || 'Conservation Inquiry',
        message: message.trim(),
      });
      setSent(true);
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      toast.success('Message dispatched to regional coordinators.');
    } catch (err: unknown) {
      const status = (err as { response?: { status?: number } })?.response?.status;
      if (status === 429) {
        toast.error('Too many messages sent. Please wait a minute and try again.');
      } else {
        toast.error('Could not reach the backend server. Please try again when connected.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#0f1419]/20 bg-[#0d6e4f]/8 px-3 py-1">
          <PhoneCall className="h-3.5 w-3.5 text-[#0d6e4f]" />
          <span className="font-mono-data text-[11px] uppercase tracking-[0.16em] text-[#0d6e4f]">
            Ranger & Volunteer Dispatch
          </span>
        </div>
        <h1 className="font-display text-3xl font-semibold text-ink-primary sm:text-4xl">
          Contact TidalTrees
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
          Reach out to coordinate local mangrove monitoring, volunteer onboarding, or regional guardian unit partnerships.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-5">
          <TiltCard className="p-6">
            <Mail className="h-5 w-5 text-[#0d6e4f]" />
            <h2 className="mt-3 font-display text-lg font-semibold text-ink-primary">
              Coordinator Inbox
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Submit inquiries directly through the dispatch form to reach the backend contact queue.
            </p>
          </TiltCard>
          <TiltCard className="p-6" glowColor="rgba(52, 211, 153, 0.16)">
            <ShieldCheck className="h-5 w-5 text-[#0d6e4f]" />
            <h2 className="mt-3 font-display text-lg font-semibold text-ink-primary">
              Rate-Protected Endpoint
            </h2>
            <p className="mt-1 text-sm text-ink-secondary">
              Messages are validated and protected by SlowAPI rate limiting at `/api/contact`.
            </p>
          </TiltCard>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="bio-glass rounded-md p-6 sm:p-8 space-y-5">
            {sent && (
              <div className="flex items-center gap-2 rounded-xl border border-[#0d6e4f]/35 bg-[#0d6e4f]/10 px-4 py-3 text-sm text-[#0d6e4f]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0d6e4f]" />
                <span>Your message has been logged successfully.</span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink-secondary">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-ink-secondary">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.org"
                  className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-medium text-ink-secondary">
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Ranger volunteer inquiry"
                className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-ink-secondary">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about your coastal region, inquiry, or volunteer availability..."
                className="w-full rounded-xl border border-[#0f1419]/16 bg-input-bg/90 px-3.5 py-2.5 text-base sm:text-sm text-ink-primary placeholder-ink-muted focus:border-[#0d6e4f]/70 focus-visible:outline-2 focus-visible:outline-[#0d6e4f] focus-visible:outline-offset-0"
              />
            </div>

            <BioButton
              type="submit"
              disabled={submitting}
              leftIcon={<Send className="h-4 w-4" />}
              className="w-full sm:w-auto"
            >
              {submitting ? 'Sending...' : 'Send Dispatch'}
            </BioButton>
          </form>
        </div>
      </div>
    </section>
  );
};
