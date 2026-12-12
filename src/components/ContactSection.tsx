import { useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ContactSectionProps {
  onOpenResumePreview?: () => void;
}

export function ContactSection({ onOpenResumePreview }: ContactSectionProps) {
  const { contact, profile } = portfolioData;
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const githubUrl = contact.githubUsername
    ? `https://github.com/${contact.githubUsername}`
    : null;

  const copyText = async (value: string, target: 'email' | 'inquiry') => {
    try {
      await navigator.clipboard.writeText(value);
      if (target === 'email') {
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      } else {
        setCopiedInquiry(true);
        setTimeout(() => setCopiedInquiry(false), 2000);
      }
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const formattedInquiry = `To: ${profile.name}\nFrom: ${name || '(Your Name)'} <${senderEmail || 'email@domain.com'}>\nSubject: ${subject || 'Technology & Opportunity Inquiry'}\n\n${message}`;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setStatusMessage({
        type: 'error',
        text: 'Please complete your name, email address, and message.',
      });
      return;
    }

    // 1. If a Formspree / static endpoint is configured, submit directly via fetch
    if (contact.formEndpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: senderEmail.trim(),
            subject: subject.trim() || `Portfolio Inquiry from ${name.trim()}`,
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Form endpoint rejected the submission.');
        }

        setStatusMessage({
          type: 'success',
          text: 'Your message has been sent successfully. Thank you for reaching out.',
        });
        setName('');
        setSenderEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setStatusMessage({
          type: 'error',
          text: 'Direct form delivery failed. Please use the email or copy inquiry fallback below.',
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // 2. If direct email is configured without a form endpoint, open mailto client
    if (contact.email) {
      const mailSubject = encodeURIComponent(
        subject.trim() || `Portfolio Inquiry from ${name.trim()}`
      );
      const mailBody = encodeURIComponent(
        `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\n${message.trim()}`
      );
      window.location.href = `mailto:${contact.email}?subject=${mailSubject}&body=${mailBody}`;
      setStatusMessage({
        type: 'success',
        text: 'Opened your default email application with the composed inquiry.',
      });
      return;
    }

    // 3. Honest fallback when neither endpoint nor public email is configured yet
    await copyText(formattedInquiry, 'inquiry');
    setStatusMessage({
      type: 'success',
      text: 'Inquiry validated and copied to your clipboard. Configure contact.email or contact.formEndpoint in src/data/portfolio.ts to enable direct delivery.',
    });
  };

  return (
    <section id="contact" className="py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-blue-400">Contact</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Connect for Engineering, Operations &amp; Global Roles
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Open to international technology opportunities, IT operations leadership, cloud and AI collaboration, and product development partnerships.
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="glass-surface flex items-center justify-between gap-4 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-blue-400 shrink-0">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">Professional Email</p>
                    {contact.email ? (
                      <a
                        href={`mailto:${contact.email}`}
                        className="block truncate text-sm font-medium text-white hover:text-blue-400"
                      >
                        {contact.email}
                      </a>
                    ) : (
                      <p className="text-sm text-slate-300">
                        Configurable in <code className="font-mono text-xs text-blue-300">portfolio.ts</code>
                      </p>
                    )}
                  </div>
                </div>
                {contact.email && (
                  <button
                    type="button"
                    onClick={() => void copyText(contact.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 text-slate-300 hover:border-blue-500 hover:text-white shrink-0 cursor-pointer"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-blue-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                )}
              </div>

              {/* LinkedIn Card */}
              <div className="glass-surface flex items-center justify-between gap-4 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-blue-400 shrink-0">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">LinkedIn</p>
                    {contact.linkedinUrl ? (
                      <a
                        href={contact.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 truncate text-sm font-medium text-white hover:text-blue-400"
                      >
                        <span>Connect on LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-300">
                        Add <code className="font-mono text-xs text-blue-300">linkedinUrl</code> in data
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* GitHub Card */}
              <div className="glass-surface flex items-center justify-between gap-4 rounded-xl p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-blue-400 shrink-0">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-400">GitHub</p>
                    {githubUrl ? (
                      <a
                        href={githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 truncate text-sm font-medium text-white hover:text-blue-400"
                      >
                        <span>github.com/{contact.githubUsername}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-300">
                        Add <code className="font-mono text-xs text-blue-300">githubUsername</code> in data
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {contact.instagramUrl && (
                <div className="glass-surface flex items-center justify-between gap-3 rounded-xl p-4 text-xs">
                  <span className="text-slate-400">Instagram</span>
                  <a
                    href={contact.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-200 hover:text-blue-400"
                  >
                    <Instagram className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    <span>@adtybma</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              )}

              <div className="glass-surface flex flex-wrap items-center justify-between gap-2 rounded-xl p-4">
                <span className="text-xs font-medium text-slate-300">Curriculum Vitae</span>
                <div className="flex items-center gap-2">
                  {onOpenResumePreview && (
                    <button
                      type="button"
                      onClick={onOpenResumePreview}
                      className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1 text-xs font-medium text-slate-200 hover:border-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>Preview CV</span>
                    </button>
                  )}
                  <a
                    href={profile.cvPath}
                    download={profile.cvDownloadFilename}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1 text-xs font-semibold text-white hover:bg-blue-500 whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="glass-surface-elevated rounded-2xl p-6 sm:p-8"
            >
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Send a Direct Inquiry
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Submits directly when a static form endpoint is configured; otherwise opens your default email application or copies the formatted message.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or organization contact"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-800 bg-[#070B16] px-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-800 bg-[#070B16] px-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Role opportunity, collaboration, or project inquiry"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-800 bg-[#070B16] px-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details regarding the role, project, or timeline..."
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-[#070B16] p-3.5 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-3 text-xs leading-relaxed ${
                    statusMessage.type === 'success'
                      ? 'border-blue-500/40 bg-blue-950/30 text-blue-200'
                      : 'border-rose-500/40 bg-rose-950/30 text-rose-200'
                  }`}
                >
                  {statusMessage.text}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => void copyText(formattedInquiry, 'inquiry')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-800 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-white cursor-pointer"
                >
                  {copiedInquiry ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                      <span>Inquiry Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy Formatted Inquiry</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
