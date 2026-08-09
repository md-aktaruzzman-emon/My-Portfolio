import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, GitBranch, AlertTriangle, Lightbulb, ArrowUpRight, Cpu } from 'lucide-react';
import { GithubIcon as Github } from './CustomIcons';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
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
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 select-none overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950/95 p-6 sm:p-8 shadow-2xl shadow-primary/10 backdrop-blur-xl z-10 no-scrollbar text-zinc-100"
        >
          {/* Header Bar */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {project.category}
                </span>
                <span className={`font-mono text-[10px] px-2.5 py-0.5 rounded-full font-semibold ${
                  project.status === 'Completed'
                    ? 'text-green-400 bg-green-400/10 border border-green-400/20'
                    : 'text-yellow-400 bg-yellow-400/10 border border-yellow-400/20'
                }`}>
                  {project.status}
                </span>
              </div>
              <h3 className="font-sans font-extrabold text-2xl sm:text-3xl text-zinc-100 tracking-tight">
                {project.title}
              </h3>
              <div className="flex items-center gap-2 mt-2 font-mono text-xs text-zinc-400">
                <GitBranch className="h-3.5 w-3.5 text-primary" />
                <span>{project.repoName}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-900 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Case Study Content Grid */}
          <div className="space-y-8 text-left font-sans">
            
            {/* Short Description */}
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-medium">
              {project.shortDescription || project.description}
            </p>

            {/* Problem Statement & Architecture */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.problemSolved && (
                <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-5">
                  <div className="flex items-center gap-2 text-sky-400 font-mono text-xs font-semibold uppercase mb-3">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Problem Statement</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>
              )}

              {project.architecture && (
                <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-5">
                  <div className="flex items-center gap-2 text-violet-400 font-mono text-xs font-semibold uppercase mb-3">
                    <Cpu className="h-4 w-4" />
                    <span>System Architecture</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {project.architecture}
                  </p>
                </div>
              )}
            </div>

            {/* Key Features */}
            {project.features && project.features.length > 0 && (
              <div>
                <h4 className="font-mono text-xs text-zinc-300 uppercase tracking-wider font-semibold mb-4">
                  Core Engineering Features
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feature, idx) => (
                    <div key={idx} className="flex gap-3 items-start rounded-lg border border-white/5 bg-zinc-900/30 p-3 text-xs text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span className="leading-relaxed">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Challenges & Learnings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.challenges && (
                <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-5">
                  <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-semibold uppercase mb-3">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Technical Challenges</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {project.challenges}
                  </p>
                </div>
              )}

              {project.learnings && (
                <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-5">
                  <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-semibold uppercase mb-3">
                    <Lightbulb className="h-4 w-4" />
                    <span>Key Learnings</span>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {project.learnings}
                  </p>
                </div>
              )}
            </div>

            {/* Future Improvements */}
            {project.futureImprovements && (
              <div className="rounded-xl border border-white/5 bg-zinc-900/40 p-5">
                <div className="flex items-center gap-2 text-sky-400 font-mono text-xs font-semibold uppercase mb-2">
                  <ArrowUpRight className="h-4 w-4" />
                  <span>Future Enhancements</span>
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {project.futureImprovements}
                </p>
              </div>
            )}

            {/* Tech Stack Tags */}
            <div>
              <h4 className="font-mono text-xs text-zinc-400 uppercase tracking-wider font-semibold mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-xs text-zinc-300 bg-zinc-900 border border-white/10 px-3 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Modal Footer CTAs */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-5 py-2.5 text-xs font-semibold text-zinc-950 transition-all cursor-pointer"
            >
              <Github className="h-4 w-4" />
              <span>View Source on GitHub</span>
            </a>

            {project.demo ? (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 hover:bg-zinc-800 px-5 py-2.5 text-xs font-semibold text-zinc-200 transition-all cursor-pointer"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Launch Live Demo</span>
              </a>
            ) : (
              <span className="font-mono text-xs text-zinc-500">
                Demo: Not available
              </span>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
