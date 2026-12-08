import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, Mail, MapPin, GraduationCap, ArrowUpRight } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from '../components/CustomIcons';
import { personalInfo } from '../data/portfolioData';
import profilePhoto from '../assets/emon-profile.jpg';

export default function Hero({ onToast, onOpenResume }) {
  const copyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast('Email address copied to clipboard.');
  };

  const scrollToProjects = (e) => {
    e.preventDefault();
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const profileFacts = [
    { label: 'Program', value: 'B.Sc. CSE (UAP)' },
    { label: 'Standing', value: '3rd Yr · 1st Sem' },
    { label: 'Location', value: 'Dhaka, BD' }
  ];

  const focusDomains = ['Systems C/C++', 'Relational SQL', 'RAG & MCP Agents', 'Defensive Security'];

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Editorial Positioning */}
        <motion.div
          className="lg:col-span-7 flex flex-col items-start text-left"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <p className="font-mono text-xs sm:text-sm text-primary font-medium tracking-wide mb-4">
            {personalInfo.name} · {personalInfo.university}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-text-main leading-[1.1] font-sans">
            Software, Systems &amp;{' '}
            <span className="text-primary">AI Agent</span> Engineering.
          </h1>

          <p className="mt-6 text-base sm:text-lg text-text-secondary max-w-xl font-sans leading-relaxed">
            I am a Computer Science undergraduate building normalized relational database backends, memory-safe C/C++ utilities, and grounded AI agent workflows using Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP).
          </p>

          {/* Primary & Secondary Actions */}
          <div className="mt-8 flex flex-wrap gap-3 items-center">
            <a
              href="#projects"
              onClick={scrollToProjects}
              className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-3 text-sm font-semibold text-primary-fg transition-colors min-h-[44px]"
            >
              <span>Inspect Case Studies</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-surface hover:border-primary px-5 py-3 text-sm font-semibold text-text-main transition-colors min-h-[44px]"
            >
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Interactive CV</span>
            </button>

            <a
              href="#contact"
              onClick={scrollToContact}
              className="inline-flex items-center gap-2 rounded-lg border border-border-subtle bg-subtle hover:border-border-strong px-4 py-3 text-sm font-medium text-text-secondary hover:text-text-main transition-colors min-h-[44px]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>

          {/* Direct Profile Links */}
          <div className="mt-7 pt-6 border-t border-border-subtle w-full max-w-xl flex flex-wrap items-center gap-5 text-sm">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors font-medium"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>@{personalInfo.githubUsername}</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors font-medium"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 text-text-secondary hover:text-primary transition-colors font-mono text-xs"
              title="Copy email address"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{personalInfo.email}</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Authentic Engineer Identity Card (Single Focus Glow Accent per R-13) */}
        <motion.aside
          aria-label="Engineer profile summary"
          className="lg:col-span-5 w-full"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="rounded-xl border border-border-strong bg-surface p-6 sm:p-7 shadow-[0_0_40px_-15px_var(--accent-soft)]">
            <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center gap-5 text-center sm:text-left lg:text-center">
              {/* Hero Portrait (Eager load + explicit dimensions per R-40) */}
              <div className="h-36 w-36 rounded-xl border-2 border-primary/40 overflow-hidden bg-subtle shrink-0">
                <img
                  src={profilePhoto}
                  alt="Md. Aktaruzzman Emon portrait"
                  width={144}
                  height={144}
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="space-y-1.5">
                <h2 className="font-sans font-bold text-xl text-text-main tracking-tight">
                  {personalInfo.name}
                </h2>
                <p className="font-mono text-xs text-primary font-medium">
                  {personalInfo.title}
                </p>
                <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-center gap-3 pt-1 text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>UAP · CSE</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                    <span>{personalInfo.location}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Verified Academic Facts */}
            <div className="mt-6 grid grid-cols-3 gap-2.5">
              {profileFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-lg border border-border-subtle bg-subtle px-3 py-2.5 text-center"
                >
                  <div className="font-sans font-semibold text-xs sm:text-sm text-text-main">
                    {fact.value}
                  </div>
                  <div className="font-mono text-[11px] text-text-muted mt-0.5">
                    {fact.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Domains */}
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {focusDomains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-md border border-border-subtle bg-subtle px-2.5 py-1 font-mono text-xs text-text-secondary"
                >
                  {domain}
                </span>
              ))}
            </div>

            {/* Honest Internship Status (No pulsing dot) */}
            <div className="mt-5 rounded-lg border border-border-subtle bg-subtle px-4 py-2.5 text-center font-mono text-xs text-status-ok font-medium">
              {personalInfo.status}
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}
