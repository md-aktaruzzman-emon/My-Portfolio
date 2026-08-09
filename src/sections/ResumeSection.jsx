import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye, CheckCircle2, Terminal } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function ResumeSection({ onOpenResume, onToast }) {
  const handleDownload = () => {
    if (onToast) onToast("Downloading Resume PDF...");
  };

  return (
    <section id="resume" className="relative py-24 border-t border-white/5 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-left mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">12. Curriculum Vitae / Resume</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Professional Resume & Overview
          </h3>
          <p className="mt-4 text-xs sm:text-sm text-zinc-400 max-w-xl font-sans">
            Inspect my developer CV directly in your browser or download a copy for offline recruiter evaluation.
          </p>
        </div>

        {/* Resume Preview Card */}
        <SpotlightCard className="bg-zinc-950/40 border border-white/5 p-8 sm:p-10 rounded-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Summary & Highlights */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-sans font-extrabold text-xl text-zinc-100 tracking-tight">
                    {personalInfo.name}
                  </h4>
                  <p className="font-mono text-xs text-primary">{personalInfo.title}</p>
                </div>
              </div>

              <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed">
                {personalInfo.summary}
              </p>

              {/* Highlights List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-zinc-400 font-sans">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>B.Sc. in CS &amp; Engineering Student</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>AI Agent &amp; Systems Developer</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Real GitHub Verified Codebases</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  <span>Available for Internships</span>
                </div>
              </div>
            </div>

            {/* Right Column: Actions */}
            <div className="lg:col-span-5 flex flex-col justify-center gap-4 bg-zinc-900/50 p-6 rounded-xl border border-white/5">
              <span className="font-mono text-xs text-zinc-400 font-semibold uppercase tracking-wider block text-center mb-2">
                Resume Action Options
              </span>

              {/* View Modal Trigger */}
              <button
                onClick={onOpenResume}
                className="group flex items-center justify-center gap-2 rounded-lg bg-primary hover:bg-hover px-6 py-3 text-xs font-semibold text-zinc-950 transition-all cursor-pointer hover:shadow-lg hover:shadow-primary/20"
              >
                <Eye className="h-4 w-4" />
                <span>View Full Interactive Resume</span>
              </button>

              {/* Download PDF button */}
              <a
                href={personalInfo.resumeUrl}
                onClick={handleDownload}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/10 bg-zinc-950 hover:bg-zinc-800 px-6 py-3 text-xs font-semibold text-zinc-200 transition-all cursor-pointer"
              >
                <Download className="h-4 w-4 text-zinc-400" />
                <span>Download Resume (PDF)</span>
              </a>

              <div className="font-mono text-[10px] text-zinc-500 text-center mt-1">
                Updated for 2026 Developer Applications
              </div>
            </div>

          </div>
        </SpotlightCard>

      </div>
    </section>
  );
}
