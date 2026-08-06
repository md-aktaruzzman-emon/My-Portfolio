import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Sparkles, Brain, CheckCircle2, ChevronRight, ExternalLink, Code2, ArrowUpRight } from 'lucide-react';
import { GithubIcon as Github } from '../components/CustomIcons';
import { aiShowcaseProjects } from '../data/portfolioData';
import SpotlightCard from '../components/SpotlightCard';

export default function AIShowcase() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="ai-showcase" className="relative py-24 border-t border-white/5 scroll-mt-16 bg-[#09090b]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[10px] text-primary uppercase font-bold tracking-widest mb-4">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Specialized AI Engineering &amp; Agentic AI</span>
          </div>
          <h3 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
            AI Agent &amp; LLM Orchestration Showcase
          </h3>
          <p className="mt-3 text-xs sm:text-sm text-zinc-400 font-sans max-w-2xl">
            Autonomous multi-agent workflows, stateful graphs (LangGraph), Model Context Protocol (MCP) integrations, and Retrieval-Augmented Generation (RAG) pipelines.
          </p>
        </div>

        {/* AI Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {aiShowcaseProjects.map((project) => (
            <SpotlightCard 
              key={project.id}
              className="flex flex-col justify-between p-8 border border-primary/20 bg-zinc-950/80 rounded-2xl relative overflow-hidden group hover:border-primary/50 transition-all"
            >
              {/* Top Accent Line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary" />

              <div>
                {/* Badge Row */}
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-[10px] font-bold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="font-mono text-[10px] font-semibold text-zinc-400 bg-zinc-900 border border-white/10 px-2.5 py-0.5 rounded-full">
                    {project.status}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h4 className="font-sans font-extrabold text-xl text-white tracking-wide mb-1 group-hover:text-primary transition-colors">
                  {project.title}
                </h4>
                <div className="font-mono text-xs text-secondary font-semibold mb-4">
                  {project.tagline}
                </div>

                {/* Description */}
                <p className="font-sans text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6">
                  {project.description}
                </p>

                {/* Problem Solved Card */}
                <div className="rounded-xl bg-zinc-900/80 border border-white/5 p-4 mb-6">
                  <div className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-1">
                    Problem Solved:
                  </div>
                  <p className="font-sans text-xs text-zinc-300 leading-relaxed">
                    {project.problemSolved}
                  </p>
                </div>

                {/* Key Features List */}
                <div className="space-y-2 mb-6">
                  <div className="font-mono text-[10px] font-bold text-zinc-400 uppercase tracking-wider mb-2">
                    Key Architectural Features:
                  </div>
                  {project.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech} 
                      className="font-mono text-[10px] font-semibold text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Bottom Actions */}
                <div className="flex items-center justify-between border-t border-white/10 pt-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 font-mono text-xs font-bold text-zinc-300 hover:text-primary transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Agent Code</span>
                  </a>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-1 font-mono text-xs font-semibold text-primary hover:text-white transition-colors cursor-pointer"
                  >
                    <span>Deep Case Study</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-zinc-950 border border-primary/30 max-w-2xl w-full rounded-2xl p-6 sm:p-8 max-h-[85vh] overflow-y-auto space-y-6 text-left"
              >
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <span className="font-mono text-xs text-primary font-bold">{selectedProject.tagline}</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{selectedProject.title}</h3>
                  </div>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="text-zinc-400 hover:text-white p-2 rounded-lg bg-zinc-900 border border-white/10"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-zinc-300">
                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">What I Learned:</strong>
                    <p className="bg-zinc-900/60 p-3 rounded-lg border border-white/5">{selectedProject.whatILearned}</p>
                  </div>

                  <div>
                    <strong className="text-white block mb-1 font-mono uppercase text-[11px]">Future Improvements:</strong>
                    <p className="bg-zinc-900/60 p-3 rounded-lg border border-white/5">{selectedProject.futureImprovements}</p>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-primary text-zinc-950 font-bold rounded-lg text-xs flex items-center gap-2"
                  >
                    <Github className="h-4 w-4" />
                    <span>Open GitHub Repo</span>
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
