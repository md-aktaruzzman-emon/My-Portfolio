import React, { useState } from 'react';
import { Mail, Copy, Send, MessageSquare, Terminal, ExternalLink } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Contact({ onToast }) {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) {
      onToast("Email address copied to clipboard!");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      if (onToast) onToast("Please fill out all fields.");
      return;
    }
    
    setIsSending(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSending(false);
      if (onToast) {
        onToast("Signal packet sent! I will respond shortly.");
      }
      setFormState({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">08. Network / Connect</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Get In Touch
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Interested in discussing software engineering, systems projects, database architectures, or internship opportunities? Reach out directly.
          </p>
        </div>

        {/* Content grid split: Info card vs form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Info Card column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <SpotlightCard className="flex flex-col h-full justify-between bg-zinc-950/40 border border-white/5 p-8 rounded-xl">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/15 mb-6">
                  <Terminal className="h-5 w-5" />
                </div>
                
                <h4 className="font-sans font-bold text-base text-zinc-100 tracking-wide mb-4">
                  Direct Contact & Channels
                </h4>
                
                <p className="font-sans text-xs text-zinc-400 leading-relaxed mb-8">
                  Connect with me through my real profiles and repositories below:
                </p>

                {/* Contact List */}
                <div className="space-y-4 font-mono text-xs">
                  {/* Email */}
                  <div className="flex items-center justify-between rounded-lg border border-white/5 bg-zinc-900/60 p-3.5">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <Mail className="h-4 w-4 text-zinc-500 shrink-0" />
                      <a 
                        href={`mailto:${personalInfo.email}`} 
                        className="text-zinc-200 hover:text-primary transition-colors truncate"
                      >
                        {personalInfo.email}
                      </a>
                    </div>
                    <button
                      onClick={handleCopyEmail}
                      className="p-1.5 text-zinc-400 hover:text-primary rounded hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
                      title="Copy email to clipboard"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* GitHub Profile Link */}
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/5 bg-zinc-900/60 p-3.5 text-zinc-300 hover:text-primary hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-zinc-400" />
                      <span>{personalInfo.githubUsername}</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>

                  {/* LinkedIn Profile Link */}
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-white/5 bg-zinc-900/60 p-3.5 text-zinc-300 hover:text-primary hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-zinc-400" />
                      <span>Connect on LinkedIn</span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 opacity-60" />
                  </a>
                </div>
              </div>

              {/* Status Footer */}
              <div className="mt-8 pt-6 border-t border-white/5 font-mono text-[10px] text-zinc-500 flex items-center justify-between">
                <span>Location: {personalInfo.location}</span>
                <span className="text-green-400 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400 animate-pulse" />
                  Available for Internships
                </span>
              </div>
            </SpotlightCard>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <SpotlightCard className="bg-zinc-950/40 border border-white/5 p-8 rounded-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Form header */}
                <div className="flex items-center gap-2 mb-2">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  <span className="font-mono text-xs text-zinc-300 font-semibold uppercase">Send a message</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">Your Name</label>
                    <input
                      type="text"
                      placeholder="Name"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full rounded-lg border border-white/5 bg-zinc-900/60 px-4 py-3 font-sans text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>

                  {/* Return Address field */}
                  <div className="space-y-2">
                    <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">Your Email</label>
                    <input
                      type="email"
                      placeholder="address@example.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full rounded-lg border border-white/5 bg-zinc-900/60 px-4 py-3 font-sans text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-primary/50 transition-colors"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider block">Message</label>
                  <textarea
                    rows="5"
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full rounded-lg border border-white/5 bg-zinc-900/60 px-4 py-3 font-sans text-xs text-zinc-100 placeholder-zinc-600 outline-none focus:border-primary/50 transition-colors resize-none"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSending}
                  className="group flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-hover disabled:bg-zinc-800 disabled:text-zinc-600 px-6 py-3 text-xs font-semibold text-zinc-950 transition-all duration-200 cursor-pointer disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/20"
                >
                  {isSending ? (
                    <>
                      <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-3.5 w-3.5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

              </form>
            </SpotlightCard>
          </div>

        </div>

      </div>
    </section>
  );
}
