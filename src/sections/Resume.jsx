import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, CheckCircle2, Shield, Bot, Database } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function Resume({ onToast }) {
  const handleDownload = () => {
    if (onToast) onToast("Resume download initiated! (Updating document asset)");
  };

  return (
    <section id="resume" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#0c0c0f]/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary">09. Curriculum Vitae</h2>
          <h3 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-white font-sans">
            Professional Resume &amp; Profile Summary
          </h3>
          <p className="mt-2 text-xs sm:text-sm text-zinc-400 font-sans max-w-xl mx-auto">
            Ready for recruiter evaluation across Software Engineering, AI Engineering, and AI Agent development roles.
          </p>
        </div>

        {/* Resume Card */}
        <SpotlightCard className="p-8 sm:p-10 rounded-2xl border border-white/10 bg-zinc-950/80 text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                <h4 className="font-sans font-bold text-xl text-white">{personalInfo.name}</h4>
              </div>
              <p className="font-sans text-xs text-zinc-400 mt-1">{personalInfo.title} &bull; {personalInfo.educationSummary}</p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900 hover:bg-zinc-800 px-4 py-2 text-xs font-bold text-white transition-all"
              >
                <ExternalLink className="h-4 w-4 text-primary" />
                <span>View Online</span>
              </a>

              <button
                onClick={handleDownload}
                className="flex items-center gap-2 rounded-lg bg-primary hover:bg-hover px-4 py-2 text-xs font-bold text-zinc-950 shadow-md shadow-primary/20 transition-all cursor-pointer"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume PDF</span>
              </button>
            </div>
          </div>

          {/* Quick Highlights list */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <Bot className="h-4 w-4" />
                <span>AI Engineering</span>
              </div>
              <p className="text-[11px] text-zinc-400">LangGraph, RAG, MCP, Multi-Agent Systems, OpenAI &amp; Ollama.</p>
            </div>

            <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <Database className="h-4 w-4" />
                <span>Database Architecture</span>
              </div>
              <p className="text-[11px] text-zinc-400">Relational 3NF, SQL Optimization, Transactions &amp; DRRMS Schema.</p>
            </div>

            <div className="bg-zinc-900/60 p-4 rounded-xl border border-white/5 space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <Shield className="h-4 w-4" />
                <span>Systems &amp; POSIX</span>
              </div>
              <p className="text-[11px] text-zinc-400">C/C++, CMake, POSIX Threads, Sockets, Wireshark &amp; Security.</p>
            </div>
          </div>
        </SpotlightCard>

      </div>
    </section>
  );
}
