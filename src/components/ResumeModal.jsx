import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Mail, ExternalLink, GraduationCap, Briefcase, Code2, Award, Terminal } from 'lucide-react';
import { GithubIcon as Github, LinkedinIcon as Linkedin } from './CustomIcons';
import { personalInfo, educationData, skillsCategories, projects, certificationsData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose, onToast }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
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
    if (onToast) onToast("Email copied to clipboard!");
  };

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

        {/* Modal Dialog Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 120, damping: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-10 shadow-2xl shadow-primary/10 backdrop-blur-xl z-10 no-scrollbar text-zinc-100 font-sans"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                <Terminal className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-sans font-bold text-xl text-zinc-100">Curriculum Vitae</h3>
                <p className="font-mono text-xs text-zinc-400">{personalInfo.name} &bull; {personalInfo.title}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={onClose}
                className="p-2 text-zinc-400 hover:text-white rounded-lg bg-zinc-900 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
                aria-label="Close resume viewer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Printable Resume Body Container */}
          <div className="space-y-8 text-left bg-zinc-900/40 border border-white/5 p-6 sm:p-8 rounded-xl font-sans">
            
            {/* Header / Bio */}
            <div className="border-b border-white/10 pb-6">
              <h2 className="text-2xl font-extrabold text-white tracking-tight">{personalInfo.name}</h2>
              <p className="text-sm font-mono text-primary font-semibold mt-1">{personalInfo.subTitle}</p>
              <div className="flex flex-wrap gap-4 mt-3 font-mono text-xs text-zinc-400">
                <span className="flex items-center gap-1.5"><Mail className="h-3.5 w-3.5 text-zinc-500" /> {personalInfo.email}</span>
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Github className="h-3.5 w-3.5 text-zinc-500" /> {personalInfo.githubUsername}</a>
                <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-primary transition-colors"><Linkedin className="h-3.5 w-3.5 text-zinc-500" /> LinkedIn</a>
              </div>
              <p className="text-xs text-zinc-300 mt-4 leading-relaxed font-sans">
                {personalInfo.summary}
              </p>
            </div>

            {/* Education */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-4">
                <GraduationCap className="h-4 w-4" />
                <span>Education</span>
              </div>
              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-primary/30 pl-4 space-y-1">
                    <div className="flex justify-between items-baseline text-xs">
                      <h4 className="font-bold text-zinc-100">{edu.degree}</h4>
                      <span className="font-mono text-[10px] text-zinc-500">{edu.period}</span>
                    </div>
                    <p className="text-xs text-primary font-mono">{edu.institution}</p>
                    <p className="text-xs text-zinc-400">{edu.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Competencies Matrix */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-4">
                <Code2 className="h-4 w-4" />
                <span>Technical Skills Summary</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                {skillsCategories.map((cat, idx) => (
                  <div key={idx} className="bg-zinc-950/60 p-3.5 rounded-lg border border-white/5">
                    <h5 className="font-mono font-bold text-zinc-200 text-[11px] mb-1.5">{cat.title}</h5>
                    <p className="text-zinc-400 text-[11px] leading-relaxed">
                      {cat.skills.map(s => s.name).join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Projects */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-4">
                <Briefcase className="h-4 w-4" />
                <span>Key Projects & Repositories</span>
              </div>
              <div className="space-y-4">
                {projects.map((proj) => (
                  <div key={proj.id} className="border-l-2 border-white/10 pl-4 space-y-1">
                    <div className="flex justify-between items-baseline text-xs">
                      <h4 className="font-bold text-zinc-100">{proj.title} ({proj.repoName})</h4>
                      <span className="font-mono text-[10px] text-green-400">{proj.status}</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed">{proj.shortDescription || proj.description}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {proj.tags.map(t => (
                        <span key={t} className="font-mono text-[9px] bg-zinc-950 text-zinc-400 px-1.5 py-0.5 rounded">{t}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase text-primary mb-3">
                <Award className="h-4 w-4" />
                <span>Certifications & Specialized Training</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {certificationsData.map((cert, idx) => (
                  <div key={idx} className="bg-zinc-950/60 p-3 rounded-lg border border-white/5 text-xs">
                    <h5 className="font-bold text-zinc-200">{cert.title}</h5>
                    <p className="font-mono text-[10px] text-zinc-500 mt-1">{cert.issuer} &bull; {cert.date}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Footer Actions */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 hover:bg-zinc-800 px-5 py-2.5 text-xs font-semibold text-zinc-300 transition-all cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>Copy Email Address</span>
            </button>

            <button
              onClick={onClose}
              className="flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-6 py-2.5 text-xs font-semibold text-zinc-950 transition-all cursor-pointer"
            >
              <span>Close Viewer</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
