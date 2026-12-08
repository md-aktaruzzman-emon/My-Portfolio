import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, Printer, GraduationCap, Briefcase, Code2, Terminal } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './CustomIcons';
import { personalInfo, educationData, capabilityDomains, projects, experienceData } from '../data/portfolioData';

export function PrintableCVBody() {
  return (
    <div className="space-y-6 text-left font-sans">
      <div className="border-b border-border-subtle pb-5">
        <h2 className="text-2xl font-extrabold text-text-main tracking-tight">{personalInfo.name}</h2>
        <p className="text-sm font-mono text-primary font-semibold mt-1">{personalInfo.subTitle}</p>
        <div className="flex flex-wrap gap-4 mt-3 font-mono text-xs text-text-muted">
          <span className="inline-flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" /> {personalInfo.email}
          </span>
          <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary">
            <Github className="h-3.5 w-3.5" aria-hidden="true" /> @{personalInfo.githubUsername}
          </a>
          <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary">
            <Linkedin className="h-3.5 w-3.5" aria-hidden="true" /> LinkedIn
          </a>
        </div>
        <p className="text-sm text-text-secondary mt-3 leading-relaxed">{personalInfo.summary}</p>
      </div>

      <div>
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-3">
          <GraduationCap className="h-4 w-4" aria-hidden="true" />
          <span>Education</span>
        </div>
        <div className="space-y-3">
          {educationData.map((edu) => (
            <div key={edu.degree} className="border-l-2 border-primary/40 pl-4 space-y-1">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h4 className="font-bold text-sm text-text-main">{edu.degree}</h4>
                <span className="font-mono text-xs text-text-muted">{edu.period}</span>
              </div>
              <p className="text-xs text-primary font-mono">{edu.institution}</p>
              <p className="text-xs sm:text-sm text-text-secondary">{edu.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-3">
          <Code2 className="h-4 w-4" aria-hidden="true" />
          <span>Technical Capabilities</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {capabilityDomains.map((dom) => (
            <div key={dom.title} className="bg-subtle p-3.5 rounded-lg border border-border-subtle">
              <h5 className="font-mono font-bold text-text-main text-xs mb-1">{dom.title}</h5>
              <p className="text-text-secondary text-xs leading-relaxed">
                {dom.items.map((i) => i.name).join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-3">
          <Briefcase className="h-4 w-4" aria-hidden="true" />
          <span>Projects &amp; Practice</span>
        </div>
        <div className="space-y-3">
          {projects.map((proj) => (
            <div key={proj.id} className="border-l-2 border-border-strong pl-4 space-y-1">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h4 className="font-bold text-sm text-text-main">
                  {proj.title} ({proj.repoName})
                </h4>
                <span className="font-mono text-xs text-status-ok">{proj.status}</span>
              </div>
              <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">{proj.shortDescription}</p>
            </div>
          ))}
          {experienceData.map((exp) => (
            <div key={exp.role} className="border-l-2 border-border-strong pl-4 space-y-1">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h4 className="font-bold text-sm text-text-main">{exp.role}</h4>
                <span className="font-mono text-xs text-text-muted">{exp.period}</span>
              </div>
              <p className="text-xs text-text-secondary">{exp.points[0]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ResumeModal({ isOpen, onClose, onToast, onPrint }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    if (onToast) onToast('Email address copied to clipboard.');
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border-strong bg-surface p-6 sm:p-8 shadow-2xl z-10 text-text-main"
        >
          <div className="flex items-center justify-between border-b border-border-subtle pb-5 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary shrink-0">
                <Terminal className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 id="resume-modal-title" className="font-sans font-bold text-xl text-text-main">
                  Curriculum Vitae
                </h3>
                <p className="font-mono text-xs text-text-muted">
                  {personalInfo.name} · {personalInfo.title}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-text-secondary hover:text-text-main hover:border-border-strong transition-colors"
              aria-label="Close resume viewer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="rounded-xl border border-border-subtle bg-background p-6 sm:p-8">
            <PrintableCVBody />
          </div>

          <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle px-4 py-2.5 text-sm font-medium text-text-main hover:border-primary min-h-[44px]"
            >
              <Mail className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>Copy Email</span>
            </button>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onPrint}
                className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-sm font-semibold text-primary-fg min-h-[44px]"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Save / Print PDF</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle px-5 py-2.5 text-sm font-semibold text-text-main hover:border-primary min-h-[44px]"
              >
                <span>Close</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
