import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, GitBranch, AlertTriangle, Lightbulb, ArrowUpRight, Cpu } from 'lucide-react';
import { GithubIcon as Github } from './CustomIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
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
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-border-strong bg-surface p-6 sm:p-8 shadow-2xl z-10 text-text-main"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5 mb-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="font-mono text-xs font-semibold text-primary bg-primary-soft px-2.5 py-0.5 rounded-md">
                  {project.category}
                </span>
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-md border border-border-subtle bg-subtle text-text-secondary">
                  {project.status}
                </span>
              </div>
              <h3 id="project-modal-title" className="font-sans font-extrabold text-2xl sm:text-3xl text-text-main tracking-tight">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 mt-2 font-mono text-xs text-text-muted">
                <GitBranch className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                <span>{project.repoName}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-subtle text-text-secondary hover:text-text-main hover:border-border-strong transition-colors shrink-0"
              aria-label="Close case study modal"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-6 text-left font-sans">
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              {project.shortDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.problemSolved && (
                <div className="rounded-xl border border-border-subtle bg-subtle p-5">
                  <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase mb-2">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.problemSolved}</p>
                </div>
              )}

              {project.architecture && (
                <div className="rounded-xl border border-border-subtle bg-subtle p-5">
                  <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase mb-2">
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.architecture}</p>
                </div>
              )}
            </div>

            {project.features?.length > 0 && (
              <div>
                <h4 className="font-mono text-xs text-text-muted uppercase tracking-wider font-semibold mb-3">
                  Core Engineering Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start rounded-lg border border-border-subtle bg-subtle p-3.5 text-sm text-text-secondary">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                      <span className="leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.challenges && (
                <div className="rounded-xl border border-border-subtle bg-subtle p-5">
                  <div className="flex items-center gap-2 text-status-warn font-mono text-xs font-semibold uppercase mb-2">
                    <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                    <span>Technical Challenges</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.challenges}</p>
                </div>
              )}

              {project.learnings && (
                <div className="rounded-xl border border-border-subtle bg-subtle p-5">
                  <div className="flex items-center gap-2 text-status-ok font-mono text-xs font-semibold uppercase mb-2">
                    <Lightbulb className="h-4 w-4" aria-hidden="true" />
                    <span>Key Learnings</span>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">{project.learnings}</p>
                </div>
              )}
            </div>

            {project.futureImprovements && (
              <div className="rounded-xl border border-border-subtle bg-subtle p-5">
                <div className="flex items-center gap-2 text-primary font-mono text-xs font-semibold uppercase mb-2">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span>Planned Next Steps</span>
                </div>
                <p className="text-sm text-text-secondary leading-relaxed">{project.futureImprovements}</p>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-xs text-text-secondary bg-subtle border border-border-subtle px-2.5 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 pt-5 border-t border-border-subtle flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-sm font-semibold text-primary-fg transition-colors min-h-[44px]"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>{project.repoVerified ? 'View Repository on GitHub' : 'View GitHub Profile'}</span>
            </a>

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-subtle px-5 py-2.5 text-sm font-semibold text-text-main hover:border-primary transition-colors min-h-[44px]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Launch Live Demo</span>
              </a>
            ) : (
              <span className="font-mono text-xs text-text-muted">Live demo not hosted</span>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
