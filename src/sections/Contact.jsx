import React, { useState } from 'react';
import { Mail, Copy, Send, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';

export default function Contact({ onToast }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formError, setFormError] = useState('');
  const [composedUrl, setComposedUrl] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast('Email address copied to clipboard.');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setFormError('Please enter your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError('');
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const mailtoUrl = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setComposedUrl(mailtoUrl);

    window.location.href = mailtoUrl;
    if (onToast) onToast('Opened your email client with your drafted message.');
  };

  const handleCopyDraft = () => {
    const draft = `To: ${personalInfo.email}\nFrom: ${formState.name} (${formState.email})\n\n${formState.message}`;
    navigator.clipboard.writeText(draft);
    if (onToast) onToast('Message draft copied to clipboard.');
  };

  return (
    <section id="contact" className="no-print relative py-20 sm:py-24 border-t border-border-subtle scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
            06. Contact
          </p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-text-main font-sans">
            Get In Touch
          </h2>
          <p className="mt-3 text-sm sm:text-base text-text-muted leading-relaxed">
            Reach out regarding software engineering internships, systems projects, or technical collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Direct Channels */}
          <div className="lg:col-span-5 rounded-xl border border-border-subtle bg-surface p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <h3 className="font-sans font-bold text-lg text-text-main">
                Direct Channels
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-border-subtle bg-subtle p-3.5">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="font-mono text-xs sm:text-sm text-text-main hover:text-primary transition-colors truncate"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex h-9 w-9 items-center justify-center rounded-md text-text-secondary hover:text-primary hover:bg-surface transition-colors shrink-0"
                    aria-label="Copy email address"
                    title="Copy email address"
                  >
                    <Copy className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border-subtle bg-subtle hover:border-primary p-3.5 text-text-main transition-colors min-h-[48px]"
                >
                  <span className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm">
                    <Github className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>@{personalInfo.githubUsername}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-border-subtle bg-subtle hover:border-primary p-3.5 text-text-main transition-colors min-h-[48px]"
                >
                  <span className="inline-flex items-center gap-3 font-mono text-xs sm:text-sm">
                    <Linkedin className="h-4 w-4 text-primary" aria-hidden="true" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-text-muted" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-text-muted">
              <span>{personalInfo.location}</span>
              <span className="text-status-ok font-medium">Available for Internships</span>
            </div>
          </div>

          {/* Real Email Composer Form */}
          <div className="lg:col-span-7 rounded-xl border border-border-subtle bg-surface p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="font-mono text-xs text-text-secondary uppercase tracking-wider block">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your Name"
                    value={formState.name}
                    onChange={(e) => {
                      setFormState({ ...formState, name: e.target.value });
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-lg border border-border-strong bg-subtle px-3.5 py-2.5 text-sm text-text-main placeholder:text-text-muted outline-none focus:border-primary min-h-[44px]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="font-mono text-xs text-text-secondary uppercase tracking-wider block">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="email@example.com"
                    value={formState.email}
                    onChange={(e) => {
                      setFormState({ ...formState, email: e.target.value });
                      if (formError) setFormError('');
                    }}
                    className="w-full rounded-lg border border-border-strong bg-subtle px-3.5 py-2.5 text-sm text-text-main placeholder:text-text-muted outline-none focus:border-primary min-h-[44px]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="font-mono text-xs text-text-secondary uppercase tracking-wider block">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder="Write your message here..."
                  value={formState.message}
                  onChange={(e) => {
                    setFormState({ ...formState, message: e.target.value });
                    if (formError) setFormError('');
                  }}
                  className="w-full rounded-lg border border-border-strong bg-subtle px-3.5 py-2.5 text-sm text-text-main placeholder:text-text-muted outline-none focus:border-primary resize-y"
                />
              </div>

              {formError && (
                <div role="alert" className="flex items-center gap-2 rounded-lg border border-status-warn bg-subtle px-3.5 py-2.5 text-xs sm:text-sm text-status-warn">
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{formError}</span>
                </div>
              )}

              {composedUrl && !formError && (
                <div role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-status-ok bg-subtle px-3.5 py-2.5 text-xs sm:text-sm text-status-ok">
                  <span className="inline-flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Email draft prepared. If your mail app did not open, copy the draft or click below.</span>
                  </span>
                  <div className="flex items-center gap-3">
                    <a href={composedUrl} className="underline font-semibold">Open Mail App</a>
                    <button type="button" onClick={handleCopyDraft} className="underline font-semibold">Copy Draft</button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-hover px-6 py-3 text-sm font-semibold text-primary-fg transition-colors min-h-[44px]"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
